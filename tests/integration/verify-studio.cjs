// Optional Chromium inspection of the real DevLite view in the isolated virtual display.
const assert = require('node:assert/strict');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitFor(operation, description) {
  for (let i = 0; i < 45; i++) {
    try {
      const result = await operation();
      if (result) return result;
    } catch { /* the renderer may still be loading */ }
    await delay(250);
  }
  throw Error(`Timed out waiting for ${description}`);
}

async function verifyStudio({ configuration, target, capture, locale }) {
  const port = process.env.DEVLITE_DEBUG_PORT;
  if (!port) return;
  const browser = await waitFor(async () => (await fetch(`http://127.0.0.1:${port}/json/version`)).json(), 'local Chromium endpoint');
  const socket = new WebSocket(browser.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const contexts = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.executionContextCreated') {
      contexts.get(message.sessionId)?.add(message.params.context.id);
    }
    if (message.id && pending.has(message.id)) {
      const finish = pending.get(message.id);
      pending.delete(message.id);
      finish(message);
    }
  });
  const call = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const request = ++id;
    const timeout = setTimeout(() => { pending.delete(request); reject(Error(method)); }, 3000);
    pending.set(request, message => {
      clearTimeout(timeout);
      if (message.error) reject(Error(message.error.message));
      else resolve(message.result);
    });
    socket.send(JSON.stringify({ id: request, method, params, sessionId }));
  });

  try {
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', reject, { once: true });
    });
    const sessions = new Map();
    async function attachTargets() {
      const { targetInfos } = await call('Target.getTargets');
      for (const candidate of targetInfos.filter(({ type }) => type === 'page' || type === 'iframe')) {
        if (!sessions.has(candidate.targetId)) {
          const { sessionId } = await call('Target.attachToTarget', { targetId: candidate.targetId, flatten: true });
          sessions.set(candidate.targetId, sessionId);
          contexts.set(sessionId, new Set([undefined]));
          await call('Runtime.enable', {}, sessionId);
        }
      }
    }
    const context = await waitFor(async () => {
      await attachTargets();
      for (const [sessionId, ids] of contexts) {
        for (const contextId of ids) {
          try {
            const { result } = await call('Runtime.evaluate', {
              expression: 'Boolean(document.querySelector("#studio details"))', returnByValue: true, contextId
            }, sessionId);
            if (result.value) return { sessionId, contextId };
          } catch { /* context navigated during startup */ }
        }
      }
    }, 'rendered DevLite Webview');
    async function evaluate(fn, argument) {
      const { result, exceptionDetails } = await call('Runtime.evaluate', {
        expression: `(${fn})(${JSON.stringify(argument)})`, returnByValue: true, contextId: context.contextId
      }, context.sessionId);
      if (exceptionDetails) throw Error(exceptionDetails.text);
      return result.value;
    }

    const sidebar = await waitFor(async () => {
      await attachTargets();
      for (const [sessionId, ids] of contexts) {
        for (const contextId of ids) {
          try {
            const { result } = await call('Runtime.evaluate', {
              expression: 'Boolean(document.querySelector("body.quick #quick-settings"))', returnByValue: true, contextId
            }, sessionId);
            if (result.value) return { sessionId, contextId };
          } catch { /* location changed */ }
        }
      }
    }, 'Activity Bar quick view');
    await call('Runtime.evaluate', {
      expression: 'document.querySelector("body.quick #studio button").click()', contextId: sidebar.contextId
    }, sidebar.sessionId);

    const expectedLanguage = locale.toLowerCase() === 'pt-br' ? 'pt-BR' : 'en';
    assert.equal(await evaluate(() => document.documentElement.lang), expectedLanguage);
    assert.equal(await evaluate(() => document.querySelectorAll('#profiles .card').length), 6);
    const layout = await evaluate(() => {
      const header = document.querySelector('body.editor-studio > header');
      const actions = document.querySelector('#actions').getBoundingClientRect();
      const code = document.querySelector('#appearance [data-theme="light"] .sample-terminal code');
      return { width: innerWidth, headerFits: header.scrollWidth <= header.clientWidth,
        actionsVisible: actions.bottom <= innerHeight, lightPreviewText: getComputedStyle(code).color };
    });
    assert.equal(layout.headerFits, true);
    assert.equal(layout.actionsVisible, true);
    assert.equal(layout.lightPreviewText, 'rgb(31, 41, 55)');
    console.log('DEVLITE_LAYOUT', JSON.stringify(layout));
    const click = terms => evaluate(names => {
      const button = [...document.querySelectorAll('#studio button, #actions button')].find(item => names.includes(item.firstChild?.textContent));
      if (!button || button.disabled) return false;
      button.click();
      return true;
    }, terms);
    let keyboard = false;
    try {
      const nth = index => evaluate(value => {
        const buttons = document.querySelectorAll('#profiles button');
        return document.activeElement === buttons[value];
      }, index);
      await evaluate(() => document.querySelector('#profiles button').focus());
      const key = async (name, code, modifiers = 0) => {
        for (const type of ['keyDown', 'keyUp']) {
          await call('Input.dispatchKeyEvent', { type, key: name, code: name === ' ' ? 'Space' : name,
            windowsVirtualKeyCode: code, nativeVirtualKeyCode: code, modifiers,
            ...(type === 'keyDown' && (name === 'Enter' || name === ' ') ? { text: name === 'Enter' ? '\r' : ' ' } : {})
          }, context.sessionId);
        }
      };
      await key('Tab', 9);
      assert.equal(await nth(1), true);
      console.log('DEVLITE_TAB_FORWARD');
      await key('Tab', 9, 8);
      assert.equal(await nth(0), true);
      console.log('DEVLITE_TAB_REVERSE');
      await key('Enter', 13);
      assert.equal(await evaluate(() => document.querySelectorAll('#profiles button')[0].getAttribute('aria-pressed')), 'true');
      console.log('DEVLITE_ENTER');
      await key('Tab', 9);
      await key(' ', 32);
      assert.equal(await evaluate(() => document.querySelectorAll('#profiles button')[1].getAttribute('aria-pressed')), 'true');
      keyboard = true;
      console.log('DEVLITE_SPACE');
    } catch (error) {
      console.log('DEVLITE_KEYBOARD_PENDING', error.message);
    }
    const current = configuration.inspect('colorTheme').workspaceValue;
    assert.equal(await click(['Frontend']), true);
    assert.equal(configuration.inspect('colorTheme').workspaceValue, current);
    await evaluate(() => {
      const select = document.querySelector('#actions select');
      select.value = 'workspace';
      select.dispatchEvent(new Event('change'));
    });
    assert.equal(await click(['Apply selection', 'Aplicar seleção']), true);
    await waitFor(() => configuration.inspect('colorTheme').workspaceValue === 'DevLite Light', 'workspace theme application');
    await configuration.update('iconTheme', 'devlite-mono', target);
    await waitFor(() => click(['Restore last change', 'Restaurar última alteração']), 'enabled restore button');
    await waitFor(() => configuration.inspect('colorTheme').workspaceValue === current, 'workspace theme restoration');
    assert.equal(configuration.inspect('iconTheme').workspaceValue, 'devlite-mono');

    assert.equal(await click(['Frontend']), true);
    const userBefore = configuration.inspect('colorTheme').globalValue;
    await evaluate(() => {
      const select = document.querySelector('#actions select');
      select.value = 'user';
      select.dispatchEvent(new Event('change'));
    });
    await waitFor(() => click(['Apply selection', 'Aplicar seleção']), 'user apply button');
    await waitFor(() => configuration.inspect('colorTheme').globalValue === 'DevLite Light', 'user theme application');
    await waitFor(() => click(['Restore last change', 'Restaurar última alteração']), 'user restore button');
    await waitFor(() => configuration.inspect('colorTheme').globalValue === userBefore, 'user theme restoration');

    await evaluate(() => { document.querySelector('#studio details').open = true; });
    await waitFor(() => evaluate(() => document.querySelector('#studio details input')), 'gallery search');
    const page = await evaluate(() => {
      const details = document.querySelector('#studio details');
      return { items: details.querySelectorAll('.gallery li').length, images: details.querySelectorAll('img').length };
    });
    assert.equal(page.items, 12);
    assert.ok(page.images <= 24);
    const filtered = await evaluate(() => {
      const details = document.querySelector('#studio details');
      const input = details.querySelector('input');
      input.value = 'docker-compose.yml';
      input.dispatchEvent(new Event('input'));
      return [...details.querySelectorAll('.gallery strong')].map(item => item.textContent);
    });
    assert.deepEqual(filtered, ['Docker Compose']);
    const folders = await evaluate(() => {
      const details = document.querySelector('#studio details');
      const selects = details.querySelectorAll('select');
      for (const [index, value] of [[1, 'folders'], [2, 'light'], [3, '32']]) {
        selects[index].value = value;
        selects[index].dispatchEvent(new Event('change'));
      }
      const input = details.querySelector('input');
      input.value = 'src';
      input.dispatchEvent(new Event('input'));
      details.querySelector('.gallery').scrollIntoView({ block: 'end' });
      return [...details.querySelectorAll('.gallery img')].map(image => image.width);
    });
    assert.deepEqual(folders, [32, 32]);
    assert.equal(await evaluate(() => getComputedStyle(document.querySelector('#studio details .gallery li')).backgroundColor), 'rgb(232, 237, 243)');
    await waitFor(() => evaluate(() => [...document.querySelectorAll('#studio details .gallery img')].every(image => image.complete && image.naturalWidth > 0)), 'local SVG decoding');
    await capture('integrated-gallery');
    console.log('DEVLITE_WEBVIEW', JSON.stringify({ locale, profiles: 6, page: page.items, filtered, folders, workspaceApplyRestore: true, userApplyRestore: true, keyboard }));
  } finally {
    socket.close();
  }
}
module.exports = { verifyStudio };

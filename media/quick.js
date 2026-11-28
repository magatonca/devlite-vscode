'use strict';

const api = acquireVsCodeApi();
const root = document.querySelector('#studio');
let data;
const create = (tag, text) => {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
};

window.addEventListener('message', ({ data: message }) => {
  if (message.type === 'init') {
    data = message;
    const open = create('button', data.strings['Open DevLite Studio']);
    open.type = 'button';
    open.addEventListener('click', () => api.postMessage({ type: 'openStudio' }));
    document.querySelector('#version').textContent = data.strings['Version {0}'].replace('{0}', data.version);
    const current = create('ul', '');
    current.id = 'quick-settings';
    root.replaceChildren(open, current);
  }
  if (!data || (message.type !== 'state' && message.type !== 'init')) return;
  const { active } = message;
  const icon = data.options.iconTheme.find(({ id }) => id === active.iconTheme)?.label ?? active.iconTheme;
  const profile = data.profiles.find(item => ['colorTheme', 'iconTheme', 'productIconTheme']
    .every(key => item[key] === active[key]));
  const entries = [['Color Theme', active.colorTheme], ['File Icon Theme', icon]];
  if (profile) entries.push(['Active profile', profile.name]);
  document.querySelector('#quick-settings').replaceChildren(...entries.map(([key, value]) =>
    create('li', `${data.strings[key]}: ${value ?? data.strings.None}`)));
});
api.postMessage({ type: 'ready' });

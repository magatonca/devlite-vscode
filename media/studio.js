'use strict';

const api = acquireVsCodeApi();
const root = document.querySelector('#studio');
const status = document.querySelector('#status');
const gallery = window.devliteGallery;
const keys = ['colorTheme', 'iconTheme', 'productIconTheme'];
const labels = ['Color Theme', 'File Icon Theme', 'Product Icon Theme'];
const categoryLabels = {
  web: 'Web and frontend', languages: 'Languages and backend', data: 'Databases',
  infra: 'Infrastructure and version control', tooling: 'Build and testing',
  formats: 'Configuration, media and documents', folders: 'Folders'
};
const genericNames = {
  file: 'Generic file', 'folder-folder': 'Generic folder', 'folder-root': 'Project root',
  text: 'TXT / Text', linuxPackage: 'DEB / RPM / Linux packages', disk: 'ISO / Disk images'
};
let data;
let controls;
let waiting = false;
let submitted = {};

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function tr(key, ...args) {
  const template = Object.hasOwn(data.strings, key) ? data.strings[key] : key;
  return template.replace(/\{(\d+)\}/g, (_, index) => args[index] ?? '');
}

function select(label, choices) {
  const control = node('select');
  for (const [value, text] of choices) control.add(new Option(text, value));
  const wrapper = node('label', tr(label));
  wrapper.append(control);
  return { control, wrapper };
}

function section(title, id) {
  const area = node('section');
  if (id) area.id = id;
  area.append(node('h2', tr(title)));
  root.append(area);
  return area;
}

function button(text, callback) {
  const item = node('button', tr(text));
  item.type = 'button';
  item.onclick = callback;
  return item;
}

function readSelection() {
  return Object.fromEntries(keys.map(key => [key, controls.picks[key]?.value]).filter(([, value]) => value));
}

function iconImage(pair, surface, size, alt = '') {
  const image = node('img');
  image.width = image.height = size;
  image.alt = alt;
  image.loading = 'lazy';
  image.src = data.iconBase + '/' + pair[surface === 'light' ? 1 : 0].slice('../../icons/generated/'.length);
  return image;
}

function filePreview(container, packName, surface, size = 16) {
  container.dataset.surface = surface;
  const pack = gallery.packs.find(item => item.name === packName);
  if (!pack) return;
  for (const id of ['typescript', 'react', 'npm', 'folder-src']) {
    const icon = pack.entries.find(item => item.id === id);
    container.append(...icon.icons.map(pair => iconImage(pair, surface, size)));
  }
}

function themePreview(theme) {
  const card = node('div', undefined, 'theme-preview');
  card.dataset.theme = theme === 'DevLite Light' ? 'light' : 'dark';
  const sidebar = node('span', tr('Explorer'), 'sample-sidebar');
  sidebar.append(node('code', 'src/\nmain.ts'));
  const editor = node('span', tr('Editor'), 'sample-editor');
  const code = node('code');
  code.append(node('span', 'const ', 'syntax-keyword'), node('span', 'label ', 'syntax-variable'),
    node('span', '= "Orbit";', 'syntax-string'));
  editor.append(code);
  const terminal = node('span', tr('Terminal'), 'sample-terminal');
  terminal.append(node('code', '$ npm test\n✓  Fixtures'));
  card.append(sidebar, editor, terminal);
  return card;
}

function iconLabel(key, id) {
  if (id == null) return tr('None');
  return key === 'colorTheme' ? id : tr(data.options[key].find(option => option.id === id)?.label ?? id);
}

function refresh() {
  const selection = readSelection();
  controls.active.replaceChildren(...keys.map((key, index) =>
    node('li', `${tr(labels[index])}: ${iconLabel(key, data.active[key])}`)));
  const actual = { ...data.active, ...selection };
  const selectedProfile = data.profiles.find(profile => keys.every(key => profile[key] === actual[key]));
  controls.profile.textContent = selectedProfile?.name ?? tr('Custom combination');
  for (const [key, cards] of Object.entries(controls.cards)) {
    for (const [value, card] of cards) card.setAttribute('aria-pressed', String(selection[key] === value));
  }
  for (const [profile, card] of controls.profileCards) card.setAttribute('aria-pressed', String(selectedProfile === profile));
  const surface = selection.colorTheme ? (selection.colorTheme === 'DevLite Light' ? 'light' : 'dark') : data.appearance;
  const preview = node('div', undefined, 'preview-icons');
  filePreview(preview, iconLabel('iconTheme', actual.iconTheme ?? ''), surface);
  const customProduct = actual.productIconTheme === 'devlite-product-icons';
  const product = node('span', customProduct ? tr('DevLite icons') : iconLabel('productIconTheme', actual.productIconTheme));
  if (customProduct) {
    const glyphs = node('span', '   ', 'product-preview');
    glyphs.setAttribute('aria-hidden', 'true');
    product.append(glyphs);
  }
  controls.preview.replaceChildren(themePreview(surface === 'light' ? 'DevLite Light' : 'DevLite Dark'), preview, product);
  controls.scope.options[1].disabled = !data.hasWorkspace;
  if (!data.hasWorkspace && controls.scope.value === 'workspace') controls.scope.value = 'user';
  const pending = Object.keys(selection).length > 0;
  controls.pending.textContent = tr(pending ? 'Pending changes' : 'No pending changes');
  controls.apply.disabled = waiting || !pending;
  controls.restore.disabled = waiting || !data.restores[controls.scope.value];
  controls.reset.disabled = waiting;
}

function choose(key, value) {
  controls.picks[key].value = value;
  refresh();
}

function send(type) {
  waiting = true;
  status.textContent = '';
  refresh();
  const message = { type, scope: controls.scope.value };
  submitted = type === 'apply' ? readSelection() : {};
  if (type === 'apply') message.selection = submitted;
  api.postMessage(message);
}

function setup() {
  document.querySelector('#version').textContent = tr('Version {0}', data.version);
  controls = { picks: {}, cards: {}, profileCards: [] };
  const current = section('Current settings');
  controls.active = node('ul');
  current.append(controls.active);

  const appearance = section('Appearance', 'appearance');
  const icons = section('Icons', 'icons');
  const profilesArea = section('Visual profiles', 'profiles');
  controls.profile = node('p');
  profilesArea.append(controls.profile);
  const profileGrid = node('div', undefined, 'cards');
  profilesArea.append(profileGrid);
  for (const profile of data.profiles) {
    const card = button(profile.name, () => {
      for (const key of keys) controls.picks[key].value = profile[key];
      refresh();
    });
    card.className = 'card';
    card.append(node('small', profile.description));
    card.append(node('small', keys.map(key => iconLabel(key, profile[key])).join(' · ')));
    controls.profileCards.push([profile, card]);
    profileGrid.append(card);
  }

  for (const [index, key] of keys.entries()) {
    const area = node('div', undefined, 'picker-group');
    (index === 0 ? appearance : icons).append(area);
    const entries = key === 'colorTheme' ? data.options[key].map(label => ({ label, id: label })) : data.options[key];
    const picker = select(labels[index], [['', tr('Keep current')], ...entries.map(({ label, id }) => [id, tr(label)])]);
    controls.picks[key] = picker.control;
    picker.control.value = '';
    picker.control.onchange = refresh;
    area.append(picker.wrapper);
    const grid = node('div', undefined, 'cards');
    controls.cards[key] = entries.map(({ label, id }) => {
      const card = button(label, () => choose(key, id));
      card.className = 'card';
      if (key === 'colorTheme') card.append(themePreview(id));
      if (key === 'iconTheme') {
        const preview = node('span', undefined, 'preview-icons');
        filePreview(preview, label, data.appearance);
        card.append(preview);
      }
      grid.append(card);
      return [id, card];
    });
    area.append(grid);
  }

  const previewArea = section('Preview');
  controls.preview = node('div');
  previewArea.append(controls.preview);
  const scope = select('Configuration scope', [['user', tr('User')], ['workspace', tr('Workspace')]]);
  controls.scope = scope.control;
  controls.scope.onchange = refresh;
  controls.apply = button('Apply selection', () => send('apply'));
  controls.restore = button('Restore last change', () => send('restore'));
  controls.reset = button('Reset visual overrides', () => send('reset'));
  previewArea.append(node('p', tr('The user scope can be overridden by workspace settings.'), 'muted'));
  const actions = document.querySelector('#actions');
  controls.pending = node('span', '', 'pending');
  controls.pending.setAttribute('role', 'status');
  const buttons = node('div', undefined, 'action-buttons');
  buttons.append(controls.apply, controls.restore, controls.reset);
  actions.append(scope.wrapper, buttons, controls.pending);
  setupGallery();
  const about = section('About', 'about');
  const brand = document.querySelector('header img').cloneNode();
  brand.width = brand.height = 36;
  about.append(brand, node('strong', 'DevLite Studio Theme · ' + data.version));
  for (const line of ['Designed for Developers. Built for Productivity.',
    'License: MIT. Includes original DevLite artwork.', 'Original artwork and fonts by the DevLite project.',
    'Runs offline. DevLite Studio Theme sends no telemetry.', 'Part of the DevLite OS ecosystem.']) {
    about.append(node('p', tr(line)));
  }
  refresh();
}

function setupGallery() {
  const reveal = node('details');
  reveal.append(node('summary', tr('Icon gallery')));
  root.append(reveal);
  let mounted = false;
  reveal.ontoggle = () => {
    if (!reveal.open || mounted) return;
    mounted = true;
    const pack = select('File Icon Theme', gallery.packs.map(({ name }, index) => [String(index), name]));
    const category = select('Category', [['', tr('All')], ...Object.entries(categoryLabels).map(([key, label]) => [key, tr(label)])]);
    const surface = select('Background', [['dark', tr('Dark')], ['light', tr('Light')]]);
    const size = select('Size', [16, 24, 32].map(value => [String(value), `${value} px`]));
    const search = node('input');
    search.type = 'search';
    const label = node('label', tr('Search technologies, names and extensions'));
    label.append(search);
    const results = node('ul', undefined, 'gallery');
    const description = node('span');
    description.setAttribute('aria-live', 'polite');
    let page = 0;
    const pageSize = 12;
    const previous = button('Previous page', () => { page--; render(); });
    const next = button('Next page', () => { page++; render(); });
    reveal.append(pack.wrapper, category.wrapper, surface.wrapper, size.wrapper, label, results, previous, next, description);

    const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    function render() {
      const tokens = normalize(search.value).trim().split(/\s+/).filter(Boolean);
      const entries = gallery.packs[Number(pack.control.value)].entries.filter(entry =>
        (!category.control.value || entry.category === category.control.value) &&
        tokens.every(token => normalize([entry.id, tr(genericNames[entry.id] ?? entry.name), ...entry.associations.flat()].join(' ')).includes(token)));
      const pages = Math.ceil(entries.length / pageSize);
      results.dataset.surface = surface.control.value;
      results.replaceChildren(...entries.slice(page * pageSize, (page + 1) * pageSize).map(entry => {
        const row = node('li');
        const icons = node('span', undefined, 'preview-icons');
        entry.icons.forEach((pair, index) => icons.append(iconImage(pair, surface.control.value, Number(size.control.value),
          entry.category === 'folders' ? tr(index === 0 ? 'Closed' : 'Open') : '')));
        row.append(icons, node('strong', tr(genericNames[entry.id] ?? entry.name)));
        entry.associations.forEach((values, index) => {
          if (values.length) row.append(node('small', `${tr(['Extensions', 'File names', 'Languages'][index])}: ${values.join(', ')}`));
        });
        return row;
      }));
      description.textContent = pages ? tr('Page {0} of {1}', page + 1, pages) : tr('No matching icons.');
      previous.disabled = page === 0;
      next.disabled = page + 1 >= pages;
    }
    for (const control of [pack, category, surface, size]) control.control.onchange = () => { page = 0; render(); };
    search.oninput = () => { page = 0; render(); };
    render();
  };
}

window.addEventListener('message', event => {
  const message = event.data;
  if (message.type === 'init') {
    if (data) return;
    data = message;
    setup();
  } else if (data && (message.type === 'state' || message.type === 'result')) {
    if (message.active) Object.assign(data, message);
    if (message.type === 'result') {
      status.textContent = message.text;
      if (message.applied) {
        for (const [key, value] of Object.entries(submitted)) {
          if (controls.picks[key].value === value) controls.picks[key].value = '';
        }
      }
      submitted = {};
      waiting = false;
    }
    refresh();
  }
});
api.postMessage({ type: 'ready' });

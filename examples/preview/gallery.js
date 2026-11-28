'use strict';

const pack = document.querySelector('#pack');
const surface = document.querySelector('#surface');
const size = document.querySelector('#size');
const category = document.querySelector('#category');
const search = document.querySelector('#search');
const result = document.querySelector('#results');
const list = document.querySelector('#icons');
const { categories, packs } = window.devliteGallery;

function addOption(select, value, label) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  select.append(option);
}

packs.forEach(({ name }, index) => addOption(pack, String(index), name));
addOption(category, '', 'Todas');
for (const [value, label] of Object.entries(categories)) addOption(category, value, label);

function searchable(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
}

function render() {
  const selected = packs[Number(pack.value)];
  const offset = surface.value === 'light' ? 1 : 0;
  const pixels = Number(size.value);
  const terms = searchable(search.value).trim().split(/\s+/).filter(Boolean);
  const entries = selected.entries.filter(({ name, id, category: group, associations }) => {
    if (category.value && category.value !== group) return false;
    const haystack = searchable([name, id, categories[group], ...associations.flat()].join(' '));
    return terms.every((term) => haystack.includes(term));
  });

  document.body.dataset.surface = surface.value;
  list.replaceChildren(...entries.map(({ name, icons, associations, category: group }) => {
    const row = document.createElement('li');
    const previews = document.createElement('div');
    previews.className = 'previews';
    icons.forEach((pair, index) => {
      const icon = document.createElement('img');
      icon.src = pair[offset];
      icon.alt = group === 'folders' ? (index === 0 ? 'Fechada' : 'Aberta') : '';
      icon.width = icon.height = pixels;
      previews.append(icon);
    });
    const heading = document.createElement('strong');
    heading.textContent = name;
    row.append(previews, heading);
    for (const [index, keys] of associations.entries()) {
      if (!keys.length) continue;
      const info = document.createElement('small');
      const labels = ['Extensões', 'Nomes', 'Linguagens'];
      info.textContent = `${labels[index]}: ${keys.join(', ')}`;
      row.append(info);
    }
    return row;
  }));
  result.textContent = entries.length === 0
    ? 'Nenhum ícone encontrado.'
    : `${entries.length} ${entries.length === 1 ? 'ícone' : 'ícones'}. Pastas aparecem fechadas e abertas, nessa ordem.`;
}

for (const control of [pack, surface, size, category]) control.addEventListener('change', render);
search.addEventListener('input', render);
render();

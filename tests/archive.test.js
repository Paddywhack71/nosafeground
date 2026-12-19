const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup(options = {}) {
  const listeners = {};
  function el(text = '') {
    return { textContent: text, children: [], dataset: {}, hidden: false,
      append(...nodes) { this.children.push(...nodes); },
      replaceChildren() { this.children = []; },
      addEventListener(type, fn) { this['on' + type] = fn; },
      setAttribute(name, value) { this[name] = value; },
      classList: { toggle() {} } };
  }
  function entry(speaker, text, time) {
    const e = el(); const sp = el(speaker); const x = el(text);
    e.dataset.time = time;
    e.querySelector = selector => selector === '.sp' ? sp : x;
    return { e, x };
  }
  const a = entry('Tawfiq Al-Ghussein', 'Palestine and memory.', '12');
  const b = entry('Pól Ó Géibheannaigh', 'Another place.', '25');
  const buttons = ['', 'Tawfiq Al-Ghussein', 'Pól Ó Géibheannaigh'].map(s => Object.assign(el(), {dataset: {s}}));
  const list = el(); list.querySelectorAll = () => [a.e, b.e];
  const q = el(); q.value = '';
  const n = el();
  const vp = el(); vp.scrollIntoView = () => {};
  const elements = {list, q, n, vp};
  const document = {getElementById: id => elements[id], querySelectorAll: () => buttons,
    createTextNode: text => ({textContent: text}), createElement: () => el()};
  const window = {location: {href: ''}};
  if (options.player) window.Vimeo = {Player: function () { return options.player; }};
  const context = {document, window, location: {search: options.search || ''}, URLSearchParams};
  vm.runInNewContext(fs.readFileSync('archive.js', 'utf8'), context);
  return {a,b,buttons,list,q,n,window};
}

test('search is literal, case insensitive, and highlights safely', () => {
  const {a,b,q,n} = setup();
  q.value = 'PALESTINE'; q.oninput();
  assert.equal(a.e.hidden, false); assert.equal(b.e.hidden, true);
  assert.equal(n.textContent, '1 passage');
  assert.equal(a.x.children[1].textContent, 'Palestine');
  q.value = '['; q.oninput(); assert.equal(n.textContent, '0 passages');
  q.value = '<img>'; q.oninput(); assert.equal(n.textContent, '0 passages');
});

test('speaker selection combines with search and exposes pressed state', () => {
  const {a,b,buttons,q,n} = setup();
  buttons[2].onclick();
  assert.equal(buttons[2]['aria-pressed'], 'true');
  assert.equal(buttons[0]['aria-pressed'], 'false');
  assert.equal(a.e.hidden, true); assert.equal(b.e.hidden, false);
  q.value = 'memory'; q.oninput(); assert.equal(n.textContent, '0 passages');
  buttons[0].onclick(); assert.equal(n.textContent, '1 passage');
});

test('query parameter initializes search', () => {
  const {a,b,q} = setup({search: '?q=memory'});
  assert.equal(q.value, 'memory'); assert.equal(a.e.hidden, false); assert.equal(b.e.hidden, true);
});

test('timestamp is a normal link if Vimeo API is absent', () => {
  const {list} = setup(); let prevented = false;
  list.onclick({target: {closest: () => ({href: 'https://vimeo.com/1256650164#t=12s'})}, button: 0, preventDefault() { prevented = true; }});
  assert.equal(prevented, false);
});

test('failed Vimeo seeking navigates to timestamp fallback', async () => {
  const {list,window} = setup({player: {setCurrentTime: () => Promise.reject(new Error('failed'))}});
  let prevented = false;
  const link = {href: 'https://vimeo.com/1256650164#t=12s', closest: () => ({dataset: {time: '12'}})};
  list.onclick({target: {closest: () => link}, button: 0, preventDefault() { prevented = true; }});
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(prevented, true); assert.equal(window.location.href, link.href);
});

test('static archive keeps transcript and timestamp links without JavaScript', () => {
  const html = fs.readFileSync('archive.html', 'utf8');
  assert.ok((html.match(/<article class="e" data-time=/g) || []).length > 0);
  assert.match(html, /<noscript>/); assert.match(html, /href="https:\/\/vimeo.com\/1256650164#t=35s"/);
  assert.match(html, /href="index.html#archive-001"/);
});

test('timestamp seeks and plays using Vimeo when available', async () => {
  let sought; let played = false;
  const {list} = setup({player: {setCurrentTime: time => { sought = time; return Promise.resolve(); }, play: () => { played = true; return Promise.resolve(); }}});
  let prevented = false;
  const link = {href: 'https://vimeo.com/1256650164#t=12s', closest: () => ({dataset: {time: '12'}})};
  list.onclick({target: {closest: () => link}, button: 0, preventDefault() { prevented = true; }});
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(prevented, true); assert.equal(sought, 12); assert.equal(played, true);
});

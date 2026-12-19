/* Progressive enhancement: transcript and timestamp links work without this script. */
(function () {
  'use strict';
  const list = document.getElementById('list');
  const query = document.getElementById('q');
  const count = document.getElementById('n');
  const buttons = [...document.querySelectorAll('.f')];
  const entries = [...list.querySelectorAll('.e')].map(element => ({
    element,
    speaker: element.querySelector('.sp').textContent,
    textElement: element.querySelector('.x'),
    text: element.querySelector('.x').textContent
  }));
  let speaker = '';
  let player = null;
  try {
    if (window.Vimeo) player = new window.Vimeo.Player(document.getElementById('vp'));
  } catch (_) { /* Ordinary Vimeo links remain available. */ }

  function render() {
    const term = query.value.trim().toLocaleLowerCase();
    let matches = 0;
    entries.forEach(entry => {
      const lower = entry.text.toLocaleLowerCase();
      const visible = (!speaker || entry.speaker === speaker) && (!term || lower.includes(term));
      entry.element.hidden = !visible;
      if (visible) matches++;
      // Build highlights as text nodes, never as HTML supplied by the query.
      entry.textElement.replaceChildren();
      let start = 0;
      let index = term ? lower.indexOf(term) : -1;
      while (index !== -1) {
        entry.textElement.append(document.createTextNode(entry.text.slice(start, index)));
        const mark = document.createElement('mark');
        mark.textContent = entry.text.slice(index, index + term.length);
        entry.textElement.append(mark);
        start = index + term.length;
        index = lower.indexOf(term, start);
      }
      entry.textElement.append(document.createTextNode(entry.text.slice(start)));
    });
    count.textContent = matches + (matches === 1 ? ' passage' : ' passages');
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    speaker = button.dataset.s;
    buttons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('on', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    render();
  }));
  query.addEventListener('input', render);
  list.addEventListener('click', event => {
    const link = event.target.closest('.ts');
    if (!link || !player || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const fallback = link.href;
    player.setCurrentTime(Number(link.closest('.e').dataset.time))
      .then(() => player.play())
      .then(() => document.getElementById('vp').scrollIntoView({block: 'center'}))
      .catch(() => { window.location.href = fallback; });
  });
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) query.value = initial;
  render();
})();

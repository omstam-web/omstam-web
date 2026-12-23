(() => {
  const $ = s => document.querySelector(s);
  const input = $('#article-search'), more = $('.more'), count = $('.library-count'), empty = $('.library-empty');
  const buttons = [...document.querySelectorAll('[data-topic]')];
  const FIRST = 12;
  const normalize = v => v.normalize('NFKD').toLowerCase()
    .replace(/[\u0591-\u05bd\u05bf-\u05c7"'׳״‘’“”]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const names = new Map(buttons.map(b => [b.dataset.topic, b.textContent]));
  const cards = [...document.querySelectorAll('.library-card')].map(card => {
    const topics = card.dataset.topics.split(' ');
    return { card, topics, words: normalize(card.textContent + ' ' + topics.map(t => names.get(t)).join(' ')) };
  });
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let topic = '', all = false;
  const render = () => {
    const terms = normalize(input.value).split(' ').filter(Boolean);
    const short = !all && !topic && !terms.length;
    let found = 0;
    for (const { card, topics, words } of cards) {
      const match = (!topic || topics.includes(topic)) && terms.every(t => words.includes(t));
      if (match) found++;
      const hide = !match || (short && found > FIRST);
      if (card.hidden && !hide && !calm) card.animate(
        [{ opacity: 0, transform: 'translateY(26px) scale(.96)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, delay: Math.min(found, 12) * 35, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      card.hidden = hide;
    }
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
    count.textContent = found === 1 ? 'מאמר אחד' : found + ' מאמרים';
    empty.hidden = found !== 0;
    more.hidden = !short;
  };
  const readUrl = () => {
    const q = new URLSearchParams(location.search), t = q.get('נושא') || '';
    topic = names.has(t) ? t : '';
    input.value = q.get('חיפוש') || '';
    render();
  };
  const updateUrl = replace => {
    const url = new URL(location.href), term = input.value.trim();
    topic ? url.searchParams.set('נושא', topic) : url.searchParams.delete('נושא');
    term ? url.searchParams.set('חיפוש', term) : url.searchParams.delete('חיפוש');
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
    render();
  };
  buttons.forEach(b => b.addEventListener('click', () => {
    topic = b.dataset.topic;
    if (!topic) input.value = '';
    updateUrl();
  }));
  input.addEventListener('input', () => updateUrl(true));
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { input.blur(); $('#library').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }
  });
  more.addEventListener('click', () => {
    all = true;
    render();
    cards[FIRST].card.querySelector('a').focus({ preventScroll: true });
  });
  addEventListener('popstate', readUrl);
  $('.search').hidden = $('.library-topics').hidden = false;
  readUrl();
})();

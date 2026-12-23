(() => {
  // White covers sit over the original sheet and wipe away, letter by letter.
  const board = document.querySelector('.board');
  const covers = [...board.querySelectorAll('.covers i')];
  const status = board.querySelector('.status');
  const filters = [...board.querySelectorAll('[data-f]')];
  const notes = {
    all: '',
    three: 'שלושה תגין על כל אות: שעטנ״ז ג״ץ',
    one: 'תג אחד על כל אות: בד״ק חי״ה',
    final: 'האותיות הסופיות: ך ם ן ף ץ'
  };
  const write = kind => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === kind)));
    status.textContent = notes[kind];
    covers.forEach(c => c.classList.add('blank'));
    void board.offsetWidth;
    let i = 0;
    covers.forEach(c => {
      const on = kind === 'all' || c.dataset.k.split(' ').includes(kind);
      c.classList.remove('blank');
      c.classList.toggle('veil', !on);
      if (on) c.style.setProperty('--i', i++);
    });
  };
  filters.forEach(b => b.addEventListener('click', () => write(b.dataset.f)));
  board.querySelector('.again').addEventListener('click', () => write('all'));
})();

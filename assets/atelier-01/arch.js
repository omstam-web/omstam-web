(() => {
  // Adds .in once an element is on screen; without JavaScript everything is simply visible.
  document.documentElement.classList.add('js');
  const items = document.querySelectorAll('[data-in]');
  if (!('IntersectionObserver' in window)) return items.forEach(e => e.classList.add('in'));
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: 0.12 });
  items.forEach(e => seen.observe(e));
})();

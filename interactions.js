(() => {
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = navLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const header = document.querySelector('.site-header');
  let scheduled = false;

  function activeSection() {
    if (!sections.length || !header) return;
    const line = header.getBoundingClientRect().height + 36;
    const ordered = [...sections].sort((a, b) => a.offsetTop - b.offsetTop);
    let active = ordered[0];
    for (const node of ordered) {
      if (node.getBoundingClientRect().top <= line) active = node;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      active = ordered[ordered.length - 1];
    }
    for (const link of navLinks) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function queueActiveSection() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      activeSection();
    });
  }

  activeSection();
  window.addEventListener('load', queueActiveSection, { once: true });
  window.addEventListener('scroll', queueActiveSection, { passive: true });
  window.addEventListener('resize', queueActiveSection);
  window.addEventListener('hashchange', queueActiveSection);

  const filterGroup = document.querySelector('.project-filters');
  const cards = [...document.querySelectorAll('.project-card[data-category]')];
  const count = document.getElementById('project-count');
  if (!filterGroup || !cards.length || !count) return;

  const filters = [...filterGroup.querySelectorAll('button[data-filter]')];
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.filter;
      let shown = 0;
      for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
      for (const card of cards) {
        card.hidden = selected !== 'all' && !card.dataset.category.split(/\s+/).includes(selected);
        if (!card.hidden) shown += 1;
      }
      count.textContent = shown + (shown === 1 ? ' project shown.' : ' projects shown.');
      queueActiveSection();
    });
  }
  filterGroup.hidden = false;
})();

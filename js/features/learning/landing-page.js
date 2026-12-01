/* Keep the homepage totals tied to the actual lesson and book catalogues. */
(() => {
  const counts = {
    lessons: TOTAL_LESSONS,
    subjects: TOPIC_KEYS.length,
    books: BOOKS.length,
  };
  for (const element of document.querySelectorAll('[data-home-count]')) {
    element.textContent = counts[element.dataset.homeCount].toLocaleString('en');
  }

  const menu = document.getElementById('nav-menu-toggle');
  const links = document.getElementById('navlinks');
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  });
  links.addEventListener('click', (event) => {
    if (event.target.closest('button, a')) menu.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
})();

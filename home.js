(() => {
  const home = document.body;
  if (!home || !(home.classList.contains('home') || home.classList.contains('product'))) return;

  const nav = document.querySelector('.home-nav, .product-nav');
  const menuToggle = document.querySelector('.product-menu-toggle');
  const productMenu = document.querySelector('#product-menu');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateNav = () => {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  if (menuToggle && productMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      productMenu.classList.remove('is-open');
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      productMenu.classList.toggle('is-open', isOpen);
    });
    productMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const targets = [...document.querySelectorAll('.reveal')];
  if (!targets.length) return;
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const index = Math.max(0, siblings.indexOf(entry.target));
      entry.target.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });

  targets.forEach((target) => observer.observe(target));
  home.classList.add('motion-ready');
})();

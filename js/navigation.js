/** Navegación accesible, menú móvil, sección activa y regreso al inicio. */
export function initNavigation() {
  const nav = document.querySelector('#mainNav');
  const toggler = document.querySelector('.navbar-toggler');
  const links = [...document.querySelectorAll('.navbar-nav .nav-link')];
  const top = document.querySelector('#backToTop');
  const year = document.querySelector('#currentYear');

  // Bootstrap controla el menú cuando está disponible; este respaldo mantiene la interacción sin él.
  if (nav && toggler) {
// Abre o cierra el menú adaptable y mantiene sincronizado su estado accesible.
    toggler.addEventListener('click', () => {
      if (window.bootstrap?.Collapse) return;
      const expanded = toggler.getAttribute('aria-expanded') === 'true';
      nav.classList.toggle('show', !expanded);
      toggler.setAttribute('aria-expanded', String(!expanded));
      toggler.setAttribute('aria-label', expanded ? 'Abrir menú' : 'Cerrar menú');
    });
  }

  links.forEach(link => link.addEventListener('click', () => {
    if (window.innerWidth >= 992 || !nav?.classList.contains('show')) return;
    if (window.bootstrap?.Collapse) window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    else {
      nav.classList.remove('show');
      toggler?.setAttribute('aria-expanded', 'false');
      toggler?.setAttribute('aria-label', 'Abrir menú');
    }
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
// Observa qué sección está visible y actualiza el enlace activo del menú.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  if (top) {
// Muestra el botón de regreso al inicio solo después de desplazarse suficiente.
    const updateTop = () => top.classList.toggle('visible', window.scrollY > 450);
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();
    top.addEventListener('click', () => window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    }));
  }
  if (year) year.textContent = String(new Date().getFullYear());
}

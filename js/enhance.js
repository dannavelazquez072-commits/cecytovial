/* Animaciones de aparición al desplazarse (solo visual; no cambia datos). */
(function () {
  const items = document.querySelectorAll('.section-heading, .info-card, .team-card, .form-card, .fine-type, .my-fines, .stats-grid > div, .callout, .scenario-card');
  items.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(el => io.observe(el));
  // Si algo tarda en entrar a pantalla, nunca queda invisible más de 2.5 s.
  setTimeout(() => items.forEach(el => el.classList.add('visible')), 2500);
})();

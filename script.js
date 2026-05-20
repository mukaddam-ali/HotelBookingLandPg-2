document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll effect
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger drawer
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const drawerBg = document.getElementById('drawerBg');
  const drawerClose = document.getElementById('drawerClose');

  const open = () => { drawer.classList.add('open'); drawerBg.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { drawer.classList.remove('open'); drawerBg.classList.remove('open'); document.body.style.overflow = ''; };

  burger?.addEventListener('click', open);
  drawerClose?.addEventListener('click', close);
  drawerBg?.addEventListener('click', close);
  document.querySelectorAll('.drawer__nav a, .drawer__cta').forEach(l => l.addEventListener('click', close));

  // Scroll reveal
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .fade-up').forEach(el => obs.observe(el));

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' }); }
    });
  });

  // Date min
  const today = new Date().toISOString().split('T')[0];
  const ci = document.getElementById('checkin');
  const co = document.getElementById('checkout');
  if (ci) { ci.min = today; ci.addEventListener('change', () => { if (co) co.min = ci.value; }); }

});

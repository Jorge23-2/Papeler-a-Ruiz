// Navegación suave al hacer clic en los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Ejemplo: destacar la sección activa al hacer scroll (opcional simple)
const sections = Array.from(document.querySelectorAll('main section, .hero'));
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));

const setActiveOnScroll = () => {
  const y = window.scrollY + 150;
  let activeId = null;
  for (const s of sections) {
    if (s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
      activeId = s.id || 'inicio';
      break;
    }
  }
  navLinks.forEach((l) => {
    const isActive = l.getAttribute('href').slice(1) === activeId;
    l.style.fontWeight = isActive ? '700' : '600';
  });
};

document.addEventListener('scroll', setActiveOnScroll);
setActiveOnScroll();

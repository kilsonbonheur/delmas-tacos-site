// Mobile nav toggle
const navBurger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');

navBurger.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  navBurger.setAttribute('aria-expanded', isOpen);
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navBurger.setAttribute('aria-expanded', 'false');
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal (with safety fallback so content is never stuck invisible)
const revealEls = document.querySelectorAll('.menu-card, .gallery-item, .location-card, .section-head');
revealEls.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

  revealEls.forEach(el => observer.observe(el));

  // Safety net: if an element is still hidden after a few seconds
  // (e.g. fast/instant scroll, reduced-motion edge cases, observer
  // quirks), force it visible so content is never permanently hidden.
  setTimeout(() => {
    revealEls.forEach(el => el.classList.add('in-view'));
  }, 2500);
} else {
  // No IntersectionObserver support: show everything immediately
  revealEls.forEach(el => el.classList.add('in-view'));
}

// Nav background on scroll (slightly stronger after hero)
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.background = 'rgba(14,12,11,0.95)';
  } else {
    nav.style.background = 'rgba(14,12,11,0.85)';
  }
}, { passive: true });

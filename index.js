const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

const openMobileMenu = () => {
  navLinks?.classList.add('open');
  navToggle?.classList.add('open');
  document.body.classList.add('menu-open');
  if (navLinks) {
    navLinks.style.position = 'fixed';
    navLinks.style.inset = '0';
    navLinks.style.width = '100%';
    navLinks.style.height = '100dvh';
    navLinks.style.zIndex = '1050';
    navLinks.style.opacity = '1';
    navLinks.style.visibility = 'visible';
    navLinks.style.transform = 'none';
    navLinks.style.pointerEvents = 'auto';
  }
  navToggle?.setAttribute('aria-expanded', 'true');
  navToggle?.setAttribute('aria-label', 'Close menu');
};

const closeMobileMenu = () => {
  navLinks?.classList.remove('open');
  navToggle?.classList.remove('open');
  document.body.classList.remove('menu-open');
  if (navLinks) {
    navLinks.style.removeProperty('opacity');
    navLinks.style.removeProperty('visibility');
    navLinks.style.removeProperty('transform');
    navLinks.style.removeProperty('pointer-events');
  }
  navToggle?.setAttribute('aria-expanded', 'false');
  navToggle?.setAttribute('aria-label', 'Open menu');
};

navToggle?.addEventListener('click', () => {
  if (navLinks?.classList.contains('open')) closeMobileMenu();
  else openMobileMenu();
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks?.classList.contains('open')) {
    closeMobileMenu();
    navToggle?.focus();
  }
});

const observedSections = [...document.querySelectorAll('main section[id]')];
const pageLinks = [...document.querySelectorAll('.nav-links a')];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    pageLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
observedSections.forEach((section) => observer.observe(section));

const form = document.querySelector('#contact-form');
form?.addEventListener('submit', (event) => {
  event.preventEventDefault?.();
  event.preventDefault();
  const status = form.querySelector('.form-status');

  if (!form.checkValidity()) {
    status.textContent = 'Please complete all fields with a valid email address.';
    status.style.color = '#b24d45';
    form.reportValidity();
    return;
  }

  status.textContent = 'Thank you — this demo is ready to connect to an email service or backend.';
  status.style.color = '#667d22';
  form.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();

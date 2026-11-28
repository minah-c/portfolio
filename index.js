const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open menu');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks?.classList.contains('open')) {
    navLinks.classList.remove('open');
    navToggle?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open menu');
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

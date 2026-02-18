/* Obsidian Tint Co. — main.js */

/* ── Lucide icons ─────────────────────────────────────────── */
lucide.createIcons();

/* ── Footer: current year ─────────────────────────────────── */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Mobile nav: hamburger toggle ────────────────────────────
   Toggles .is-open on the menu and flips aria-expanded.       */
const hamburger = document.querySelector('.nav__hamburger');
const navMenu   = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  /* ── Close nav when any anchor link inside it is clicked ── */
  navMenu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

/* ── Smooth scroll for all in-page anchor links ──────────────
   CSS scroll-behavior: smooth handles most cases, but this
   also accounts for the fixed nav height offset.              */
const NAV_HEIGHT = parseInt(
  getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
  10
) || 68;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Active nav link on scroll ───────────────────────────────
   Highlights the nav link whose section is currently in view. */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const observerOptions = {
  root: null,
  rootMargin: `-${NAV_HEIGHT}px 0px -60% 0px`,
  threshold: 0,
};

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle(
        'nav__link--active',
        link.getAttribute('href') === `#${entry.target.id}`
      );
    });
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ── Quote form: client-side validation ──────────────────────
   Required fields: name, phone. Shows inline error messages.  */
const quoteForm = document.querySelector('.quote-form');

if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    let valid = true;

    ['name', 'phone'].forEach(fieldName => {
      const input    = quoteForm.querySelector(`[name="${fieldName}"]`);
      const existing = input.parentElement.querySelector('.form-error');
      if (existing) existing.remove();

      if (!input.value.trim()) {
        valid = false;
        input.setAttribute('aria-invalid', 'true');
        const error = document.createElement('span');
        error.className   = 'form-error';
        error.textContent = fieldName === 'name'
          ? 'Please enter your name.'
          : 'Please enter your phone number.';
        input.insertAdjacentElement('afterend', error);
      } else {
        input.removeAttribute('aria-invalid');
      }
    });

    if (!valid) e.preventDefault();
  });

  /* Clear error state on input */
  quoteForm.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => {
      input.removeAttribute('aria-invalid');
      const error = input.parentElement.querySelector('.form-error');
      if (error) error.remove();
    });
  });
}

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

/* ── Quote form: validation + Web3Forms submission ───────────
   Required fields: name, phone. Submits via fetch (no redirect). */
const quoteForm = document.querySelector('.quote-form');

if (quoteForm) {
  const submitBtn = quoteForm.querySelector('.form-submit');

  /* Client-side validation helper */
  function validateForm() {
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
    return valid;
  }

  /* Clear error state on input */
  quoteForm.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => {
      input.removeAttribute('aria-invalid');
      const error = input.parentElement.querySelector('.form-error');
      if (error) error.remove();
    });
  });

  /* Show result message below the form */
  function showFormMessage(type, text) {
    const existing = quoteForm.querySelector('.form-message');
    if (existing) existing.remove();
    const msg = document.createElement('p');
    msg.className   = `form-message form-message--${type}`;
    msg.textContent = text;
    quoteForm.appendChild(msg);
  }

  /* Async submit */
  quoteForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validateForm()) return;

    submitBtn.disabled    = true;
    submitBtn.textContent = 'Sending…';

    try {
      const data     = new FormData(quoteForm);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body:   data,
      });
      const result = await response.json();

      if (result.success) {
        quoteForm.reset();
        showFormMessage('success', "Thanks! We received your request and will be in touch shortly.");
        submitBtn.textContent = 'Send My Quote Request';
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch {
      showFormMessage('error', "Something went wrong. Please try again or call us directly.");
      submitBtn.textContent = 'Send My Quote Request';
    } finally {
      submitBtn.disabled = false;
    }
  });
}

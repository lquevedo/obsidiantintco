/* Obsidian Tint Co. — main.js */

/* ── Lucide icons ─────────────────────────────────────────── */
lucide.createIcons();

/* ── Footer: current year ─────────────────────────────────── */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Lead tracking (GA4) ─────────────────────────────────────
   gtag() is defined inline in each page's <head>.
   Never send names, phone numbers, emails or messages.        */
function trackEvent(name, params = {}) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

const CONTACT_EVENTS = { 'tel:': 'click_to_call', 'mailto:': 'click_to_email' };

document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
  if (!link) return;
  const area = link.closest('.promo-banner, header, footer, section');
  trackEvent(CONTACT_EVENTS[link.protocol], {
    link_location: area ? area.id || area.classList[0] || area.tagName.toLowerCase() : 'page',
  });
});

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
   Highlights the nav link whose section is currently in view.
   In-page links only, so the Blog link stays active on blog pages. */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link[href^="#"]');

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

/* ── Vehicle Year / Make / Model cascading dropdowns ─────────
   Year → enables Make → enables Model. "Other" on any of
   the three shows the manual text input.                       */
const yearSelect  = document.getElementById('vehicle-year');
const makeSelect  = document.getElementById('vehicle-make');
const modelSelect = document.getElementById('vehicle-model');
const otherGroup  = document.getElementById('other-vehicle-group');
const otherInput  = document.getElementById('other-vehicle');

/* Helper: check if "Other" is selected on any vehicle dropdown */
function isAnyOther() {
  return (yearSelect  && yearSelect.value  === 'Other')
      || (makeSelect  && makeSelect.value  === 'Other')
      || (modelSelect && modelSelect.value === 'Other');
}

/* Helper: show / hide the "Other" text input based on current state */
function syncOtherField() {
  if (!otherGroup || !otherInput) return;
  if (isAnyOther()) {
    otherGroup.hidden = false;
    otherInput.required = true;
  } else {
    otherGroup.hidden = true;
    otherInput.required = false;
    otherInput.value = '';
  }
}

/* Helper: clear validation error on a field */
function clearFieldError(el) {
  if (!el) return;
  el.removeAttribute('aria-invalid');
  const err = el.parentElement.querySelector('.form-error');
  if (err) err.remove();
}

/* Helper: reset a <select> to its placeholder and disable it */
function resetSelect(select, placeholder) {
  select.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
  select.disabled = true;
}

if (yearSelect && makeSelect && modelSelect) {
  /* ── Populate Year: current year → 1980, then "Other" ── */
  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y >= 1980; y--) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    yearSelect.appendChild(opt);
  }
  const yearOther = document.createElement('option');
  yearOther.value = 'Other';
  yearOther.textContent = 'Other';
  yearSelect.appendChild(yearOther);

  /* ── Populate Make list (alphabetical + "Other") ── */
  function populateMakes() {
    resetSelect(makeSelect, 'Select make');
    if (typeof VEHICLE_DATA !== 'undefined') {
      Object.keys(VEHICLE_DATA).sort().forEach(make => {
        const opt = document.createElement('option');
        opt.value = make;
        opt.textContent = make;
        makeSelect.appendChild(opt);
      });
    }
    const makeOther = document.createElement('option');
    makeOther.value = 'Other';
    makeOther.textContent = 'Other';
    makeSelect.appendChild(makeOther);
    makeSelect.disabled = false;
  }

  /* ── Year change → enable Make, reset Model ── */
  function handleYearChange() {
    if (yearSelect.value === 'Other') {
      resetSelect(makeSelect, 'Select make');
      resetSelect(modelSelect, 'Select model');
    } else {
      populateMakes();
      resetSelect(modelSelect, 'Select model');
    }
    syncOtherField();
    clearFieldError(yearSelect);
  }
  yearSelect.addEventListener('change', handleYearChange);
  yearSelect.addEventListener('input', handleYearChange);

  /* ── Make change → populate Model ── */
  function handleMakeChange() {
    const make = makeSelect.value;
    resetSelect(modelSelect, 'Select model');

    if (make === 'Other') {
      /* Model stays disabled when make is "Other" */
    } else {
      modelSelect.disabled = false;
      const models = (typeof VEHICLE_DATA !== 'undefined' && VEHICLE_DATA[make]) || [];
      models.forEach(model => {
        const opt = document.createElement('option');
        opt.value = model;
        opt.textContent = model;
        modelSelect.appendChild(opt);
      });
      const modelOther = document.createElement('option');
      modelOther.value = 'Other';
      modelOther.textContent = 'Other';
      modelSelect.appendChild(modelOther);
    }
    syncOtherField();
    clearFieldError(makeSelect);
  }
  makeSelect.addEventListener('change', handleMakeChange);
  makeSelect.addEventListener('input', handleMakeChange);

  /* ── Model change → sync "Other" field ── */
  function handleModelChange() {
    syncOtherField();
    clearFieldError(modelSelect);
  }
  modelSelect.addEventListener('change', handleModelChange);
  modelSelect.addEventListener('input', handleModelChange);
}

/* ── Quote form: validation + Web3Forms submission ───────────
   Required fields: name, phone, vehicle_year, vehicle_make,
   vehicle_model, vehicle_type.
   Submits via fetch (no redirect).                             */
const quoteForm = document.querySelector('.quote-form');

if (quoteForm) {
  const submitBtn = quoteForm.querySelector('.form-submit');

  /* Validation error messages keyed by field name */
  const ERROR_MESSAGES = {
    name:             'Please enter your name.',
    phone:            'Please enter your phone number.',
    vehicle_year:     'Please select a vehicle year.',
    vehicle_make:     'Please select a vehicle make.',
    vehicle_model:    'Please select a vehicle model.',
    package_interest: 'Please select a package.',
  };

  /* Client-side validation helper */
  function validateForm() {
    let valid = true;

    Object.keys(ERROR_MESSAGES).forEach(fieldName => {
      const input = quoteForm.querySelector(`[name="${fieldName}"]`);
      if (!input) return;
      const existing = input.parentElement.querySelector('.form-error');
      if (existing) existing.remove();

      /* Skip disabled fields (they'll be covered by "Other" text input) */
      if (input.disabled) return;

      if (!input.value || !input.value.trim()) {
        valid = false;
        input.setAttribute('aria-invalid', 'true');
        const error = document.createElement('span');
        error.className   = 'form-error';
        error.textContent = ERROR_MESSAGES[fieldName];
        input.insertAdjacentElement('afterend', error);
      } else {
        input.removeAttribute('aria-invalid');
      }
    });

    /* Validate "other vehicle" text input when visible */
    if (otherInput && otherInput.hasAttribute('required')) {
      const existing = otherInput.parentElement.querySelector('.form-error');
      if (existing) existing.remove();

      if (!otherInput.value.trim()) {
        valid = false;
        otherInput.setAttribute('aria-invalid', 'true');
        const error = document.createElement('span');
        error.className   = 'form-error';
        error.textContent = 'Please specify your vehicle.';
        otherInput.insertAdjacentElement('afterend', error);
      } else {
        otherInput.removeAttribute('aria-invalid');
      }
    }

    /* Validate Windows Needed - at least one checkbox must be selected */
    const windowsCheckboxes = quoteForm.querySelectorAll('input[name="windows_needed"]');
    const windowsFieldset = quoteForm.querySelector('.form-fieldset');
    const anyWindowsChecked = Array.from(windowsCheckboxes).some(cb => cb.checked);
    
    if (windowsFieldset) {
      const existing = windowsFieldset.querySelector('.form-error');
      if (existing) existing.remove();

      if (!anyWindowsChecked) {
        valid = false;
        const error = document.createElement('span');
        error.className   = 'form-error';
        error.textContent = 'Please select at least one window option.';
        windowsFieldset.appendChild(error);
      }
    }

    return valid;
  }

  /* Clear error state on input / change */
  quoteForm.querySelectorAll('.form-input').forEach(input => {
    const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventType, () => {
      input.removeAttribute('aria-invalid');
      const error = input.parentElement.querySelector('.form-error');
      if (error) error.remove();
    });
  });

  /* Clear Windows Needed error when any checkbox is clicked */
  quoteForm.querySelectorAll('input[name="windows_needed"]').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const windowsFieldset = quoteForm.querySelector('.form-fieldset');
      if (windowsFieldset) {
        const error = windowsFieldset.querySelector('.form-error');
        if (error) error.remove();
      }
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
        trackEvent('generate_lead', {
          lead_source:      'quote_form',
          package_interest: data.get('package_interest'),
        });
        quoteForm.reset();
        /* Reset vehicle dropdowns to initial state */
        if (makeSelect)  { resetSelect(makeSelect, 'Select make'); }
        if (modelSelect) { resetSelect(modelSelect, 'Select model'); }
        syncOtherField();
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

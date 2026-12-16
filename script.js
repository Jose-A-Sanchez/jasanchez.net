document.documentElement.classList.add('js');

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
// While the menu covers the page, keyboard and screen reader focus stay inside it
const behindMenu = document.querySelectorAll('main, footer');
const setMenu = (open) => {
  links.classList.toggle('open', open);
  behindMenu.forEach((el) => { el.inert = open; });
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
};
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', (e) => {
  if (e.target.closest('a') && links.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// Nav: clear over the hero, solid black once the page scrolls
const nav = document.querySelector('.nav');
const setScrolled = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
setScrolled();
window.addEventListener('scroll', setScrolled, { passive: true });

// Access diagram: trace the path once when it scrolls into view
const access = document.querySelector('.access');
if (access) {
  if ('IntersectionObserver' in window) {
    const drawOnce = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        access.classList.add('is-drawn');
        drawOnce.disconnect();
      }
    }, { threshold: 0.35 });
    drawOnce.observe(access);
  } else {
    access.classList.add('is-drawn');
  }
}

// Nav: the section on screen shows as the active link
const navLinks = [...document.querySelectorAll('.nav-center a[href^="#"]')];
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = byId.get(entry.target.id);
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  // The last section can be too short to reach the middle band: mark it once the page bottoms out
  const last = navLinks[navLinks.length - 1];
  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
      last.setAttribute('aria-current', 'true');
    }
  }, { passive: true });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

// Contact form: shown only once a Formspree ID is set in data-formspree-id (index.html).
// Until then visitors see the email, LinkedIn and resume links instead.
const form = document.querySelector('.form[data-formspree-id]');
const formId = form ? form.dataset.formspreeId.trim() : '';
if (form && formId) {
  form.action = `https://formspree.io/f/${encodeURIComponent(formId)}`;
  form.hidden = false;

  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;
  const messages = {
    name: 'Enter your name.',
    email: 'Enter your email address.',
    emailFormat: 'Enter an email address like name@company.com.',
    message: 'Write a short message.'
  };

  const fieldError = (input) => document.getElementById(`${input.id}-err`);
  const showError = (input, text) => {
    input.setAttribute('aria-invalid', 'true');
    fieldError(input).textContent = text;
  };
  const clearError = (input) => {
    input.removeAttribute('aria-invalid');
    const err = fieldError(input);
    if (err) err.textContent = '';
  };
  const validate = () => {
    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach((input) => {
      clearError(input);
      if (input.validity.valid) return;
      const text = input.validity.typeMismatch ? messages.emailFormat : messages[input.name];
      showError(input, text);
      firstInvalid = firstInvalid || input;
    });
    return firstInvalid;
  };
  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.validity.valid) clearError(e.target);
  });

  const setStatus = (text, withEmail) => {
    status.textContent = text;
    if (withEmail) {
      const a = document.createElement('a');
      a.href = 'mailto:hello@jasanchez.net';
      a.textContent = 'hello@jasanchez.net';
      status.append(' ', a, '.');
    }
  };
  const setSending = (sending) => {
    button.disabled = sending;
    form.setAttribute('aria-busy', String(sending));
    button.textContent = sending ? 'Sending…' : buttonLabel;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const firstInvalid = validate();
    if (firstInvalid) { firstInvalid.focus(); return; }
    setStatus('');
    setSending(true);
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. I'll get back to you within a day.");
    } catch {
      setStatus("Message didn't send. Check your connection, or email me at", true);
    } finally {
      setSending(false);
    }
  });
}

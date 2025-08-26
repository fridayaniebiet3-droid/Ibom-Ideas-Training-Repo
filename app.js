// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Close menu when a link is clicked (mobile UX)
  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Sticky header subtle shadow on scroll
const header = document.querySelector('.header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.style.boxShadow = y > 8 ? '0 6px 18px rgba(0,0,0,.25)' : 'none';
  lastY = y;
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Back-to-top button visibility
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
});

// Reveal-on-scroll animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Basic form validation + fake submit
const form = document.getElementById('quoteForm');
const success = document.getElementById('formSuccess');

function setError(el, hasError) {
  if (!el) return;
  el.classList.toggle('error', hasError);
  el.setAttribute('aria-invalid', String(hasError));
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const type = data.get('type')?.toString().trim();
    const details = data.get('details')?.toString().trim();

    // Simple checks
    let valid = true;
    setError(form.elements.name, !name);
    setError(form.elements.email, !email || !/^\S+@\S+\.\S+$/.test(email));
    setError(form.elements.type, !type);
    setError(form.elements.details, !details);

    if (!valid) {
      valid = !( !name || !email || !/^\S+@\S+\.\S+$/.test(email) || !type || !details );
    }

    if (!valid) return;

    // Simulate sending (replace with fetch to your backend or Formspree)
    form.querySelector('button[type="submit"]').disabled = true;
    form.querySelector('button[type="submit"]').textContent = 'Sending…';

    await new Promise(r => setTimeout(r, 900));

    form.reset();
    form.querySelector('button[type="submit"]').disabled = false;
    form.querySelector('button[type="submit"]').textContent = 'Send Request';

    success.hidden = false;
    success.focus();
    setTimeout(() => { success.hidden = true; }, 5000);
  });
}

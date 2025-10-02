// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
  navToggle.setAttribute('aria-expanded', !expanded);
  nav.classList.toggle('open');
  // toggle simple display for mobile
  if (nav.classList.contains('open')) {
    nav.style.display = 'block';
  } else {
    nav.style.display = '';
  }
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile nav after click
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        nav.style.display = '';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Simple form validation & success message
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = 'Please fill in all fields.';
    formMsg.style.color = '#b91c1c';
    return;
  }

  // fake "submit" for demo
  formMsg.textContent = 'Thanks — your message was sent!';
  formMsg.style.color = '#064e3b';
  form.reset();
});

// Auto update year in footer
document.getElementById('year').textContent = new Date().getFullYear();

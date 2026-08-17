/* ============================================================
   Vedant Solanki - Personal Portfolio Script
   Theme toggle, mobile menu, typed effect, scroll reveal & more
   ============================================================ */

'use strict';

/* ---------- Theme toggle (persisted) ---------- */
const themeToggle = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('vs-theme');

if (storedTheme) {
  document.documentElement.setAttribute('data-theme', storedTheme);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('vs-theme', next);
});

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('active', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('active');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Header shadow on scroll ---------- */
const header = document.getElementById('header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('show', window.scrollY > 600);
}

/* ---------- Back to top ---------- */
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Typed text effect ---------- */
const typedEl = document.getElementById('typed');
const roles = ['Python Enthusiast', 'AI Enthusiast', 'Web Developer'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = roles[roleIndex];
  const current = word.substring(0, charIndex);
  typedEl.textContent = current;

  let delay = deleting ? 45 : 90;

  if (!deleting && charIndex === word.length) {
    delay = 2000;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  } else {
    charIndex += deleting ? -1 : 1;
  }

  setTimeout(typeLoop, delay);
}

if (typedEl) typeLoop();

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ---------- Active nav link (scrollspy) ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinkEls.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => spy.observe(section));

/* ---------- Contact form ---------- */
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

function setNote(message, isError = false) {
  formNote.textContent = message;
  formNote.classList.toggle('error', isError);
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  document.querySelectorAll('.form-field input, .form-field textarea').forEach(el => {
    el.classList.toggle('error', !el.value.trim());
  });
  document.getElementById('contactEmail').classList.toggle('error', !emailValid);

  if (!name || !email || !subject || !message) {
    setNote('Please fill in all the fields.', true);
    return;
  }
  if (!emailValid) {
    setNote('Please enter a valid email address.', true);
    return;
  }

  const mailBody = `Hi Vedant,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ARegards,%0D%0A${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
  window.location.href = `mailto:solankivedant760@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailBody}`;

  setNote('Opening your email app... Thank you for reaching out!');
  form.reset();
  setTimeout(() => setNote(''), 6000);
});

/* ---------- Footer year ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
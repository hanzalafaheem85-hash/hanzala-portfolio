/* Hanzala Faheem portfolio: vanilla JavaScript, no dependencies. */
(() => {
  'use strict';

  /* ---- Mobile navigation ---- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---- Profile photo fallback: show initials if the profile image is unavailable ---- */
  const photo = document.getElementById('photo');
  const frame = photo.closest('.photo');
  const checkPhoto = () => { if (photo.complete && photo.naturalWidth === 0) frame.classList.add('no-img'); };
  photo.addEventListener('error', () => frame.classList.add('no-img'));
  if (photo.complete) checkPhoto();

  /* ---- Scroll reveal and active nav link ---- */
  const sections = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); } });
    }, { threshold: 0.12 });
    sections.forEach((s) => reveal.observe(s));

    const links = [...menu.querySelectorAll('a[href^="#"]')];
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
  } else {
    sections.forEach((s) => s.classList.add('in'));
  }

  /* ---- Contact form: opens the visitor's email app (no backend, nothing is sent here) ---- */
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  const TO = 'hanzalafaheem85@gmail.com';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();

    let valid = true;
    form.querySelectorAll('input,textarea').forEach((f) => {
      const ok = f.value.trim() !== '' && f.checkValidity();
      f.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    msg.classList.toggle('error', !valid);
    if (!valid) { msg.textContent = 'Please fill in your name, a valid email address and a message.'; return; }

    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
    window.location.href = 'mailto:' + TO + '?subject=' + subject + '&body=' + body;
    msg.textContent = 'Your email app should open with the message ready. Press send there to deliver it.';
  });

  /* ---- Footer year ---- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();

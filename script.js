/* Hanzala Faheem portfolio: coordinated cinematic motion system. */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  const gsap = window.gsap;
  const sections = [...document.querySelectorAll('.reveal')];
  const preloader = document.querySelector('.preloader');

  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const nav = document.querySelector('.nav');
  const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  const photo = document.getElementById('photo');
  const frame = photo.closest('.photo');
  const checkPhoto = () => {
    if (photo.complete && photo.naturalWidth === 0) frame.classList.add('no-img');
  };
  photo.addEventListener('error', () => frame.classList.add('no-img'));
  if (photo.complete) checkPhoto();

  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => spy.observe(section));
  }

  const initFallbackReveal = () => {
    if ('IntersectionObserver' in window) {
      const reveal = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          reveal.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      sections.forEach((section) => reveal.observe(section));
    } else {
      sections.forEach((section) => section.classList.add('in'));
    }
  };

  const splitHeading = () => {
    const heading = document.querySelector('.hero h1');
    const text = heading.textContent.trim();
    heading.setAttribute('aria-label', text);
    heading.textContent = '';
    const fragment = document.createDocumentFragment();
    [...text].forEach((character) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = character;
      span.setAttribute('aria-hidden', 'true');
      fragment.appendChild(span);
    });
    heading.appendChild(fragment);
  };

  const initGsapMotion = () => {
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.config({ autoSleep: 60 });
    window.ScrollTrigger.config({ limitCallbacks: true });
    splitHeading();

    const chars = [...document.querySelectorAll('.hero h1 .char')];
    gsap.set(['.hero .status', '.hero .role', '.hero .lead', '.hero .actions'], {
      opacity: 0,
      y: 38,
      filter: 'blur(7px)'
    });
    gsap.set(chars, {
      opacity: 0,
      yPercent: 125,
      z: -180,
      rotationX: -94,
      rotationY: 8,
      transformOrigin: '50% 100%'
    });
    gsap.set('.hero-visual', {
      opacity: 0,
      y: 55,
      z: -120,
      rotationX: 10,
      transformPerspective: 1100
    });

    sections.forEach((section) => {
      const heading = section.querySelector('h2');
      const prose = [...section.querySelectorAll('.prose p')];
      const cards = [...section.querySelectorAll('.card')];
      const timelineItems = [...section.querySelectorAll('.timeline li')];
      const contactItems = [...section.querySelectorAll('.contact-list li')];
      const socialBlock = section.querySelector('.social-block');
      const skillItems = [...section.querySelectorAll('.chips li')];
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true
        }
      });

      gsap.set(section, {
        opacity: 0,
        y: 52,
        scale: 0.985,
        transformPerspective: 1100
      });
      timeline.to(section, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'power4.out'
      });

      if (heading) {
        timeline.fromTo(heading,
          { opacity: 0, y: 58, filter: 'blur(9px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power4.out' },
          '-=.48'
        );
      }
      if (prose.length) {
        timeline.fromTo(prose,
          { opacity: 0, y: 38, filter: 'blur(5px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.82,
            stagger: 0.14,
            ease: 'power3.out'
          },
          '-=.52'
        );
      }
      if (cards.length) {
        timeline.fromTo(cards,
          { opacity: 0, y: 72, z: -110, scale: 0.94, rotationX: 12 },
          {
            opacity: 1,
            y: 0,
            z: 0,
            scale: 1,
            rotationX: 0,
            duration: 1.05,
            stagger: 0.15,
            ease: 'back.out(1.35)'
          },
          '-=.58'
        );
      }
      if (timelineItems.length) {
        timeline.fromTo(timelineItems,
          { opacity: 0, x: -68, rotationY: -10 },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.88,
            stagger: 0.16,
            ease: 'power4.out'
          },
          '-=.62'
        );
      }
      if (contactItems.length) {
        timeline.fromTo(contactItems,
          { opacity: 0, x: -42, filter: 'blur(4px)' },
          {
            opacity: 1,
            x: 0,
            filter: 'blur(0px)',
            duration: 0.72,
            stagger: 0.11,
            ease: 'power3.out'
          },
          '-=.5'
        );
      }
      if (skillItems.length) {
        timeline.fromTo(skillItems,
          { opacity: 0, y: 24, scale: 0.88 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            stagger: 0.055,
            ease: 'back.out(1.6)'
          },
          '-=.46'
        );
      }
      if (socialBlock) {
        timeline.fromTo(socialBlock,
          { opacity: 0, y: 36, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.82, ease: 'power3.out' },
          '-=.44'
        );
      }

      const wrap = section.querySelector('.wrap');
      if (wrap && !window.matchMedia('(max-width: 720px)').matches) {
        gsap.to(wrap, {
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      }
    });

    gsap.to('.hero .glow', {
      yPercent: 46,
      xPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2
      }
    });
    gsap.to('.hero-visual', {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2
      }
    });

    window.addEventListener('load', () => {
      window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
    });
  };

  const playHeroEntrance = () => {
    if (!hasGsap || reducedMotion) return;
    const chars = [...document.querySelectorAll('.hero h1 .char')];
    const timeline = gsap.timeline({
      defaults: { ease: 'power4.out' }
    });
    timeline
      .to('.hero .status', {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.72
      }, 0)
      .to(chars, {
        opacity: 1,
        yPercent: 0,
        z: 0,
        rotationX: 0,
        rotationY: 0,
        duration: 1.08,
        stagger: 0.032,
        ease: 'back.out(1.35)'
      }, 0.11)
      .to('.hero .role', {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.78
      }, '-=.48')
      .to('.hero .lead', {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.86
      }, '-=.48')
      .to('.hero .actions', {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.82
      }, '-=.52')
      .to('.hero-visual', {
        opacity: 1,
        y: 0,
        z: 0,
        rotationX: 0,
        duration: 1.18,
        ease: 'back.out(1.25)'
      }, '-=.82');
  };

  const initPreloader = () => {
    if (!preloader) return;
    if (reducedMotion) {
      preloader.remove();
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (hasGsap) {
        gsap.to(preloader, {
          opacity: 0,
          scale: 1.03,
          duration: 0.52,
          ease: 'power3.inOut',
          onComplete: () => {
            preloader.remove();
            playHeroEntrance();
          }
        });
      } else {
        preloader.classList.add('done');
        window.setTimeout(() => preloader.remove(), 500);
      }
    };

    window.addEventListener('load', () => window.setTimeout(finish, 180), { once: true });
    window.setTimeout(finish, 1700);
  };

  const initAtmosphere = () => {
    const atmosphere = document.createElement('div');
    atmosphere.className = 'motion-atmosphere';
    atmosphere.setAttribute('aria-hidden', 'true');
    const fragment = document.createDocumentFragment();
    const mobile = window.matchMedia('(max-width: 720px)').matches;
    const particleCount = mobile ? 6 : 12;
    const symbolCount = mobile ? 3 : 6;

    for (let i = 0; i < particleCount; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'motion-particle';
      particle.style.setProperty('--x', `${Math.random() * 100}%`);
      particle.style.setProperty('--y', `${Math.random() * 100}%`);
      particle.style.setProperty('--size', `${2 + Math.random() * 3}px`);
      particle.style.setProperty('--opacity', `${0.16 + Math.random() * 0.3}`);
      particle.style.setProperty('--duration', `${11 + Math.random() * 10}s`);
      particle.style.setProperty('--delay', `${-Math.random() * 12}s`);
      particle.style.setProperty('--drift-x', `${-42 + Math.random() * 84}px`);
      particle.style.setProperty('--drift-y', `${-58 + Math.random() * 116}px`);
      fragment.appendChild(particle);
    }

    const symbols = ['<>', '{}', '//', '01', '=>', '[]', '()', '&&'];
    for (let i = 0; i < symbolCount; i += 1) {
      const symbol = document.createElement('span');
      symbol.className = 'motion-symbol';
      symbol.textContent = symbols[i % symbols.length];
      symbol.style.setProperty('--x', `${5 + Math.random() * 90}%`);
      symbol.style.setProperty('--y', `${8 + Math.random() * 82}%`);
      symbol.style.setProperty('--duration', `${12 + Math.random() * 9}s`);
      symbol.style.setProperty('--delay', `${-Math.random() * 12}s`);
      fragment.appendChild(symbol);
    }

    for (let i = 0; i < 3; i += 1) {
      const orb = document.createElement('span');
      orb.className = 'motion-orb';
      orb.style.setProperty('--orb-x', `${12 + i * 34}%`);
      orb.style.setProperty('--orb-y', `${14 + i * 24}%`);
      orb.style.setProperty('--orb-delay', `${-i * 5}s`);
      fragment.appendChild(orb);
    }

    atmosphere.appendChild(fragment);
    document.body.appendChild(atmosphere);
  };

  const initPointerMotion = () => {
    const hero = document.querySelector('.hero');
    const heroGrid = document.querySelector('.hero-grid');
    const beamFragment = document.createDocumentFragment();
    [
      { left: '18%', width: '18%', angle: '-18deg', duration: '13s', delay: '-3s' },
      { left: '58%', width: '12%', angle: '16deg', duration: '16s', delay: '-8s' },
      { left: '82%', width: '9%', angle: '-8deg', duration: '19s', delay: '-11s' }
    ].forEach((beamData) => {
      const beam = document.createElement('span');
      beam.className = 'hero-beam';
      beam.setAttribute('aria-hidden', 'true');
      beam.style.setProperty('--beam-left', beamData.left);
      beam.style.setProperty('--beam-width', beamData.width);
      beam.style.setProperty('--beam-angle', beamData.angle);
      beam.style.setProperty('--beam-duration', beamData.duration);
      beam.style.setProperty('--beam-delay', beamData.delay);
      beamFragment.appendChild(beam);
    });
    hero.appendChild(beamFragment);

    const light = document.createElement('div');
    light.className = 'hero-cursor-light';
    light.setAttribute('aria-hidden', 'true');
    hero.appendChild(light);

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (finePointer) {
      const quickLightX = gsap.quickTo(light, 'left', { duration: 0.28, ease: 'power3.out' });
      const quickLightY = gsap.quickTo(light, 'top', { duration: 0.28, ease: 'power3.out' });
      const quickGridX = gsap.quickTo(heroGrid, 'x', { duration: 0.72, ease: 'power3.out' });
      const quickGridY = gsap.quickTo(heroGrid, 'y', { duration: 0.72, ease: 'power3.out' });
      const quickGlowX = gsap.quickTo('.hero .glow', 'x', { duration: 1, ease: 'power3.out' });
      const quickGlowY = gsap.quickTo('.hero .glow', 'y', { duration: 1, ease: 'power3.out' });

      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
        const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
        quickLightX(event.clientX - rect.left);
        quickLightY(event.clientY - rect.top);
        quickGridX(normalizedX * 8);
        quickGridY(normalizedY * 6);
        quickGlowX(normalizedX * 26);
        quickGlowY(normalizedY * 18);
      });
      hero.addEventListener('pointerleave', () => {
        quickLightX('50%');
        quickLightY('50%');
        quickGridX(0);
        quickGridY(0);
        quickGlowX(0);
        quickGlowY(0);
      });
    }

    const photoFrame = document.querySelector('.photo');
    gsap.set(photoFrame, { transformPerspective: 900, transformOrigin: '50% 50%' });
    gsap.to(photoFrame, {
      y: -8,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    const quickRotateX = gsap.quickTo(photoFrame, 'rotationX', {
      duration: 0.52,
      ease: 'back.out(1.35)'
    });
    const quickRotateY = gsap.quickTo(photoFrame, 'rotationY', {
      duration: 0.52,
      ease: 'back.out(1.35)'
    });
    const quickZ = gsap.quickTo(photoFrame, 'z', {
      duration: 0.52,
      ease: 'back.out(1.35)'
    });

    photoFrame.addEventListener('pointermove', (event) => {
      const rect = photoFrame.getBoundingClientRect();
      const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
      const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
      quickRotateX(-normalizedY * 11);
      quickRotateY(normalizedX * 14);
      quickZ(18);
    });
    photoFrame.addEventListener('pointerleave', () => {
      quickRotateX(0);
      quickRotateY(0);
      quickZ(0);
    });
  };

  const initInteractiveMotion = () => {
    document.querySelectorAll('.project').forEach((card) => {
      gsap.set(card, {
        transformPerspective: 1100,
        transformOrigin: '50% 50%',
        transformStyle: 'preserve-3d'
      });
      const quickX = gsap.quickTo(card, 'rotationX', { duration: 0.42, ease: 'back.out(1.25)' });
      const quickY = gsap.quickTo(card, 'rotationY', { duration: 0.42, ease: 'back.out(1.25)' });
      const quickLift = gsap.quickTo(card, 'y', { duration: 0.48, ease: 'back.out(1.35)' });
      const quickScaleX = gsap.quickTo(card, 'scaleX', { duration: 0.48, ease: 'back.out(1.35)' });
      const quickScaleY = gsap.quickTo(card, 'scaleY', { duration: 0.48, ease: 'back.out(1.35)' });
      const content = [...card.children];
      const contentMotion = content.map((element, index) => ({
        element,
        x: gsap.quickTo(element, 'x', { duration: 0.42, ease: 'power3.out' }),
        y: gsap.quickTo(element, 'y', { duration: 0.42, ease: 'power3.out' }),
        depth: index + 1
      }));

      card.addEventListener('pointerenter', () => {
        quickLift(-14);
        quickScaleX(1.025);
        quickScaleY(1.025);
        gsap.to(card, {
          boxShadow: '0 34px 85px rgba(0,0,0,.46),0 0 42px rgba(45,123,255,.2)',
          duration: 0.48,
          ease: 'power3.out'
        });
      });
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
        const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
        quickX(-normalizedY * 13);
        quickY(normalizedX * 16);
        card.style.setProperty('--cursor-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--cursor-y', `${event.clientY - rect.top}px`);
        contentMotion.forEach(({ x, y, depth }) => {
          x(normalizedX * depth * 1.25);
          y(normalizedY * depth * 1.25);
        });
      });
      card.addEventListener('pointerleave', () => {
        quickX(0);
        quickY(0);
        quickLift(0);
        quickScaleX(1);
        quickScaleY(1);
        contentMotion.forEach(({ x, y }) => {
          x(0);
          y(0);
        });
        gsap.to(card, {
          boxShadow: '0 10px 30px rgba(0,0,0,.18)',
          duration: 0.58,
          ease: 'power3.out'
        });
      });
    });

    document.querySelectorAll('.btn,.project-github,.social-link,.footer-social a').forEach((element) => {
      const quickX = gsap.quickTo(element, 'x', { duration: 0.38, ease: 'back.out(1.35)' });
      const quickY = gsap.quickTo(element, 'y', { duration: 0.38, ease: 'back.out(1.35)' });
      const lift = element.classList.contains('social-link') || element.closest('.footer-social') ? -4 : -3;

      element.addEventListener('pointerenter', () => quickY(lift));
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        quickX((event.clientX - rect.left - rect.width / 2) * 0.18);
        quickY((event.clientY - rect.top - rect.height / 2) * 0.18 + lift);
      });
      element.addEventListener('pointerleave', () => {
        quickX(0);
        quickY(0);
      });
      element.addEventListener('click', () => {
        gsap.fromTo(element,
          { scale: 0.92 },
          { scale: 1, duration: 0.42, ease: 'back.out(2)' }
        );
      });
    });
  };

  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  const TO = 'hanzalafaheem85@gmail.com';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    let valid = true;
    form.querySelectorAll('input,textarea').forEach((field) => {
      const ok = field.value.trim() !== '' && field.checkValidity();
      field.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    msg.classList.toggle('error', !valid);
    if (!valid) {
      msg.textContent = 'Please fill in your name, a valid email address and a message.';
      return;
    }

    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
    window.location.href = 'mailto:' + TO + '?subject=' + subject + '&body=' + body;
    msg.textContent = 'Your email app should open with the message ready. Press send there to deliver it.';
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  if (!reducedMotion) {
    document.documentElement.classList.add('motion-ready');
    initAtmosphere();
    if (hasGsap) {
      initGsapMotion();
      initPointerMotion();
      initInteractiveMotion();
    } else {
      initFallbackReveal();
    }
  } else {
    initFallbackReveal();
  }
  initPreloader();
})();

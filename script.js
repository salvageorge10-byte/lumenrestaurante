(() => {
  'use strict';

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('siteNav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const toggleMenu = (open) => {
    const isOpen = open ?? !burger.classList.contains('active');
    burger.classList.toggle('active', isOpen);
    mobileMenu.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealAll = () => revealEls.forEach(el => el.classList.add('in-view'));
  try {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(el => io.observe(el));
      // Safety net: if the observer never fires (unexpected error, odd embed
      // context), don't leave content permanently invisible.
      setTimeout(revealAll, 4000);
    } else {
      revealAll();
    }
  } catch (err) {
    revealAll();
  }

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.querySelector('.cursor-glow');
  if (glow && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.opacity = '1';
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });
    window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  }

  /* ---------- Menu category switcher (one category visible at a time) ---------- */
  const carteLinks = document.querySelectorAll('.carte-nav-link');
  const carteCategories = document.querySelectorAll('.carte-category');
  carteLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      carteLinks.forEach(l => l.classList.remove('active'));
      carteCategories.forEach(cat => cat.classList.remove('active'));
      link.classList.add('active');
      const target = document.getElementById(targetId);
      if (target) target.classList.add('active');
    });
  });

  /* ---------- Reservation form ---------- */
  const form = document.getElementById('reservaForm');
  const success = document.getElementById('formSuccess');
  const dateInput = document.getElementById('r-fecha');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 6000);
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.style.maxHeight = isOpen ? '0px' : `${answer.scrollHeight}px`;
    });
  });

  /* ---------- Club LUMEN newsletter ---------- */
  const clubForm = document.getElementById('clubForm');
  const clubSuccess = document.getElementById('clubSuccess');
  if (clubForm) {
    clubForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!clubForm.checkValidity()) {
        clubForm.reportValidity();
        return;
      }
      clubSuccess.classList.add('show');
      clubForm.reset();
      setTimeout(() => clubSuccess.classList.remove('show'), 6000);
    });
  }

  /* ---------- Smooth-scroll offset for fixed nav ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

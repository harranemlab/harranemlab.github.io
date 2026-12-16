(() => {
  'use strict';

  // Keep all links visible when scripting is unavailable.
  const menu = document.querySelector('#site-menu');
  const toggle = document.querySelector('[data-menu]');
  const header = toggle.closest('header');
  const compact = window.matchMedia('(max-width: 960px)');
  function showMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !toggle.contains(event.target)) showMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  compact.addEventListener('change', () => showMenu(false));
  toggle.hidden = false;
  header.classList.add('enhanced');

  // On the homepage, highlight the section beneath the sticky navigation.
  const sections = [...menu.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);

  if (sections.length) {
    let pending = false;
    function updateSection() {
      pending = false;
      const y = 90 + Math.min(innerHeight * 0.12, 100);
      let current = sections[0];
      for (const item of sections) {
        if (item.section.getBoundingClientRect().top <= y) current = item;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) {
        current = sections[sections.length - 1];
      }
      for (const item of sections) {
        if (item === current) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      }
    }
    function scheduleUpdate() {
      if (!pending) requestAnimationFrame(updateSection);
      pending = true;
    }
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    updateSection();
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();

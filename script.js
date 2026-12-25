/* Progressive enhancement; project text and case studies remain available with JavaScript disabled. */
(() => {
  'use strict';
  document.documentElement.classList.add('js-enabled');

  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('#nav-links');
  const menuLabel = menuButton?.querySelector('.menu-label');
  const closeMenu = (focus = false) => {
    if (!menuButton || !navLinks) return;
    menuButton.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('menu-open');
    if (menuLabel) menuLabel.textContent = 'Menu';
    if (focus) menuButton.focus();
  };
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      navLinks.classList.toggle('menu-open', open);
      if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
    });
    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
    });
    document.addEventListener('pointerdown', (event) => {
      if (!menuButton.contains(event.target) && !navLinks.contains(event.target)) closeMenu();
    });
    const mobileMedia = window.matchMedia('(max-width: 760px)');
    if (mobileMedia.addEventListener) mobileMedia.addEventListener('change', () => closeMenu());
  }

  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.project-card[data-categories]'));
  const filterCount = document.querySelector('#filter-count');
  const selectFilter = (filter) => {
    const chosen = filters.find((button) => button.dataset.filter === filter);
    if (!chosen) return;
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button === chosen)));
    let visible = 0;
    cards.forEach((card) => {
      const matches = filter === 'all' || (card.dataset.categories || '').split(/\s+/).includes(filter);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    if (filterCount) filterCount.textContent = 'Showing ' + visible + (visible === 1 ? ' project' : ' projects');
  };
  filters.forEach((button) => button.addEventListener('click', () => selectFilter(button.dataset.filter)));

  const modelData = {
    linear: { co: '0.3235', nox: '0.2449', note: 'Sensor-only baseline • nine current measurements' },
    xgb: { co: '0.4808', nox: '0.3391', note: 'Sensor-only model • nine current measurements and derived features' },
    history: { co: '0.7071', nox: '0.8884', note: 'Monitoring model • current measurements plus 24 earlier sensor and measured-emission records' }
  };
  const modelButtons = Array.from(document.querySelectorAll('[data-model]'));
  const coR2 = document.querySelector('#co-r2');
  const noxR2 = document.querySelector('#nox-r2');
  const modelNote = document.querySelector('#model-note');
  if (coR2 && noxR2 && modelNote) {
    modelButtons.forEach((button) => button.addEventListener('click', () => {
      const model = modelData[button.dataset.model];
      if (!model) return;
      modelButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      coR2.textContent = model.co;
      noxR2.textContent = model.nox;
      modelNote.textContent = model.note;
    }));
  }

  const mistVisual = document.querySelector('.mist-visual');
  const mistState = document.querySelector('#mist-state');
  const alarmState = document.querySelector('#alarm-state');
  const mistButtons = Array.from(document.querySelectorAll('[data-mist]'));
  if (mistVisual && mistState && alarmState) {
    mistButtons.forEach((button) => button.addEventListener('click', () => {
      const detected = button.dataset.mist === 'detected';
      mistButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      mistVisual.classList.toggle('is-detected', detected);
      mistState.textContent = detected ? 'DETECTED' : 'CLEAR';
      alarmState.textContent = detected ? 'ALARM ON' : 'ALARM OFF';
    }));
  }

  const revealHashTarget = () => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    let id;
    try { id = decodeURIComponent(hash); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    const parentCard = target.closest('.project-card');
    if (parentCard?.hidden) selectFilter('all');
    if (target.matches('details.case')) target.open = true;
  };
  window.addEventListener('hashchange', revealHashTarget);
  revealHashTarget();
})();
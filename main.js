/**
 * Main Router, PWA Registration & Accessible Mobile Menu
 */

import { renderHome } from './pages/home.js';
import { renderGames } from './pages/games.js';
import { renderAbout } from './pages/about.js';
import { renderStudio } from './pages/studio.js';
import { renderNotFound } from './pages/not-found.js';

const app = document.getElementById('app');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
const mobileMq = window.matchMedia('(max-width: 768px)');

const routes = {
  '/': renderHome,
  '/games': renderGames,
  '/about': renderAbout,
  '/studio': renderStudio,
};

let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById('pwa-install-btn');
  if (btn) btn.hidden = false;
});

window.__athariqBindInstallButton = (btn) => {
  if (!btn) return;
  if (deferredInstallPrompt) btn.hidden = false;
  btn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    btn.hidden = true;
  });
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  });
}

function getCurrentRoute() {
  return window.location.pathname;
}

function syncNavFocusability() {
  if (!navMenu) return;
  const isOpen = document.body.classList.contains('nav-open');
  const hideFromFocus = mobileMq.matches && !isOpen;
  if ('inert' in navMenu) {
    navMenu.inert = hideFromFocus;
  }
  navMenu.setAttribute('aria-hidden', String(hideFromFocus));
}

function closeNav() {
  document.body.classList.remove('nav-open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  syncNavFocusability();
}

function renderPage() {
  const route = getCurrentRoute();
  const renderFunction = routes[route];

  document.body.classList.remove('theme-studio');
  closeNav();

  app.innerHTML = '';
  if (renderFunction) {
    renderFunction(app);
  } else {
    renderNotFound(app);
  }
  updateActiveNavLink(route);
  window.scrollTo(0, 0);
}

function updateActiveNavLink(route) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === route);
  });
}

function handleNavigation(e) {
  const link = e.target.closest('[data-link]');
  if (!link) return;

  e.preventDefault();
  const href = link.getAttribute('href');
  window.history.pushState({}, '', href);
  renderPage();
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(open));
    syncNavFocusability();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  mobileMq.addEventListener('change', syncNavFocusability);
}

document.addEventListener('click', handleNavigation);
window.addEventListener('popstate', renderPage);

syncNavFocusability();
renderPage();

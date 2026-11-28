// Stateside Numbers' wiring: a small hash router. data.js holds the
// figures, charts.js draws them, views.js writes each page; this file
// only decides which page the current hash asks for, renders it into
// the shell, and marks the matching nav link. Nothing is fetched: a
// route change is a re-render from the files already loaded.

import { economyView, overviewView, peopleView, societyView } from './views.js';

const PAGES = {
  overview: { view: overviewView, title: 'Stateside Numbers \u2014 the United States in figures' },
  economy: { view: economyView, title: 'Economy \u2014 Stateside Numbers' },
  people: { view: peopleView, title: 'People \u2014 Stateside Numbers' },
  society: { view: societyView, title: 'Society \u2014 Stateside Numbers' },
};

const viewRoot = document.getElementById('view');

function routeFromHash() {
  const name = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return Object.prototype.hasOwnProperty.call(PAGES, name) ? name : 'overview';
}

function markActiveNav(route) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const target = link.getAttribute('href').replace(/^#\/?/, '') || 'overview';
    link.classList.toggle('is-active', target === route);
  });
}

function render() {
  const route = routeFromHash();
  const page = PAGES[route];
  document.title = page.title;
  viewRoot.innerHTML = page.view();
  markActiveNav(route);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

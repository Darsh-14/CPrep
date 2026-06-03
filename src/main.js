import { onRoute, navigate } from './utils/router.js';
import { getLang, setLang, t } from './utils/i18n.js';
import { renderHeader } from './components/Header.js';
import { renderMobileNav, renderSidebar } from './components/Sidebar.js';
import { renderDashboard } from './components/Dashboard.js';
import { renderMockTest } from './components/MockTest.js';
import { renderSummaries } from './components/Summaries.js';
import { renderMindMaps } from './components/MindMaps.js';
import { renderMnemonics } from './components/Mnemonics.js';
import { renderExamInfo } from './components/ExamInfo.js';
import { renderBooks } from './components/Books.js';
import { renderPYQ } from './components/PYQ.js';

let currentCleanup = null;

function initApp() {
  document.body.setAttribute('data-lang', getLang());
  renderHeader(document.getElementById('app-header'));
  renderSidebar(document.getElementById('app-sidebar'));
  renderMobileNav(document.getElementById('mobile-bottom-nav'));

  const overlay = document.createElement('div');
  overlay.className = 'mobile-overlay';
  overlay.id = 'mobile-overlay';
  overlay.addEventListener('click', () => {
    document.getElementById('app-sidebar').classList.remove('open');
    overlay.classList.remove('active');
  });
  document.body.appendChild(overlay);

  onRoute((hash) => {
    if (currentCleanup) { currentCleanup(); currentCleanup = null; }
    document.body.classList.remove('pdf-open');
    const main = document.getElementById('app-main');
    main.innerHTML = '';
    main.className = 'page-transition';

    const sidebar = document.getElementById('app-sidebar');
    sidebar.classList.remove('open');
    document.getElementById('mobile-overlay').classList.remove('active');

    updateActiveNav(hash);

    switch (hash) {
      case '/mock-test':
        currentCleanup = renderMockTest(main);
        break;
      case '/summaries':
        renderSummaries(main);
        break;
      case '/mindmaps':
        renderMindMaps(main);
        break;
      case '/mnemonics':
        renderMnemonics(main);
        break;
      case '/exam-info':
        renderExamInfo(main);
        break;
      case '/books':
        renderBooks(main);
        break;
      case '/pyq':
        renderPYQ(main);
        break;
      case '/dashboard':
      default:
        renderDashboard(main);
        break;
    }
  });
}

function updateActiveNav(hash) {
  document.querySelectorAll('.nav-item, .bottom-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.route === hash);
  });
}

export function refreshApp() {
  if (currentCleanup) { currentCleanup(); currentCleanup = null; }
  document.body.classList.remove('pdf-open');
  renderHeader(document.getElementById('app-header'));
  renderSidebar(document.getElementById('app-sidebar'));
  renderMobileNav(document.getElementById('mobile-bottom-nav'));
  const hash = window.location.hash.slice(1) || '/dashboard';
  const main = document.getElementById('app-main');
  main.innerHTML = '';
  updateActiveNav(hash);
  switch (hash) {
    case '/mock-test': currentCleanup = renderMockTest(main); break;
    case '/summaries': renderSummaries(main); break;
    case '/mindmaps': renderMindMaps(main); break;
    case '/mnemonics': renderMnemonics(main); break;
    case '/exam-info': renderExamInfo(main); break;
    case '/books': renderBooks(main); break;
    default: renderDashboard(main); break;
  }
}

window.switchLanguage = function() {
  const newLang = getLang() === 'en' ? 'hi' : 'en';
  setLang(newLang);
  refreshApp();
};

window.navigateTo = function(route) {
  navigate(route);
};

document.addEventListener('DOMContentLoaded', initApp);

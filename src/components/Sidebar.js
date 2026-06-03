import { t } from '../utils/i18n.js';

export function renderSidebar(container) {
  container.innerHTML = `
    <div class="sidebar-inner">
      <div class="sidebar-section">
        <div class="sidebar-label">${t('nav.prepare')}</div>
        <nav class="sidebar-nav">
          <a class="nav-item" data-route="/dashboard" onclick="navigateTo('/dashboard')">
            <span class="nav-icon">📊</span> ${t('nav.dashboard')}
          </a>
          <a class="nav-item" data-route="/mock-test" onclick="navigateTo('/mock-test')">
            <span class="nav-icon">📝</span> ${t('nav.mock_test')}
          </a>
        </nav>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-label">${t('nav.learn')}</div>
        <nav class="sidebar-nav">
          <a class="nav-item" data-route="/summaries" onclick="navigateTo('/summaries')">
            <span class="nav-icon">📖</span> ${t('nav.summaries')}
          </a>
          <a class="nav-item" data-route="/mindmaps" onclick="navigateTo('/mindmaps')">
            <span class="nav-icon">🧠</span> ${t('nav.mindmaps')}
          </a>
          <a class="nav-item" data-route="/mnemonics" onclick="navigateTo('/mnemonics')">
            <span class="nav-icon">💡</span> ${t('nav.mnemonics')}
          </a>
        </nav>
      </div>
      <div class="sidebar-section">
        <div class="sidebar-label">${t('nav.info')}</div>
        <nav class="sidebar-nav">
          <a class="nav-item" data-route="/exam-info" onclick="navigateTo('/exam-info')">
            <span class="nav-icon">ℹ️</span> ${t('nav.exam_info')}
          </a>
          <a class="nav-item" data-route="/books" onclick="navigateTo('/books')">
            <span class="nav-icon">📚</span> ${t('nav.books')}
          </a>
          <a class="nav-item" data-route="/pyq" onclick="navigateTo('/pyq')">
            <span class="nav-icon">📝</span> ${t('nav.pyq')}
          </a>
        </nav>
      </div>
      <div class="nav-footer">
        <p class="nav-footer-text">CPrep v1.0 — CTET Paper 2</p>
      </div>
    </div>
  `;
}

export function renderMobileNav(container) {
  container.innerHTML = `
    <a class="bottom-nav-item" data-route="/dashboard" onclick="navigateTo('/dashboard')" aria-label="${t('nav.dashboard')}">
      <span class="bottom-nav-icon">ðŸ“Š</span>
      <span>Home</span>
    </a>
    <a class="bottom-nav-item" data-route="/mock-test" onclick="navigateTo('/mock-test')" aria-label="${t('nav.mock_test')}">
      <span class="bottom-nav-icon">ðŸ“</span>
      <span>Test</span>
    </a>
    <a class="bottom-nav-item" data-route="/summaries" onclick="navigateTo('/summaries')" aria-label="${t('nav.summaries')}">
      <span class="bottom-nav-icon">ðŸ“–</span>
      <span>Notes</span>
    </a>
    <a class="bottom-nav-item" data-route="/books" onclick="navigateTo('/books')" aria-label="${t('nav.books')}">
      <span class="bottom-nav-icon">ðŸ“š</span>
      <span>Books</span>
    </a>
    <a class="bottom-nav-item" data-route="/pyq" onclick="navigateTo('/pyq')" aria-label="${t('nav.pyq')}">
      <span class="bottom-nav-icon">ðŸ“</span>
      <span>PYQ</span>
    </a>
  `;
}

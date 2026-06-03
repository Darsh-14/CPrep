import { t, tBilingual, getLang } from '../utils/i18n.js';
import pyqData from '../data/pyq.json';
import { renderPdfModal, setupPdfViewer } from '../utils/pdfViewer.js';

export function renderPYQ(container) {
  const title = getLang() === 'hi' ? 'पिछले वर्षों के प्रश्न पत्र (PYQ)' : 'Previous Year Questions (PYQ)';
  const subtitle = getLang() === 'hi'
    ? 'CTET पेपर 2 के पिछले वर्षों के वास्तविक प्रश्न पत्र। तैयारी का सबसे सटीक तरीका।'
    : 'Real previous year question papers for CTET Paper 2. The most accurate way to prepare.';
  const openLabel = getLang() === 'hi' ? 'पेपर खोलें' : 'Open Paper';

  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">📝 ${title}</h1>
      <p class="page-subtitle">${subtitle}</p>
    </div>
    
    ${pyqData.map((cat, ci) => `
      <div class="animate-fade-up stagger-${Math.min(ci + 1, 6)}" style="margin-bottom:2rem;">
        <h2 style="font-size:var(--text-xl);margin-bottom:1rem;display:flex;align-items:center;gap:0.5rem;">
          <span>${cat.icon}</span>
          <span style="color:${cat.color};">${tBilingual(cat.category)}</span>
        </h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 300px), 1fr));gap:1rem;">
          ${cat.papers.map((paper) => `
            <div class="card" style="padding:1.25rem;display:flex;flex-direction:column;gap:1rem;transition:transform 0.2s;border-left:4px solid ${cat.color};">
              <div style="display:flex;align-items:center;gap:0.75rem;">
                <span style="font-size:1.5rem;color:${cat.color};">📄</span>
                <span style="font-size:1.1rem;font-weight:600;color:var(--text-color);">${tBilingual(paper.title)}</span>
              </div>
              <button class="btn btn-primary open-pdf-btn" data-url="${paper.url}" data-title="${tBilingual(paper.title).replace(/"/g, '&quot;')}" style="width:100%;justify-content:center;background:${cat.color};border-color:${cat.color};">
                👁️ ${openLabel}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}

    ${renderPdfModal()}
  `;

  setupPdfViewer(container);
}

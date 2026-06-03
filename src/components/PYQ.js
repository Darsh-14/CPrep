import { t, tBilingual, getLang } from '../utils/i18n.js';
import pyqData from '../data/pyq.json';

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
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(300px, 1fr));gap:1rem;">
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

    <!-- PDF Viewer Modal -->
    <div id="pdf-modal" class="modal-overlay" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);backdrop-filter:blur(5px);z-index:9999;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:var(--bg-secondary);border-bottom:1px solid var(--border-primary);">
        <h3 id="pdf-modal-title" style="margin:0;font-size:1.2rem;font-weight:700;color:var(--text-primary);">Document</h3>
        <button id="close-pdf-modal" class="btn" style="padding:0.5rem 1rem;background:#ef4444;color:white;border:none;border-radius:8px;font-weight:600;">Close ✖</button>
      </div>
      <div style="flex:1;background:#e5e7eb;width:100%;display:flex;justify-content:center;padding:1rem;">
        <iframe id="pdf-iframe" src="" style="width:100%;max-width:1000px;height:100%;border:none;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.5);background:#fff;"></iframe>
      </div>
    </div>
  `;

  const modal = document.getElementById('pdf-modal');
  const iframe = document.getElementById('pdf-iframe');
  const modalTitle = document.getElementById('pdf-modal-title');
  const closeBtn = document.getElementById('close-pdf-modal');

  container.querySelectorAll('.open-pdf-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const url = btn.getAttribute('data-url');
      const title = btn.getAttribute('data-title');
      modalTitle.textContent = title;
      iframe.src = url;
      modal.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    iframe.src = '';
  });
}

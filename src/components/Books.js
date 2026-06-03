import { t, tBilingual, getLang } from '../utils/i18n.js';
import booksData from '../data/books.json';

export function renderBooks(container) {
  const title = getLang() === 'hi' ? 'पुस्तकें और संसाधन' : 'Books & Resources';
  const subtitle = getLang() === 'hi'
    ? 'CTET पेपर 2 की तैयारी के लिए आवश्यक NCERT पुस्तकें और अध्ययन सामग्री। डाउनलोड करने के लिए लिंक पर क्लिक करें।'
    : 'Essential NCERT textbooks and study materials for CTET Paper 2 preparation. Click links to download from official sources.';
  const openLabel = getLang() === 'hi' ? 'खोलें / डाउनलोड करें' : 'Open / Download';
  const ncertNote = getLang() === 'hi'
    ? '💡 NCERT पुस्तकें आधिकारिक NCERT वेबसाइट से मुफ्त में डाउनलोड की जा सकती हैं। अध्यायवार PDF उपलब्ध हैं।'
    : '💡 NCERT books can be downloaded for free from the official NCERT website. Chapter-wise PDFs are available.';

  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">📚 ${title}</h1>
      <p class="page-subtitle">${subtitle}</p>
    </div>
    <div class="card animate-fade-up" style="margin-bottom:1.5rem;background:rgba(99,102,241,0.06);border-color:rgba(99,102,241,0.2);">
      <p style="font-size:var(--text-sm);color:var(--accent-primary-light);">${ncertNote}</p>
    </div>
    ${booksData.map((cat, ci) => `
      <div class="animate-fade-up stagger-${Math.min(ci + 1, 6)}" style="margin-bottom:1.75rem;">
        <h2 style="font-size:var(--text-xl);margin-bottom:0.75rem;display:flex;align-items:center;gap:0.5rem;">
          <span>${cat.icon}</span>
          <span style="color:${cat.color};">${tBilingual(cat.category)}</span>
        </h2>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          ${cat.books.map((book, bi) => `
            <div class="card" style="padding:1rem 1.25rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:0.75rem;flex:1;min-width:200px;">
                <span style="font-size:1.25rem;color:${cat.color};">📄</span>
                <span style="font-size:var(--text-sm);font-weight:500;">${tBilingual(book.title)}</span>
              </div>
              <button class="btn btn-sm btn-secondary open-pdf-btn" data-url="${book.url}" data-title="${tBilingual(book.title).replace(/"/g, '&quot;')}" style="gap:0.35rem;flex-shrink:0;">
                📖 ${openLabel}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}

    <!-- PDF Viewer Modal -->
    <div id="pdf-modal" class="modal-overlay" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:9999;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:1rem;background:var(--bg-secondary);border-bottom:1px solid var(--border-primary);">
        <h3 id="pdf-modal-title" style="margin:0;font-size:var(--text-base);color:var(--text-primary);">Document</h3>
        <button id="close-pdf-modal" class="btn btn-danger" style="padding:0.25rem 0.75rem;">Close ✖</button>
      </div>
      <div style="flex:1;background:#fff;width:100%;">
        <iframe id="pdf-iframe" src="" style="width:100%;height:100%;border:none;"></iframe>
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

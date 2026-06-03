import { t, tBilingual } from '../utils/i18n.js';
import summariesData from '../data/summaries.json';

export function renderSummaries(container) {
  const cdp = summariesData.filter(s => s.section === 'cdp');
  const social = summariesData.filter(s => s.section === 'social');
  const language = summariesData.filter(s => s.section === 'language'); // Support for language pedagogy

  container.innerHTML = `
    <style>
      .study-cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
      }
      .study-card {
        background: var(--surface-light);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        padding: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: 120px;
      }
      .study-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        transition: height 0.3s ease;
      }
      .study-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        border-color: rgba(255,255,255,0.1);
      }
      .study-card:hover::before {
        height: 100%;
        opacity: 0.05;
      }
      
      .card-cdp::before { background: var(--color-cdp); }
      .card-social::before { background: var(--color-social); }
      .card-language::before { background: var(--color-language, #3b82f6); }
      
      .study-card-title {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-color);
        z-index: 1;
        line-height: 1.4;
      }
      .study-card-icon {
        position: absolute;
        bottom: -15px;
        right: -10px;
        font-size: 5rem;
        opacity: 0.05;
        z-index: 0;
        pointer-events: none;
      }

      /* Premium Modal Styling */
      .note-modal-overlay {
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.7);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }
      .note-modal-overlay.active {
        opacity: 1;
        pointer-events: all;
      }
      .note-modal {
        background: var(--bg-color);
        border: 1px solid var(--border-color);
        border-radius: 16px;
        width: 90%;
        max-width: 800px;
        max-height: 85vh;
        display: flex;
        flex-direction: column;
        transform: scale(0.95) translateY(20px);
        transition: all 0.3s ease;
        box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
      }
      .note-modal-overlay.active .note-modal {
        transform: scale(1) translateY(0);
      }
      .note-modal-header {
        padding: 1.5rem 2rem;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .note-modal-title {
        font-size: 1.3rem;
        font-weight: 700;
        margin: 0;
        color: var(--text-color);
      }
      .note-modal-close {
        background: var(--surface-light);
        border: none;
        color: var(--text-light);
        width: 36px;
        height: 36px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
      }
      .note-modal-close:hover {
        background: var(--border-color);
        color: var(--text-color);
      }
      .note-modal-body {
        padding: 2rem;
        overflow-y: auto;
        color: var(--text-color);
        font-size: 1.05rem;
        line-height: 1.7;
      }
      .note-modal-body ul {
        margin-left: 1.5rem;
        margin-bottom: 1rem;
      }
      .note-modal-body li {
        margin-bottom: 0.5rem;
      }
      .note-modal-body strong {
        color: var(--primary-color);
      }
      .note-modal-body em {
        color: var(--accent-color);
        font-style: normal;
        font-weight: 600;
      }
    </style>

    <div class="page-header animate-fade">
      <h1 class="page-title">📖 ${t('summaries.title')}</h1>
      <p class="page-subtitle">Interactive Study Cards & Detailed Revision Notes</p>
    </div>

    <div style="margin-bottom:3rem;" class="animate-fade-up stagger-1">
      <h2 style="font-size:var(--text-xl);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;">
        <span style="color:var(--color-cdp);">●</span> ${t('summaries.cdp_title')}
      </h2>
      <div class="study-cards-grid">
        ${cdp.map(s => renderCard(s, 'cdp', '🧠')).join('')}
      </div>
    </div>

    <div style="margin-bottom:3rem;" class="animate-fade-up stagger-2">
      <h2 style="font-size:var(--text-xl);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;">
        <span style="color:var(--color-social);">●</span> ${t('summaries.social_title')}
      </h2>
      <div class="study-cards-grid">
        ${social.map(s => renderCard(s, 'social', '🌍')).join('')}
      </div>
    </div>
    
    ${language.length > 0 ? `
    <div style="margin-bottom:3rem;" class="animate-fade-up stagger-3">
      <h2 style="font-size:var(--text-xl);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;">
        <span style="color:#3b82f6;">●</span> Languages & Pedagogy
      </h2>
      <div class="study-cards-grid">
        ${language.map(s => renderCard(s, 'language', '🗣️')).join('')}
      </div>
    </div>
    ` : ''}

    <!-- Note Content Modal -->
    <div class="note-modal-overlay" id="noteModalOverlay">
      <div class="note-modal">
        <div class="note-modal-header">
          <h3 class="note-modal-title" id="noteModalTitle">Title</h3>
          <button class="note-modal-close" id="noteModalClose">✕</button>
        </div>
        <div class="note-modal-body" id="noteModalBody">
          Content
        </div>
      </div>
    </div>

    <!-- PDF Viewer Modal -->
    <div id="pdf-modal" style="display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);backdrop-filter:blur(5px);z-index:10000;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:var(--bg-secondary);border-bottom:1px solid var(--border-primary);width:100%;">
        <h3 id="pdf-modal-title" style="margin:0;font-size:1.2rem;font-weight:700;color:var(--text-primary);">Document</h3>
        <button id="close-pdf-modal" class="btn" style="padding:0.5rem 1rem;background:var(--surface-light);color:var(--text-primary);border:1px solid var(--border-color);border-radius:8px;font-weight:600;display:flex;align-items:center;gap:0.5rem;transition:all 0.2s;">⬅ Go Back</button>
      </div>
      <div style="flex:1;background:#e5e7eb;width:100%;display:flex;justify-content:center;padding:1rem;">
        <iframe id="pdf-iframe" src="" style="width:100%;max-width:1000px;height:100%;border:none;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.5);background:#fff;"></iframe>
      </div>
    </div>
  `;

  // Setup Modal Interactions
  const modalOverlay = container.querySelector('#noteModalOverlay');
  const modalClose = container.querySelector('#noteModalClose');
  const modalTitle = container.querySelector('#noteModalTitle');
  const modalBody = container.querySelector('#noteModalBody');

  const pdfModal = container.querySelector('#pdf-modal');
  const pdfIframe = container.querySelector('#pdf-iframe');
  const pdfModalTitle = container.querySelector('#pdf-modal-title');
  const pdfCloseBtn = container.querySelector('#close-pdf-modal');


  const openModal = (note) => {
    modalTitle.innerHTML = tBilingual(note.title);
    
    let contentHtml = tBilingual(note.content);
    
    // Inject PDF Notes Buttons if they exist
    if (note.pdfNotes && note.pdfNotes.length > 0) {
      const buttonsHtml = note.pdfNotes.map(pdf => {
        return `
          <button class="btn open-pdf-btn" data-url="${pdf.url}" data-title="${tBilingual(pdf.title).replace(/"/g, '&quot;')}" style="display:inline-flex;align-items:center;gap:0.5rem;background:var(--accent-color);color:white;padding:0.5rem 1rem;border:none;border-radius:8px;margin-right:1rem;margin-bottom:1rem;font-weight:600;cursor:pointer;">
            📄 ${tBilingual(pdf.title)}
          </button>
        `;
      }).join('');
      
      contentHtml = `
        <div style="margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid var(--border-color);">
          <h4 style="margin-top:0;margin-bottom:0.75rem;font-size:1rem;color:var(--text-light);">Attached PDF Notes</h4>
          ${buttonsHtml}
        </div>
        ${contentHtml}
      `;
    }
    
    modalBody.innerHTML = contentHtml;
    
    // Attach event listeners to new PDF buttons
    modalBody.querySelectorAll('.open-pdf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = btn.getAttribute('data-url');
        const title = btn.getAttribute('data-title');
        pdfModalTitle.textContent = title;
        pdfIframe.src = url;
        activeModal = 'pdf';
        window.history.pushState({ modal: 'pdf' }, '');
        pdfModal.style.display = 'flex';
      });
    });

    activeModal = 'note';
    window.history.pushState({ modal: 'note' }, '');
    modalOverlay.classList.add('active');
  };

  let activeModal = null; // 'note' | 'pdf' | null

  const closePdfModal = (fromPopState = false) => {
    if (activeModal !== 'pdf') return;
    activeModal = 'note';
    pdfModal.style.display = 'none';
    setTimeout(() => { pdfIframe.src = 'about:blank'; }, 50);
    if (!fromPopState) window.history.back();
  };

  const closeNoteModal = (fromPopState = false) => {
    if (activeModal !== 'note') return;
    activeModal = null;
    modalOverlay.classList.remove('active');
    if (!fromPopState) window.history.back();
  };

  pdfCloseBtn.addEventListener('click', () => closePdfModal(false));
  pdfModal.addEventListener('click', (e) => {
    if (e.target === pdfModal) closePdfModal(false);
  });

  modalClose.addEventListener('click', () => closeNoteModal(false));
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeNoteModal(false);
  });

  const popStateHandler = (e) => {
    if (activeModal === 'pdf') {
      closePdfModal(true);
    } else if (activeModal === 'note') {
      closeNoteModal(true);
    }
  };
  window.addEventListener('popstate', popStateHandler);

  // Attach click events to all cards
  container.querySelectorAll('.study-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const note = summariesData.find(s => s.id === id);
      if (note) {
        openModal(note);
      }
    });
  });

  return () => {
    window.removeEventListener('popstate', popStateHandler);
  };
}

function renderCard(s, type, icon) {
  return `
    <div class="study-card card-${type}" data-id="${s.id}">
      <span class="study-card-icon">${icon}</span>
      <h3 class="study-card-title">${tBilingual(s.title)}</h3>
    </div>
  `;
}

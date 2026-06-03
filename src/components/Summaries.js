import { t, tBilingual } from '../utils/i18n.js';
import summariesData from '../data/summaries.json';
import { renderPdfModal, setupPdfViewer } from '../utils/pdfViewer.js';

export function renderSummaries(container) {
  const cdp = summariesData.filter(s => s.section === 'cdp');
  const social = summariesData.filter(s => s.section === 'social');
  const language = summariesData.filter(s => s.section === 'language'); // Support for language pedagogy

  container.innerHTML = `
    <style>
      .study-cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
      }
      .study-card {
        background: var(--surface-light);
        border: 1px solid var(--border-primary);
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
        color: var(--text-primary);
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
        background: var(--bg-card);
        border: 1px solid var(--border-primary);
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
        border-bottom: 1px solid var(--border-primary);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .note-modal-title {
        font-size: 1.3rem;
        font-weight: 700;
        margin: 0;
        color: var(--text-primary);
      }
      .note-modal-close {
        background: var(--surface-light);
        border: none;
        color: var(--text-secondary);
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
        background: var(--bg-glass-hover);
        color: var(--text-primary);
      }
      .note-modal-body {
        padding: 2rem;
        overflow-y: auto;
        color: var(--text-primary);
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
        color: var(--accent-primary);
      }
      .note-modal-body em {
        color: var(--accent-primary);
        font-style: normal;
        font-weight: 600;
      }
      .chapter-picker {
        display: grid;
        gap: 0.75rem;
      }
      .chapter-picker-intro {
        color: var(--text-secondary);
        margin-bottom: 1rem;
      }
      .chapter-option {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        width: 100%;
        padding: 0.85rem 1rem;
        background: var(--bg-primary);
        border: 1px solid var(--border-primary);
        border-radius: var(--radius-md);
        color: var(--text-primary);
        text-align: left;
        transition: all var(--transition-fast);
      }
      .chapter-option:hover {
        border-color: var(--border-active);
        background: rgba(99,102,241,0.04);
      }
      .chapter-number {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: var(--radius-sm);
        background: rgba(99,102,241,0.1);
        color: var(--accent-primary);
        font-weight: 800;
        flex-shrink: 0;
      }
      .chapter-title {
        min-width: 0;
        font-weight: 700;
        line-height: 1.35;
      }
      .chapter-back {
        margin-bottom: 1rem;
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

    ${renderPdfModal()}
  `;

  // Setup Modal Interactions
  const modalOverlay = container.querySelector('#noteModalOverlay');
  const modalClose = container.querySelector('#noteModalClose');
  const modalTitle = container.querySelector('#noteModalTitle');
  const modalBody = container.querySelector('#noteModalBody');

  let activeModal = null; // 'note' | 'pdf' | null
  const pdfViewer = setupPdfViewer(container, {
    onClose: () => {
      if (activeModal === 'pdf') {
        activeModal = 'note';
        window.history.back();
      }
    }
  });


  const attachPdfButtons = () => {
    modalBody.querySelectorAll('.open-pdf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = btn.getAttribute('data-url');
        const title = btn.getAttribute('data-title');
        activeModal = 'pdf';
        window.history.pushState({ modal: 'pdf' }, '');
        pdfViewer.openPdf(url, title);
      });
    });
  };

  const renderNoteContent = (note, parentNote = null) => {
    modalTitle.innerHTML = tBilingual(note.title);

    let contentHtml = tBilingual(note.content);
    if (parentNote) {
      contentHtml = `
        <button class="btn btn-secondary btn-sm chapter-back" id="back-to-chapters">← Chapters</button>
        ${contentHtml}
      `;
    }
    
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
        <div style="margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid var(--border-primary);">
          <h4 style="margin-top:0;margin-bottom:0.75rem;font-size:1rem;color:var(--text-secondary);">Attached PDF Notes</h4>
          ${buttonsHtml}
        </div>
        ${contentHtml}
      `;
    }
    
    modalBody.innerHTML = contentHtml;

    if (parentNote) {
      modalBody.querySelector('#back-to-chapters').addEventListener('click', () => {
        renderChapterPicker(parentNote);
      });
    }

    attachPdfButtons();
  };

  const renderChapterPicker = (note) => {
    modalTitle.innerHTML = tBilingual(note.title);
    modalBody.innerHTML = `
      <div class="chapter-picker-intro">${tBilingual(note.content)}</div>
      <div class="chapter-picker">
        ${note.chapters.map((chapter, index) => `
          <button class="chapter-option" data-chapter-id="${chapter.id}">
            <span class="chapter-number">${index + 1}</span>
            <span class="chapter-title">${tBilingual(chapter.title)}</span>
          </button>
        `).join('')}
      </div>
    `;
    modalBody.querySelectorAll('.chapter-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const chapter = note.chapters.find(item => item.id === btn.dataset.chapterId);
        if (chapter) renderNoteContent(chapter, note);
      });
    });
  };

  const openModal = (note) => {
    if (note.chapters && note.chapters.length > 0) {
      renderChapterPicker(note);
    } else {
      renderNoteContent(note);
    }

    activeModal = 'note';
    window.history.pushState({ modal: 'note' }, '');
    modalOverlay.classList.add('active');
  };


  const closePdfModal = (fromPopState = false) => {
    if (activeModal !== 'pdf') return;
    activeModal = 'note';
    pdfViewer.closePdf();
    if (!fromPopState) window.history.back();
  };

  const closeNoteModal = (fromPopState = false) => {
    if (activeModal !== 'note') return;
    activeModal = null;
    modalOverlay.classList.remove('active');
    if (!fromPopState) window.history.back();
  };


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

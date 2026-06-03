export function renderPdfModal() {
  return `
    <div id="pdf-modal" class="pdf-modal" aria-hidden="true">
      <div class="pdf-toolbar">
        <div class="pdf-title-wrap">
          <div class="pdf-kicker">PDF</div>
          <h3 id="pdf-modal-title" class="pdf-title">Document</h3>
        </div>
        <div class="pdf-actions">
          <a id="pdf-open-link" class="btn btn-secondary btn-sm" href="#" target="_blank" rel="noopener">Open</a>
          <a id="pdf-download-link" class="btn btn-primary btn-sm" href="#" download>Download</a>
          <button id="close-pdf-modal" class="btn btn-secondary btn-sm" type="button">Close</button>
        </div>
      </div>
      <div class="pdf-body">
        <div class="pdf-mobile-panel">
          <div class="pdf-mobile-icon">PDF</div>
          <p class="pdf-mobile-title" id="pdf-mobile-title">Document</p>
          <p class="pdf-mobile-copy">Mobile browsers handle large PDFs faster in the native viewer.</p>
          <a id="pdf-mobile-open-link" class="btn btn-primary" href="#" target="_blank" rel="noopener">Open PDF</a>
        </div>
        <iframe id="pdf-iframe" title="PDF preview" loading="lazy"></iframe>
      </div>
    </div>
  `;
}

export function setupPdfViewer(container, options = {}) {
  const modal = container.querySelector('#pdf-modal');
  const iframe = container.querySelector('#pdf-iframe');
  const modalTitle = container.querySelector('#pdf-modal-title');
  const mobileTitle = container.querySelector('#pdf-mobile-title');
  const closeBtn = container.querySelector('#close-pdf-modal');
  const openLink = container.querySelector('#pdf-open-link');
  const downloadLink = container.querySelector('#pdf-download-link');
  const mobileOpenLink = container.querySelector('#pdf-mobile-open-link');

  if (!modal || !iframe || !modalTitle || !closeBtn) return;

  const resolveAssetUrl = (url) => {
    if (!url) return '#';
    if (/^(https?:|blob:|data:|about:)/.test(url)) return url;
    const pathBase = window.location.pathname.endsWith('/')
      ? window.location.pathname
      : window.location.pathname.replace(/\/[^/]*$/, '/');
    const base = import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
      ? import.meta.env.BASE_URL
      : pathBase;
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    return new URL(url.replace(/^\//, ''), window.location.origin + cleanBase).toString();
  };

  const openPdf = (url, title) => {
    const resolvedUrl = resolveAssetUrl(url);
    modalTitle.textContent = title;
    mobileTitle.textContent = title;
    openLink.href = resolvedUrl;
    downloadLink.href = resolvedUrl;
    mobileOpenLink.href = resolvedUrl;
    iframe.src = 'about:blank';
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pdf-open');
    requestAnimationFrame(() => {
      iframe.src = resolvedUrl;
    });
  };

  const closePdf = () => {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    iframe.src = 'about:blank';
    document.body.classList.remove('pdf-open');
    if (typeof options.onClose === 'function') options.onClose();
  };

  container.querySelectorAll('.open-pdf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openPdf(btn.getAttribute('data-url'), btn.getAttribute('data-title'));
    });
  });

  closeBtn.addEventListener('click', closePdf);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closePdf();
  });

  return { openPdf, closePdf };
}

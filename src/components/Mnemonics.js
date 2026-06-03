import { t, tBilingual } from '../utils/i18n.js';
import mnemonicsData from '../data/mnemonics.json';

export function renderMnemonics(container) {
  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">💡 ${t('mnemonics.title')}</h1>
      <p class="page-subtitle">${t('mnemonics.subtitle')}</p>
    </div>
    <div class="card-grid">
      ${mnemonicsData.map((mn, i) => `
        <div class="mnemonic-card animate-fade-up stagger-${Math.min(i + 1, 6)}">
          ${mn.highFreq ? `<span class="badge badge-warning" style="margin-bottom:0.75rem;">🔥 ${t('mnemonics.high_freq')}</span>` : ''}
          <div class="mnemonic-phrase">${tBilingual(mn.phrase)}</div>
          <div class="mnemonic-for">${t('mnemonics.for_label')} ${tBilingual(mn.for)}</div>
          <div class="mnemonic-expansion" style="white-space:pre-line;margin:0.75rem 0;padding:0.75rem;background:var(--bg-glass);border-radius:var(--radius-md);border:1px solid var(--border-primary);">${tBilingual(mn.expansion)}</div>
          <div style="font-size:var(--text-xs);color:var(--accent-info);margin-top:0.5rem;">
            <strong>${t('mnemonics.tip_label')}</strong> ${tBilingual(mn.tip)}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

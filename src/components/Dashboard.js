import { t, getLang } from '../utils/i18n.js';
import { getStats, getWeakAreas } from '../utils/storage.js';

export function renderDashboard(container) {
  const stats = getStats();
  const weak = getWeakAreas();
  const avgAccuracy = stats.questionsPracticed > 0
    ? Math.round((stats.totalCorrect / stats.questionsPracticed) * 100)
    : 0;
  const avgScore = stats.testHistory.length > 0
    ? Math.round(stats.testHistory.reduce((s, t) => s + (t.correct / t.total) * 150, 0) / stats.testHistory.length)
    : 0;

  const motivationalQuotes = [
    { en: "Success is the sum of small efforts, repeated day in and day out.", hi: "सफलता छोटे-छोटे प्रयासों का योग है, जो दिन-प्रतिदिन दोहराए जाते हैं।" },
    { en: "The secret of getting ahead is getting started.", hi: "आगे बढ़ने का रहस्य शुरुआत करना है।" },
    { en: "Believe you can and you're halfway there.", hi: "विश्वास करें कि आप कर सकते हैं और आप आधी मंजिल पार कर चुके हैं।" },
    { en: "It always seems impossible until it is done.", hi: "जब तक काम पूरा नहीं हो जाता, वह हमेशा असंभव सा लगता है।" },
    { en: "Your future is created by what you do today, not tomorrow.", hi: "आपका भविष्य इससे बनता है कि आप आज क्या करते हैं, कल नहीं।" },
    { en: "Don't watch the clock; do what it does. Keep going.", hi: "घड़ी को मत देखो; वही करो जो वह करती है। चलते रहो।" },
    { en: "The harder you work for something, the greater you'll feel when you achieve it.", hi: "आप जिसके लिए जितनी अधिक मेहनत करेंगे, उसे हासिल करने पर उतनी ही अधिक खुशी होगी।" },
    { en: "Dream big, work hard, stay focused, and surround yourself with good people.", hi: "बड़े सपने देखें, कड़ी मेहनत करें, ध्यान केंद्रित रखें और खुद को अच्छे लोगों से घेरें।" },
    { en: "A year from now you may wish you had started today.", hi: "एक साल बाद आप शायद यह सोचेंगे कि काश आपने आज ही शुरुआत की होती।" },
    { en: "Success doesn't come to you, you go to it.", hi: "सफलता आपके पास नहीं आती, आपको उसके पास जाना होता है।" }
  ];
  const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const todaysQuote = motivationalQuotes[dayOfYear % motivationalQuotes.length];
  const lang = getLang();

  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">${t('dashboard.welcome')} 🎓</h1>
      <p class="page-subtitle">${t('dashboard.subtitle')}</p>
    </div>

    <div class="widget target-widget animate-fade-down">
      <div class="target-main">
        <div style="font-size: var(--text-sm); font-weight: 600; text-transform: uppercase; letter-spacing: 1px; opacity: 0.9; margin-bottom: 0.5rem;">🎯 CTET Paper 2 Target</div>
        <div id="dashboard-countdown" class="dashboard-countdown">
          ...
        </div>
      </div>
      <div class="target-quote">
        "${todaysQuote[lang]}"
      </div>
    </div>

    <div class="study-plan-panel animate-fade-up">
      <div class="study-plan-copy">
        <span class="study-plan-eyebrow">Today</span>
        <h2>Start where it matters</h2>
        <p>Take a timed section, revise notes, or solve previous papers in one tap.</p>
      </div>
      <div class="study-plan-actions">
        <button class="btn btn-primary" onclick="navigateTo('/mock-test')">Start Test</button>
        <button class="btn btn-secondary" onclick="navigateTo('/summaries')">Revise Notes</button>
        <button class="btn btn-secondary" onclick="navigateTo('/pyq')">Practice PYQ</button>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="stat-card animate-fade-up stagger-1">
        <div class="stat-icon" style="background:rgba(99,102,241,0.08);color:#6366f1;">📝</div>
        <div class="stat-content">
          <div class="stat-value">${stats.testsTaken}</div>
          <div class="stat-label">${t('dashboard.tests_taken')}</div>
        </div>
      </div>
      <div class="stat-card animate-fade-up stagger-2">
        <div class="stat-icon" style="background:rgba(14,165,233,0.08);color:#0ea5e9;">❓</div>
        <div class="stat-content">
          <div class="stat-value">${stats.questionsPracticed}</div>
          <div class="stat-label">${t('dashboard.questions_practiced')}</div>
        </div>
      </div>
      <div class="stat-card animate-fade-up stagger-3">
        <div class="stat-icon" style="background:rgba(34,197,94,0.08);color:#22c55e;">🎯</div>
        <div class="stat-content">
          <div class="stat-value">${avgAccuracy}%</div>
          <div class="stat-label">${t('dashboard.avg_accuracy')}</div>
        </div>
      </div>
      <div class="stat-card animate-fade-up stagger-4">
        <div class="stat-icon" style="background:rgba(245,158,11,0.08);color:#f59e0b;">🏆</div>
        <div class="stat-content">
          <div class="stat-value">${stats.bestScore}/150</div>
          <div class="stat-label">${t('dashboard.best_score')}</div>
        </div>
      </div>
    </div>

    <div class="section-divider"></div>

    <div class="dashboard-widgets">
      <div class="widget animate-fade-up stagger-3">
        <div class="widget-title">🎯 ${t('dashboard.qualifying_tracker')}</div>
        <div style="margin-bottom:1rem;">
          <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);margin-bottom:0.35rem;">
            <span>${t('dashboard.your_avg')}: ${avgScore}/150</span>
            <span style="color:var(--accent-success);">${t('dashboard.general_cutoff')}</span>
          </div>
          <div class="progress-bar" style="height:12px;">
            <div class="progress-fill" style="width:${Math.min((avgScore / 150) * 100, 100)}%;background:${avgScore >= 90 ? 'var(--accent-success)' : avgScore >= 82 ? 'var(--accent-warning)' : 'var(--accent-danger)'};"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:var(--text-xs);color:var(--text-muted);margin-top:0.25rem;">
            <span>0</span>
            <span style="color:var(--accent-warning);">82</span>
            <span style="color:var(--accent-success);">90</span>
            <span>150</span>
          </div>
        </div>
        <div style="font-size:var(--text-xs);color:var(--text-muted);">${t('dashboard.reserved_cutoff')}</div>
      </div>

      <div class="widget animate-fade-up stagger-4">
        <div class="widget-title">🔥 ${t('dashboard.study_streak')}</div>
        <div style="text-align:center;padding:1rem 0;">
          <div style="font-size:var(--text-4xl);font-weight:900;background:var(--gradient-primary);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${stats.streak}</div>
          <div style="font-size:var(--text-sm);color:var(--text-secondary);">${t('dashboard.days')}</div>
        </div>
      </div>

      <div class="widget animate-fade-up stagger-5">
        <div class="widget-title">⚡ ${t('dashboard.quick_actions')}</div>
        <div class="quick-actions">
          <a class="quick-action" onclick="navigateTo('/mock-test')">
            <span class="qa-icon">📝</span>${t('dashboard.start_test')}
          </a>
          <a class="quick-action" onclick="navigateTo('/summaries')">
            <span class="qa-icon">📖</span>${t('dashboard.study_notes')}
          </a>
          <a class="quick-action" onclick="navigateTo('/mindmaps')">
            <span class="qa-icon">🧠</span>${t('dashboard.view_mindmaps')}
          </a>
          <a class="quick-action" onclick="navigateTo('/mnemonics')">
            <span class="qa-icon">💡</span>${t('dashboard.view_mnemonics')}
          </a>
        </div>
      </div>

      <div class="widget animate-fade-up stagger-6">
        <div class="widget-title">📉 ${t('dashboard.weak_areas')}</div>
        ${weak.length === 0
          ? `<p style="font-size:var(--text-sm);color:var(--text-muted);">${t('dashboard.no_activity')}</p>`
          : weak.map(w => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0;border-bottom:1px solid var(--border-primary);">
              <span style="font-size:var(--text-sm);text-transform:capitalize;">${w.topic.replace(/-/g, ' ')}</span>
              <span class="badge ${w.accuracy < 40 ? 'badge-danger' : 'badge-warning'}">${w.accuracy}%</span>
            </div>
          `).join('')
        }
      </div>
    </div>
  `;

  // Dashboard Countdown Logic
  const dashTimerEl = container.querySelector('#dashboard-countdown');
  const targetDate = new Date('2026-09-06T00:00:00').getTime();
  
  if (window.dashInterval) clearInterval(window.dashInterval);
  
  const updateDashTimer = () => {
    const now = new Date().getTime();
    const diff = targetDate - now;
    
    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      
      const currentLang = getLang();
      const dStr = currentLang === 'hi' ? 'दिन' : 'days';
      const hStr = currentLang === 'hi' ? 'घंटे' : 'hrs';
      const mStr = currentLang === 'hi' ? 'मिनट' : 'mins';
      const sStr = currentLang === 'hi' ? 'सेकंड' : 'secs';
      
      if (dashTimerEl) {
        dashTimerEl.innerHTML = `
          <span class="countdown-unit">${days} <span>${dStr}</span></span>
          <span class="countdown-separator">:</span>
          <span class="countdown-unit">${hours} <span>${hStr}</span></span>
          <span class="countdown-separator">:</span>
          <span class="countdown-unit">${minutes} <span>${mStr}</span></span>
          <span class="countdown-separator">:</span>
          <span class="countdown-unit">${seconds} <span>${sStr}</span></span>
        `;
      }
    } else {
      if (dashTimerEl) dashTimerEl.innerHTML = "00 : 00 : 00 : 00";
      clearInterval(window.dashInterval);
    }
  };

  updateDashTimer();
  window.dashInterval = setInterval(updateDashTimer, 1000);
}

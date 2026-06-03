import { t, getLang } from '../utils/i18n.js';

export function renderHeader(container) {
  const lang = getLang();
  container.innerHTML = `
    <div class="header-inner">
      <div class="header-left">
        <button class="hamburger" onclick="document.getElementById('app-sidebar').classList.toggle('open'); document.getElementById('mobile-overlay').classList.toggle('active');">☰</button>
        <div class="logo">CPrep <span>| ${t('app_tagline')}</span></div>
      </div>
      <div class="header-right" style="display:flex; align-items:center; gap: 1rem;">
        <div id="countdown-timer" style="font-size: 0.8rem; font-weight: 600; color: var(--accent-primary); background: rgba(99,102,241,0.06); border: 1px solid rgba(99,102,241,0.15); padding: 4px 12px; border-radius: 20px; display: none; align-items: center; gap: 6px;">
          ⏳ <span id="countdown-text">...</span>
        </div>
        <button class="lang-toggle" onclick="switchLanguage()" title="Switch Language">
          <span class="${lang === 'en' ? 'active-lang' : 'inactive-lang'}">EN</span>
          <span class="divider">/</span>
          <span class="${lang === 'hi' ? 'active-lang' : 'inactive-lang'}">हिं</span>
        </button>
      </div>
    </div>
  `;

  // Countdown Logic
  const countdownEl = container.querySelector('#countdown-text');
  const timerContainer = container.querySelector('#countdown-timer');
  const targetDate = new Date('2026-09-06T00:00:00').getTime();
  
  if (window.headerInterval) clearInterval(window.headerInterval);
  
  const updateTimer = () => {
    const now = new Date().getTime();
    const diff = targetDate - now;
    
    if (diff > 0) {
      timerContainer.style.display = 'flex';
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      
      const dStr = lang === 'hi' ? 'दिन' : 'days';
      const hStr = lang === 'hi' ? 'घंटे' : 'hours';
      const mStr = lang === 'hi' ? 'मिनट' : 'mins';
      const sStr = lang === 'hi' ? 'सेकंड' : 'secs';
      
      countdownEl.innerText = `${days} ${dStr} : ${hours} ${hStr} : ${minutes} ${mStr} : ${seconds} ${sStr}`;
    } else {
      timerContainer.style.display = 'none';
      clearInterval(window.headerInterval);
    }
  };

  updateTimer();
  window.headerInterval = setInterval(updateTimer, 1000);
}

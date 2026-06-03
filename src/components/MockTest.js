import { t, tBilingual, getLang } from '../utils/i18n.js';
import { Timer } from '../utils/timer.js';
import { recordTest } from '../utils/storage.js';
import cdpQuestions from '../data/questions-cdp.json';
import socialQuestions from '../data/questions-social.json';
import langQuestions from '../data/questions-lang.json';

const allQuestions = [...cdpQuestions, ...socialQuestions, ...langQuestions];

let state = null;
let timer = null;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getQuestions(mode, topic) {
  let pool = [];
  let targetCount = 0;
  
  if (topic) {
    // Topic-specific: filter by topic from the right pool
    if (mode === 'cdp') pool = shuffle(cdpQuestions.filter(q => q.topic === topic));
    else if (mode === 'language') pool = shuffle(langQuestions.filter(q => q.topic === topic));
    else if (mode === 'social') pool = shuffle(socialQuestions.filter(q => q.topic === topic));
    targetCount = Math.min(30, pool.length);
  } else if (mode === 'cdp') {
    pool = shuffle(cdpQuestions);
    targetCount = 30;
  } else if (mode === 'language') {
    pool = shuffle(langQuestions);
    targetCount = 60;
  } else if (mode === 'social') {
    pool = shuffle(socialQuestions);
    targetCount = 60;
  } else if (mode === 'full') {
    pool = shuffle(allQuestions);
    targetCount = 150;
  }
  
  return pool.slice(0, Math.min(pool.length, targetCount));
}

function getTimerMinutes(questionCount) {
  return questionCount; // 1 minute per question
}

// Topic metadata for each subject
const topicMeta = {
  cdp: [
    { id: 'piaget', icon: '🧒', en: 'Piaget', hi: 'पियाजे' },
    { id: 'vygotsky', icon: '🤝', en: 'Vygotsky', hi: 'वायगोत्स्की' },
    { id: 'kohlberg', icon: '⚖️', en: 'Kohlberg', hi: 'कोहलबर्ग' },
    { id: 'learning-theories', icon: '📚', en: 'Learning Theories', hi: 'अधिगम सिद्धांत' },
    { id: 'inclusive-education', icon: '♿', en: 'Inclusive Education', hi: 'समावेशी शिक्षा' },
    { id: 'nep', icon: '📜', en: 'NEP 2020', hi: 'NEP 2020' },
    { id: 'ncf', icon: '📋', en: 'NCF', hi: 'NCF' },
    { id: 'rte', icon: '🏫', en: 'RTE Act', hi: 'RTE अधिनियम' },
    { id: 'assessment', icon: '📝', en: 'Assessment', hi: 'मूल्यांकन' },
    { id: 'gender', icon: '⚤', en: 'Gender & Caste', hi: 'लिंग एवं जाति' },
    { id: 'intelligence', icon: '🧠', en: 'Intelligence', hi: 'बुद्धि' },
    { id: 'motivation', icon: '🔥', en: 'Motivation', hi: 'अभिप्रेरणा' }
  ],
  social: [
    { id: 'history', icon: '🏛️', en: 'History', hi: 'इतिहास' },
    { id: 'geography', icon: '🌍', en: 'Geography', hi: 'भूगोल' },
    { id: 'polity', icon: '⚖️', en: 'Social & Political Life', hi: 'सामाजिक एवं राजनीतिक जीवन' },
    { id: 'sst-pedagogy', icon: '📖', en: 'SST Pedagogy', hi: 'SST शिक्षाशास्त्र' }
  ],
  language: [
    { id: 'lang-pedagogy', icon: '📖', en: 'Language Pedagogy', hi: 'भाषा शिक्षाशास्त्र' },
    { id: 'hindi-pedagogy', icon: '🇮🇳', en: 'Hindi Pedagogy', hi: 'हिंदी शिक्षाशास्त्र' },
    { id: 'hindi-grammar', icon: '✍️', en: 'Hindi Grammar', hi: 'हिंदी व्याकरण' },
    { id: 'sanskrit-pedagogy', icon: '🕉️', en: 'Sanskrit Pedagogy', hi: 'संस्कृत शिक्षाशास्त्र' },
    { id: 'sanskrit-grammar', icon: '📜', en: 'Sanskrit Grammar', hi: 'संस्कृत व्याकरण' }
  ]
};

export function renderMockTest(container) {
  state = null;
  if (timer) { timer.stop(); timer = null; }
  renderSetup(container);
  return () => { if (timer) { timer.stop(); timer = null; } state = null; };
}

function renderSetup(container) {
  container.innerHTML = `
    <div class="setup-container">
      <div class="page-header animate-fade">
        <h1 class="page-title">📝 ${t('test.select_mode')}</h1>
      </div>
      <div class="card-grid" id="mode-grid">
        <div class="mode-card animate-fade-up stagger-1" data-mode="cdp">
          <div class="mode-icon">🧠</div>
          <div class="mode-title">${t('test.cdp_test') || 'CDP Section Test'}</div>
          <div class="mode-desc">${t('test.cdp_desc') || '30 Questions • 30 Marks • 30 Mins'}</div>
        </div>
        <div class="mode-card animate-fade-up stagger-2" data-mode="language">
          <div class="mode-icon">🗣️</div>
          <div class="mode-title">${t('test.lang_test') || 'Language I & II Test'}</div>
          <div class="mode-desc">${t('test.lang_desc') || '60 Questions • 60 Marks • 60 Mins'}</div>
        </div>
        <div class="mode-card animate-fade-up stagger-3" data-mode="social">
          <div class="mode-icon">🌍</div>
          <div class="mode-title">${t('test.social_test') || 'Social Studies Test'}</div>
          <div class="mode-desc">${t('test.social_desc') || '60 Questions • 60 Marks • 60 Mins'}</div>
        </div>
        <div class="mode-card animate-fade-up stagger-4" data-mode="full" style="border: 2px solid var(--accent-color);">
          <div class="mode-icon">🎯</div>
          <div class="mode-title">${t('test.full_mock')}</div>
          <div class="mode-desc">${t('test.full_mock_info') || '150 Questions • 150 Marks • 150 Mins'}</div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      const selectedMode = card.dataset.mode;
      if (selectedMode === 'full') {
        startTest(container, selectedMode, null);
      } else {
        renderTopicSelect(container, selectedMode);
      }
    });
  });
}

function renderTopicSelect(container, mode) {
  const topics = topicMeta[mode] || [];
  const lang = getLang();
  const modeNames = {
    cdp: t('test.cdp_test') || 'CDP',
    language: t('test.lang_test') || 'Language',
    social: t('test.social_test') || 'Social Studies'
  };

  container.innerHTML = `
    <div class="setup-container">
      <div class="page-header animate-fade">
        <h1 class="page-title">${modeNames[mode]}</h1>
        <p class="page-subtitle">${lang === 'hi' ? 'विषय चुनें या पूरा अनुभाग टेस्ट दें' : 'Pick a topic or take the full section test'}</p>
      </div>

      <div class="mode-card animate-fade-up" data-topic="__full__" style="margin-bottom: 1.5rem; border: 2px solid var(--accent-color); cursor: pointer;">
        <div class="mode-icon">📋</div>
        <div class="mode-title">${lang === 'hi' ? 'पूरा अनुभाग टेस्ट' : 'Full Section Test'}</div>
        <div class="mode-desc">${lang === 'hi' ? 'इस विषय के सभी प्रश्न' : 'All questions from this subject'}</div>
      </div>

      <div class="section-divider"></div>

      <h3 style="margin-bottom: 1rem; font-size: var(--text-lg); font-weight: 600; color: var(--text-secondary);">
        ${lang === 'hi' ? '📌 विषयवार अभ्यास' : '📌 Topic-wise Practice'}
      </h3>
      <div class="card-grid" id="topic-grid">
        ${topics.map((tp, idx) => {
          const questionPool = mode === 'cdp' ? cdpQuestions : mode === 'social' ? socialQuestions : langQuestions;
          const count = questionPool.filter(q => q.topic === tp.id).length;
          return `
            <div class="mode-card animate-fade-up stagger-${idx + 1}" data-topic="${tp.id}" style="cursor:pointer;">
              <div class="mode-icon">${tp.icon}</div>
              <div class="mode-title">${lang === 'hi' ? tp.hi : tp.en}</div>
              <div class="mode-desc">${count} ${lang === 'hi' ? 'प्रश्न उपलब्ध' : 'questions available'}</div>
            </div>
          `;
        }).join('')}
      </div>

      <button class="btn btn-secondary" style="margin-top: 1.5rem;" id="back-to-modes">← ${lang === 'hi' ? 'वापस जाएं' : 'Back'}</button>
    </div>
  `;

  // Full section test
  container.querySelector('[data-topic="__full__"]').addEventListener('click', () => {
    startTest(container, mode, null);
  });

  // Topic-specific test
  container.querySelectorAll('#topic-grid .mode-card').forEach(card => {
    card.addEventListener('click', () => {
      startTest(container, mode, card.dataset.topic);
    });
  });

  // Back button
  container.querySelector('#back-to-modes').addEventListener('click', () => {
    renderSetup(container);
  });
}

function startTest(container, mode, topic) {
  const questions = getQuestions(mode, topic);
  state = {
    mode, questions,
    currentIndex: 0,
    answers: new Array(questions.length).fill(-1),
    marked: new Array(questions.length).fill(false),
    startTime: Date.now()
  };

  const timerMin = getTimerMinutes(questions.length);
  if (timerMin > 0) {
    timer = new Timer(timerMin,
      (remaining) => updateTimerDisplay(remaining),
      () => submitTest(container)
    );
    timer.start();
  }

  renderQuestion(container);
}

function updateTimerDisplay(remaining) {
  const el = document.getElementById('timer-display');
  if (!el) return;
  el.textContent = Timer.formatTime(remaining);
  el.className = 'timer';
  if (remaining <= 60) el.classList.add('danger');
  else if (remaining <= 300) el.classList.add('warning');
}

function renderQuestion(container) {
  if (!state) return;
  const q = state.questions[state.currentIndex];
  const i = state.currentIndex;
  const total = state.questions.length;

  container.innerHTML = `
    <div class="test-container">
      <div class="test-header">
        <div>
          <span class="question-number">${getLang() === 'hi' ? `${total} ${t('test.of')} ${i + 1} ${t('test.question')}` : `${t('test.question')} ${i + 1} ${t('test.of')} ${total}`}</span>
          <span class="badge badge-primary" style="margin-left:0.5rem;">${q.section.toUpperCase()}</span>
        </div>
        ${timer ? `<div id="timer-display" class="timer">${Timer.formatTime(timer.remaining)}</div>` : ''}
      </div>

      <div class="palette-legend">
        <div class="legend-item"><div class="legend-dot" style="background:var(--accent-success);"></div> ${t('test.answered')}</div>
        <div class="legend-item"><div class="legend-dot" style="background:var(--bg-tertiary);"></div> ${t('test.unanswered')}</div>
        <div class="legend-item"><div class="legend-dot" style="background:var(--accent-warning);"></div> ${t('test.marked')}</div>
      </div>

      <div class="palette" id="question-palette">
        ${state.questions.map((_, idx) => {
          let cls = '';
          if (state.answers[idx] >= 0) cls = 'answered';
          if (state.marked[idx]) cls = 'marked';
          if (idx === i) cls += ' current';
          return `<button class="palette-btn ${cls}" onclick="window.__goToQ(${idx})">${idx + 1}</button>`;
        }).join('')}
      </div>

      <div class="question-card animate-fade">
        <div class="question-text">${tBilingual(q.question)}</div>
        <div class="options-list">
          ${q.options.map((opt, oi) => `
            <button class="option-btn ${state.answers[i] === oi ? 'selected' : ''}" onclick="window.__selectOption(${oi})">
              <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
              <span>${tBilingual(opt)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="test-nav">
        <button class="btn btn-secondary" ${i === 0 ? 'disabled style="opacity:0.4"' : ''} onclick="window.__prevQ()">← ${t('test.prev')}</button>
        <button class="btn ${state.marked[i] ? 'btn-danger' : 'btn-secondary'}" onclick="window.__markReview()">
          ${state.marked[i] ? '🔖 ' + t('test.unmark_review') : '🔖 ' + t('test.mark_review')}
        </button>
        ${i === total - 1
          ? `<button class="btn btn-primary" onclick="window.__submitTest()">✅ ${t('test.submit_test')}</button>`
          : `<button class="btn btn-primary" onclick="window.__nextQ()">${t('test.next')} →</button>`
        }
      </div>
    </div>
  `;
}

window.__selectOption = function(oi) {
  if (!state) return;
  state.answers[state.currentIndex] = oi;
  renderQuestion(document.getElementById('app-main'));
};

window.__nextQ = function() {
  if (!state || state.currentIndex >= state.questions.length - 1) return;
  state.currentIndex++;
  renderQuestion(document.getElementById('app-main'));
};

window.__prevQ = function() {
  if (!state || state.currentIndex <= 0) return;
  state.currentIndex--;
  renderQuestion(document.getElementById('app-main'));
};

window.__goToQ = function(idx) {
  if (!state) return;
  state.currentIndex = idx;
  renderQuestion(document.getElementById('app-main'));
};

window.__markReview = function() {
  if (!state) return;
  state.marked[state.currentIndex] = !state.marked[state.currentIndex];
  renderQuestion(document.getElementById('app-main'));
};

window.__submitTest = function() {
  const unanswered = state.answers.filter(a => a < 0).length;
  if (unanswered > 0) {
    if (!confirm(t('test.confirm_submit'))) return;
  }
  submitTest(document.getElementById('app-main'));
};

function submitTest(container) {
  if (timer) { timer.stop(); }
  const elapsed = Math.round((Date.now() - state.startTime) / 1000);

  let correct = 0, incorrect = 0, unattempted = 0;
  const topicBreakdown = {};

  state.questions.forEach((q, i) => {
    const topic = q.topic || q.section;
    if (!topicBreakdown[topic]) topicBreakdown[topic] = { correct: 0, total: 0 };
    topicBreakdown[topic].total++;

    if (state.answers[i] < 0) { unattempted++; }
    else if (state.answers[i] === q.correct) { correct++; topicBreakdown[topic].correct++; }
    else { incorrect++; }
  });

  const total = state.questions.length;
  const score = Math.round((correct / total) * 150);

  recordTest({
    score, total, correct, mode: state.mode,
    section: state.section, timeTaken: elapsed,
    topicBreakdown
  });

  renderResults(container, { correct, incorrect, unattempted, total, score, elapsed });
}

function renderResults(container, r) {
  const qualified = r.score >= 90;
  const qualifiedReserved = r.score >= 82;
  const accuracy = r.total > 0 ? Math.round((r.correct / r.total) * 100) : 0;
  const minutes = Math.floor(r.elapsed / 60);
  const seconds = r.elapsed % 60;

  let statusColor = qualified ? '#10b981' : qualifiedReserved ? '#f59e0b' : '#ef4444';
  let statusText = qualified ? t('results.status_pass') :
    qualifiedReserved ? `${t('results.status_pass')} (OBC/SC/ST)` : t('results.status_fail');

  container.innerHTML = `
    <div class="test-container">
      <div class="page-header animate-fade">
        <h1 class="page-title">${t('results.title')}</h1>
      </div>

      <div class="result-score animate-scale">
        <div class="score-circle" style="border:6px solid ${statusColor};background:rgba(${qualified ? '16,185,129' : qualifiedReserved ? '245,158,11' : '239,68,68'},0.08);">
          <div>
            <div style="font-size:var(--text-4xl);font-weight:900;color:${statusColor};">${r.score}</div>
            <div style="font-size:var(--text-sm);color:var(--text-secondary);">${t('results.out_of')} 150</div>
          </div>
        </div>
        <div style="font-size:var(--text-xl);font-weight:700;color:${statusColor};">${statusText}</div>
      </div>

      <div class="dashboard-grid" style="margin-bottom:2rem;">
        <div class="stat-card animate-fade-up stagger-1">
          <div class="stat-icon" style="background:rgba(16,185,129,0.15);color:#34d399;">✅</div>
          <div class="stat-content">
            <div class="stat-value">${r.correct}</div>
            <div class="stat-label">${t('results.correct')}</div>
          </div>
        </div>
        <div class="stat-card animate-fade-up stagger-2">
          <div class="stat-icon" style="background:rgba(239,68,68,0.15);color:#f87171;">❌</div>
          <div class="stat-content">
            <div class="stat-value">${r.incorrect}</div>
            <div class="stat-label">${t('results.incorrect')}</div>
          </div>
        </div>
        <div class="stat-card animate-fade-up stagger-3">
          <div class="stat-icon" style="background:rgba(139,92,246,0.15);color:#a78bfa;">⏭️</div>
          <div class="stat-content">
            <div class="stat-value">${r.unattempted}</div>
            <div class="stat-label">${t('results.unattempted')}</div>
          </div>
        </div>
        <div class="stat-card animate-fade-up stagger-4">
          <div class="stat-icon" style="background:rgba(6,182,212,0.15);color:#22d3ee;">🎯</div>
          <div class="stat-content">
            <div class="stat-value">${accuracy}%</div>
            <div class="stat-label">${t('results.accuracy')}</div>
          </div>
        </div>
      </div>

      <div style="text-align:center;color:var(--text-secondary);font-size:var(--text-sm);margin-bottom:1.5rem;">
        ${t('results.time_taken')}: ${minutes}m ${seconds}s
      </div>

      <div style="margin-bottom:1.5rem;">
        <h3 style="margin-bottom:1rem;">${t('results.review_answers')}</h3>
        ${state.questions.map((q, i) => {
          const userAns = state.answers[i];
          const isCorrect = userAns === q.correct;
          const isUnanswered = userAns < 0;
          return `
            <div class="question-card" style="border-left:4px solid ${isCorrect ? 'var(--accent-success)' : isUnanswered ? 'var(--text-muted)' : 'var(--accent-danger)'};">
              <div class="question-number">${t('test.question')} ${i + 1} <span class="badge ${isCorrect ? 'badge-success' : isUnanswered ? 'badge-primary' : 'badge-danger'}">${isCorrect ? '✓' : isUnanswered ? '—' : '✗'}</span></div>
              <div class="question-text" style="font-size:var(--text-base);">${tBilingual(q.question)}</div>
              <div class="options-list">
                ${q.options.map((opt, oi) => {
                  let cls = '';
                  if (oi === q.correct) cls = 'correct';
                  else if (oi === userAns && !isCorrect) cls = 'wrong';
                  return `<div class="option-btn ${cls}" style="cursor:default;">
                    <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
                    <span>${tBilingual(opt)}</span>
                  </div>`;
                }).join('')}
              </div>
              <div class="explanation"><strong>${t('results.explanation')}:</strong> ${tBilingual(q.explanation)}</div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary btn-lg" onclick="navigateTo('/mock-test')">🔄 ${t('results.retake_test')}</button>
        <button class="btn btn-secondary btn-lg" onclick="navigateTo('/dashboard')">🏠 ${t('results.back_home')}</button>
      </div>
    </div>
  `;
}

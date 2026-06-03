import { t } from '../utils/i18n.js';

export function renderExamInfo(container) {
  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">ℹ️ ${t('exam_info.title')}</h1>
      <p class="page-subtitle">${t('exam_info.subtitle')}</p>
    </div>

    <div class="card animate-fade-up stagger-1" style="margin-bottom:1.5rem;">
      <h2 style="font-size:var(--text-xl);margin-bottom:1rem;">📊 ${t('exam_info.pattern')}</h2>
      <table class="info-table">
        <thead>
          <tr><th>${t('exam_info.section')}</th><th>${t('exam_info.questions')}</th><th>${t('exam_info.marks')}</th></tr>
        </thead>
        <tbody>
          <tr><td>${t('test.cdp')}</td><td>30</td><td>30</td></tr>
          <tr><td>${t('test.lang1')}</td><td>30</td><td>30</td></tr>
          <tr><td>${t('test.lang2')}</td><td>30</td><td>30</td></tr>
          <tr><td>${t('test.social')}</td><td>60</td><td>60</td></tr>
          <tr style="font-weight:700;border-top:2px solid var(--border-active);">
            <td>${t('exam_info.total')}</td><td>150</td><td>150</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="card animate-fade-up stagger-2" style="margin-bottom:1.5rem;">
      <h2 style="font-size:var(--text-xl);margin-bottom:1rem;">🎯 ${t('exam_info.qualifying')}</h2>
      <table class="info-table">
        <thead>
          <tr><th>${t('exam_info.category')}</th><th>${t('exam_info.percentage')}</th><th>${t('exam_info.min_marks')}</th></tr>
        </thead>
        <tbody>
          <tr><td>${t('exam_info.general')}</td><td>60%</td><td>90 / 150</td></tr>
          <tr><td>${t('exam_info.reserved')}</td><td>55%</td><td>82 / 150</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card animate-fade-up stagger-3" style="margin-bottom:1.5rem;">
      <h2 style="font-size:var(--text-xl);margin-bottom:1rem;">📌 ${t('exam_info.key_points')}</h2>
      <ul style="list-style:disc;padding-left:1.5rem;font-size:var(--text-sm);line-height:2;color:var(--text-secondary);">
        <li>CTET is conducted by <strong style="color:var(--text-primary);">CBSE</strong> in offline (pen-and-paper) mode.</li>
        <li>Duration: <strong style="color:var(--text-primary);">2 hours 30 minutes</strong> (150 minutes).</li>
        <li><strong style="color:var(--accent-success);">No negative marking</strong> — attempt all questions.</li>
        <li>CTET certificate has <strong style="color:var(--text-primary);">lifetime validity</strong>.</li>
        <li>Questions are available in <strong style="color:var(--text-primary);">Hindi and English</strong>.</li>
        <li>Social Studies section: 40 content + 20 pedagogy questions.</li>
        <li>~50% of all questions are <strong style="color:var(--accent-warning);">pedagogy-based</strong>.</li>
      </ul>
    </div>

    <div class="card animate-fade-up stagger-4" style="margin-bottom:1.5rem;">
      <h2 style="font-size:var(--text-xl);margin-bottom:1rem;">💡 ${t('exam_info.tips')}</h2>
      <ul style="list-style:disc;padding-left:1.5rem;font-size:var(--text-sm);line-height:2;color:var(--text-secondary);">
        <li><strong style="color:var(--text-primary);">Master CDP:</strong> Focus on Piaget, Vygotsky, Kohlberg — 3-4 questions each, every paper.</li>
        <li><strong style="color:var(--text-primary);">NCERT is king:</strong> Read NCERT books for Classes VI–VIII for Social Studies content.</li>
        <li><strong style="color:var(--text-primary);">Pedagogy matters:</strong> Don't skip teaching methodology — it's 50% of the exam.</li>
        <li><strong style="color:var(--text-primary);">PYQs are gold:</strong> Exam pattern is stable — 60-70% concepts repeat from past papers.</li>
        <li><strong style="color:var(--text-primary);">Time management:</strong> 1 minute per question. Don't spend >2 min on any question.</li>
        <li><strong style="color:var(--text-primary);">No negative marking:</strong> ALWAYS attempt every question — never leave blanks.</li>
        <li><strong style="color:var(--text-primary);">Child-centric answers:</strong> When confused, pick the most inclusive, supportive option.</li>
        <li><strong style="color:var(--text-primary);">Know policies:</strong> NEP 2020, NCF 2005, RTE 2009 — at least 2-3 questions guaranteed.</li>
      </ul>
    </div>

    <div class="card animate-fade-up stagger-5">
      <h2 style="font-size:var(--text-xl);margin-bottom:1rem;">📚 ${t('exam_info.syllabus')}</h2>
      <div style="display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));">
        <div style="padding:1rem;background:var(--bg-glass);border-radius:var(--radius-md);border:1px solid var(--border-primary);">
          <h3 style="font-size:var(--text-base);color:var(--color-cdp);margin-bottom:0.5rem;">CDP (30 Questions)</h3>
          <ul style="font-size:var(--text-xs);color:var(--text-secondary);list-style:disc;padding-left:1rem;line-height:1.8;">
            <li>Child Development (15 Qs): Piaget, Vygotsky, Kohlberg, Heredity vs Environment, Gender</li>
            <li>Inclusive Education (5 Qs): Special needs, Diverse backgrounds, Gifted children</li>
            <li>Learning & Pedagogy (10 Qs): Learning theories, Motivation, Assessment, NEP/NCF/RTE</li>
          </ul>
        </div>
        <div style="padding:1rem;background:var(--bg-glass);border-radius:var(--radius-md);border:1px solid var(--border-primary);">
          <h3 style="font-size:var(--text-base);color:var(--color-lang);margin-bottom:0.5rem;">Languages (30+30 Questions)</h3>
          <ul style="font-size:var(--text-xs);color:var(--text-secondary);list-style:disc;padding-left:1rem;line-height:1.8;">
            <li>Comprehension: Unseen passages (prose & poetry)</li>
            <li>Pedagogy: Language acquisition vs learning, LSRW, Multilingual classrooms, TLMs</li>
            <li>Teaching methods, Remedial teaching, CCE</li>
          </ul>
        </div>
        <div style="padding:1rem;background:var(--bg-glass);border-radius:var(--radius-md);border:1px solid var(--border-primary);">
          <h3 style="font-size:var(--text-base);color:var(--color-social);margin-bottom:0.5rem;">Social Studies (60 Questions)</h3>
          <ul style="font-size:var(--text-xs);color:var(--text-secondary);list-style:disc;padding-left:1rem;line-height:1.8;">
            <li>History: Ancient, Medieval, Modern India, National Movement</li>
            <li>Geography: India's physical features, Climate, Resources, Agriculture</li>
            <li>Social & Political Life: Constitution, Democracy, Judiciary, Panchayati Raj</li>
            <li>Pedagogy: Teaching objectives, Methods, Assessment in SST</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

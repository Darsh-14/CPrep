import { t, tBilingual, getLang } from '../utils/i18n.js';
import mindmapsData from '../data/mindmaps.json';
import mermaid from 'mermaid';

let selectedCategory = null;
let selectedTopic = null;
let renderCount = 0;
let currentContainer = null;

window.mindmapNodeClick = (topicId) => {
  if (currentContainer && selectedCategory) {
    // Strip any quotes that Mermaid might pass along in the argument
    selectedTopic = String(topicId).replace(/['"]/g, ''); 
    renderView(currentContainer);
  }
};

export function renderMindMaps(container) {
  currentContainer = container;
  selectedCategory = null;
  selectedTopic = null;
  renderView(container);
}

function renderView(container) {
  const cats = mindmapsData.categories;

  container.innerHTML = `
    <div class="page-header animate-fade">
      <h1 class="page-title">🧠 ${t('mindmaps.title')}</h1>
      <p class="page-subtitle">${t('mindmaps.subtitle')}</p>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h3 style="font-size:var(--text-base);color:var(--text-secondary);margin-bottom:0.75rem;">Select a category:</h3>
      <div class="tabs" id="cat-tabs">
        ${cats.map(c => `
          <button class="tab ${selectedCategory === c.id ? 'active' : ''}" data-cat="${c.id}" style="${selectedCategory === c.id ? 'border-color:' + c.color + ';color:' + c.color + ';background:' + c.color + '15;' : ''}">
            ${tBilingual(c.label)}
          </button>
        `).join('')}
      </div>
    </div>

    ${selectedCategory ? renderTopicSelector(cats.find(c => c.id === selectedCategory)) : ''}

    <div id="mindmap-render-area">
      ${selectedTopic ? renderDiagram() : `
        <div class="card" style="text-align:center;padding:3rem;color:var(--text-muted);">
          <div style="font-size:3rem;margin-bottom:1rem;">🗺️</div>
          <p style="font-size:var(--text-base);">Select a category and topic above to generate a mind map</p>
          <p style="font-size:var(--text-sm);margin-top:0.5rem;">विषय चुनें और माइंड मैप बनाएं</p>
        </div>
      `}
    </div>
  `;

  container.querySelectorAll('#cat-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      selectedCategory = tab.dataset.cat;
      selectedTopic = null;
      renderView(container);
    });
  });

  if (selectedCategory) {
    container.querySelectorAll('#topic-tabs .tab').forEach(tab => {
      tab.addEventListener('click', () => {
        selectedTopic = tab.dataset.topic;
        renderView(container);
      });
    });
  }

  if (selectedTopic) {
    setTimeout(() => {
      if (mermaid) {
        mermaid.initialize({
          startOnLoad: false, theme: 'default',
          securityLevel: 'loose',
          themeVariables: {
            primaryColor: '#ede9fe', primaryTextColor: '#1d1d1f',
            primaryBorderColor: '#6366f1', lineColor: '#d1d5db',
            secondaryColor: '#f0f9ff', tertiaryColor: '#f5f5f7',
            fontFamily: '-apple-system, BlinkMacSystemFont, SF Pro Display, Segoe UI, sans-serif', fontSize: '14px'
          }
        });
        renderCount++;
        const el = document.getElementById('mermaid-target');
        if (el) {
          const id = 'mm-' + renderCount;
          mermaid.render(id, el.textContent).then(({svg}) => {
            el.innerHTML = svg;
          }).catch((err) => {
             console.error("Mermaid rendering failed:", err);
          });
        }
      }
    }, 100);
  }
}

function renderTopicSelector(cat) {
  if (!cat) return '';
  return `
    <div style="margin-bottom:1.5rem;" class="animate-fade">
      <h3 style="font-size:var(--text-base);color:var(--text-secondary);margin-bottom:0.75rem;">Select a topic:</h3>
      <div class="tabs" id="topic-tabs" style="flex-wrap:wrap;">
        ${cat.topics.map(tp => `
          <button class="tab ${selectedTopic === tp.id ? 'active' : ''}" data-topic="${tp.id}">
            ${tBilingual(tp.label)}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDiagram() {
  const cat = mindmapsData.categories.find(c => c.id === selectedCategory);
  if (!cat) return '';
  const topic = cat.topics.find(t => t.id === selectedTopic);
  if (!topic) return '';
  const diagramStr = getLang() === 'hi' && topic.diagram_hi ? topic.diagram_hi : topic.diagram_en;

  return `
    <div class="mindmap-container animate-scale">
      <div class="mindmap-title" style="color:${cat.color};">
        ${tBilingual(topic.label)}
      </div>
      <div style="overflow-x:auto;padding:1rem 0;">
        <pre class="mermaid" id="mermaid-target">${diagramStr}</pre>
      </div>
    </div>
  `;
}

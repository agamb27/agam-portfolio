import './style.css';
import { initCircuitBackground } from './circuit-bg.js';
import { initProjectModal } from './project-modal.js';
import { enableTilt } from './tilt.js';
import { initMobileNav } from './nav.js';
import { projects } from './projects-data.js';

initCircuitBackground(document.getElementById('circuit-bg'));
initProjectModal();
initMobileNav();

const grid = document.getElementById('allProjectsGrid');
const searchInput = document.getElementById('projectSearch');
const noResults = document.getElementById('noResults');

function cardHTML(id, p, i) {
  const isSpecial = p.status.toLowerCase().includes('progress') || p.status.toLowerCase().includes('planned');
  const searchBlob = [p.title, p.summary, ...p.stack].join(' ').toLowerCase();
  const bannerStyle = p.banner ? ` style="background-image:url('${p.banner}')"` : '';
  const bannerAttrs = p.banner ? '' : ` data-pattern="${i % 4}"`;
  return `
    <div class="proj-card-all panel" data-project="${id}" data-search="${searchBlob}">
      <div class="tick-bl"></div><div class="tick-br"></div>
      <div class="proj-banner${p.banner ? ' has-image' : ''}"${bannerAttrs}${bannerStyle}></div>
      <div class="proj-card-all-body">
        <div class="proj-card-all-top">
          <h3>${p.title}</h3>
          <span class="tag${isSpecial ? ' amber' : ''}">${p.status}</span>
        </div>
        <p class="desc">${p.summary}</p>
        <div class="stack">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
        <a href="#" class="proj-link" data-project="${id}">View case study →</a>
      </div>
    </div>
  `;
}

const entries = Object.entries(projects);
grid.innerHTML = entries.map(([id, p], i) => cardHTML(id, p, i)).join('');
enableTilt('.proj-card-all');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  grid.querySelectorAll('.proj-card-all').forEach((card) => {
    const match = card.dataset.search.includes(q);
    card.style.display = match ? '' : 'none';
    if (match) visibleCount++;
  });
  noResults.style.display = visibleCount === 0 ? 'block' : 'none';
});

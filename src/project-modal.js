import { projects } from './projects-data.js';

// Wires up the project modal. Expects the modal markup (from the
// #modal-overlay template used on both index.html and projects.html)
// to already be present in the page.
export function initProjectModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return { open() {} };

  const modalClose = document.getElementById('modal-close');
  const modalBanner = document.getElementById('modal-banner');
  const modalMedia = document.getElementById('modal-media');
  const modalTitle = document.getElementById('modal-title');
  const modalStatus = document.getElementById('modal-status');
  const modalStack = document.getElementById('modal-stack');
  const modalProblem = document.getElementById('modal-problem');
  const modalApproach = document.getElementById('modal-approach');
  const modalResult = document.getElementById('modal-result');
  const modalLinks = document.getElementById('modal-links');

  function open(id) {
    const p = projects[id];
    if (!p) return;
    modalTitle.textContent = p.title;
    modalStatus.textContent = p.status;
    modalStatus.classList.toggle(
      'amber',
      p.status.toLowerCase().includes('progress') || p.status.toLowerCase().includes('planned')
    );
    modalStack.innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
    modalProblem.textContent = p.problem;
    modalApproach.textContent = p.approach;
    modalResult.textContent = p.result;

    if (modalBanner) {
      modalBanner.style.backgroundImage = p.banner ? `url("${p.banner}")` : '';
      modalBanner.classList.toggle('has-image', Boolean(p.banner));
    }

    if (modalMedia) {
      let mediaHTML = '';
      if (p.video) {
        mediaHTML += `<video controls preload="metadata" ${p.banner ? `poster="${p.banner}"` : ''} src="${p.video}"></video>`;
      }
      if (p.gallery && p.gallery.length) {
        mediaHTML += p.gallery.map((src) => `<img src="${src}" alt="">`).join('');
      }
      modalMedia.innerHTML = mediaHTML;
    }

    if (modalLinks) {
      modalLinks.innerHTML =
        p.links && p.links.length
          ? p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} →</a>`).join('')
          : '';
    }

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (modalMedia) modalMedia.innerHTML = ''; // stop any playing video
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('.proj-link');
    if (link) {
      e.preventDefault();
      open(link.dataset.project);
    }
  });

  modalClose.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  return { open, close };
}

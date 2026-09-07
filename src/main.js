import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initCircuitBackground } from './circuit-bg.js';
import { projects } from './projects-data.js';
import { terms } from './academics-data.js';

gsap.registerPlugin(ScrollTrigger);

/* ---------------- Circuit-trace background ---------------- */
initCircuitBackground(document.getElementById('circuit-bg'));

/* ---------------- 3D hero model (desktop only — code-split, loads after first paint) ---------------- */
let heroModel = { setScrollProgress() {} }; // no-op on mobile or until the module streams in
const heroCanvas = document.getElementById('hero-model');
if (window.innerWidth > 860 && heroCanvas) {
  import('./hero-model.js').then(({ initHeroModel }) => {
    heroModel = initHeroModel(heroCanvas);
  });
} else if (heroCanvas) {
  heroCanvas.style.display = 'none';
}

/* ---------------- Hero entrance ---------------- */
gsap.timeline({ defaults: { ease: 'power3.out' } })
  .from('[data-hero]', { opacity: 0, y: 24, duration: 0.8, stagger: 0.12 });

/* ---------------- Scroll-scrubbed hero animation ---------------- */
// As the hero section scrolls out of view, the gear assembly tumbles
// away and fades — tied directly to scroll position, not just a fade-in.
ScrollTrigger.create({
  trigger: '#hero',
  start: 'top top',
  end: 'bottom top',
  scrub: 0.4,
  onUpdate: (self) => heroModel.setScrollProgress(self.progress),
});

/* ---------------- Typewriter ---------------- */
const words = ['Robotics', 'Embedded Systems', 'Controls & Automation', 'Mechanical Design'];
const typewriterEl = document.getElementById('typewriter');
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function tickTypewriter() {
  const current = words[wordIndex];
  if (!deleting) {
    charIndex++;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(tickTypewriter, 1400);
      return;
    }
  } else {
    charIndex--;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(tickTypewriter, deleting ? 35 : 65);
}
tickTypewriter();

/* ---------------- Live telemetry strip ---------------- */
const timeEl = document.getElementById('tele-time');
const scrollEl = document.getElementById('tele-scroll');

function updateClock() {
  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString([], { hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

function updateScrollPct() {
  const h = document.documentElement;
  const pct = Math.min(100, Math.round((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100));
  scrollEl.textContent = `${pct || 0}%`;
}
window.addEventListener('scroll', updateScrollPct, { passive: true });
updateScrollPct();

/* ---------------- Academics accordion ---------------- */
const academicsList = document.getElementById('academicsList');

function courseRowHTML(course) {
  return `
    <div class="course-row" data-code="${course.code}">
      <span class="course-code mono">${course.code}</span>
      <span class="course-name">${course.name}</span>
      <span class="course-chev mono">▸</span>
    </div>
    <div class="course-notes">
      <div class="course-notes-inner">
        ${
          course.notes
            ? `<a href="${course.notes}" target="_blank" rel="noopener">📄 Open course notes (PDF) →</a>`
            : `<span class="no-notes">Notes not uploaded yet.</span>`
        }
      </div>
    </div>
  `;
}

function termHTML(term) {
  return `
    <div class="academic-term panel" data-term="${term.id}">
      <div class="tick-bl"></div><div class="tick-br"></div>
      <div class="academic-term-head">
        <h3>${term.label}</h3>
        <span class="term-meta"><span>${term.courses.length} courses</span><span class="chev">⌄</span></span>
      </div>
      <div class="term-courses">
        <div class="term-courses-inner">
          ${term.courses.map(courseRowHTML).join('')}
        </div>
      </div>
    </div>
  `;
}

if (academicsList) {
  academicsList.innerHTML = terms.map(termHTML).join('');

  academicsList.querySelectorAll('.academic-term').forEach((termEl, i) => {
    const head = termEl.querySelector('.academic-term-head');
    const body = termEl.querySelector('.term-courses');
    const isLast = i === terms.length - 1; // open the most recent term by default

    function setOpen(open) {
      termEl.classList.toggle('open', open);
      if (open) {
        gsap.set(body, { height: 'auto' });
        const h = body.offsetHeight;
        gsap.fromTo(body, { height: 0 }, { height: h, duration: 0.4, ease: 'power2.out', onComplete: () => gsap.set(body, { height: 'auto' }) });
      } else {
        gsap.to(body, { height: 0, duration: 0.35, ease: 'power2.in' });
      }
    }

    head.addEventListener('click', () => setOpen(!termEl.classList.contains('open')));
    if (isLast) setOpen(true);
  });

  academicsList.querySelectorAll('.course-row').forEach((row) => {
    const notes = row.nextElementSibling; // .course-notes
    row.addEventListener('click', () => {
      const open = row.classList.toggle('open');
      if (open) {
        gsap.set(notes, { height: 'auto' });
        const h = notes.offsetHeight;
        gsap.fromTo(notes, { height: 0 }, { height: h, duration: 0.3, ease: 'power2.out', onComplete: () => gsap.set(notes, { height: 'auto' }) });
      } else {
        gsap.to(notes, { height: 0, duration: 0.25, ease: 'power2.in' });
      }
    });
  });
}

/* ---------------- Scroll-triggered reveals ---------------- */
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
  });
});

gsap.utils.toArray('.proj-grid .proj-card').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    delay: i * 0.12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.proj-grid', start: 'top 85%', toggleActions: 'play none none none' },
  });
});

/* ---------------- Tilt/parallax project cards (skip on touch — a hover effect makes no sense there) ---------------- */
const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
function attachTilt(card) {
  const maxTilt = 8;
  function onMove(e) {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      translateY: -4,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true,
    });
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
  }
  function onLeave() {
    gsap.to(card, { rotateX: 0, rotateY: 0, translateY: 0, duration: 0.5, ease: 'power2.out', overwrite: true });
  }
  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerleave', onLeave);
}
if (supportsHover) {
  document.querySelectorAll('.proj-card').forEach(attachTilt);
}

/* ---------------- Mobile nav ---------------- */
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });
}

/* ---------------- View all projects (animated expand) ---------------- */
const viewAllBtn = document.getElementById('viewAllBtn');
const moreProjects = document.getElementById('more-projects');
let expanded = false;

viewAllBtn.addEventListener('click', () => {
  expanded = !expanded;
  viewAllBtn.classList.toggle('open', expanded);
  viewAllBtn.firstChild.textContent = expanded ? 'Hide extra projects ' : 'View all projects ';

  if (expanded) {
    gsap.set(moreProjects, { display: 'grid', height: 'auto' });
    const fullHeight = moreProjects.offsetHeight;
    gsap.fromTo(
      moreProjects,
      { height: 0, opacity: 0, marginTop: 0 },
      {
        height: fullHeight, opacity: 1, marginTop: 20, duration: 0.5, ease: 'power2.out',
        onComplete: () => gsap.set(moreProjects, { height: 'auto' }),
      }
    );
    gsap.fromTo(
      moreProjects.querySelectorAll('.proj-card'),
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, delay: 0.15, ease: 'power2.out' }
    );
  } else {
    gsap.to(moreProjects, { height: 0, opacity: 0, marginTop: 0, duration: 0.4, ease: 'power2.in' });
  }
});

/* ---------------- Deep-dive project modal ---------------- */
const overlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalStatus = document.getElementById('modal-status');
const modalStack = document.getElementById('modal-stack');
const modalProblem = document.getElementById('modal-problem');
const modalApproach = document.getElementById('modal-approach');
const modalResult = document.getElementById('modal-result');

function openModal(id) {
  const p = projects[id];
  if (!p) return;
  modalTitle.textContent = p.title;
  modalStatus.textContent = p.status;
  modalStatus.classList.toggle('amber', p.status.toLowerCase().includes('progress'));
  modalStack.innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
  modalProblem.textContent = p.problem;
  modalApproach.textContent = p.approach;
  modalResult.textContent = p.result;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('.proj-link');
  if (link) {
    e.preventDefault();
    openModal(link.dataset.project);
  }
});

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

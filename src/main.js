import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initCircuitBackground } from './circuit-bg.js';
import { initProjectModal } from './project-modal.js';
import { enableTilt } from './tilt.js';
import { initMobileNav } from './nav.js';
import { terms } from './academics-data.js';
import { simulate, drawPidChart } from './pid-sim.js';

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

/* ---------------- Hero entrance is pure CSS now (see style.css) ---------------- */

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
try {
  const academicsList = document.getElementById('academicsList');

function courseRowHTML(course) {
  const resources = [];
  if (course.link) resources.push(`<a href="${course.link}" target="_blank" rel="noopener">🔗 Course description →</a>`);
  if (course.notes) resources.push(`<a href="${course.notes}" target="_blank" rel="noopener">📄 Open course notes (PDF) →</a>`);
  return `
    <div class="course-row" data-code="${course.code}">
      <span class="course-code mono">${course.code}</span>
      <span class="course-name">${course.name}</span>
      <span class="course-chev mono">▸</span>
    </div>
    <div class="course-notes">
      <div class="course-notes-inner">
        ${resources.length ? resources.join('') : `<span class="no-notes">Notes not uploaded yet.</span>`}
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
    const shouldOpen = terms[i].current === true;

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
    if (shouldOpen) setOpen(true);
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
} catch (err) {
  console.error('Academics section failed to render:', err);
}

/* ---------------- Scroll-triggered reveals ----------------
   Elements are visible by default in CSS; we only hide them here,
   in JS, right before animating — so if this script never runs,
   nothing is ever stuck invisible. */
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.set(el, { opacity: 0, y: 22 });
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
  });
});

gsap.utils.toArray('.proj-grid .proj-card').forEach((el, i) => {
  gsap.set(el, { opacity: 0, y: 22 });
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    delay: i * 0.12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.proj-grid', start: 'top 85%', toggleActions: 'play none none none' },
  });
});

/* ---------------- Tilt/parallax project cards ---------------- */
enableTilt('.proj-card');

/* ---------------- Mobile nav ---------------- */
initMobileNav();

/* ---------------- Deep-dive project modal (shared module) ---------------- */
initProjectModal();

/* ---------------- PID simulator ---------------- */
try {
  const canvas = document.getElementById('pidChart');
  const kp = document.getElementById('kp');
  const ki = document.getElementById('ki');
  const kd = document.getElementById('kd');
  const kpVal = document.getElementById('kpVal');
  const kiVal = document.getElementById('kiVal');
  const kdVal = document.getElementById('kdVal');
  const resetBtn = document.getElementById('simReset');

  if (canvas && kp && ki && kd) {
    const DEFAULTS = { kp: 2, ki: 0.3, kd: 0.8 };

    function render() {
      const kpN = parseFloat(kp.value);
      const kiN = parseFloat(ki.value);
      const kdN = parseFloat(kd.value);
      kpVal.textContent = kpN.toFixed(2);
      kiVal.textContent = kiN.toFixed(2);
      kdVal.textContent = kdN.toFixed(2);
      const points = simulate(kpN, kiN, kdN);
      drawPidChart(canvas, points, 1);
    }

    [kp, ki, kd].forEach((el) => el.addEventListener('input', render));
    window.addEventListener('resize', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        kp.value = DEFAULTS.kp;
        ki.value = DEFAULTS.ki;
        kd.value = DEFAULTS.kd;
        render();
      });
    }
    render();
  }
} catch (err) {
  console.error('PID simulator failed to init:', err);
}

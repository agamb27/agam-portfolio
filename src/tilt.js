import gsap from 'gsap';

const supportsHover =
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function attachTilt(card) {
  const maxTilt = 8;
  function onMove(e) {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    gsap.to(card, { rotateX: rotX, rotateY: rotY, translateY: -4, duration: 0.3, ease: 'power2.out', overwrite: true });
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
  }
  function onLeave() {
    gsap.to(card, { rotateX: 0, rotateY: 0, translateY: 0, duration: 0.5, ease: 'power2.out', overwrite: true });
  }
  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerleave', onLeave);
}

// Skips entirely on touch devices — a hover tilt effect makes no sense there.
export function enableTilt(selector) {
  if (!supportsHover) return;
  document.querySelectorAll(selector).forEach(attachTilt);
}

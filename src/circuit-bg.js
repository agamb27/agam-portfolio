// Animated circuit-board background: nodes connected by traces,
// with a glow that follows the cursor and periodic signal pulses.

export function initCircuitBackground(canvas) {
  const ctx = canvas.getContext('2d');
  let width, height, nodes, dpr;
  const mouse = { x: -9999, y: -9999 };
  const NODE_COUNT_DIVISOR = 26000; // lower = more nodes
  const MAX_DIST = 150;
  const pulses = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(24, Math.floor((width * height) / NODE_COUNT_DIVISOR));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));
  }

  function spawnPulse() {
    if (nodes.length < 2) return;
    const a = nodes[Math.floor(Math.random() * nodes.length)];
    // find a neighbor within range
    let b = null;
    let best = Infinity;
    for (const n of nodes) {
      if (n === a) continue;
      const d = Math.hypot(n.x - a.x, n.y - a.y);
      if (d < MAX_DIST && d < best) {
        best = d;
        b = n;
      }
    }
    if (b) pulses.push({ a, b, t: 0 });
  }

  let pulseTimer = setInterval(spawnPulse, 500);

  function step() {
    ctx.clearRect(0, 0, width, height);

    // update node positions
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }

    // draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < MAX_DIST) {
          const mdist = Math.min(
            Math.hypot(mouse.x - a.x, mouse.y - a.y),
            Math.hypot(mouse.x - b.x, mouse.y - b.y)
          );
          const proximity = Math.max(0, 1 - mdist / 260);
          const baseAlpha = (1 - d / MAX_DIST) * 0.12;
          const alpha = baseAlpha + proximity * 0.35;
          ctx.strokeStyle = proximity > 0.15
            ? `rgba(138, 148, 132, ${Math.min(alpha, 0.6)})`
            : `rgba(138, 148, 132, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // draw nodes
    for (const n of nodes) {
      const mdist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
      const proximity = Math.max(0, 1 - mdist / 200);
      const r = 1.4 + proximity * 1.8;
      ctx.fillStyle = proximity > 0.2
        ? `rgba(201, 98, 44, ${0.4 + proximity * 0.5})`
        : `rgba(138, 148, 132, 0.35)`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // draw pulses traveling along traces
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += 0.02;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const x = p.a.x + (p.b.x - p.a.x) * p.t;
      const y = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.fillStyle = 'rgba(201, 98, 44, 0.9)';
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(step);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('pointerleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  resize();
  requestAnimationFrame(step);
}

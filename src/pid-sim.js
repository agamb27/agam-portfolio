// A small, self-contained PID simulator. The "plant" being controlled is a
// simple mass-with-friction (like a motor moving an arm to a target angle) —
// simple enough to reason about, but it visibly overshoots/oscillates with
// bad gains and settles smoothly with good ones, which is the whole point.

export function simulate(kp, ki, kd, options = {}) {
  const {
    steps = 240,
    dt = 0.04,
    mass = 1,
    damping = 1.2,
    target = 1,
    uMax = 25,
  } = options;

  let x = 0;
  let v = 0;
  let integral = 0;
  let prevError = target - x;
  const points = [];

  for (let i = 0; i < steps; i++) {
    const error = target - x;
    integral += error * dt;
    const derivative = (error - prevError) / dt;
    let u = kp * error + ki * integral + kd * derivative;
    u = Math.max(-uMax, Math.min(uMax, u));
    const accel = (u - damping * v) / mass;
    v += accel * dt;
    x += v * dt;
    prevError = error;
    points.push(x);
  }
  return points;
}

export function drawPidChart(canvas, points, target = 1) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const maxVal = Math.max(target * 1.6, ...points, 0.1);
  const minVal = Math.min(0, ...points);
  const range = maxVal - minVal || 1;
  const pad = 18;
  const plotW = w - pad * 2;
  const plotH = h - pad * 2;

  const yFor = (val) => pad + plotH - ((val - minVal) / range) * plotH;
  const xFor = (i) => pad + (i / (points.length - 1)) * plotW;

  // grid
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const gy = pad + (plotH / 4) * g;
    ctx.beginPath();
    ctx.moveTo(pad, gy);
    ctx.lineTo(w - pad, gy);
    ctx.stroke();
  }

  // target line (dashed)
  ctx.strokeStyle = '#8A9484';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.5;
  const ty = yFor(target);
  ctx.beginPath();
  ctx.moveTo(pad, ty);
  ctx.lineTo(w - pad, ty);
  ctx.stroke();
  ctx.setLineDash([]);

  // response line
  ctx.strokeStyle = '#C9622C';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  points.forEach((val, i) => {
    const px = xFor(i);
    const py = yFor(val);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();
}

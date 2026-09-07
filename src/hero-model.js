import * as THREE from 'three';

// Builds a wireframe gear shape (blueprint style) as an extruded outline.
function createGearShape(teeth, outerRadius, innerRadius, hubRadius) {
  const shape = new THREE.Shape();
  const toothAngle = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * toothAngle;
    const a1 = a0 + toothAngle * 0.35;
    const a2 = a0 + toothAngle * 0.5;
    const a3 = a0 + toothAngle * 0.85;
    const pts = [
      [Math.cos(a0) * innerRadius, Math.sin(a0) * innerRadius],
      [Math.cos(a1) * outerRadius, Math.sin(a1) * outerRadius],
      [Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius],
      [Math.cos(a3) * innerRadius, Math.sin(a3) * innerRadius],
    ];
    pts.forEach(([x, y], idx) => {
      if (i === 0 && idx === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, hubRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function makeGearMesh(teeth, outerRadius, innerRadius, hubRadius, depth, color) {
  const shape = createGearShape(teeth, outerRadius, innerRadius, hubRadius);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 2 });
  const edges = new THREE.EdgesGeometry(geometry, 1);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 });
  return new THREE.LineSegments(edges, material);
}

export function initHeroModel(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const group = new THREE.Group();

  const bigGear = makeGearMesh(20, 4.2, 3.7, 0.9, 0.35, 0xff8a3d);
  bigGear.position.set(-1.6, 0, 0);
  group.add(bigGear);

  const smallGear = makeGearMesh(12, 2.4, 2.05, 0.6, 0.35, 0x4fd1c5);
  smallGear.position.set(3.0, 0.2, 0.4);
  group.add(smallGear);

  group.rotation.x = 0.5;
  group.rotation.y = -0.3;
  scene.add(group);

  let userRotX = 0, userRotY = 0;
  let dragging = false;
  let lastX = 0, lastY = 0;
  let autoSpin = 0;
  let scrollProgress = 0;

  function onDown(e) {
    dragging = true;
    lastX = e.clientX ?? e.touches?.[0]?.clientX;
    lastY = e.clientY ?? e.touches?.[0]?.clientY;
  }
  function onMove(e) {
    if (!dragging) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX;
    const y = e.clientY ?? e.touches?.[0]?.clientY;
    userRotY += (x - lastX) * 0.008;
    userRotX += (y - lastY) * 0.008;
    userRotX = Math.max(-1, Math.min(1, userRotX));
    lastX = x;
    lastY = y;
  }
  function onUp() { dragging = false; }

  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', (e) => { canvas.style.cursor = 'grabbing'; onDown(e); });
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', (e) => { canvas.style.cursor = 'grab'; onUp(e); });
  canvas.addEventListener('touchstart', onDown, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onUp);

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  function animate() {
    autoSpin += 0.0018;
    bigGear.rotation.z = autoSpin;
    smallGear.rotation.z = -autoSpin * (20 / 12); // mesh ratio

    group.rotation.x = 0.5 + userRotX + scrollProgress * 0.9;
    group.rotation.y = -0.3 + userRotY + scrollProgress * 0.6;
    group.position.y = -scrollProgress * 1.2;

    const mat1 = bigGear.material;
    const mat2 = smallGear.material;
    const fade = Math.max(0, 1 - scrollProgress * 1.4);
    mat1.opacity = 0.85 * fade;
    mat2.opacity = 0.85 * fade;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  return {
    setScrollProgress(t) { scrollProgress = t; },
  };
}

const cube = document.getElementById('cube');
const scene = document.getElementById('scene');
const autoRotateEl = document.getElementById('autoRotate');
const speedEl = document.getElementById('speed');
const resetBtn = document.getElementById('reset');

let rotX = -20;          // starting angle
let rotY = 30;
let spin = true;
let speed = parseFloat(speedEl.value); // degrees per frame *roughly*

let dragging = false;
let lastX = 0;
let lastY = 0;

// Render function
function render() {
  cube.style.transform = `translateZ(0px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

// Auto-rotation loop
function tick() {
  if (spin) {
    rotY += speed; // spin around Y
    render();
  }
  requestAnimationFrame(tick);
}

// Pointer handling (mouse + touch + pen)
function onPointerDown(e) {
  dragging = true;
  lastX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
  lastY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
  // pause spin while dragging
  spin = false;
}

function onPointerMove(e) {
  if (!dragging) return;
  const x = e.clientX ?? e.touches?.[0]?.clientX ?? lastX;
  const y = e.clientY ?? e.touches?.[0]?.clientY ?? lastY;

  const dx = x - lastX;
  const dy = y - lastY;

  // Adjust sensitivity
  rotY += dx * 0.4;
  rotX -= dy * 0.4;

  // Clamp X to avoid flipping too far
  rotX = Math.max(-90, Math.min(90, rotX));

  lastX = x;
  lastY = y;
  render();
}

function onPointerUp() {
  dragging = false;
  // resume spin if auto-rotate is enabled
  spin = autoRotateEl.checked;
}

// Controls
autoRotateEl.addEventListener('change', () => {
  spin = autoRotateEl.checked;
});

speedEl.addEventListener('input', () => {
  speed = parseFloat(speedEl.value);
});

resetBtn.addEventListener('click', () => {
  rotX = -20;
  rotY = 30;
  speedEl.value = "0.6";
  speed = 0.6;
  autoRotateEl.checked = true;
  spin = true;
  render();
});

// Bind pointer events (support mouse & touch)
scene.addEventListener('pointerdown', onPointerDown);
window.addEventListener('pointermove', onPointerMove);
window.addEventListener('pointerup', onPointerUp);
scene.addEventListener('touchstart', (e) => { onPointerDown(e.touches[0]); }, {passive: true});
scene.addEventListener('touchmove', (e) => { onPointerMove(e.touches[0]); }, {passive: true});
scene.addEventListener('touchend', onPointerUp);

// Initial draw and start loop
render();
tick();

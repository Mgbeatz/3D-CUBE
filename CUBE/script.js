// Get canvas
const canvas = document.getElementById('cubeCanvas');

// Create scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Light
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(3, 3, 3);
scene.add(light);

// Cube geometry
const geometry = new THREE.BoxGeometry(2, 2, 2);

// Placeholder images for each face
const loader = new THREE.TextureLoader();
const materials = [
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=1') }), // right
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=2') }), // left
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=3') }), // top
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=4') }), // bottom
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=5') }), // front
  new THREE.MeshBasicMaterial({ map: loader.load('https://picsum.photos/400?random=6') }), // back
];

// Mesh
const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);

camera.position.z = 5;

// Rotation variables
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let autoRotate = true;

// Mouse controls
canvas.addEventListener('mousedown', (e) => {
  isDragging = true;
  autoRotate = false;
});
canvas.addEventListener('mousemove', (e) => {
  if (isDragging) {
    const deltaX = e.clientX - previousMousePosition.x;
    const deltaY = e.clientY - previousMousePosition.y;
    cube.rotation.y += deltaX * 0.01;
    cube.rotation.x += deltaY * 0.01;
  }
  previousMousePosition = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('mouseup', () => {
  isDragging = false;
});
canvas.addEventListener('mouseleave', () => {
  isDragging = false;
});

// Touch controls
canvas.addEventListener('touchstart', (e) => {
  previousMousePosition.x = e.touches[0].clientX;
  previousMousePosition.y = e.touches[0].clientY;
  autoRotate = false;
});
canvas.addEventListener('touchmove', (e) => {
  const deltaX = e.touches[0].clientX - previousMousePosition.x;
  const deltaY = e.touches[0].clientY - previousMousePosition.y;
  cube.rotation.y += deltaX * 0.01;
  cube.rotation.x += deltaY * 0.01;
  previousMousePosition.x = e.touches[0].clientX;
  previousMousePosition.y = e.touches[0].clientY;
});

// Resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  if (autoRotate) {
    cube.rotation.x += 0.005;
    cube.rotation.y += 0.01;
  }
  renderer.render(scene, camera);
}

animate();

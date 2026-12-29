import * as THREE from "three";

const canvas = document.getElementById("boot-mark-view");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!canvas || reduce) {
  if (canvas) canvas.remove();
} else {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(0, 0, 7.2);
  const group = new THREE.Group();
  scene.add(group);

  function ring(radius, segments) {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
    }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff }));
  }

  const mark = new THREE.Group();
  mark.add(ring(1.15, 64));
  for (let b = 0; b < 3; b++) {
    const blade = new THREE.Group();
    const shape = [
      new THREE.Vector3(0.12, 0.08, 0),
      new THREE.Vector3(0.16, 0.95, 0),
      new THREE.Vector3(0, 1.05, 0),
      new THREE.Vector3(-0.16, 0.95, 0),
      new THREE.Vector3(-0.12, 0.08, 0)
    ];
    blade.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(shape.concat([shape[0]])), new THREE.LineBasicMaterial({ color: 0xffffff })));
    blade.rotation.z = (b / 3) * Math.PI * 2;
    mark.add(blade);
  }
  group.add(mark);

  const wordPts = [];
  const word = "QUANTUM";
  for (let i = 0; i < word.length; i++) {
    const x = (i - (word.length - 1) / 2) * 0.42;
    wordPts.push(new THREE.Vector3(x - 0.12, -1.55, 0), new THREE.Vector3(x + 0.12, -1.55, 0));
    wordPts.push(new THREE.Vector3(x, -1.7, 0), new THREE.Vector3(x, -1.4, 0));
  }
  const wordMesh = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wordPts), new THREE.LineBasicMaterial({ color: 0xd8d8d4 }));
  group.add(wordMesh);

  const clock = new THREE.Clock();
  let running = true;

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    const vH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const vW = vH * camera.aspect;
    const scale = Math.min(1, (vW * 0.42) / 3.2, (vH * 0.34) / 3.2);
    group.scale.setScalar(scale);
  }

  function frame() {
    if (!running) return;
    const step = clock.getDelta() * 0.42;
    mark.rotation.y += step * 2;
    wordMesh.rotation.y -= step;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("bw-live", function () { running = false; });
  frame();
}

import * as THREE from "three";

const canvas = document.getElementById("welcome-mark");
if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 7.2);
  const group = new THREE.Group();
  scene.add(group);

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const mesh = group.children[0];
    const box = mesh && mesh.userData.box;
    if (!box) return;
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
    const visW = visH * camera.aspect;
    group.scale.setScalar(Math.min((visW * 0.86) / box.w, (visH * 0.86) / box.h));
  }
  window.addEventListener("resize", resize);

  const img = new Image();
  img.onload = function () {
    const mesh = build(img);
    if (mesh) group.add(mesh);
    resize();
  };
  img.src = "/images/clients/yca-mark.png";

  const clock = new THREE.Clock();
  (function frame() {
    if (!canvas.isConnected) return;
    const step = clock.getDelta() * 0.42;
    const assembly = group.children[0];
    if (assembly) assembly.rotation.y += step;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  })();
}

function build(img) {
  const cols = 180;
  const rows = Math.max(8, Math.round(cols * (img.height / img.width)));
  const scratch = document.createElement("canvas");
  scratch.width = cols;
  scratch.height = rows;
  const g = scratch.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, cols, rows);
  const data = g.getImageData(0, 0, cols, rows).data;
  const mask = new Uint8Array(cols * rows);
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 24 ? 1 : 0;

  const on = function (x, y) {
    if (x < 0 || y < 0 || x >= cols || y >= rows) return 0;
    return mask[y * cols + x];
  };
  const mid = function (x, y, edge) {
    if (edge === 0) return [x + 0.5, y];
    if (edge === 1) return [x + 1, y + 0.5];
    if (edge === 2) return [x + 0.5, y + 1];
    return [x, y + 0.5];
  };
  const cuts = {
    1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]],
    5: [[3, 0], [1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]],
    9: [[0, 2]], 10: [[0, 1], [2, 3]], 11: [[0, 1]], 12: [[1, 3]],
    13: [[1, 2]], 14: [[0, 3]], 15: []
  };
  const lines = [];
  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < cols - 1; x++) {
      const n = on(x, y) | (on(x + 1, y) << 1) | (on(x + 1, y + 1) << 2) | (on(x, y + 1) << 3);
      const pairs = cuts[n];
      if (!pairs) continue;
      for (let p = 0; p < pairs.length; p++) {
        lines.push(mid(x, y, pairs[p][0]).concat(mid(x, y, pairs[p][1])));
      }
    }
  }
  if (!lines.length) return null;

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < lines.length; i++) {
    minX = Math.min(minX, lines[i][0], lines[i][2]);
    maxX = Math.max(maxX, lines[i][0], lines[i][2]);
    minY = Math.min(minY, lines[i][1], lines[i][3]);
    maxY = Math.max(maxY, lines[i][1], lines[i][3]);
  }
  const span = Math.max(1, maxX - minX, maxY - minY);
  const depth = span * 0.14;
  const scale = 1.6 / span;
  const mat = new THREE.LineBasicMaterial({ color: "#010101" });
  const positions = [];
  for (let z = 0; z < 2; z++) {
    const zz = z === 0 ? 0 : depth;
    for (let i = 0; i < lines.length; i++) {
      positions.push(lines[i][0], lines[i][1], zz, lines[i][2], lines[i][3], zz);
    }
  }
  const stride = Math.max(1, Math.floor(lines.length / 64));
  for (let i = 0; i < lines.length; i += stride) {
    positions.push(lines[i][0], lines[i][1], 0, lines[i][0], lines[i][1], depth);
  }
  const geo = new THREE.BufferGeometry();
  const arr = new Float32Array(positions.length);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  for (let i = 0; i < positions.length; i += 3) {
    arr[i] = (positions[i] - cx) * scale;
    arr[i + 1] = -(positions[i + 1] - cy) * scale;
    arr[i + 2] = (positions[i + 2] - depth / 2) * scale;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const mesh = new THREE.LineSegments(geo, mat);
  mesh.userData.box = { w: (maxX - minX) * scale, h: (maxY - minY) * scale };
  const assembly = new THREE.Group();
  assembly.add(mesh);
  assembly.userData.box = mesh.userData.box;
  return assembly;
}

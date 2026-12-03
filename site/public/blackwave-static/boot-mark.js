import * as THREE from "three";

const boot = document.getElementById("boot");
const canvas = document.getElementById("boot-mark-view");
if (!boot || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  if (canvas) canvas.remove();
} else {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 7.2);
  const group = new THREE.Group();
  scene.add(group);

  function resize() {
    const w = boot.clientWidth || window.innerWidth;
    const h = boot.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    const mesh = group.children[0];
    const box = mesh && mesh.userData.box;
    if (!box) return;
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
    const visW = visH * camera.aspect;
    const fitW = (visW * 0.62) / box.w;
    const fitH = (visH * 0.34) / box.h;
    group.scale.setScalar(Math.min(1, fitW, fitH));
  }
  resize();
  window.addEventListener("resize", resize);

  const img = new Image();
  img.onload = function () {
    const mesh = build(img);
    if (mesh) group.add(mesh);
    resize();
  };
  img.src = "assets/blackwave-logo.png";

  let running = true;
  window.addEventListener("bw-live", function () { running = false; }, { once: true });
  const clock = new THREE.Clock();
  (function frame() {
    if (!running || !boot.isConnected) return;
    const step = clock.getDelta() * 0.42;
    const assembly = group.children[0];
    const mark = assembly && assembly.getObjectByName("mark");
    const word = assembly && assembly.getObjectByName("word");
    if (mark) mark.rotation.y -= step * 2;
    if (word) word.rotation.y += step;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  })();
}

function build(img) {
  const cols = 200;
  const rows = Math.max(8, Math.round(cols * (img.height / img.width)));
  const scratch = document.createElement("canvas");
  scratch.width = cols;
  scratch.height = rows;
  const g = scratch.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, cols, rows);
  const data = g.getImageData(0, 0, cols, rows).data;
  const mask = new Uint8Array(cols * rows);
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 24 ? 1 : 0;

  const lines = [];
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
  // Cell corners: NW, NE, SE, SW. Pairs are the cut edges.
  const cuts = {
    1: [[3, 0]],
    2: [[0, 1]],
    3: [[3, 1]],
    4: [[1, 2]],
    5: [[3, 0], [1, 2]],
    6: [[0, 2]],
    7: [[3, 2]],
    8: [[2, 3]],
    9: [[0, 2]],
    10: [[0, 1], [2, 3]],
    11: [[0, 1]],
    12: [[1, 3]],
    13: [[1, 2]],
    14: [[0, 3]],
    15: []
  };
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

  let split = Math.floor(rows * 0.72);
  let run = 0;
  let runStart = 0;
  let best = 0;
  let seenInk = false;
  for (let y = 0; y < rows; y++) {
    let ink = 0;
    for (let x = 0; x < cols; x++) ink += mask[y * cols + x];
    if (ink === 0) {
      if (run === 0) runStart = y;
      run++;
    } else {
      if (seenInk && run > best) {
        best = run;
        split = runStart + Math.floor(run / 2);
      }
      seenInk = true;
      run = 0;
    }
  }

  const markLines = [];
  const wordLines = [];
  for (let i = 0; i < lines.length; i++) {
    const midY = (lines[i][1] + lines[i][3]) / 2;
    (midY < split ? markLines : wordLines).push(lines[i]);
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < lines.length; i++) {
    minX = Math.min(minX, lines[i][0], lines[i][2]);
    maxX = Math.max(maxX, lines[i][0], lines[i][2]);
    minY = Math.min(minY, lines[i][1], lines[i][3]);
    maxY = Math.max(maxY, lines[i][1], lines[i][3]);
  }
  const span = Math.max(1, maxX - minX);
  const depth = span * 0.11;
  const scale = 1.675 / span;
  const logoH = (maxY - minY) * scale;
  const mat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.92 });

  function part(source, name) {
    if (!source.length) return null;
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (let i = 0; i < source.length; i++) {
      x0 = Math.min(x0, source[i][0], source[i][2]);
      x1 = Math.max(x1, source[i][0], source[i][2]);
      y0 = Math.min(y0, source[i][1], source[i][3]);
      y1 = Math.max(y1, source[i][1], source[i][3]);
    }
    const positions = [];
    for (let z = 0; z < 2; z++) {
      const zz = z === 0 ? 0 : depth;
      for (let i = 0; i < source.length; i++) {
        positions.push(source[i][0], source[i][1], zz, source[i][2], source[i][3], zz);
      }
    }
    const stride = Math.max(1, Math.floor(source.length / 48));
    for (let i = 0; i < source.length; i += stride) {
      positions.push(source[i][0], source[i][1], 0, source[i][0], source[i][1], depth);
    }
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(positions.length);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    for (let i = 0; i < positions.length; i += 3) {
      arr[i] = (positions[i] - cx) * scale;
      arr[i + 1] = -(positions[i + 1] - cy) * scale;
      arr[i + 2] = (positions[i + 2] - depth / 2) * scale;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const mesh = new THREE.LineSegments(geo, mat);
    mesh.name = name;
    mesh.position.set(
      ((x0 + x1) / 2 - (minX + maxX) / 2) * scale,
      -((y0 + y1) / 2 - (minY + maxY) / 2) * scale,
      0
    );
    return mesh;
  }

  const assembly = new THREE.Group();
  const mark = part(markLines, "mark");
  const word = part(wordLines, "word");
  if (mark) assembly.add(mark);
  if (word) assembly.add(word);
  assembly.userData.box = { w: 1.675, h: logoH };
  return assembly;
}

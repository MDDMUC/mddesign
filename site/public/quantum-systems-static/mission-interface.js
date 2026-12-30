import * as THREE from "three";

const plusField = document.getElementById("plus-field");
if (plusField) {
  for (let i = 0; i < 20 * 9; i++) plusField.appendChild(document.createElement("i"));
}

const canvas = document.getElementById("view");
const story = document.getElementById("story");
if (!canvas || !story) throw new Error("Quantum field is missing.");

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setClearColor(0x000000, 0);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2a272c, 62, 110);
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 140);

const root = new THREE.Group();
scene.add(root);

const olive = new THREE.LineBasicMaterial({ color: 0xc8ff00 });
const leaderGeom = new THREE.BufferGeometry();
leaderGeom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3));
const leader = new THREE.Line(leaderGeom, new THREE.LineBasicMaterial({
  color: 0xc8ff00,
  transparent: true,
  depthTest: false
}));
leader.frustumCulled = false;
leader.renderOrder = 8;
leader.visible = false;
scene.add(leader);
const leaderA = new THREE.Vector3();
const leaderDir = new THREE.Vector3();
const lineMat = new THREE.LineBasicMaterial({ color: 0xd8d8d4 });
const blue = new THREE.LineBasicMaterial({ color: 0x4d5bff });

function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function smooth(u) { return u * u * (3 - 2 * u); }
function lerp(a, b, t) { return a + (b - a) * t; }
function smoothstep(e0, e1, x) {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

function hash(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function noise(x, z) {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = x - x0;
  const fz = z - z0;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);
  const a = hash(x0, z0);
  const b = hash(x0 + 1, z0);
  const c = hash(x0, z0 + 1);
  const d = hash(x0 + 1, z0 + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

function fbm(x, z) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (let i = 0; i < 6; i++) {
    sum += amp * noise(x, z);
    norm += amp;
    x = x * 2.03 + 1.7;
    z = z * 2.03 + 9.2;
    amp *= 0.5;
  }
  return sum / norm;
}

function heightAt(x, z) {
  const warpX = x + (fbm(x * 0.31, z * 0.31) - 0.5) * 3.2;
  const warpZ = z + (fbm(x * 0.27 + 4, z * 0.27) - 0.5) * 3.2;
  const broad = fbm(warpX * 0.22, warpZ * 0.22);
  const mid = fbm(warpX * 0.55 + 2, warpZ * 0.55);
  const fine = fbm(warpX * 1.35 + 8, warpZ * 1.35);
  const ridge = Math.pow(1 - Math.abs(fbm(warpX * 0.18 + 3, warpZ * 0.16) * 2 - 1), 1.6);
  const coast = smoothstep(1.6, 4.4, z);
  const land = broad * 1.15 + mid * 0.72 + fine * 0.28 + ridge * 1.35;
  return land * (1 - coast) - coast * 0.55;
}

function circleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const g = canvas.getContext("2d");
  g.clearRect(0, 0, 64, 64);
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.arc(32, 32, 28, 0, Math.PI * 2);
  g.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const dotMap = circleTexture();
const SPAN = 9;
const N = 190;
const terrain = new THREE.Group();
root.add(terrain);

const dotPos = [];
const dotCol = [];
const tone = new THREE.Color();
for (let iz = 0; iz <= N; iz++) {
  for (let ix = 0; ix <= N; ix++) {
    const x = -SPAN + (ix / N) * SPAN * 2;
    const z = -SPAN + (iz / N) * SPAN * 2;
    const y = heightAt(x, z);
    const coast = smoothstep(1.6, 4.4, z);
    const patch = fbm(x * 1.8 + 12, z * 1.8);
    const shade = coast > 0.45
      ? lerp(0.34, 0.16, coast)
      : 0.22 + patch * 0.62 + clamp01(y / 2.4) * 0.2;
    tone.setRGB(shade * 0.93, shade * 0.91, shade * 0.96);
    dotPos.push(x, y, z);
    dotCol.push(tone.r, tone.g, tone.b);
  }
}

const dots = new THREE.Points(
  new THREE.BufferGeometry()
    .setAttribute("position", new THREE.Float32BufferAttribute(dotPos, 3))
    .setAttribute("color", new THREE.Float32BufferAttribute(dotCol, 3)),
  new THREE.PointsMaterial({
    map: dotMap,
    vertexColors: true,
    size: 0.085,
    transparent: true,
    alphaTest: 0.04,
    depthWrite: false,
    sizeAttenuation: true
  })
);
terrain.add(dots);

const groundN = 80;
const groundPos = [];
const groundIndex = [];
for (let iz = 0; iz <= groundN; iz++) {
  for (let ix = 0; ix <= groundN; ix++) {
    const x = -SPAN + (ix / groundN) * SPAN * 2;
    const z = -SPAN + (iz / groundN) * SPAN * 2;
    groundPos.push(x, heightAt(x, z) - 0.1, z);
  }
}
for (let iz = 0; iz < groundN; iz++) {
  for (let ix = 0; ix < groundN; ix++) {
    const a = iz * (groundN + 1) + ix;
    const c = a + groundN + 1;
    groundIndex.push(a, c, a + 1, a + 1, c, c + 1);
  }
}
const groundGeom = new THREE.BufferGeometry();
groundGeom.setAttribute("position", new THREE.Float32BufferAttribute(groundPos, 3));
groundGeom.setIndex(groundIndex);
terrain.add(new THREE.Mesh(
  groundGeom,
  new THREE.MeshBasicMaterial({ color: 0x2a272c, side: THREE.DoubleSide })
));
const groundBase = new Float32Array(groundPos);

const dotBase = new Float32Array(dotPos);
const dotPhase = new Float32Array(dotBase.length / 3);
const dotRate = new Float32Array(dotPhase.length);
for (let i = 0; i < dotPhase.length; i++) {
  dotPhase[i] = hash(i, i * 3 + 1) * Math.PI * 2;
  dotRate[i] = 0.11 + hash(i + 9, 3) * 0.09;
}
const driftRadius = 0.016;
const pushX = new Float32Array(dotPhase.length);
const pushZ = new Float32Array(dotPhase.length);
const pushY = new Float32Array(dotPhase.length);

function craftMark(x, z, lift) {
  const mark = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(0xc8ff00) },
        uAlpha: { value: 0 }
      },
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "varying vec2 vUv; uniform vec3 uColor; uniform float uAlpha; void main() { vec2 p = vUv * 2.0 - 1.0; float d = length(p); float aa = fwidth(d); float alpha = (1.0 - smoothstep(1.0 - aa, 1.0 + aa, d)) * uAlpha; if (alpha < 0.002) discard; gl_FragColor = vec4(uColor, alpha); }"
    })
  );
  mark.scale.set(0.085, 0.085, 1);
  mark.position.set(x, heightAt(x, z) + lift, z);
  root.add(mark);
  return mark;
}

const wingMat = new THREE.LineBasicMaterial({ color: 0xc8ff00, transparent: true, opacity: 0 });

function fixedWing() {
  const group = new THREE.Group();
  function box(w, h, d, x, y, z) {
    const mesh = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), wingMat);
    mesh.position.set(x, y, z);
    group.add(mesh);
  }
  box(0.06, 0.05, 0.46, 0, 0, 0);
  box(0.72, 0.012, 0.09, 0, 0, 0.04);
  box(0.22, 0.01, 0.05, 0, 0, -0.18);
  box(0.012, 0.08, 0.06, 0, 0.04, -0.18);
  group.scale.setScalar(0.46);
  root.add(group);
  return group;
}

const signalAt = new THREE.Vector3(3.4, heightAt(3.4, 7.15) + 0.12, 7.15);
const signal = craftMark(signalAt.x, signalAt.z, 0.12);
const signalEcho = craftMark(signalAt.x, signalAt.z, 0.12);
signal.material.depthTest = true;
signalEcho.material.depthTest = true;
const airDot = craftMark(-1.2, -5.2, 2.2);
const airEcho = craftMark(-1.2, -5.2, 2.2);
const landHero = craftMark(0.2, -0.3, 0.4);
const landHeroEcho = craftMark(0.2, -0.3, 0.4);
const seaHero = craftMark(1.8, 5.5, 0.4);
const seaHeroEcho = craftMark(1.8, 5.5, 0.4);
airDot.material.uniforms.uAlpha.value = 0;
airEcho.material.uniforms.uAlpha.value = 0;
const mountainCraft = fixedWing();
mountainCraft.position.set(-5.4, heightAt(-5.4, -6.5) + 1.55, -6.5);
const decisionCraft = craftMark(-6.0, -6.3, 0.72);
const decisionEcho = craftMark(-6.0, -6.3, 0.72);
decisionCraft.material.depthTest = true;
decisionEcho.material.depthTest = true;
decisionCraft.renderOrder = 2;
decisionEcho.renderOrder = 2;

const stageCount = 5;
const activeStage = 1;
const workflow = new THREE.Group();
const stageNodes = [];
const stageAnchors = [];
for (let i = 0; i < stageCount; i++) {
  const anchor = new THREE.Vector3(-3.2 + i * 1.6, 0.72, 0.4);
  stageAnchors.push(anchor);
  const node = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.42, 0.28, 0.28)),
    i === activeStage ? olive : lineMat
  );
  node.position.copy(anchor);
  node.scale.setScalar(i === activeStage ? 1.18 : 1);
  workflow.add(node);
  stageNodes.push(node);
}
const linkGeom = new THREE.BufferGeometry().setFromPoints(stageAnchors);
const stageLink = new THREE.Line(linkGeom, lineMat);
workflow.add(stageLink);
workflow.visible = false;
root.add(workflow);

const domains = [
  { name: "air", at: new THREE.Vector3(-2.2, 1.1, -0.4) },
  { name: "land", at: new THREE.Vector3(2.1, 0.35, 0.2) },
  { name: "sea", at: new THREE.Vector3(-0.4, -0.15, 1.6) },
  { name: "sensor", at: new THREE.Vector3(0.2, 1.6, -1.4) }
];
const hub = new THREE.Vector3(0, 0.55, 0);
const nodes = new THREE.Group();
domains.forEach(function (domain) {
  const g = new THREE.Group();
  g.position.copy(domain.at);
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.34, 0.34, 0.34)), domain.name === "sensor" ? blue : lineMat));
  nodes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([domain.at, hub]), olive));
  nodes.add(g);
});
const hubBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.7, 0.46, 0.08)), lineMat);
hubBox.position.copy(hub);
nodes.add(hubBox);
nodes.visible = false;
root.add(nodes);

const panel = new THREE.Group();
panel.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 2.1, 0.04)), lineMat));
for (let row = 0; row < 4; row++) {
  const bar = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.4, 0.08, 0.02)), row === 2 ? olive : lineMat);
  bar.position.set(-0.15, 0.62 - row * 0.38, 0.04);
  panel.add(bar);
}
panel.position.set(1.35, 0.4, 0.2);
panel.visible = false;
root.add(panel);

const beatEl = document.getElementById("beat");
const beats = [
  { id: "open", label: "01  Decision" },
  { id: "workflow", label: "02  Workflow" },
  { id: "systems", label: "03  One picture" },
  { id: "signal", label: "04  Signal" },
  { id: "explain", label: "05  Explain" },
  { id: "surface", label: "06  One rule" }
];

const spun = { pos: new THREE.Vector3(18.03, 16.2, -18.03), look: new THREE.Vector3(0, 0.35, 0.4) };
const corner = {
  pos: new THREE.Vector3(8.4, heightAt(8.4, -8.3) + 3.4, -8.3),
  look: new THREE.Vector3(6.4, heightAt(6.4, -6.6) + 1.2, -6.6)
};
const halfZoom = {
  pos: spun.pos.clone().lerp(corner.pos, 0.5),
  look: corner.look.clone()
};
const intoSea = { pos: new THREE.Vector3(-19.2, 9.4, 20.2), look: new THREE.Vector3(0, 0.35, 0) };
const workflowPose = { pos: new THREE.Vector3(0, 2.35, 6.4), look: new THREE.Vector3(0, 0.62, 0.4) };
const laterPose = { pos: new THREE.Vector3(0.4, 2.2, 8.4), look: new THREE.Vector3(0, 0.4, 0) };

function poseAt(t, a, b) {
  return {
    pos: a.pos.clone().lerp(b.pos, t),
    look: a.look.clone().lerp(b.look, t)
  };
}

function hug(t, a, b, clearance) {
  const pose = poseAt(t, a, b);
  const ground = heightAt(pose.pos.x, pose.pos.z);
  pose.pos.y = Math.max(pose.pos.y, ground + clearance);
  return pose;
}

const landPath = [
  [8.4, -8.3, 0.48],
  [6.4, -6.6, 0.48],
  [4.8, -5.8, 0.5],
  [3.2, -6.9, 0.5],
  [1.0, -7.1, 0.48],
  [-1.4, -6.8, 1.8],
  [-3.4, -6.2, 4.4],
  [-4.8, -5.4, 6.4],
  [-4.4, -3.0, 2.2],
  [-4.6, -1.2, 0.5],
  [-5.0, 0.8, 0.55],
  [-2.4, 1.5, 0.7],
  [-0.2, 0.2, 1.15],
  [-1.15, -2.55, 2.5],
  [0.7, 0.9, 1.05],
  [1.5, 3.4, 0.5],
  [1.6, 5.5, 0.38]
];

function pathPoint(u) {
  const n = landPath.length - 1;
  const x = Math.min(0.9999, Math.max(0, u)) * n;
  const i = Math.floor(x);
  const t = x - i;
  const p0 = landPath[Math.max(0, i - 1)];
  const p1 = landPath[i];
  const p2 = landPath[Math.min(n, i + 1)];
  const p3 = landPath[Math.min(n, i + 2)];
  function axis(k) {
    return 0.5 * (
      (2 * p1[k]) +
      (-p0[k] + p2[k]) * t +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t
    );
  }
  return [axis(0), axis(1), axis(2)];
}

function flightHeight(u, x, z) {
  const air = lerp(corner.pos.y, corner.pos.y - 0.3, smooth(Math.min(1, u / 0.33)));
  let soft = 0;
  const spread = [0, 1.8, -1.8];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) soft += heightAt(x + spread[i], z + spread[j]);
  }
  soft = soft / 9 + 0.8;
  const late = lerp(corner.pos.y - 1.1, 2.5, smooth(Math.min(1, Math.max(0, (u - 0.66) / 0.34))));
  const intoLow = smooth(Math.min(1, Math.max(0, (u - 0.3) / 0.1)));
  const intoLate = smooth(Math.min(1, Math.max(0, (u - 0.64) / 0.12)));
  return lerp(lerp(air, soft, intoLow), late, intoLate);
}

function pathPose(u) {
  const here = pathPoint(u);
  const next = pathPoint(Math.min(1, u + 0.03));
  let tx = next[0] - here[0];
  let tz = next[1] - here[1];
  const mag = Math.hypot(tx, tz) || 1;
  tx /= mag;
  tz /= mag;
  const y = flightHeight(u, here[0], here[1]);
  const lookDist = 3.2;
  return {
    pos: new THREE.Vector3(here[0], y, here[1]),
    look: new THREE.Vector3(here[0] + tx * lookDist, y - 0.4, here[1] + tz * lookDist)
  };
}

function landRun(u) {
  let pos;
  let pathLook;
  if (u < 0.08) {
    const k = smooth(u / 0.08);
    const join = { pos: cruisePos(0.08), look: airSpot.clone() };
    return poseAt(k, corner, join);
  }
  pos = cruisePos(u);
  if (u > 0.58) {
    const k = smooth(Math.min(1, (u - 0.58) / 0.16));
    return { pos: pos, look: landFrame(landProgress(u)).look.clone().lerp(waterSpot, k) };
  }
  pathLook = pathPose(Math.min(1, u)).look;
  const airW = 1 - smooth(Math.min(1, Math.max(0, (u - 0.30) / 0.12)));
  const landW = smooth(Math.min(1, Math.max(0, (u - 0.30) / 0.12))) * (1 - smooth(Math.min(1, Math.max(0, (u - 0.74) / 0.12))));
  const rest = Math.max(0, 1 - airW - landW);
  const landLook = landFrame(landProgress(u)).look;
  const look = airSpot.clone().multiplyScalar(airW).addScaledVector(landLook, landW).addScaledVector(pathLook, rest);
  return { pos: pos, look: look };
}

const airHome = new THREE.Vector3(-5.4, heightAt(-5.4, -6.5) + 1.7, -6.5);
const landHome = new THREE.Vector3(-5.4, heightAt(-5.4, -6.5) + 0.32, -6.5);
const airSpot = new THREE.Vector3();
const landSpot = new THREE.Vector3();
const waterSpot = new THREE.Vector3();

function softY(x, z, lift) {
  let sum = 0;
  const step = [0, 1.4, -1.4];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) sum += heightAt(x + step[i], z + step[j]);
  }
  return sum / 9 + lift;
}

function aboveSurface(x, z, lift) {
  let top = heightAt(x, z);
  const step = 0.16;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) top = Math.max(top, heightAt(x + i * step, z + j * step));
  }
  return top + lift;
}

const landRoute = [
  [-6.0, -6.3],
  [-4.4, -4.8],
  [-2.6, -2.8],
  [-0.6, -0.8],
  [1.0, 0.5],
  [-0.2, 1.5],
  [-1.15, -0.4]
];

function routePoint(route, u) {
  const n = route.length - 1;
  const x = Math.min(0.9999, Math.max(0, u)) * n;
  const i = Math.floor(x);
  const t = x - i;
  const p0 = route[Math.max(0, i - 1)];
  const p1 = route[i];
  const p2 = route[Math.min(n, i + 1)];
  const p3 = route[Math.min(n, i + 2)];
  function axis(k) {
    return 0.5 * (
      (2 * p1[k]) +
      (-p0[k] + p2[k]) * t +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t
    );
  }
  return [axis(0), axis(1)];
}

function landProgress(u) {
  if (u < 0.22) return (u / 0.22) * 0.04;
  if (u < 0.82) return 0.04 + ((u - 0.22) / 0.6) * 0.96;
  return 1 + (u - 0.82) * 0.9;
}

function alongRoute(route, p) {
  if (p <= 1) return routePoint(route, p);
  const a = routePoint(route, 0.9);
  const b = routePoint(route, 1);
  const k = (p - 1) / 0.1;
  return [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k];
}

const airAhead = new THREE.Vector3();
const landAhead = new THREE.Vector3();

function airProgress(t) {
  const glide = Math.max(0, t / 0.36);
  if (glide <= 0.82) return smooth(glide / 0.82) * 0.82;
  return glide;
}

function airPoint(p) {
  const dirX = airHome.x - 6.4;
  const dirZ = airHome.z + 6.6;
  const along = Math.max(0, p);
  const shaped = Math.min(1, along);
  const y = lerp(softY(6.4, -6.6, 3.2), airHome.y, shaped) + Math.sin(shaped * Math.PI) * 0.45;
  return new THREE.Vector3(6.4 + dirX * along, y, -6.6 + dirZ * along);
}

function waterProgress(t) {
  return Math.max(0, t * 1.05);
}

function waterPoint(p) {
  const ang = lerp(-0.15, 1.7, Math.min(1, p)) + Math.max(0, p - 1) * 0.65;
  const wx = 1.55 + Math.cos(ang) * 1.15;
  const wz = 5.35 + Math.sin(ang) * 0.95;
  return new THREE.Vector3(wx, heightAt(wx, wz) + 0.32, wz);
}

function placeDrones(t) {
  const u = t < 0.24 ? 0 : t < 0.86 ? (t - 0.24) / 0.62 : 1;
  const airT = airProgress(t);
  airSpot.copy(airPoint(airT));
  airAhead.copy(airPoint(airT + 0.12));

  const landT = landProgress(u);
  const lp = alongRoute(landRoute, landT);
  const lq = alongRoute(landRoute, landT + 0.05);
  landSpot.set(lp[0], aboveSurface(lp[0], lp[1], 0.16), lp[1]);
  landAhead.set(lq[0], landSpot.y, lq[1]);
  if (landAhead.distanceToSquared(landSpot) < 0.0004) landAhead.z += 0.4;
  waterSpot.copy(waterPoint(waterProgress(t)));
}

function landFrame(s) {
  const p = routePoint(landRoute, s);
  const droneY = softY(p[0], p[1], 0.32);
  const camX = p[0] + 1.45;
  const camZ = p[1] + 0.7;
  return {
    pos: new THREE.Vector3(camX, softY(camX, camZ, 1.15), camZ),
    look: new THREE.Vector3(p[0], droneY, p[1])
  };
}

function catmullVec(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  function axis(k) {
    return 0.5 * (
      (2 * p1[k]) +
      (-p0[k] + p2[k]) * t +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3
    );
  }
  return new THREE.Vector3(axis(0), axis(1), axis(2));
}

let cruiseKeyList = null;
let cruiseCurve = null;
function buildCruiseKeys() {
  if (cruiseKeyList) return cruiseKeyList;
  const frame = landFrame(0);
  const mid = pathPose(0.30).pos.clone().lerp(frame.pos, 0.5);
  const beside = landFrame(1).pos.clone();
  const rise = beside.clone();
  rise.y += 3.4;
  rise.z += 1.1;
  rise.x -= 0.6;
  const crest = new THREE.Vector3(lerp(rise.x, 1.2, 0.55), rise.y + 0.8, 1.8);
  const drop = new THREE.Vector3(1.15, 2.35, 4.15);
  const wet = waterPoint(1);
  const shore = new THREE.Vector3(wet.x + 1.25, wet.y + 0.95, wet.z + 0.85);
  cruiseKeyList = [
    { u: 0.08, p: pathPose(0.08).pos },
    { u: 0.18, p: pathPose(0.18).pos },
    { u: 0.30, p: pathPose(0.30).pos },
    { u: 0.40, p: mid },
    { u: 0.48, p: frame.pos },
    { u: 0.58, p: landFrame(0.35).pos },
    { u: 0.68, p: landFrame(0.72).pos },
    { u: 0.76, p: beside },
    { u: 0.84, p: rise },
    { u: 0.90, p: crest },
    { u: 0.95, p: drop },
    { u: 1, p: shore }
  ];
  cruiseCurve = new THREE.CatmullRomCurve3(cruiseKeyList.map(function (key) { return key.p; }), false, "centripetal", 0.5);
  return cruiseKeyList;
}

function cruisePos(u) {
  const keys = buildCruiseKeys();
  if (u <= keys[0].u) return keys[0].p.clone();
  if (u >= keys[keys.length - 1].u) return keys[keys.length - 1].p.clone();
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1].u < u) i += 1;
  const span = keys[i + 1].u - keys[i].u || 1;
  const local = (u - keys[i].u) / span;
  return cruiseCurve.getPoint((i + local) / (keys.length - 1));
}

function orbitPose(u) {
  const ang = Math.PI / 4 - u * (Math.PI / 2);
  const radius = 25.5;
  return {
    pos: new THREE.Vector3(Math.cos(ang) * radius, lerp(18, 16.2, u), Math.sin(ang) * radius),
    look: new THREE.Vector3(0, lerp(-1.25, 0.35, u), lerp(1.5, 0.4, u))
  };
}

function rideBeside(t, pose) {
  if (t <= 0.12 || t >= 0.34) return pose;
  const onto = smooth(Math.min(1, (t - 0.12) / 0.03));
  const off = 1 - smooth(Math.min(1, Math.max(0, (t - 0.18) / 0.16)));
  const w = onto * off;
  if (w < 0.001) return pose;
  const start = airPoint(airProgress(0.12));
  pose.pos.addScaledVector(airSpot.clone().sub(start), w);
  pose.pos.addScaledVector(airSpot.clone().sub(pose.pos), 0.14 * w);
  pose.pos.y -= 1.35 * w;
  pose.look.lerp(airSpot, w);
  return pose;
}

function introPose(t) {
  placeDrones(t);
  if (t < 0.14) {
    const k = smooth(t / 0.14);
    const pose = orbitPose(k);
    const hold = 1 - k;
    pose.look.x += 1.6 * hold;
    pose.look.y += 2.45 * hold;
    pose.look.z += 1.1 * hold;
    pose.pos.lerp(pose.look, 0.05 * hold);
    pose.look.lerp(airSpot, k);
    return rideBeside(t, pose);
  }
  if (t < 0.24) {
    const pose = poseAt(smooth((t - 0.14) / 0.1), spun, halfZoom);
    pose.look.copy(airSpot);
    return rideBeside(t, pose);
  }
  const u = t < 0.86 ? (t - 0.24) / 0.62 : 1;
  function clearOf(x, z, floor) {
    return Math.max(floor, heightAt(x, z) + 2.6);
  }
  if (t < 0.86) {
    const yaw = smooth(Math.min(1, Math.max(0, (u - 0.20) / 0.16))) * (Math.PI / 2);
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const follow = new THREE.Vector3(
      airSpot.x + 3.8 * c - 3.4 * s,
      airSpot.y + 2.6,
      airSpot.z + 3.8 * s + 3.4 * c
    );
    const k = smooth(Math.min(1, u / 0.20));
    const airPos = halfZoom.pos.clone().lerp(follow, k);
    const beside = new THREE.Vector3(landSpot.x + 2.1, 0, landSpot.z + 1.7);
    beside.y = clearOf(beside.x, beside.z, landSpot.y + 2.8);
    const lifted = new THREE.Vector3(landSpot.x + 0.8, 0, landSpot.z + 3.2);
    lifted.y = clearOf(lifted.x, lifted.z, landSpot.y + 4.4);
    const rise = smooth(Math.min(1, Math.max(0, (u - 0.62) / 0.14)));
    const seaCam = new THREE.Vector3(waterSpot.x + 1.6, 0, waterSpot.z + 1.3);
    seaCam.y = clearOf(seaCam.x, seaCam.z, waterSpot.y + 3.6);
    const toSea = smooth(Math.min(1, Math.max(0, (u - 0.74) / 0.16)));
    const landPos = beside.clone().lerp(lifted, rise).lerp(seaCam, toSea);
    const fromAir = smooth(Math.min(1, Math.max(0, (t - 0.30) / 0.14)));
    return rideBeside(t, {
      pos: airPos.lerp(landPos, fromAir),
      look: airSpot.clone().lerp(landSpot, fromAir).lerp(waterSpot, toSea)
    });
  }
  const end = introPose(0.859);
  const pose = poseAt(smooth((t - 0.86) / 0.14), end, intoSea);
  pose.look.lerp(waterSpot, 1);
  return pose;
}

const pathSamples = [];
let drawing = false;
for (let i = 0; i <= 280; i++) {
  const p = introPose(i / 280).pos;
  const onMap = Math.abs(p.x) <= 9.2 && Math.abs(p.z) <= 9.2;
  if (!onMap) {
    if (drawing) break;
    continue;
  }
  drawing = true;
  pathSamples.push(new THREE.Vector3(p.x, heightAt(p.x, p.z) + 0.18, p.z));
}
if (pathSamples.length > 2) {
  const ribbon = [];
  const half = 0.09;
  for (let i = 0; i < pathSamples.length; i++) {
    const prev = pathSamples[Math.max(0, i - 1)];
    const next = pathSamples[Math.min(pathSamples.length - 1, i + 1)];
    let tx = next.x - prev.x;
    let tz = next.z - prev.z;
    const mag = Math.hypot(tx, tz) || 1;
    tx /= mag;
    tz /= mag;
    const s = pathSamples[i];
    ribbon.push(s.x - tz * half, s.y, s.z + tx * half);
    ribbon.push(s.x + tz * half, s.y, s.z - tx * half);
  }
  const ribbonGeom = new THREE.BufferGeometry();
  ribbonGeom.setAttribute("position", new THREE.Float32BufferAttribute(ribbon, 3));
  const indices = [];
  for (let i = 0; i < pathSamples.length - 1; i++) {
    const a = i * 2;
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  ribbonGeom.setIndex(indices);
  ribbonGeom.computeVertexNormals();
  const ribbonMesh = new THREE.Mesh(
    ribbonGeom,
    new THREE.MeshBasicMaterial({ color: 0xff4b1f, side: THREE.DoubleSide, depthTest: true, transparent: true, depthWrite: false })
  );
  ribbonMesh.visible = false;
  terrain.add(ribbonMesh);
}

function addCraftPath(points) {
  const geom = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(geom, new THREE.LineBasicMaterial({ color: 0xc8ff00, transparent: true, depthWrite: false }));
  line.visible = false;
  terrain.add(line);
}
const airPath = [];
const landPathLine = [];
const waterPath = [];
for (let i = 0; i <= 72; i++) {
  const s = i / 72;
  airPath.push(airPoint(s));
  const lp = routePoint(landRoute, s);
  landPathLine.push(new THREE.Vector3(lp[0], aboveSurface(lp[0], lp[1], 0.48), lp[1]));
  waterPath.push(waterPoint(s));
}
addCraftPath(airPath);
addCraftPath(landPathLine);
addCraftPath(waterPath);

function sectionT(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const mid = window.innerHeight * 0.45;
  return clamp01(1 - (rect.top - mid * 0.15) / (window.innerHeight * 0.9));
}

function openProgress() {
  const el = document.getElementById("open");
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const total = Math.max(1, rect.height - window.innerHeight);
  return clamp01(-rect.top / total);
}

const look = new THREE.Vector3();
const cam = new THREE.Vector3();
let frameProgress = 0;
const heroTitle = document.getElementById("hero-title");
const scrollPct = document.getElementById("scroll-pct");
const droneLine = document.getElementById("drone-line");
const droneLines = [
  { text: "Three domains. One picture.", show: 0.16, hide: 0.32, at: "air" },
  { text: "The environment keeps changing the route.", show: 0.46, hide: 0.62, at: "land" },
  { text: "The signal has to hold.", show: 0.78, hide: 0.93, at: "sea" }
];
const droneLineText = droneLine ? droneLine.querySelector("span") : null;
const scrollCue = document.getElementById("scroll-cue");

function dotPing(time, shift) {
  const cycle = 1.65;
  let p = (time / cycle + shift) % 1;
  if (p < 0) p += 1;
  if (p < 0.7) {
    return { scale: lerp(0.8, 1, smooth(p / 0.7)), alpha: 1 };
  }
  return { scale: 1, alpha: 1 - smooth((p - 0.7) / 0.3) };
}

const ndc = new THREE.Vector3();

function frameFade(point) {
  ndc.copy(point);
  ndc.project(camera);
  if (ndc.z < 0 || ndc.z > 1) return 0;
  const edge = Math.max(Math.abs(ndc.x), Math.abs(ndc.y));
  if (edge < 0.9) return 1;
  return 1 - smooth(Math.min(1, (edge - 0.9) / 0.22));
}

function landReveal(t) {
  const u = t < 0.24 ? 0 : t < 0.86 ? (t - 0.24) / 0.62 : 1;
  if (t < 0.24) return 0;
  return smooth(Math.min(1, (t - 0.24) / 0.08));
}

function waterReveal(t) {
  const u = t < 0.24 ? 0 : t < 0.86 ? (t - 0.24) / 0.62 : 1;
  if (u < 0.56) return 0;
  return smooth(Math.min(1, (u - 0.56) / 0.08));
}

function apply() {
  frameProgress = openProgress();
  const flow = smooth(sectionT("workflow"));
  const later = smooth(Math.max(sectionT("systems"), sectionT("signal"), sectionT("explain"), sectionT("surface")));
  let pose = introPose(reduce ? 0 : openProgress());
  const flowBlend = flow * (1 - later);
  cam.copy(pose.pos).lerp(workflowPose.pos, flowBlend);
  look.copy(pose.look).lerp(workflowPose.look, flowBlend);
  cam.lerp(laterPose.pos, later);
  look.lerp(laterPose.look, later);
  camera.position.copy(cam);
  camera.lookAt(look);
  signal.quaternion.copy(camera.quaternion);
  signalEcho.quaternion.copy(camera.quaternion);
  decisionCraft.quaternion.copy(camera.quaternion);
  decisionEcho.quaternion.copy(camera.quaternion);
  const t = reduce ? 0 : openProgress();
  if (scrollPct) scrollPct.textContent = Math.round(t * 100) + "%";
  const enter = reduce ? 1 : smooth(Math.min(1, t / 0.07));
  const breath = 0.5 - 0.5 * Math.cos((reduce ? 0 : driftClock.getElapsedTime()) * 0.7);
  wingMat.opacity = enter * (0.42 + 0.58 * breath);
  const now = reduce ? 0 : driftClock.getElapsedTime();
  const ping = reduce ? { scale: 1, alpha: 1 } : dotPing(now, 0);
  const echo = reduce ? { scale: 1, alpha: 0 } : dotPing(now, 0.5);
  const sea = waterReveal(t);
  const groundIn = landReveal(t);
  const rideOut = t >= 1 ? 0 : 1 - smooth(Math.min(1, Math.max(0, (t - 0.94) / 0.06)));
  decisionCraft.scale.set(0.036 * ping.scale, 0.036 * ping.scale, 1);
  decisionEcho.scale.set(0.036 * echo.scale, 0.036 * echo.scale, 1);
  decisionCraft.material.uniforms.uAlpha.value = ping.alpha * groundIn * rideOut;
  decisionEcho.material.uniforms.uAlpha.value = echo.alpha * groundIn * rideOut;
  signal.material.uniforms.uAlpha.value = ping.alpha * sea * rideOut;
  signalEcho.material.uniforms.uAlpha.value = echo.alpha * sea * rideOut;
  const titleFade = String(1 - smooth(Math.min(1, Math.max(0, (t - 0.135) / 0.025))));
  if (heroTitle) heroTitle.style.opacity = titleFade;
  if (scrollCue) scrollCue.style.opacity = titleFade;

  const lift = flowBlend;
  stageNodes.forEach(function (node, i) {
    const anchor = stageAnchors[i];
    const from = i === 0 ? signalAt : anchor.clone().setY(heightAt(anchor.x, anchor.z));
    node.position.lerpVectors(from, anchor, lift);
  });
  const linkPos = linkGeom.attributes.position;
  for (let i = 0; i < stageCount; i++) {
    linkPos.setXYZ(i, stageNodes[i].position.x, stageNodes[i].position.y, stageNodes[i].position.z);
  }
  linkPos.needsUpdate = true;
  placeDrones(reduce ? 0 : openProgress());
  signalAt.copy(waterSpot);
  signal.position.lerpVectors(signalAt, stageAnchors[0], lift);
  if (!reduce) {
    mountainCraft.position.copy(airSpot);
    mountainCraft.lookAt(airAhead);
    const airLeave = t < 0.34 ? 1 : frameFade(airSpot);
    const rideOut = t >= 1 ? 0 : 1 - smooth(Math.min(1, Math.max(0, (t - 0.94) / 0.06)));
    wingMat.opacity = enter * (0.42 + 0.58 * breath) * airLeave * rideOut;
    decisionCraft.position.copy(landSpot);
  }
  signalEcho.position.copy(signal.position);
  decisionEcho.position.copy(decisionCraft.position);
  signal.scale.set(0.085 * ping.scale, 0.085 * ping.scale, 1);
  signalEcho.scale.set(0.085 * echo.scale, 0.085 * echo.scale, 1);
  signal.visible = later < 0.85;
  signalEcho.visible = later < 0.85;
  mountainCraft.visible = later < 0.85;
  decisionCraft.visible = later < 0.85;
  decisionEcho.visible = later < 0.85;
  if (droneLine) {
    let chosen = null;
    let alpha = 0;
    droneLines.forEach(function (item) {
      const enter = smooth(Math.min(1, Math.max(0, (t - item.show) / 0.025)));
      const leave = 1 - smooth(Math.min(1, Math.max(0, (t - item.hide) / 0.045)));
      const value = enter * leave;
      if (value > alpha) {
        alpha = value;
        chosen = item;
      }
    });
    if (droneLineText) droneLineText.textContent = chosen ? chosen.text : "";
    droneLine.style.opacity = String(alpha);
    leader.visible = false;
    if (chosen && alpha > 0.01) {
      const point = chosen.at === "air" ? mountainCraft.position : chosen.at === "land" ? decisionCraft.position : signal.position;
      camera.updateMatrixWorld();
      const e = camera.matrixWorld.elements;
      leaderDir.set(e[4] - e[0], e[5] - e[1], e[6] - e[2]).normalize();
      const dist = Math.max(0.5, camera.position.distanceTo(point));
      const worldPerPx = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5) * dist / Math.max(1, canvas.clientHeight);
      const arr = leaderGeom.attributes.position.array;
      leaderA.copy(point).addScaledVector(leaderDir, 10 * worldPerPx);
      arr[0] = leaderA.x;
      arr[1] = leaderA.y;
      arr[2] = leaderA.z;
      leaderA.copy(point).addScaledVector(leaderDir, 60 * worldPerPx);
      arr[3] = leaderA.x;
      arr[4] = leaderA.y;
      arr[5] = leaderA.z;
      leaderGeom.attributes.position.needsUpdate = true;
      leader.material.opacity = alpha;
      leader.visible = true;
      ndc.copy(point).project(camera);
      droneLine.style.left = (ndc.x * 0.5 + 0.5) * 100 + "%";
      droneLine.style.top = (-ndc.y * 0.5 + 0.5) * 100 + "%";
    }
  }
  workflow.visible = lift > 0.04 && later < 0.92;
  terrain.position.y = -lift * 0.35;
  const mapOpacity = 1 - flow;
  terrain.traverse(function (obj) {
    if (!obj.material) return;
    obj.material.transparent = true;
    obj.material.opacity = mapOpacity;
  });

  nodes.visible = later > 0.08;
  panel.visible = later > 0.2;
  panel.position.x = 2.8 - Math.max(sectionT("signal"), sectionT("explain"), sectionT("surface")) * 1.5;
  panel.scale.setScalar(0.72 + sectionT("surface") * 0.35);

  let current = beats[0];
  beats.forEach(function (beat) {
    const el = document.getElementById(beat.id);
    if (!el) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = beat;
  });
  if (beatEl && beatEl.textContent !== current.label) beatEl.textContent = current.label;
  document.documentElement.dataset.beat = current.id;

  const about = document.getElementById("about");
  if (about) {
    document.documentElement.dataset.field = about.getBoundingClientRect().top < window.innerHeight * 0.72 ? "about" : "study";
  }
}

function resize() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.fov = w > 700 ? 32 : 42;
  camera.updateProjectionMatrix();
}

const driftClock = new THREE.Clock();
const raycaster = new THREE.Raycaster();
const mouseNdc = new THREE.Vector2(2, 2);
let pointerOver = false;
const mountainAt = new THREE.Vector3();
const decisionAt = new THREE.Vector3();
const screenReach = 0.14;
const pushEase = 0.018;

function alongPath(time, cx, cz, rx, rz, speed, phase, altitude, out) {
  const a = time * speed + phase;
  const x = cx + Math.cos(a) * rx;
  const z = cz + Math.sin(a) * rz;
  out.set(x, heightAt(x, z) + altitude, z);
}

function flyCraft(time) {
  alongPath(time, 3.2, 6.7, 1.7, 0.95, 0.16, 0.4, 0.16, signalAt);
  alongPath(time, -4.6, -5.6, 2.4, 1.35, 0.07, 1.2, 1.45, mountainAt);
  alongPath(time, 6.5, 1.8, 1.35, 1.05, 0.12, 2.4, 0.32, decisionAt);
}

window.addEventListener("pointermove", function (event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  pointerOver = x >= 0 && x <= 1 && y >= 0 && y <= 1;
  if (pointerOver) mouseNdc.set(x * 2 - 1, -(y * 2 - 1));
});
window.addEventListener("pointerleave", function () { pointerOver = false; });

let waving = false;
const craftTags = document.getElementById("craft-tags");
const tagAir = document.getElementById("tag-air");
const tagLand = document.getElementById("tag-land");
const tagSea = document.getElementById("tag-sea");
const heroSpot = new THREE.Vector3();

function heroRide(x, z, time, lift) {
  const travel = (x + SPAN) / (SPAN * 2);
  const wave = Math.sin(travel * Math.PI * 2 - time * 0.38);
  return heightAt(x, z) + wave * 0.26 + lift;
}

function heroAir(time) {
  const t = time * 0.029 + 0.8;
  const s = Math.sin(t);
  const x = -2.1 + s * 3.5;
  const z = -5.9 + Math.sin(t * 2) * 1.25;
  return heroSpot.set(x, heroRide(x, z, time, 2.2), z);
}

function heroLand(time) {
  const t = time * 0.017 + 5.1;
  const x = 0.2 + Math.sin(t) * 2.6 + Math.cos(t * 0.37 + 1.4) * 1.7;
  const z = -0.35 + Math.cos(t * 0.71) * 2.05 + Math.sin(t * 0.19 + 0.6) * 1.15;
  return heroSpot.set(x, heroRide(x, z, time, 0.4), z);
}

function heroSea(time) {
  const t = time * 0.023 + 2.4;
  const x = 2.05 + Math.sin(t * 0.83) * 1.55 + Math.sin(t * 0.21 + 2.2) * 0.95;
  const z = 5.65 + Math.cos(t) * 1.05 + Math.sin(t * 0.47 + 0.8) * 0.42;
  return heroSpot.set(x, heroRide(x, z, time, 0.4), z);
}

function pinTag(el, point) {
  ndc.copy(point).project(camera);
  const rect = canvas.getBoundingClientRect();
  const x = (ndc.x * 0.5 + 0.5) * rect.width + rect.left;
  const y = (-ndc.y * 0.5 + 0.5) * rect.height + rect.top;
  el.style.transform = "translate(" + x + "px, " + y + "px)";
}



function placeHeroCrafts(time, fade) {
  const lanes = [
    { place: heroAir, shift: 0.07, a: airDot, b: airEcho, tag: tagAir },
    { place: heroLand, shift: 0.41, a: landHero, b: landHeroEcho, tag: tagLand },
    { place: heroSea, shift: 0.73, a: seaHero, b: seaHeroEcho, tag: tagSea }
  ];
  lanes.forEach(function (lane) {
    const spot = lane.place(time).clone();
    const ping = dotPing(time, lane.shift);
    const echo = dotPing(time, lane.shift + 0.5);
    lane.a.position.copy(spot);
    lane.b.position.copy(spot);
    lane.a.quaternion.copy(camera.quaternion);
    lane.b.quaternion.copy(camera.quaternion);
    lane.a.scale.set(0.085 * ping.scale, 0.085 * ping.scale, 1);
    lane.b.scale.set(0.085 * echo.scale, 0.085 * echo.scale, 1);
    lane.a.material.uniforms.uAlpha.value = ping.alpha * fade;
    lane.b.material.uniforms.uAlpha.value = echo.alpha * fade;
    lane.a.material.depthTest = false;
    lane.b.material.depthTest = false;
    pinTag(lane.tag, spot);
  });
  if (craftTags) {
    craftTags.hidden = false;
    craftTags.style.opacity = String(fade);
  }
}

function hideHeroCrafts() {
  [airDot, airEcho, landHero, landHeroEcho, seaHero, seaHeroEcho].forEach(function (mark) {
    mark.material.uniforms.uAlpha.value = 0;
  });
  if (craftTags) craftTags.hidden = true;
}

function mapWave(time, fade) {
  const dotsAttr = dots.geometry.attributes.position;
  const dotsArr = dotsAttr.array;
  const groundAttr = groundGeom.attributes.position;
  const groundArr = groundAttr.array;
  const width = SPAN * 2;
  for (let i = 0; i < dotPhase.length; i++) {
    const o = i * 3;
    const x = dotBase[o];
    const travel = (x + SPAN) / width;
    const wave = Math.sin(travel * Math.PI * 2 - time * 0.38) * fade;
    dotsArr[o] = x;
    dotsArr[o + 1] = dotBase[o + 1] + wave * 0.26;
    dotsArr[o + 2] = dotBase[o + 2];
  }
  dotsAttr.needsUpdate = true;
  for (let i = 0; i < groundArr.length; i += 3) {
    const travel = (groundBase[i] + SPAN) / width;
    groundArr[i + 1] = groundBase[i + 1] + Math.sin(travel * Math.PI * 2 - time * 0.38) * 0.26 * fade;
  }
  groundAttr.needsUpdate = true;
}

function restGround() {
  const groundAttr = groundGeom.attributes.position;
  groundAttr.array.set(groundBase);
  groundAttr.needsUpdate = true;
}

function driftDots(time) {
  const attr = dots.geometry.attributes.position;
  const arr = attr.array;
  let active = false;
  let ox = 0;
  let oy = 0;
  let oz = 0;
  let rdx = 0;
  let rdy = 0;
  let rdz = 0;
  let tanHalf = 1;
  if (pointerOver) {
    raycaster.setFromCamera(mouseNdc, camera);
    ox = raycaster.ray.origin.x;
    oy = raycaster.ray.origin.y;
    oz = raycaster.ray.origin.z;
    rdx = raycaster.ray.direction.x;
    rdy = raycaster.ray.direction.y;
    rdz = raycaster.ray.direction.z;
    tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5);
    active = true;
  }
  const liftY = terrain.position.y;
  for (let i = 0; i < dotPhase.length; i++) {
    const o = i * 3;
    const w = time * dotRate[i] + dotPhase[i];
    const restX = dotBase[o] + Math.sin(w) * driftRadius;
    const restY = dotBase[o + 1] + Math.sin(w * 0.63 + 1.7) * driftRadius * 0.35;
    const restZ = dotBase[o + 2] + Math.cos(w * 0.81) * driftRadius;
    let aimX = 0;
    let aimY = 0;
    let aimZ = 0;
    if (active) {
      const vx = restX - ox;
      const vy = restY + liftY - oy;
      const vz = restZ - oz;
      const depth = vx * rdx + vy * rdy + vz * rdz;
      if (depth > 0.5) {
        const px = vx - rdx * depth;
        const py = vy - rdy * depth;
        const pz = vz - rdz * depth;
        const perp = Math.hypot(px, py, pz);
        const screen = perp / (depth * tanHalf);
        if (screen < screenReach && perp > 0.0001) {
          const fall = 1 - screen / screenReach;
          const ease = fall * fall * (3 - 2 * fall);
          const mag = 0.55 * ease;
          aimX = (px / perp) * mag;
          aimY = (py / perp) * mag * 0.35 + 0.12 * ease;
          aimZ = (pz / perp) * mag;
        }
      }
    }
    pushX[i] += (aimX - pushX[i]) * pushEase;
    pushY[i] += (aimY - pushY[i]) * pushEase;
    pushZ[i] += (aimZ - pushZ[i]) * pushEase;
    arr[o] = restX + pushX[i];
    arr[o + 1] = restY + pushY[i];
    arr[o + 2] = restZ + pushZ[i];
  }
  attr.needsUpdate = true;
}

function paint() {
  if (!reduce) {
    const time = driftClock.getElapsedTime();
    flyCraft(time);
    apply();
    const heroLeft = 1 - smooth(Math.min(1, openProgress() / 0.012));
    if (heroLeft > 0.004) {
      waving = true;
      mapWave(time, heroLeft);
      placeHeroCrafts(time, heroLeft);
    } else {
      if (waving) {
        waving = false;
        restGround();
        hideHeroCrafts();
      }
      driftDots(time);
    }
  } else {
    apply();
  }
  renderer.render(scene, camera);
  if (!reduce) requestAnimationFrame(paint);
}

function holdFrame() {
  const el = document.getElementById("open");
  const keep = frameProgress;
  resize();
  if (el) {
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const next = top + keep * total;
    if (Math.abs(next - window.scrollY) > 1) window.scrollTo(0, next);
  }
  if (reduce) paint();
}

resize();
window.addEventListener("resize", holdFrame);
document.addEventListener("fullscreenchange", function () {
  requestAnimationFrame(holdFrame);
});
window.addEventListener("scroll", function () {
  if (reduce) paint();
}, { passive: true });

window.dispatchEvent(new CustomEvent("bw-asset", { detail: "study" }));
paint();

const filter = document.querySelector("[data-specimen='priority']");
if (filter) {
  filter.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;
    setPressed(filter, button);
  });
  filter.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const buttons = Array.prototype.slice.call(filter.querySelectorAll("button"));
    const current = buttons.findIndex(function (button) { return button.getAttribute("aria-pressed") === "true"; });
    const next = event.key === "ArrowRight" ? (current + 1) % buttons.length : (current + buttons.length - 1) % buttons.length;
    setPressed(filter, buttons[next]);
    buttons[next].focus();
    event.preventDefault();
  });
}

const scale = document.querySelector("[data-specimen='scale']");
if (scale) {
  scale.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;
    applyDensity(scale, button);
  });
  scale.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const buttons = Array.prototype.slice.call(scale.querySelectorAll("button"));
    const current = buttons.findIndex(function (button) { return button.getAttribute("aria-pressed") === "true"; });
    const next = event.key === "ArrowRight" ? (current + 1) % buttons.length : (current + buttons.length - 1) % buttons.length;
    applyDensity(scale, buttons[next]);
    buttons[next].focus();
    event.preventDefault();
  });
}

function applyDensity(group, active) {
  setPressed(group, active);
  const board = document.getElementById("component-board");
  if (board && active.dataset.density) board.dataset.density = active.dataset.density;
}

function setPressed(group, active) {
  group.querySelectorAll("button").forEach(function (button) {
    button.setAttribute("aria-pressed", button === active ? "true" : "false");
  });
  const study = document.getElementById("study");
  if (study && group.dataset.specimen === "priority") study.dataset.emphasis = active.dataset.emphasis;
}

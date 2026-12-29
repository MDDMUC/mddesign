import * as THREE from "three";

const canvas = document.getElementById("view");
const story = document.getElementById("story");
if (!canvas || !story) throw new Error("Quantum field is missing.");

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setClearColor(0x010101, 1);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
camera.position.set(0, 2.4, 8.5);

const root = new THREE.Group();
scene.add(root);

const lineMat = new THREE.LineBasicMaterial({ color: 0xd8d8d4 });
const olive = new THREE.LineBasicMaterial({ color: 0x9f9f00 });
const blue = new THREE.LineBasicMaterial({ color: 0x4d5bff });

function grid(size, step) {
  const pts = [];
  for (let i = -size; i <= size; i += step) {
    pts.push(new THREE.Vector3(-size, 0, i), new THREE.Vector3(size, 0, i));
    pts.push(new THREE.Vector3(i, 0, -size), new THREE.Vector3(i, 0, size));
  }
  return new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat);
}

const floor = grid(6, 1);
floor.position.y = -1.2;
root.add(floor);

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
  const link = new THREE.BufferGeometry().setFromPoints([domain.at, hub]);
  nodes.add(new THREE.Line(link, olive));
  nodes.add(g);
});
const hubBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.7, 0.46, 0.08)), lineMat);
hubBox.position.copy(hub);
nodes.add(hubBox);
root.add(nodes);

const panel = new THREE.Group();
const panelFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 2.1, 0.04)), lineMat);
panel.add(panelFrame);
for (let row = 0; row < 4; row++) {
  const y = 0.62 - row * 0.38;
  const bar = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.4, 0.08, 0.02)), row === 2 ? olive : lineMat);
  bar.position.set(-0.15, y, 0.04);
  panel.add(bar);
}
panel.position.set(1.35, 0.4, 0.2);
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

function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function smooth(u) { return u * u * (3 - 2 * u); }

function progress() {
  const rect = story.getBoundingClientRect();
  const total = Math.max(1, rect.height - window.innerHeight);
  return clamp01(-rect.top / total);
}

function sectionT(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const mid = window.innerHeight * 0.45;
  return clamp01(1 - (rect.top - mid * 0.15) / (window.innerHeight * 0.9));
}

function apply(p) {
  const spin = reduce ? 0.4 : p * Math.PI * 1.4;
  root.rotation.y = -0.45 + spin;
  camera.position.z = 9.2 - p * 2.4;
  camera.position.y = 2.6 - sectionT("signal") * 1.1;
  camera.lookAt(0, 0.35, 0);
  nodes.visible = sectionT("systems") > 0.05;
  const panelIn = Math.max(sectionT("signal"), sectionT("explain"), sectionT("surface"));
  panel.position.x = 2.8 - panelIn * 1.5;
  panel.scale.setScalar(0.72 + sectionT("surface") * 0.35);
  floor.material.opacity = 1;
  let current = beats[0];
  beats.forEach(function (beat) {
    const el = document.getElementById(beat.id);
    if (!el) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = beat;
  });
  if (beatEl && beatEl.textContent !== current.label) beatEl.textContent = current.label;
  document.documentElement.dataset.beat = current.id;
}

let ready = false;
function paint() {
  apply(reduce ? sectionHold() : progress());
  renderer.render(scene, camera);
  if (!reduce) requestAnimationFrame(paint);
}

function sectionHold() {
  apply(progress());
  return progress();
}

function resize() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  const pull = w > 700 ? 1 : Math.min(1.72, 0.9 / Math.max(0.45, camera.aspect));
  camera.position.z = 8.5 * pull;
  camera.updateProjectionMatrix();
}

resize();
window.addEventListener("resize", function () {
  resize();
  if (reduce) paint();
});
window.addEventListener("scroll", function () {
  if (reduce) paint();
}, { passive: true });

ready = true;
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

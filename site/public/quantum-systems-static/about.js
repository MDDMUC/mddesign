import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";
import { GLTFLoader } from "https://unpkg.com/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";
import { landRings } from "/blackwave-static/assets/land.js";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function markAsset(name) {
  window.dispatchEvent(new CustomEvent("bw-asset", { detail: name }));
}
function smooth(u) { return u * u * (3 - 2 * u); }
const aboutPanels = document.querySelectorAll(".about-panel");
const aboutSteps = document.querySelectorAll("[data-about]");
const teachEl = document.getElementById("teaching");
const quotesEl = document.getElementById("quotes");
const quotesHold = document.getElementById("quotes-hold");
const quotesType = document.getElementById("quotes-type");
const quotesCaret = document.getElementById("quotes-caret");
const quotesBy = document.getElementById("quotes-by");
const quotesMark = document.getElementById("quotes-mark");
const QUOTES = [
  { text: "Martin brings a unique combination of strategic thinking and creative vision to everything he touches. His diverse experience enables him to create tailored solutions for any business challenge.", by: "Ryan Cobb, Moon Mission Design Engineer, NASA" },
  { text: "Martin brings thoughtful empathy and unbridled creativity to every challenge. His ability to listen deeply and craft innovative solutions makes him exceptional to work with.", by: "Dr. Tyler Phillips, JetBlue Pilot, USAF Retired" },
  { text: "Martin's process delivers superior results that not only meet but exceed expectations. Strategic, thorough, and always focused on what the organization actually needs.", by: "Joe Murray, Strategic Development, Newmont Mining" }
];
const portraitEl = document.getElementById("portrait");
const awardsEl = document.getElementById("awards");
const citySceneEl = document.querySelector(".city-scene");
const teachHold = teachEl && teachEl.querySelector(".teach-hold");
const teachScatter = teachEl && teachEl.querySelector(".teach-scatter");
const teachPanel = document.querySelector('.about-panel[data-panel="teaching"]');
const lifeEl = document.getElementById("life");
const lifeOrbit = document.getElementById("life-orbit");
const lifeRing = document.getElementById("life-ring");
const lifeShots = lifeOrbit ? Array.from(lifeOrbit.querySelectorAll(".life-shot")) : [];
const portraitHold = portraitEl && portraitEl.querySelector(".atlas-hold");
const helloA = document.getElementById("hello-a");
const helloB = document.getElementById("hello-b");
const helloGreet = document.getElementById("hello-greet");
const helloGreetCaret = document.getElementById("hello-greet-caret");
const helloType = document.getElementById("hello-type");
const helloCaret = document.getElementById("hello-caret");
const portraitPhoto = document.getElementById("portrait-photo");
const aboutKicker = portraitEl && portraitEl.querySelector(".frame__num");
const AWARDS_LINE = "The marks\nare on\nthe work.";
const END_LINE = "Let's talk.";
const endEl = document.getElementById("together");
const endType = document.getElementById("end-type");
const endCaret = document.getElementById("end-caret");
let endCount = 0;
let endStarted = 0;
const awardsType = document.getElementById("awards-type");
const awardsCaret = document.getElementById("awards-caret");
const TEACH_LINE = "I have\ntaught this.";
const teachType = document.getElementById("teach-type");
const teachCaret = document.getElementById("teach-caret");
const GREET_LINE = "Hello,\nI'm Martin";
const HELLO_LINE = "I have over\n15\u00a0years of experience as an award-winning brand designer";
const cityBldgs = Array.from(document.querySelectorAll(".city-scene .bldg")).sort(
  (a, b) => Number(a.style.getPropertyValue("--i")) - Number(b.style.getPropertyValue("--i"))
);
const cityLines = Array.from(document.querySelectorAll(".city-scene .grid-line"));
const cityPins = Array.from(document.querySelectorAll(".city-scene .pin")).map((pin) => ({
  order: Number(pin.style.getPropertyValue("--p")) || 0,
  line: pin.querySelector(".pin-line"),
  dot: pin.querySelector(".pin-dot"),
  label: pin.querySelector(".pin-label"),
  logo: pin.querySelector(".pin-logo"),
})).sort((a, b) => a.order - b.order);

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function teachProgress() {
  if (!teachEl) return 0;
  const top = teachEl.getBoundingClientRect().top;
  const vh = window.innerHeight;
  return clamp01((0 - top) / (vh * 1.15));
}

function staggerEase(index, count, p) {
  const dropEnd = 0.72;
  const span = 0.05;
  const last = Math.max(1, count - 1);
  const start = (index / last) * (dropEnd - span);
  return easeOut(clamp01((p - start) / span));
}

function paintCity() {
  if (!cityBldgs.length && !cityLines.length) return;
  const p = reduced ? 1 : teachProgress();
  const n = cityBldgs.length;
  for (let i = 0; i < n; i++) {
    const e = staggerEase(i, n, p);
    const node = cityBldgs[i];
    node.style.opacity = e.toFixed(3);
    node.style.transform = e >= 0.999 ? "none" : "translateY(" + ((1 - e) * -220).toFixed(1) + "px)";
  }
  for (let i = 0; i < cityLines.length; i++) {
    const e = staggerEase(i, cityLines.length, p);
    cityLines[i].style.strokeDashoffset = (1 - e).toFixed(3);
  }
  for (let i = 0; i < cityPins.length; i++) {
    const pin = cityPins[i];
    const start = 0.74 + pin.order * 0.06;
    const e = easeOut(clamp01((p - start) / 0.12));
    const fade = clamp01((e - 0.7) / 0.3);
    if (pin.line) pin.line.style.strokeDashoffset = (1 - e).toFixed(3);
    if (pin.dot) {
      if (!reduced && fade > 0.92) {
        pin.dot.style.opacity = "";
        pin.dot.classList.add("is-lit");
      } else {
        pin.dot.classList.remove("is-lit");
        pin.dot.style.opacity = (reduced ? 1 : fade).toFixed(3);
      }
    }
    if (pin.label) pin.label.style.opacity = fade.toFixed(3);
    if (pin.logo) pin.logo.style.opacity = fade.toFixed(3);
  }
  const exit = reduced ? 0 : teachExit();
  const disperse = easeOut(exit);
  const fade = (1 - easeOut(clamp01((exit - 0.12) / 0.88))).toFixed(4);
  if (citySceneEl) {
    citySceneEl.style.setProperty("--city-out", "1");
    citySceneEl.style.opacity = fade;
  }
  if (teachPanel) teachPanel.style.setProperty("--disperse", disperse.toFixed(4));
  if (teachScatter) teachScatter.style.setProperty("--disperse", disperse.toFixed(4));
  if (teachHold) teachHold.style.opacity = fade;
}

function teachExit() {
  if (!teachEl) return 0;
  const vh = window.innerHeight;
  const span = teachEl.offsetHeight - vh;
  if (span <= 0) return 0;
  const through = clamp01(-teachEl.getBoundingClientRect().top / span);
  return clamp01((through - 0.78) / 0.22);
}

const atlasCanvas = document.getElementById("atlas");
const atlasLabelRoot = document.getElementById("atlas-labels");
const atlasRenderer = atlasCanvas
  ? new THREE.WebGLRenderer({ canvas: atlasCanvas, antialias: true, alpha: true })
  : null;
if (atlasRenderer) {
  atlasRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  atlasRenderer.setClearColor(0x000000, 0);
  atlasRenderer.outputColorSpace = THREE.SRGBColorSpace;
}
const atlasScene = new THREE.Scene();
const atlasCam = new THREE.PerspectiveCamera(32, 1, 0.02, 40);
const bust = new THREE.Group();
const globe = new THREE.Group();
atlasScene.add(bust);
atlasScene.add(globe);
globe.visible = false;

const drawUniforms = {
  uDraw: { value: 0 },
  uOpacity: { value: 1 },
};
const meshMat = new THREE.ShaderMaterial({
  glslVersion: THREE.GLSL1,
  transparent: true,
  depthTest: true,
  depthWrite: false,
  uniforms: drawUniforms,
  vertexShader: [
    "attribute float aAlong;",
    "attribute float aBirth;",
    "varying float vAlong;",
    "varying float vBirth;",
    "void main() {",
    "  vAlong = aAlong;",
    "  vBirth = aBirth;",
    "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
    "}",
  ].join("\n"),
  fragmentShader: [
    "uniform float uDraw;",
    "uniform float uOpacity;",
    "varying float vAlong;",
    "varying float vBirth;",
    "void main() {",
    "  float reveal = clamp((uDraw - vBirth) / 0.58, 0.0, 1.0);",
    "  if (uDraw <= 0.001 || vAlong > reveal) discard;",
    "  gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity);",
    "}",
  ].join("\n"),
});
const globeMat = new THREE.LineBasicMaterial({ color: 0xd0d0d0, transparent: true, depthTest: true, depthWrite: false });
const landMat = new THREE.LineBasicMaterial({ color: 0x1a1a1a, transparent: true, depthTest: true, depthWrite: false });
const globeFillMat = new THREE.MeshBasicMaterial({ color: 0xfafafa, transparent: true, depthWrite: true });
const EYE_GLOBE = 0.04;
const eyeLocal = new THREE.Vector3(0.0577, 0.2354, 0.2240);
const eyeCamLocal = new THREE.Vector3(0.0697, 0.2434, 0.3640);
const headLocal = new THREE.Vector3(0.04, 0.30, 0.11);
let headRadius = 0.2;
const eyeW = new THREE.Vector3();
const eyeCamW = new THREE.Vector3();
const headW = new THREE.Vector3();
const headCamW = new THREE.Vector3();
const wideCam = new THREE.Vector3();
const wideLook = new THREE.Vector3();
const origin = new THREE.Vector3();
const camRest = new THREE.Vector3(0.15, 0.18, 2.15);
const lookRest = new THREE.Vector3(-0.05, 0.04, 0);
const atlasCamPos = new THREE.Vector3();
const atlasLook = new THREE.Vector3();
const atlasTmp = new THREE.Vector3();
const atlasFace = new THREE.Vector3();
const atlasCamN = new THREE.Vector3();
const atlasOut = new THREE.Vector3();
const atlasCityW = new THREE.Vector3();
const atlasTipW = new THREE.Vector3();
const globeLight = new THREE.DirectionalLight(0xffffff, 0.62);
const globeAmbient = new THREE.AmbientLight(0xffffff, 0.7);
atlasScene.add(globeAmbient);
atlasScene.add(globeLight);
let bustReady = false;
let globeSpin = 0;
bust.position.set(0.55, -0.06, 0);
bust.renderOrder = 0;
globe.renderOrder = 2;

function setLL(v, lat, lon, r) {
  const phi = lat * Math.PI / 180;
  const lam = lon * Math.PI / 180;
  const c = Math.cos(phi);
  v.set(r * c * Math.sin(lam), r * Math.sin(phi), r * c * Math.cos(lam));
  return v;
}

function latLon(lat, lon, r) {
  return setLL(new THREE.Vector3(), lat, lon, r);
}

// Page pins only. Barcelona is a place on this globe, not a job.
// Germany is pinned on Munich. New York is a CEPRES office.
// Denver and Philadelphia are where he worked.
const atlasPlaces = [
  { name: "London", lat: 51.51, lon: -0.13 },
  { name: "Germany", lat: 48.14, lon: 11.58 },
  { name: "Barcelona", lat: 41.39, lon: 2.17 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "Philadelphia", lat: 39.95, lon: -75.17 },
  { name: "Denver", lat: 39.74, lon: -104.99 },
];

const atlasPins = atlasPlaces.map((place) => {
  const mat = new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, depthTest: true, depthWrite: false });
  const city = latLon(place.lat, place.lon, 1.02);
  const bias = place.name === "New York" ? 9 : place.name === "Philadelphia" ? -9 : place.name === "London" ? 6 : place.name === "Germany" ? -12 : place.name === "Barcelona" ? -14 : 0;
  const tip = latLon(place.lat + bias, place.lon, 1.3);
  const line = new THREE.Line(new THREE.BufferGeometry(), mat);
  line.geometry.setFromPoints([city, tip]);
  line.renderOrder = 3;
  line.frustumCulled = false;
  globe.add(line);
  const el = document.createElement("p");
  el.className = "atlas-label";
  el.textContent = place.name;
  const dot = document.createElement("span");
  dot.className = "atlas-dot";
  const core = document.createElement("span");
  core.className = "atlas-dot__core";
  dot.appendChild(core);
  if (atlasLabelRoot) {
    atlasLabelRoot.appendChild(dot);
    atlasLabelRoot.appendChild(el);
  }
  const closeLat = place.name === "Germany" ? place.lat + 10 : place.name === "London" ? place.lat + 14 : place.lat + bias;
  return {
    place, line, mat, el, dot, city, tip,
    dir: tip.clone().normalize(),
    dirClose: latLon(closeLat, place.lon, 1).normalize(),
  };
});

function addLandRings(rings) {
  for (let i = 0; i < rings.length; i++) {
    const ring = rings[i];
    if (!ring || ring.length < 2) continue;
    const pts = [];
    for (let j = 0; j < ring.length; j++) pts.push(latLon(ring[j][1], ring[j][0], 1.008));
    const a = ring[0];
    const b = ring[ring.length - 1];
    if (a[0] !== b[0] || a[1] !== b[1]) pts.push(pts[0].clone());
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), landMat);
    line.renderOrder = 3;
    line.frustumCulled = false;
    globe.add(line);
  }
}

(function buildGlobe() {
  for (let lon = -180; lon < 180; lon += 20) {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 3) pts.push(latLon(lat, lon, 1));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), globeMat);
    line.renderOrder = 3;
    globe.add(line);
  }
  for (let lat = -80; lat <= 80; lat += 20) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 3) pts.push(latLon(lat, lon, 1));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), globeMat);
    line.renderOrder = 3;
    globe.add(line);
  }
  addLandRings(landRings.europe);
  addLandRings(landRings.us);
  const fill = new THREE.Mesh(new THREE.SphereGeometry(0.99, 48, 32), globeFillMat);
  fill.renderOrder = 2;
  globe.add(fill);
})();

setLL(wideCam, 32, -28, 4.7);
setLL(wideLook, 18, -16, 0);

const globeKeys = [
  { u: 0.56, lat: 32, lon: -28, dist: 4.7, lookLat: 18, lookLon: -16, lookR: 0 },
  { u: 0.60, lat: 32, lon: -28, dist: 4.7, lookLat: 18, lookLon: -16, lookR: 0 },
  { u: 0.64, lat: 51, lon: 18, dist: 2.65, lookLat: 40, lookLon: -6, lookR: 0 },
  { u: 0.72, lat: 51, lon: 18, dist: 2.65, lookLat: 40, lookLon: -6, lookR: 0 },
  { u: 0.80, lat: 32, lon: -28, dist: 4.7, lookLat: 16, lookLon: -18, lookR: 0 },
  { u: 0.90, lat: 43, lon: -90, dist: 2.35, lookLat: 40, lookLon: -92, lookR: 0.12 },
  { u: 1.00, lat: 39.74, lon: -104.99, dist: 1.62, lookLat: 39.74, lookLon: -104.99, lookR: 0.35 },
];

function blendSpan(keys, u) {
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1].u <= u) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const t = a === b ? 1 : smooth(clamp01((u - a.u) / (b.u - a.u)));
  return { a, b, t };
}

function atlasProgress() {
  if (!portraitEl || !teachEl) return 0;
  const vh = window.innerHeight;
  const pTop = portraitEl.getBoundingClientRect().top + window.scrollY;
  const tTop = teachEl.getBoundingClientRect().top + window.scrollY;
  const u0 = pTop - vh * 0.2;
  const u1 = tTop - vh * 0.22;
  return clamp01((window.scrollY - u0) / (u1 - u0 || 1));
}

function placeAllowed(place, dist) {
  if (place.name === "London" || place.name === "Germany" || place.name === "Barcelona") return dist > 2.2;
  if (place.name === "New York" || place.name === "Philadelphia") return dist > 3.3 || dist < 2.45;
  return true;
}

function syncEnd(now) {
  if (!endType || !endEl) return;
  if (reduced) {
    endType.textContent = END_LINE;
    if (endCaret) endCaret.style.visibility = "hidden";
    return;
  }
  const top = endEl.getBoundingClientRect().top;
  if (!endStarted && top < window.innerHeight * 0.55) endStarted = now || performance.now();
  if (!endStarted) {
    endType.textContent = "";
    if (endCaret) endCaret.style.visibility = "hidden";
    return;
  }
  const perLetter = 280;
  endCount = Math.min(END_LINE.length, Math.floor((now - endStarted) / perLetter));
  endType.textContent = END_LINE.slice(0, endCount);
  if (endCaret) endCaret.style.visibility = endCount > 0 && endCount < END_LINE.length ? "visible" : "hidden";
}

function syncAwards() {
  if (!awardsType || !awardsEl) return;
  if (reduced) {
    awardsType.textContent = AWARDS_LINE;
    if (awardsCaret) awardsCaret.style.visibility = "hidden";
    return;
  }
  const top = awardsEl.getBoundingClientRect().top;
  const vh = window.innerHeight;
  const typeT = clamp01((vh * 0.92 - top) / (vh * 0.38));
  const n = typeT >= 1 ? AWARDS_LINE.length : Math.floor(typeT * AWARDS_LINE.length);
  awardsType.textContent = AWARDS_LINE.slice(0, n);
  if (awardsCaret) awardsCaret.style.visibility = n > 0 && n < AWARDS_LINE.length ? "visible" : "hidden";
}

function syncTeach() {
  if (!teachType || !teachEl) return;
  if (reduced) {
    teachType.textContent = TEACH_LINE;
    if (teachCaret) teachCaret.style.visibility = "hidden";
    return;
  }
  const top = teachEl.getBoundingClientRect().top;
  const vh = window.innerHeight;
  const typeT = clamp01((vh * 0.92 - top) / (vh * 0.38));
  const n = typeT >= 1 ? TEACH_LINE.length : Math.floor(typeT * TEACH_LINE.length);
  teachType.textContent = TEACH_LINE.slice(0, n);
  if (teachCaret) teachCaret.style.visibility = n > 0 && n < TEACH_LINE.length ? "visible" : "hidden";
}

function syncQuotes() {
  if (!quotesEl || !quotesType) return;
  if (reduced) {
    quotesType.textContent = QUOTES.map(function (q) { return q.text; }).join("\n\n");
    if (quotesBy) quotesBy.textContent = QUOTES.map(function (q) { return q.by; }).join(" · ");
    if (quotesCaret) quotesCaret.style.visibility = "hidden";
    if (quotesHold) quotesHold.style.opacity = "1";
    if (quotesMark) {
      quotesMark.style.opacity = "1";
      const marks = quotesMark.querySelectorAll("img");
      for (let n = 0; n < marks.length; n++) marks[n].classList.add("is-on");
    }
    return;
  }
  const span = Math.max(1, quotesEl.offsetHeight - window.innerHeight);
  const p = clamp01(-quotesEl.getBoundingClientRect().top / span);
  const scaled = p * QUOTES.length;
  const i = Math.min(QUOTES.length - 1, Math.floor(scaled));
  const local = scaled - i;
  const quote = QUOTES[i];
  const typeT = clamp01(local / 0.62);
  const n = typeT >= 1 ? quote.text.length : Math.floor(typeT * quote.text.length);
  quotesType.textContent = quote.text.slice(0, n);
  if (quotesCaret) quotesCaret.style.visibility = n > 0 && n < quote.text.length ? "visible" : "hidden";
  if (quotesBy) {
    quotesBy.textContent = typeT >= 1 ? quote.by : "";
    quotesBy.style.opacity = typeT >= 1 ? "1" : "0";
  }
  const leaving = i < QUOTES.length - 1 ? 1 - smooth(clamp01((local - 0.84) / 0.16)) : 1;
  if (quotesHold) quotesHold.style.opacity = leaving.toFixed(3);
  if (quotesMark) {
    const marks = quotesMark.querySelectorAll("img");
    for (let n = 0; n < marks.length; n++) {
      marks[n].classList.toggle("is-on", Number(marks[n].dataset.quote) === i);
    }
    quotesMark.style.opacity = (clamp01(local / 0.14) * leaving).toFixed(3);
  }
}

function syncHello(u) {
  if (!helloA || !helloType) return;
  if (reduced) {
    if (helloGreet) helloGreet.textContent = GREET_LINE;
    helloA.style.opacity = "0";
    helloType.textContent = HELLO_LINE;
    if (helloB) helloB.style.opacity = "1";
    if (helloGreetCaret) helloGreetCaret.style.visibility = "hidden";
    if (helloCaret) helloCaret.style.visibility = "hidden";
    if (aboutKicker) aboutKicker.style.opacity = "1";
    return;
  }
  const greetT = clamp01(u / 0.07);
  const gn = greetT >= 1 ? GREET_LINE.length : Math.floor(greetT * GREET_LINE.length);
  const helloOut = smooth(clamp01((u - 0.145) / 0.055));
  const typeT = clamp01((u - 0.17) / 0.10);
  const n = typeT >= 1 ? HELLO_LINE.length : Math.floor(typeT * HELLO_LINE.length);
  const lineFade = 1 - smooth(clamp01((u - 0.32) / 0.05));
  if (helloGreet) helloGreet.textContent = GREET_LINE.slice(0, gn);
  helloType.textContent = HELLO_LINE.slice(0, n);
  helloA.style.opacity = (1 - helloOut).toFixed(3);
  if (helloB) helloB.style.opacity = (Math.min(1, helloOut * 1.6) * lineFade).toFixed(3);
  if (helloGreetCaret) helloGreetCaret.style.visibility = gn > 0 && gn < GREET_LINE.length && helloOut < 0.2 ? "visible" : "hidden";
  if (helloCaret) helloCaret.style.visibility = n > 0 && n < HELLO_LINE.length && lineFade > 0.8 ? "visible" : "hidden";
  if (aboutKicker) aboutKicker.style.opacity = (1 - smooth(clamp01((u - 0.26) / 0.10))).toFixed(3);
}

const matchCam = new THREE.Vector3();
const matchLook = new THREE.Vector3();
const bustMin = new THREE.Vector3(-0.47639, -0.5, -0.16793);
const bustMax = new THREE.Vector3(0.47639, 0.5, 0.21373);
const bustCorner = new THREE.Vector3();
const PHOTO_W = 1144;
const PHOTO_H = 1198;
const PHOTO_TOP = 128;
const PHOTO_HEAD_CX = 562;
const PHOTO_SUB_H = 1070;
let portraitShift = 0;

function matchFrame() {
  const aspect = Math.max(0.45, atlasCam.aspect || 1.6);
  const tanV = Math.tan((32 * Math.PI / 180) / 2);
  const tanH = tanV * aspect;
  const halfW = 0.473;
  const halfH = 0.5;
  const wide = aspect > 1.05;
  // On a phone the bust shares the row with the greeting, so it takes
  // less of the width and sits to the right of that type.
  const fitW = wide ? 0.42 : 0.24;
  const fitH = wide ? 0.76 : 0.62;
  const dist = Math.max(halfH / (tanV * fitH), halfW / (tanH * fitW));
  const ndcHalf = halfW / (dist * tanH);
  const limit = Math.max(0, 1 - 0.04 - ndcHalf);
  let centerNdc = wide ? 0.3 : 0.36;
  centerNdc = Math.max(-limit, Math.min(limit, centerNdc));
  const x = centerNdc * dist * tanH;
  // Drop the bust so the front of the torso meets the bottom of the screen.
  // The portrait is locked to this box, so it sits on the same edge.
  const footY = 0.5 - (dist - bustMax.z) * tanV;
  // The bust stays on the right of the frame, and the camera looks straight
  // down the nose so the mirrored sides read as a mirror.
  bust.position.set(x, footY, 0);
  matchCam.set(x, 0, dist);
  matchLook.set(x, 0, 0);
  portraitShift = centerNdc;
}

function bustPose(turn) {
  bust.rotation.set(0.12 * turn, 0.52 * turn, 0.06 * turn);
  bust.updateMatrixWorld(true);
  eyeW.copy(eyeLocal).applyMatrix4(bust.matrixWorld);
  eyeCamW.copy(eyeCamLocal).applyMatrix4(bust.matrixWorld);
  headW.copy(headLocal).applyMatrix4(bust.matrixWorld);
  const aim = eyeCamW.clone().sub(eyeW);
  if (aim.lengthSq() < 1e-6) aim.set(0, 0, 1);
  const fit = headRadius / Math.tan((32 * Math.PI / 180) / 2) / 0.62;
  headCamW.copy(headW).add(aim.normalize().multiplyScalar(fit));
}

function placePortrait(op) {
  if (!portraitPhoto) return;
  portraitPhoto.style.opacity = op.toFixed(3);
  if (op <= 0.01 || !bustReady || !atlasCanvas) return;
  const w = atlasCanvas.clientWidth || 1;
  const h = atlasCanvas.clientHeight || 1;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let xi = 0; xi < 2; xi++) {
    for (let yi = 0; yi < 2; yi++) {
      for (let zi = 0; zi < 2; zi++) {
        bustCorner.set(xi ? bustMax.x : bustMin.x, yi ? bustMax.y : bustMin.y, zi ? bustMax.z : bustMin.z);
        bustCorner.applyMatrix4(bust.matrixWorld);
        bustCorner.project(atlasCam);
        const x = (bustCorner.x * 0.5 + 0.5) * w;
        const y = (-bustCorner.y * 0.5 + 0.5) * h;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const meshH = Math.max(1, maxY - minY);
  const scale = meshH / PHOTO_SUB_H;
  const left = (minX + maxX) * 0.5 - PHOTO_HEAD_CX * scale;
  const top = minY - PHOTO_TOP * scale;
  portraitPhoto.style.width = (PHOTO_W * scale).toFixed(2) + "px";
  portraitPhoto.style.height = (PHOTO_H * scale).toFixed(2) + "px";
  portraitPhoto.style.transform = "translate(" + left.toFixed(2) + "px," + top.toFixed(2) + "px)";
}

function resizeAtlas() {
  if (!atlasRenderer || !atlasCanvas) return;
  const w = atlasCanvas.clientWidth;
  const h = atlasCanvas.clientHeight;
  if (!w || !h) return;
  atlasCam.aspect = w / h;
  atlasCam.updateProjectionMatrix();
  atlasRenderer.setSize(w, h, false);
}

function paintAtlas(dt) {
  if (!atlasRenderer || !portraitEl || !teachEl) return;
  const vh = window.innerHeight;
  const top = portraitEl.getBoundingClientRect().top;
  const teachTop = teachEl.getBoundingClientRect().top;
  const enter = clamp01((vh * 0.92 - top) / (vh * 0.4));
  const leave = clamp01(teachTop / (vh * 0.4));
  const veil = enter * leave;
  atlasCanvas.style.opacity = veil.toFixed(3);
  if (atlasLabelRoot) atlasLabelRoot.style.opacity = veil.toFixed(3);
  let u = atlasProgress();
  if (reduced) {
    const awardsTop = awardsEl ? awardsEl.getBoundingClientRect().top : vh;
    if (teachTop < vh * 0.85) u = 1;
    else if (awardsTop < vh * 0.55) u = 0.83;
    else u = 0.68;
  }
  syncHello(u);
  const drawT = reduced ? 1 : smooth(clamp01((u - 0.03) / 0.18));
  const morph = reduced ? 1 : drawT;
  if (veil <= 0.001) {
    if (portraitPhoto) portraitPhoto.style.opacity = "0";
    return;
  }
  const meshFade = 1 - smooth(clamp01((u - 0.36) / 0.08));
  const globeOp = reduced ? 1 : smooth(clamp01((u - 0.36) / 0.08));
  const labelOp = reduced ? 1 : smooth(clamp01((u - 0.54) / 0.06));
  drawUniforms.uDraw.value = reduced ? 1 : drawT;
  drawUniforms.uOpacity.value = reduced ? 0 : meshFade;
  bust.visible = !reduced && meshFade > 0.01 && bustReady;
  globe.visible = globeOp > 0.01;
  globeMat.opacity = globeOp;
  globeMat.color.setRGB(0.82, 0.82, 0.82);
  landMat.opacity = globeOp;
  globeFillMat.opacity = globeOp;
  globeFillMat.depthWrite = globeOp > 0.15;
  const turn = reduced ? 0 : smooth(clamp01((u - 0.26) / 0.10));
  matchFrame();
  bustPose(turn);
  if (!reduced && u < 0.56) {
    // Zoom onto the eye, hold the globe there, then open out to the wide shot.
    if (u < 0.44) {
      atlasCamPos.lerpVectors(matchCam, eyeCamW, turn);
      atlasLook.lerpVectors(matchLook, eyeW, turn);
      globe.position.copy(eyeW);
      globe.scale.setScalar(EYE_GLOBE);
    } else {
      const o = smooth(clamp01((u - 0.44) / 0.12));
      atlasCamPos.lerpVectors(eyeCamW, wideCam, o);
      atlasLook.lerpVectors(eyeW, wideLook, o);
      globe.position.lerpVectors(eyeW, origin, o);
      globe.scale.setScalar(EYE_GLOBE + (1 - EYE_GLOBE) * o);
    }
  } else {
    const { a, b, t } = blendSpan(globeKeys, Math.max(u, 0.56));
    // The wide shot spins the globe. The zoom has to follow that spin,
    // or it lands west of the Denver dot.
    const follow = smooth(clamp01((u - 0.8) / 0.2));
    const spinDeg = globeSpin * 180 / Math.PI * follow;
    setLL(atlasCamPos, a.lat + (b.lat - a.lat) * t, a.lon + (b.lon - a.lon) * t + spinDeg, a.dist + (b.dist - a.dist) * t);
    setLL(atlasLook, a.lookLat + (b.lookLat - a.lookLat) * t, a.lookLon + (b.lookLon - a.lookLon) * t + spinDeg, a.lookR + (b.lookR - a.lookR) * t);
    globe.position.copy(origin);
    globe.scale.setScalar(1);
  }
  atlasCam.position.copy(atlasCamPos);
  atlasCam.lookAt(atlasLook);
  atlasCam.updateMatrixWorld();
  const shift = reduced ? 0 : portraitShift * (u < 0.44 ? 1 - turn : 0);
  atlasCam.updateProjectionMatrix();
  atlasCam.projectionMatrix.elements[8] = -shift;
  atlasCam.projectionMatrixInverse.copy(atlasCam.projectionMatrix).invert();
  placePortrait((1 - morph) * veil);
  const dist = atlasCam.position.length();
  if (u < 0.56) globeSpin = 0;
  else if (!reduced && u < 0.8 && dist > 3.2) globeSpin += (dt || 0) * 0.09;
  globe.rotation.y = globeSpin;
  globe.updateMatrixWorld(true);
  globeLight.position.copy(atlasCam.position);
  atlasCam.updateMatrixWorld();
  atlasCam.getWorldDirection(atlasCamN);
  atlasOut.copy(atlasCam.position).normalize();
  const w = atlasCanvas.clientWidth || 1;
  const h = atlasCanvas.clientHeight || 1;
  for (let i = 0; i < atlasPins.length; i++) {
    const pin = atlasPins[i];
    atlasCityW.copy(pin.city).applyMatrix4(globe.matrixWorld);
    atlasTmp.copy(atlasCityW).project(atlasCam);
    const csx = (atlasTmp.x * 0.5 + 0.5) * w;
    const csy = (-atlasTmp.y * 0.5 + 0.5) * h;
    let loR = 1.04;
    let hiR = 2.5;
    let tipR = 1.3;
    for (let k = 0; k < 7; k++) {
      const mid = (loR + hiR) * 0.5;
      const aim = dist < 3.1 ? pin.dirClose : pin.dir;
      atlasFace.copy(aim).multiplyScalar(mid).applyMatrix4(globe.matrixWorld);
      atlasTmp.copy(atlasFace).project(atlasCam);
      const px = (atlasTmp.x * 0.5 + 0.5) * w;
      const py = (-atlasTmp.y * 0.5 + 0.5) * h;
      if (Math.hypot(px - csx, py - csy) < (dist < 3.1 ? 52 : 76)) loR = mid;
      else hiR = mid;
      tipR = mid;
    }
    atlasFace.copy(dist < 3.1 ? pin.dirClose : pin.dir).multiplyScalar(tipR);
    const tipAttr = pin.line.geometry.attributes.position;
    tipAttr.setXYZ(0, pin.city.x, pin.city.y, pin.city.z);
    tipAttr.setXYZ(1, atlasFace.x, atlasFace.y, atlasFace.z);
    tipAttr.needsUpdate = true;
    atlasTipW.copy(atlasFace).applyMatrix4(globe.matrixWorld);
    atlasFace.copy(atlasCityW).sub(atlasCam.position).normalize();
    const inFront = atlasFace.dot(atlasCamN) > 0.2;
    const facing = atlasTmp.copy(atlasCityW).normalize().dot(atlasOut);
    const allowed = globeOp > 0.35 && labelOp > 0.01 && placeAllowed(pin.place, dist) && globe.scale.x > 0.92;
    atlasTmp.copy(atlasTipW).project(atlasCam);
    const x = (atlasTmp.x * 0.5 + 0.5) * w;
    const y = (-atlasTmp.y * 0.5 + 0.5) * h;
    const onScreen = atlasTmp.z < 1 && x > 8 && x < w - 8 && y > 8 && y < h - 8;
    const show = allowed && inFront && facing > 0.12 && onScreen;
    pin.mat.opacity = show ? globeOp * labelOp : 0;
    pin.line.visible = show;
    const alpha = show ? (labelOp * Math.min(1, (facing - 0.12) / 0.35)).toFixed(3) : "0";
    if (pin.el) {
      atlasTmp.copy(atlasCityW).project(atlasCam);
      const cx = (atlasTmp.x * 0.5 + 0.5) * w;
      const cy = (-atlasTmp.y * 0.5 + 0.5) * h;
      const sx = x - cx;
      const sy = y - cy;
      const sl = Math.hypot(sx, sy) || 1;
      const ax = x + (sx / sl) * 14;
      const ay = y + (sy / sl) * 14;
      const flip = sx < -0.5 || ax > w - 150;
      pin.el.style.transform = flip
        ? "translate(" + ax.toFixed(1) + "px," + ay.toFixed(1) + "px) translate(-100%,-50%)"
        : "translate(" + ax.toFixed(1) + "px," + ay.toFixed(1) + "px) translate(0,-50%)";
      pin.el.style.opacity = alpha;
    }
    if (pin.dot) {
      atlasTmp.copy(atlasCityW).project(atlasCam);
      const dx = (atlasTmp.x * 0.5 + 0.5) * w;
      const dy = (-atlasTmp.y * 0.5 + 0.5) * h;
      pin.dot.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
      pin.dot.style.opacity = alpha;
    }
  }
  atlasRenderer.render(atlasScene, atlasCam);
}

function wireDrawn(geo) {
  const wire = new THREE.WireframeGeometry(geo);
  const pos = wire.getAttribute("position");
  const n = pos.count;
  const along = new Float32Array(n);
  const birth = new Float32Array(n);
  const ox = 0;
  const oy = 0.08;
  const oz = 0;
  for (let i = 0; i < n; i += 2) {
    const ax = pos.getX(i);
    const ay = pos.getY(i);
    const az = pos.getZ(i);
    const bx = pos.getX(i + 1);
    const by = pos.getY(i + 1);
    const bz = pos.getZ(i + 1);
    const da = (ax - ox) * (ax - ox) + (ay - oy) * (ay - oy) + (az - oz) * (az - oz);
    const db = (bx - ox) * (bx - ox) + (by - oy) * (by - oy) + (bz - oz) * (bz - oz);
    // Grow outward, from the end nearer the chest to the end farther away.
    if (da <= db) {
      along[i] = 0;
      along[i + 1] = 1;
    } else {
      along[i] = 1;
      along[i + 1] = 0;
    }
    const h = Math.sin(ax * 127.1 + ay * 311.7 + az * 74.7 + bx * 19.19) * 43758.5453;
    const birthN = h - Math.floor(h);
    birth[i] = birth[i + 1] = birthN * 0.34;
  }
  wire.setAttribute("aAlong", new THREE.BufferAttribute(along, 1));
  wire.setAttribute("aBirth", new THREE.BufferAttribute(birth, 1));
  return wire;
}

function dressLines(geo) {
  const pos = geo.getAttribute("position");
  const n = pos.count;
  const along = new Float32Array(n);
  const birth = new Float32Array(n);
  const oy = 0.08;
  for (let i = 0; i < n; i += 2) {
    const ax = pos.getX(i);
    const ay = pos.getY(i);
    const az = pos.getZ(i);
    const bx = pos.getX(i + 1);
    const by = pos.getY(i + 1);
    const bz = pos.getZ(i + 1);
    const da = ax * ax + (ay - oy) * (ay - oy) + az * az;
    const db = bx * bx + (by - oy) * (by - oy) + bz * bz;
    if (da <= db) {
      along[i] = 0;
      along[i + 1] = 1;
    } else {
      along[i] = 1;
      along[i + 1] = 0;
    }
    const h = Math.sin(ax * 127.1 + ay * 311.7 + az * 74.7 + bx * 19.19) * 43758.5453;
    birth[i] = birth[i + 1] = (h - Math.floor(h)) * 0.34;
  }
  geo.setAttribute("aAlong", new THREE.BufferAttribute(along, 1));
  geo.setAttribute("aBirth", new THREE.BufferAttribute(birth, 1));
  return geo;
}

if (atlasRenderer) {
  new GLTFLoader().load("/blackwave-static/assets/martin-portrait-test.glb?v=1", (gltf) => {
    markAsset("portrait");
    const root = gltf.scene;
    // This file is already in the bust's unit space, and it hangs below the
    // original box so the sweater can reach the photograph. Centering it
    // again would shrink that extension and shift the eye.
    let fitted = false;
    root.traverse((obj) => {
      if (obj.name === "martin-portrait-wire-fit") fitted = true;
    });
    if (!fitted) {
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      root.position.sub(center);
      root.scale.setScalar(1 / (Math.max(size.x, size.y, size.z) || 1));
    }
    root.updateMatrixWorld(true);
    root.traverse((obj) => {
      if (!obj.geometry) return;
      const geo = obj.geometry.clone();
      geo.applyMatrix4(obj.matrixWorld);
      let drawn = null;
      if (obj.isMesh) drawn = wireDrawn(geo);
      else if (obj.isLineSegments || obj.isLine) drawn = dressLines(geo);
      else return;
      const lines = new THREE.LineSegments(drawn, meshMat);
      lines.frustumCulled = false;
      lines.renderOrder = 1;
      bust.add(lines);
    });
    const acc = new THREE.Vector3();
    const sample = [];
    bust.updateMatrixWorld(true);
    bust.traverse((obj) => {
      const pos = obj.geometry && obj.geometry.attributes.position;
      if (!pos) return;
      for (let i = 0; i < pos.count; i += 6) {
        const y = pos.getY(i);
        if (y < 0.14) continue;
        sample.push(pos.getX(i), y, pos.getZ(i));
        acc.x += pos.getX(i);
        acc.y += y;
        acc.z += pos.getZ(i);
      }
    });
    const n = sample.length / 3;
    if (n > 8) {
      acc.multiplyScalar(1 / n);
      const dist = [];
      for (let i = 0; i < n; i++) {
        const dx = sample[i * 3] - acc.x;
        const dy = sample[i * 3 + 1] - acc.y;
        const dz = sample[i * 3 + 2] - acc.z;
        dist.push(Math.hypot(dx, dy, dz));
      }
      dist.sort((a, b) => a - b);
      headLocal.copy(acc);
      headRadius = dist[Math.floor(dist.length * 0.72)] || headRadius;
    }
    bustReady = true;
  }, undefined, function () { markAsset("portrait"); });
  resizeAtlas();
}


function syncLifeCollage() {
  const el = document.getElementById("life");
  const img = el && el.querySelector(".life-collage img");
  if (!img) return;
  if (reduced) {
    img.style.setProperty("--reveal", "130%");
    return;
  }
  const box = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const start = vh * 0.98;
  const end = vh - box.height;
  const travel = Math.max(1, start - end);
  const p = smooth(clamp01((start - box.top) / travel));
  img.style.setProperty("--reveal", (p * 130).toFixed(1) + "%");
}

function paintLife() {
  if (!lifeEl || !lifeOrbit || !lifeShots.length || reduced) return;
  const span = lifeEl.offsetHeight - window.innerHeight;
  const p = span <= 0 ? 0 : clamp01(-lifeEl.getBoundingClientRect().top / span);
  const enter = easeOut(clamp01(p / 0.1));
  const leave = smooth(clamp01((p - 0.84) / 0.16));
  const spin = clamp01((p - 0.1) / 0.72);
  const yaw = spin * 360;
  const presence = enter * (1 - leave);
  lifeOrbit.style.opacity = presence.toFixed(3);
  lifeOrbit.style.transform = "rotateY(" + yaw.toFixed(2) + "deg)";
  if (lifeRing) lifeRing.style.transform = "scale(" + (0.9 + 0.1 * presence).toFixed(3) + ")";
  const step = 360 / lifeShots.length;
  for (let i = 0; i < lifeShots.length; i++) {
    let ang = yaw - i * step;
    ang = ((ang % 360) + 360) % 360;
    if (ang > 180) ang -= 360;
    const face = Math.cos((ang * Math.PI) / 180);
    lifeShots[i].style.opacity = clamp01((face - 0.62) / 0.28).toFixed(3);
  }
}

const practicesEl = document.getElementById("practices");
const practiceCards = practicesEl ? Array.from(practicesEl.querySelectorAll(".practice")) : [];
const STARS_LINE = "When I am\nnot working\nI love to train\nand to climb";
const starsEl = document.getElementById("stars");
const starsType = document.getElementById("stars-type");
const starsCaret = document.getElementById("stars-caret");

function syncStars() {
  if (!starsEl || !starsType) return;
  const imgs = starsEl.querySelectorAll(".stars__row img");
  if (reduced) {
    starsType.textContent = STARS_LINE;
    if (starsCaret) starsCaret.style.visibility = "hidden";
    for (let i = 0; i < imgs.length; i++) imgs[i].style.opacity = "1";
    return;
  }
  const span = Math.max(1, starsEl.offsetHeight - window.innerHeight);
  const p = clamp01(-starsEl.getBoundingClientRect().top / span);
  const typeT = clamp01(p / 0.34);
  const n = typeT >= 1 ? STARS_LINE.length : Math.floor(typeT * STARS_LINE.length);
  starsType.textContent = STARS_LINE.slice(0, n);
  if (starsCaret) starsCaret.style.visibility = n > 0 && n < STARS_LINE.length ? "visible" : "hidden";
  for (let i = 0; i < imgs.length; i++) {
    const start = 0.38 + i * 0.09;
    imgs[i].style.opacity = smooth(clamp01((p - start) / 0.1)).toFixed(3);
  }
}

function paintPractices() {
  if (!practicesEl || !practiceCards.length) return;
  const show = function (card, plate, ink) {
    card.style.setProperty("--plate", plate.toFixed(3));
    card.style.setProperty("--shade", (plate * 0.1).toFixed(3));
    card.style.setProperty("--ink", ink.toFixed(3));
    const lines = card.querySelectorAll(".h-line");
    for (let n = 0; n < lines.length; n++) lines[n].style.setProperty("--rise", ink.toFixed(3));
  };
  if (reduced || window.innerWidth <= 900) {
    for (let i = 0; i < practiceCards.length; i++) show(practiceCards[i], 1, 1);
    return;
  }
  const span = Math.max(1, practicesEl.offsetHeight - window.innerHeight);
  const p = clamp01(-practicesEl.getBoundingClientRect().top / span);
  const windows = [
    [0.02, 0.14, 0.14, 0.32],
    [0.34, 0.46, 0.46, 0.64],
    [0.66, 0.78, 0.78, 0.94]
  ];
  for (let i = 0; i < practiceCards.length; i++) {
    const w = windows[i] || windows[windows.length - 1];
    const plate = smooth(clamp01((p - w[0]) / (w[1] - w[0])));
    const ink = smooth(clamp01((p - w[2]) / (w[3] - w[2])));
    show(practiceCards[i], plate, ink);
  }
}

function syncAbout() {
  if (!aboutSteps.length) return;
  const mark = window.scrollY + window.innerHeight * 0.46;
  let current = aboutSteps[0].dataset.about;
  for (let i = 0; i < aboutSteps.length; i++) {
    const top = aboutSteps[i].getBoundingClientRect().top + window.scrollY;
    if (top <= mark) current = aboutSteps[i].dataset.about;
  }
  for (let i = 0; i < aboutPanels.length; i++) {
    aboutPanels[i].classList.toggle("is-on", aboutPanels[i].dataset.panel === current);
  }
}


function frame(now) {
  const dt = Math.min(0.05, (now - (frame.last || now)) / 1000);
  frame.last = now;
  syncAbout();
  syncAwards();
  syncEnd(now);
  syncTeach();
  syncQuotes();
  paintCity();
  paintAtlas(dt);
  paintPractices();
  syncStars();
  syncLifeCollage();
  paintLife();
  requestAnimationFrame(frame);
}
window.addEventListener("resize", () => {
  if (typeof resizeAtlas === "function") resizeAtlas();
});
requestAnimationFrame(frame);

/* Ending-screen field, read from youngmajority.us (Framer "DotOrbit").
   A 2D canvas: nodes drift, draw a line when they are close, and are
   pushed away from the pointer. A faint square grid sits underneath.
   Not WebGL. The published site uses drift + repel, tracking the pointer. */
(function () {
  var root = document.getElementById("together");
  var canvas = document.getElementById("end-field");
  if (!root || !canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var density = 0.9;
  var speed = 1;
  var dotSize = 2.25;
  var linkDistance = 150;
  var radius = 150;
  var strength = 18;
  var cursorEase = 0.12;
  var line = "138, 138, 138";
  var dot = "90, 90, 90";
  var grid = "210, 210, 210";
  var gridStep = 60;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = reduce ? 0 : 1;
  var nodes = [];
  var w = 1;
  var h = 1;
  var area = 1;
  var pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false, ready: false };
  var raf = 0;

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function seed() {
    var count = clamp(Math.floor((w * h) / 12000 * density), 28, 320);
    var cx = w * 0.5;
    var cy = h * 0.5;
    nodes = [];
    for (var i = 0; i < count; i++) {
      var orbit = Math.min(w, h) * (0.15 + Math.random() * 0.55);
      var ang = Math.random() * Math.PI * 2;
      nodes.push({
        x: cx + Math.cos(ang) * orbit * (0.35 + Math.random()),
        y: cy + Math.sin(ang) * orbit * (0.35 + Math.random()),
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        phase: Math.random() * Math.PI * 2
      });
    }
    area = w * h;
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.floor(rect.width));
    h = Math.max(1, Math.floor(rect.height));
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (Math.abs(w * h - area) / Math.max(1, area) > 0.3 || !nodes.length) seed();
    if (!pointer.ready) {
      pointer.x = pointer.tx = w * 0.5;
      pointer.y = pointer.ty = h * 0.42;
      pointer.ready = true;
    }
  }

  function drawGrid() {
    ctx.lineWidth = 1;
    var x, y;
    for (x = gridStep / 2; x < w; x += gridStep) {
      ctx.strokeStyle = "rgba(" + grid + ",0.55)";
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (y = gridStep / 2; y < h; y += gridStep) {
      ctx.strokeStyle = "rgba(" + grid + ",0.55)";
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  function frame(t) {
    var time = t / 1000;
    pointer.x += (pointer.tx - pointer.x) * cursorEase;
    pointer.y += (pointer.ty - pointer.y) * cursorEase;
    ctx.clearRect(0, 0, w, h);
    drawGrid();

    var i, n, dx, dy, dist, push, nx, ny, fall;
    var reach = radius * radius;
    var link = linkDistance * linkDistance;
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      n.x += n.vx * speed * motion;
      n.y += n.vy * speed * motion;
      if (n.x < -20) n.x = w + 20;
      if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20;
      if (n.y > h + 20) n.y = -20;
      if (pointer.inside && motion) {
        dx = n.x - pointer.x;
        dy = n.y - pointer.y;
        dist = dx * dx + dy * dy;
        if (dist < reach) {
          dist = Math.sqrt(dist) || 1;
          fall = 1 - dist / radius;
          nx = dx / dist;
          ny = dy / dist;
          push = fall * fall * strength;
          n.x += nx * push;
          n.y += ny * push;
        }
      }
    }

    ctx.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        dx = nodes[i].x - nodes[j].x;
        dy = nodes[i].y - nodes[j].y;
        dist = dx * dx + dy * dy;
        if (dist < link) {
          fall = (1 - Math.sqrt(dist) / linkDistance) * 0.55 * 1.4;
          ctx.strokeStyle = "rgba(" + line + "," + clamp(fall, 0, 0.72) + ")";
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      var pulse = 0.8 + 0.2 * Math.sin(time * 2 + n.phase);
      ctx.fillStyle = "rgba(" + dot + ",0.9)";
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(0.7, dotSize * pulse), 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  }

  function place(clientX, clientY) {
    /* The canvas starts 60vh above #together so the field can fade in.
       Pointer space has to match the canvas, or the push sits a screen
       above the cursor. */
    var rect = canvas.getBoundingClientRect();
    pointer.tx = clientX - rect.left;
    pointer.ty = clientY - rect.top;
    pointer.inside =
      pointer.tx >= 0 && pointer.tx <= rect.width &&
      pointer.ty >= 0 && pointer.ty <= rect.height;
  }

  window.addEventListener("pointermove", function (e) {
    place(e.clientX, e.clientY);
  }, { passive: true });

  var observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();
  raf = requestAnimationFrame(frame);
})();

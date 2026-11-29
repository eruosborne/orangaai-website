/* Brain to engine: the "How it works" diagram on the homepage (2026-11-29).
   Step 1 a glowing AI brain wired to the admin tools, step 2 half brain and half engine as the growth
   tools join, step 3 the full engine with the tools orbiting it. Drawn in code: an original brain
   (canvas, contour folds of a noise field) and an original blueprint-style engine (SVG, turning gears).
   Markup: #install .bte (see index.html). Styles: site.css "Brain to engine". */
(function () {
  const roots = [...document.querySelectorAll("[data-bte]")];
  if (!roots.length) return;
  // data-bte="scroll": the homepage, three steps driven by scroll. "engine": the full engine, tools orbiting.
  // "brain": the brain with every tool wired in. A fixed one on an empty .bte__stage gets its markup here.
  const STAGE = `<svg class="bte__traces" viewBox="0 0 100 100" aria-hidden="true"></svg><div class="bte__viz"><canvas class="bte__brain" aria-hidden="true"></canvas><svg class="bte__engine" viewBox="0 0 300 300" aria-hidden="true"></svg><span class="bte__seam"></span></div><div class="bte__orbit"><svg class="bte__links" viewBox="0 0 100 100" aria-hidden="true"></svg><div class="bte__nodes"></div></div><span class="bte__label" aria-hidden="true">AI brain</span>`;
  let uid = 0;
  const NS = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const admin = ["gmail", "outlook", "xero", "google-calendar", "google-drive"];
  const growth = ["instagram", "facebook", "linkedin", "google", "meta", "google-analytics"];

  /* ---------- the brain, drawn once to an offscreen canvas ---------- */
  const S = 300, RES = 2;
  const off = document.createElement("canvas"); off.width = off.height = S * RES;
  const ox = off.getContext("2d"); ox.scale(RES, RES);
  const L = [147,44, 112,30, 64,42, 46,92, 30,136, 38,198, 70,236, 94,264, 130,270, 146,256, 140,200, 142,104, 147,44];
  function hemi(pts, mirror) {
    const X = i => mirror ? S - pts[i] : pts[i], Y = i => pts[i + 1];
    let d = `M${X(0)} ${Y(0)}`;
    for (let i = 2; i < pts.length; i += 6) d += ` C${X(i)} ${Y(i)} ${X(i + 2)} ${Y(i + 2)} ${X(i + 4)} ${Y(i + 4)}`;
    return new Path2D(d + " Z");
  }
  const left = hemi(L, false), right = hemi(L, true);
  const both = new Path2D(); both.addPath(left); both.addPath(right);
  function hash(x, y) { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
  const fbm = (x, y) => vnoise(x, y) * .68 + vnoise(x * 2.03 + 7.1, y * 2.03 + 3.3) * .32;
  const field = (x, y) => { const wx = fbm(x / 46 + 3, y / 46) * 1.7, wy = fbm(x / 46, y / 46 + 8) * 1.7; return fbm(x / 17 + wx, y / 24 + wy); };

  const sparkPts = [];
  (function drawBrain() {
    ox.save(); ox.clip(both);
    const g = ox.createRadialGradient(150, 150, 10, 150, 150, 140);
    g.addColorStop(0, "rgba(94,242,196,.26)"); g.addColorStop(1, "rgba(61,191,159,.05)");
    ox.fillStyle = g; ox.fillRect(0, 0, S, S);
    const cell = 2, n = Math.ceil(S / cell) + 1, F = [];
    for (let j = 0; j < n; j++) { F[j] = []; for (let i = 0; i < n; i++) F[j][i] = field(i * cell, j * cell); }
    ox.globalCompositeOperation = "lighter"; ox.shadowColor = "rgba(94,242,196,.9)"; ox.shadowBlur = 5;
    for (const [lvl, alpha, w] of [[.46, .9, 1.5], [.54, .9, 1.5], [.38, .35, 1], [.62, .35, 1]]) {
      ox.strokeStyle = `rgba(110,245,205,${alpha})`; ox.lineWidth = w; ox.beginPath();
      for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
        const a = F[j][i] - lvl, b = F[j][i + 1] - lvl, c = F[j + 1][i + 1] - lvl, d = F[j + 1][i] - lvl;
        const x0 = i * cell, y0 = j * cell, p = [];
        if ((a > 0) !== (b > 0)) p.push([x0 + cell * a / (a - b), y0]);
        if ((b > 0) !== (c > 0)) p.push([x0 + cell, y0 + cell * b / (b - c)]);
        if ((d > 0) !== (c > 0)) p.push([x0 + cell * d / (d - c), y0 + cell]);
        if ((a > 0) !== (d > 0)) p.push([x0, y0 + cell * a / (a - d)]);
        for (let k = 0; k + 1 < p.length; k += 2) {
          ox.moveTo(p[k][0], p[k][1]); ox.lineTo(p[k + 1][0], p[k + 1][1]);
          if (alpha > .5 && Math.random() < .08) sparkPts.push(p[k]);
        }
      }
      ox.stroke();
    }
    ox.restore();
    for (let i = sparkPts.length - 1; i >= 0; i--) if (!ox.isPointInPath(both, sparkPts[i][0] * RES, sparkPts[i][1] * RES)) sparkPts.splice(i, 1);
    ox.save(); ox.globalCompositeOperation = "lighter";
    for (const [blur, w, col] of [[22, 3.2, "rgba(94,242,196,.55)"], [8, 2.2, "rgba(150,250,220,.95)"]]) {
      ox.shadowColor = "#5ef2c4"; ox.shadowBlur = blur; ox.lineWidth = w; ox.strokeStyle = col; ox.stroke(left); ox.stroke(right);
    }
    const sg = ox.createLinearGradient(0, 40, 0, 262);
    sg.addColorStop(0, "rgba(242,235,225,0)"); sg.addColorStop(.5, "rgba(242,235,225,.95)"); sg.addColorStop(1, "rgba(242,235,225,0)");
    ox.shadowBlur = 16; ox.shadowColor = "#f2ebe1"; ox.strokeStyle = sg; ox.lineWidth = 1.6;
    ox.beginPath(); ox.moveTo(150, 46); ox.lineTo(150, 258); ox.stroke(); ox.restore();
  })();

  function init(root) {
  const $ = s => root.querySelector(s), mode = root.dataset.bte || "scroll", me = ++uid;
  const stage = root.matches(".bte__stage") ? root : root.querySelector(".bte__stage");
  if (!stage.children.length) stage.innerHTML = STAGE;
  const bc = $(".bte__brain"), bx = bc.getContext("2d");
  const sparks = sparkPts.sort(() => Math.random() - .5).slice(0, 90).map(p => ({ x: p[0], y: p[1], ph: Math.random() * 6.28, sp: .8 + Math.random() * 1.6 }));
  const flashes = [];
  function drawBrainFrame(t) {
    const r = bc.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * dpr);
    if (!w) return;
    if (bc.width !== w) bc.width = bc.height = w;
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, w, w); bx.drawImage(off, 0, 0, w, w);
    if (reduce) return;
    const k = w / S; bx.setTransform(k, 0, 0, k, 0, 0); bx.globalCompositeOperation = "lighter";
    for (const s of sparks) {
      const a = Math.pow(Math.max(0, Math.sin(t / 1000 * s.sp + s.ph)), 4);
      if (a < .05) continue;
      bx.fillStyle = `rgba(242,235,225,${a})`; bx.beginPath(); bx.arc(s.x, s.y, 1.1 + a, 0, 6.28); bx.fill();
    }
    if (sparks.length && flashes.length < 2 && Math.random() < .012) { const s = sparks[Math.floor(Math.random() * sparks.length)]; flashes.push({ x: s.x, y: s.y, t0: t }); }
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i], age = (t - f.t0) / 1400;
      if (age > 1) { flashes.splice(i, 1); continue; }
      const rad = 4 + 26 * age, g = bx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
      g.addColorStop(0, `rgba(242,235,225,${.55 * (1 - age)})`); g.addColorStop(1, "rgba(94,242,196,0)");
      bx.fillStyle = g; bx.beginPath(); bx.arc(f.x, f.y, rad, 0, 6.28); bx.fill();
    }
    bx.globalCompositeOperation = "source-over";
  }

  /* ---------- the engine ---------- */
  function gearD(cx, cy, R, teeth) {
    const r = R - Math.max(4, R * .14), n = teeth * 4; let d = "";
    for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, rad = (i % 4 === 1 || i % 4 === 2) ? R : r;
      d += (i ? "L" : "M") + (cx + rad * Math.cos(a)).toFixed(2) + " " + (cy + rad * Math.sin(a)).toFixed(2); }
    return d + "Z";
  }
  function gear(cx, cy, R, teeth, period, dir) {
    const holes = [...Array(6)].map((_, i) => { const a = i * Math.PI / 3;
      return `<circle class="bte-hole" cx="${(cx + R * .48 * Math.cos(a)).toFixed(2)}" cy="${(cy + R * .48 * Math.sin(a)).toFixed(2)}" r="${Math.max(1.6, R * .09).toFixed(2)}"/>`; }).join("");
    return `<g class="bte-gear" style="--t:${period.toFixed(2)}s;--dir:${dir}"><path class="bte-line bte-fill" d="${gearD(cx, cy, R, teeth)}"/>
      <circle class="bte-ink" cx="${cx}" cy="${cy}" r="${R * .66}"/>${holes}<circle class="bte-hub" cx="${cx}" cy="${cy}" r="${R * .2}"/>
      <circle cx="${cx}" cy="${cy}" r="${R * .08}" fill="#121517"/></g>`;
  }
  function beltD(x1, y1, r1, x2, y2, r2) {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos((r1 - r2) / d);
    const p = (x, y, r, t) => [(x + r * Math.cos(t)).toFixed(2), (y + r * Math.sin(t)).toFixed(2)];
    const [a1x, a1y] = p(x1, y1, r1, a + b), [a2x, a2y] = p(x2, y2, r2, a + b), [b1x, b1y] = p(x1, y1, r1, a - b), [b2x, b2y] = p(x2, y2, r2, a - b);
    return `M${a1x} ${a1y} L${a2x} ${a2y} A${r2} ${r2} 0 0 0 ${b2x} ${b2y} L${b1x} ${b1y} A${r1} ${r1} 0 1 0 ${a1x} ${a1y}Z`;
  }
  const G1 = [124, 196, 46, 24], G2 = [194, 132, 30, 16], G3 = [100, 142, 15, 10], G4 = [208, 178, 17, 12], base = 10;
  $(".bte__engine").innerHTML = `
    <g class="bte-guide"><circle class="bte-soft" cx="62" cy="62" r="26"/><circle class="bte-soft" cx="238" cy="62" r="26"/>
      <circle class="bte-soft" cx="62" cy="238" r="26"/><circle class="bte-soft" cx="238" cy="238" r="26"/>
      <line class="bte-soft" x1="150" y1="8" x2="150" y2="292"/><line class="bte-soft" x1="8" y1="150" x2="292" y2="150"/>
      <line class="bte-soft" x1="62" y1="20" x2="62" y2="280"/><line class="bte-soft" x1="238" y1="20" x2="238" y2="280"/>
      <circle class="bte-soft" cx="150" cy="150" r="128"/></g>
    <line x1="14" y1="266" x2="286" y2="266" stroke="#5ef2c4" stroke-width="3" stroke-dasharray="26 10 6 10" stroke-linecap="round"/>
    <g transform="rotate(-34 92 100)"><rect class="bte-line bte-fill" x="52" y="78" width="66" height="40" rx="7"/>
      <path class="bte-ink" d="M66 84v28M78 84v28M90 84v28M102 84v28"/><rect class="bte-line" x="44" y="86" width="10" height="24" rx="3"/></g>
    <g transform="rotate(34 208 100)"><rect class="bte-line bte-fill" x="182" y="78" width="66" height="40" rx="7"/>
      <path class="bte-ink" d="M198 84v28M210 84v28M222 84v28M234 84v28"/><rect class="bte-line" x="246" y="86" width="10" height="24" rx="3"/></g>
    <rect class="bte-line bte-fill" x="110" y="52" width="80" height="38" rx="6"/><rect class="bte-ink" x="128" y="64" width="44" height="12" rx="2"/>
    <path class="bte-line" d="M122 52v-8h10v8M168 52v-8h10v8"/>
    <path class="bte-line bte-fill" d="M82 112 C82 98 94 90 108 90 L192 90 C206 90 218 98 218 112 L224 212 C224 238 204 254 178 254 L120 254 C94 254 74 238 74 212 Z"/>
    <path d="M74 232 L58 250 L96 252" class="bte-line"/><path d="M224 232 L240 250 L204 252" class="bte-line"/>
    <circle class="bte-ink" cx="96" cy="108" r="4"/><circle class="bte-ink" cx="204" cy="108" r="4"/><circle class="bte-ink" cx="86" cy="226" r="4"/><circle class="bte-ink" cx="150" cy="104" r="3"/>
    <path class="bte-belt" d="${beltD(G1[0], G1[1], G1[2] * .66, G2[0], G2[1], G2[2] * .66)}"/>
    ${gear(...G1, base, "normal")}${gear(...G2, base * G2[3] / G1[3], "normal")}${gear(...G3, base * G3[3] / G1[3], "reverse")}${gear(...G4, base * G4[3] / G1[3], "reverse")}`;

  /* ---------- background circuit lines, connections, logos ---------- */
  const traces = $(".bte__traces"), links = $(".bte__links"), nodesEl = $(".bte__nodes");
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; }
  for (let i = 0; i < 32; i++) {
    const a = Math.random() * Math.PI * 2, r0 = 28.5 + Math.random() * 2, len = 3 + Math.random() * 10;
    const x0 = 50 + r0 * Math.cos(a), y0 = 50 + r0 * Math.sin(a), x1 = 50 + (r0 + len) * Math.cos(a), y1 = 50 + (r0 + len) * Math.sin(a);
    const horiz = Math.abs(Math.cos(a)) > .5, x2 = horiz ? x1 + Math.sign(Math.cos(a)) * 3 : x1, y2 = horiz ? y1 : y1 + Math.sign(Math.sin(a)) * 3;
    el("path", { class: "bte-stub", d: `M${x0.toFixed(2)} ${y0.toFixed(2)} L${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)}` }, traces);
    el("circle", { class: "bte-stubdot", cx: x2.toFixed(2), cy: y2.toFixed(2), r: .55 }, traces);
  }
  function ring(list, rPct, startDeg, cls) {
    const g = el("g", { class: "bte-" + cls }, links);
    return list.map((name, i) => {
      const a = (startDeg + 360 / list.length * i) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const ex = 50 + rPct * c, ey = 50 + rPct * s, sx = 50 + 21.5 * c, sy = 50 + 21.5 * s;
      const d = `M${sx.toFixed(2)} ${sy.toFixed(2)} L${ex.toFixed(2)} ${ey.toFixed(2)}`, id = `bte${me}-${cls}-${i}`;
      el("path", { class: "bte-link-glow", d }, g); el("path", { class: "bte-link", d, id }, g);
      el("circle", { class: "bte-linkdot", cx: sx.toFixed(2), cy: sy.toFixed(2), r: .8 }, g);
      if (!reduce) for (const delay of [0]) {
        const dot = el("circle", { class: "bte-pulse", r: .6 }, g);
        const am = el("animateMotion", { dur: "3.4s", repeatCount: "indefinite", begin: (delay + i * .55).toFixed(2) + "s",
          keyPoints: cls === "admin" ? "1;0" : "0;1", keyTimes: "0;1", calcMode: "linear" }, dot);
        el("mpath", { href: "#" + id }, am);
      }
      const n = document.createElement("span"); n.className = "bte__node";
      n.style.left = ex + "%"; n.style.top = ey + "%"; n.innerHTML = `<img src="assets/icons/${name}.svg" alt="" width="28" height="28">`;
      nodesEl.appendChild(n); return n;
    });
  }
  ring(admin, 36, -90, "admin");
  const outer = ring(growth, 45.5, -60, "growth");
  const growthLinks = links.querySelector(".bte-growth");

  /* ---------- scroll ---------- */
  const section = root.closest("section") || root, viz = $(".bte__viz"), label = $(".bte__label"), orbitEl = $(".bte__orbit");
  const steps = [...root.querySelectorAll(".bte__step")], bars = [...root.querySelectorAll(".bte__bars i")];
  let seam = 100, seamTarget = 100, orb = 0, orbSpeed = 0, step = 0, lastT = 0, visible = true;
  function onScroll() {
    const r = section.getBoundingClientRect(), span = r.height - innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    step = p < .34 ? 0 : p < .67 ? 1 : 2;
    steps.forEach((s, i) => s.classList.toggle("is-on", i === step));
    bars.forEach((b, i) => b.classList.toggle("is-on", i <= step));
    outer.forEach(n => n.classList.toggle("is-off", step === 0));
    growthLinks.classList.toggle("is-off", step === 0);
    seamTarget = [100, 50, 0][step];
    label.textContent = ["AI brain", "Brain + engine", "Engine"][step];
  }
  if (mode === "scroll") { addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll(); }
  else { const eng = mode === "engine"; step = eng ? 2 : 0; seam = seamTarget = eng ? 0 : 100; label.textContent = eng ? "Engine" : "AI brain"; }
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  function loop(t) {
    const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t;
    if (visible) {
      if (step === 2 && !reduce) { orbSpeed += (7 - orbSpeed) * dt * 1.5; orb = (orb + orbSpeed * dt) % 360; }
      else { orbSpeed = 0; const back = orb > 180 ? orb - 360 : orb; orb = Math.abs(back) < .1 ? 0 : (back - back * Math.min(1, dt * 3) + 360) % 360; }
      orbitEl.style.setProperty("--orb", orb.toFixed(2) + "deg");
      seam += (seamTarget - seam) * (reduce ? 1 : .08); if (Math.abs(seamTarget - seam) < .05) seam = seamTarget;
      viz.style.setProperty("--seam", seam.toFixed(2) + "%");
      viz.style.setProperty("--seam-o", seam > 1 && seam < 99 ? 1 : 0);
      drawBrainFrame(t);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  }
  roots.forEach(init);
})();

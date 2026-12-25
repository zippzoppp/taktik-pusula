/* Taktik Pusula - açılış ekranı ve gökyüzü
   İbre kuzeyi bulur, halkanın altı çapaya açılır, durgun denizin üstünde gün ağarır.
   Gökyüzü ve selam telefonun saatine göre değişir (saat sınırları: moodNow, sözler: DAY). */
(() => {
'use strict';
const RAW = {arma: [{"g":"sym","f":"ink","d":"M256 100.5L288.7 147L271.7 147L271.7 186.7L366.2 186.7L366.2 163.8L416.8 202.4L366.2 240.9L366.2 218L271.7 218L273.6 299.3C273.4 330.6 271.3 361.6 308.9 370.4C337.7 378.7 372.3 367.8 389.3 342.8L365.4 338.6C390.6 326 411.9 307.4 428.7 284.7C427.3 305.8 422.4 327.5 417.1 348.1C410.9 369.8 403.6 391.6 393.7 411.3C343.2 411.6 293.5 430.5 256 464.4C218.5 430.5 168.8 411.6 118.3 411.3C108.4 391.6 101.1 369.8 94.9 348.1C89.6 327.5 84.7 305.8 83.3 284.7C100.1 307.4 121.4 326 146.6 338.6L122.7 342.8C139.7 367.8 174.3 378.7 203.1 370.4C240.7 361.6 238.6 330.6 238.4 299.3L240.3 218L145.8 218L145.8 240.9L95.2 202.4L145.8 163.8L145.8 186.7L240.3 186.7L240.3 147L223.3 147Z","m":[0.71998,0,0,0.71998,115.68563,93.64221]},{"g":"t1","ch":"T","f":"bg","r":"nonzero","a":-33.55,"d":"M-6.74 0V-29.54H-18.46V-40H18.46V-29.54H6.74V0Z","m":[0.8334,-0.55266,0.55266,0.8334,185.59,127.49]},{"g":"t1","ch":"A","f":"bg","r":"nonzero","a":-19.24,"d":"M-24.11 0 -6.63 -40H6.63L24.11 0H10.17L-2.74 -33.6H2.51L-10.4 0ZM-13.71 -6.97 -10.29 -16.69H8.11L11.54 -6.97Z","m":[0.94415,-0.32953,0.32953,0.94415,231.8,104.56]},{"g":"t1","ch":"K","f":"bg","r":"nonzero","a":-4.12,"d":"M-6.54 -8.57 -7.29 -23.37 7.8 -40H22.49L5.57 -21.37L-1.91 -13.71ZM-18.6 0V-40H-5.34V0ZM7.69 0 -4.09 -15.54 4.66 -24.8 23.29 0Z","m":[0.99742,-0.07185,0.07185,0.99742,285.12,93.54]},{"g":"t1","ch":"T","f":"bg","r":"nonzero","a":9.9,"d":"M-6.74 0V-29.54H-18.46V-40H18.46V-29.54H6.74V0Z","m":[0.98511,0.17193,-0.17193,0.98511,335.58,96.08]},{"g":"t1","ch":"İ","f":"bg","r":"nonzero","a":20.92,"d":"M-6.74 0V-40H6.74V0ZM0 -42.69Q-2.86 -42.69 -4.69 -44.51Q-6.51 -46.34 -6.51 -49.2Q-6.51 -52.06 -4.69 -53.89Q-2.86 -55.71 0 -55.71Q2.86 -55.71 4.69 -53.89Q6.51 -52.06 6.51 -49.2Q6.51 -46.34 4.69 -44.51Q2.86 -42.69 0 -42.69Z","m":[0.93408,0.35706,-0.35706,0.93408,373.93,106.65]},{"g":"t1","ch":"K","f":"bg","r":"nonzero","a":32.75,"d":"M-6.54 -8.57 -7.29 -23.37 7.8 -40H22.49L5.57 -21.37L-1.91 -13.71ZM-18.6 0V-40H-5.34V0ZM7.69 0 -4.09 -15.54 4.66 -24.8 23.29 0Z","m":[0.84104,0.54097,-0.54097,0.84104,411.99,125.91]},{"g":"t2","ch":"P","f":"bg","r":"nonzero","a":35.31,"d":"M-17.97 0V-40H1.29Q6.89 -40 10.97 -38.17Q15.06 -36.34 17.29 -32.94Q19.51 -29.54 19.51 -24.91Q19.51 -20.29 17.29 -16.91Q15.06 -13.54 10.97 -11.69Q6.89 -9.83 1.29 -9.83H-10.49L-4.49 -15.6V0ZM-4.49 -14.11 -10.49 -20.23H0.43Q3.23 -20.23 4.57 -21.49Q5.91 -22.74 5.91 -24.91Q5.91 -27.09 4.57 -28.34Q3.23 -29.6 0.43 -29.6H-10.49L-4.49 -35.71Z","m":[0.81604,0.578,-0.578,0.81604,155.51,504.02]},{"g":"t2","ch":"U","f":"bg","r":"nonzero","a":20.7,"d":"M0 0.91Q-9.2 0.91 -14.34 -4.06Q-19.49 -9.03 -19.49 -18V-40H-6V-18.4Q-6 -13.83 -4.34 -11.91Q-2.69 -10 0.11 -10Q2.97 -10 4.6 -11.91Q6.23 -13.83 6.23 -18.4V-40H19.49V-18Q19.49 -9.03 14.34 -4.06Q9.2 0.91 0 0.91Z","m":[0.93544,0.35347,-0.35347,0.93544,211.63,533.86]},{"g":"t2","ch":"S","f":"bg","r":"nonzero","a":6.71,"d":"M-0.6 0.91Q-5.63 0.91 -10.31 -0.23Q-15 -1.37 -18.03 -3.2L-13.69 -13.03Q-10.83 -11.37 -7.31 -10.37Q-3.8 -9.37 -0.49 -9.37Q1.46 -9.37 2.57 -9.63Q3.69 -9.89 4.2 -10.37Q4.71 -10.86 4.71 -11.54Q4.71 -12.63 3.51 -13.26Q2.31 -13.89 0.34 -14.31Q-1.63 -14.74 -3.97 -15.23Q-6.31 -15.71 -8.69 -16.51Q-11.06 -17.31 -13.03 -18.63Q-15 -19.94 -16.2 -22.09Q-17.4 -24.23 -17.4 -27.43Q-17.4 -31.14 -15.31 -34.2Q-13.23 -37.26 -9.09 -39.09Q-4.94 -40.91 1.23 -40.91Q5.29 -40.91 9.23 -40.06Q13.17 -39.2 16.31 -37.43L12.26 -27.66Q9.29 -29.14 6.51 -29.89Q3.74 -30.63 1.11 -30.63Q-0.83 -30.63 -1.97 -30.29Q-3.11 -29.94 -3.6 -29.37Q-4.09 -28.8 -4.09 -28.11Q-4.09 -27.09 -2.89 -26.49Q-1.69 -25.89 0.29 -25.49Q2.26 -25.09 4.63 -24.63Q7 -24.17 9.34 -23.37Q11.69 -22.57 13.66 -21.26Q15.63 -19.94 16.83 -17.83Q18.03 -15.71 18.03 -12.57Q18.03 -8.91 15.94 -5.86Q13.86 -2.8 9.74 -0.94Q5.63 0.91 -0.6 0.91Z","m":[0.99315,0.11684,-0.11684,0.99315,270.8,548.29]},{"g":"t2","ch":"U","f":"bg","r":"nonzero","a":-7.28,"d":"M0 0.91Q-9.2 0.91 -14.34 -4.06Q-19.49 -9.03 -19.49 -18V-40H-6V-18.4Q-6 -13.83 -4.34 -11.91Q-2.69 -10 0.11 -10Q2.97 -10 4.6 -11.91Q6.23 -13.83 6.23 -18.4V-40H19.49V-18Q19.49 -9.03 14.34 -4.06Q9.2 0.91 0 0.91Z","m":[0.99194,-0.12672,0.12672,0.99194,331.7,547.98]},{"g":"t2","ch":"L","f":"bg","r":"nonzero","a":-20.99,"d":"M-14.37 0V-40H-0.89V-10.46H17.17V0Z","m":[0.93364,-0.35821,0.35821,0.93364,389.56,533.41]},{"g":"t2","ch":"A","f":"bg","r":"nonzero","a":-34.86,"d":"M-24.11 0 -6.63 -40H6.63L24.11 0H10.17L-2.74 -33.6H2.51L-10.4 0ZM-13.71 -6.97 -10.29 -16.69H8.11L11.54 -6.97Z","m":[0.82055,-0.57157,0.57157,0.82055,442.89,505.14]}]};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, k) => a + (b - a) * k;
const smooth = k => k * k * (3 - 2 * k);
const out3 = k => 1 - (1 - k) ** 3;
const bell = (t, m, w) => Math.exp(-(((t - m) / w) ** 2));
const rnd = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const TAU = Math.PI * 2, HALF = Math.PI / 2;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const blend = (a, b, k) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], clamp(k)))).join()})`; };
const FONT = 'Montserrat,"Avenir Next","Segoe UI",sans-serif';

/* ── Çizgiler ── */
function line(pts) {
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const path = new Path2D(); pts.forEach((p, i) => i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1])); const L = len[len.length - 1];
  return {pts, path, L, at(s) { s = clamp(s, 0, L); let a = 0, b = len.length - 1; while (b - a > 1) { const m = (a + b) >> 1; len[m] <= s ? a = m : b = m; } const k = (s - len[a]) / Math.max(1e-6, len[b] - len[a]); return [mix(pts[a][0], pts[b][0], k), mix(pts[a][1], pts[b][1], k)]; }};
}
function poly(g, p) { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); }
function disc(g, x, y, r, r2 = r, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0, r), Math.max(0, r2), rot, 0, TAU); }
function box(g, x, y, w, h, r = 0) { g.beginPath(); r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function grad(g, x0, y0, x1, y1, stops) { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([p, c]) => q.addColorStop(p, c)); return q; }
function rgrad(g, x, y, r, stops, x0 = x, y0 = y) { const q = g.createRadialGradient(x0, y0, 0, x, y, r); stops.forEach(([p, c]) => q.addColorStop(p, c)); return q; }

/* ── Katmanlar ── */
function layer(w, h, fn) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); if (fn) fn(c.getContext('2d'), c); return c; }
const glowCache = {};
function glow(rgb) { return glowCache[rgb] ||= layer(128, 128, g => { g.fillStyle = rgrad(g, 64, 64, 64, [[0, 1], [.12, .72], [.3, .34], [.55, .11], [.8, .025], [1, 0]].map(([p, a]) => [p, `rgba(${rgb},${a})`])); g.fillRect(0, 0, 128, 128); }); }
function spot(g, rgb, x, y, r, a = 1, ry = r) { if (a <= .003 || r <= 0) return; g.globalAlpha = clamp(a); g.drawImage(glow(rgb), x - r, y - ry, r * 2, ry * 2); }

/* ── Dört logo: ortası (0, 0), ekrana sığacak boyda ── */
function flatten(d, m) {
  const out = [], at = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; let c, x = 0, y = 0;
  for (const [, k, a] of d.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/g)) {
    const n = (a.match(/-?[\d.]+/g) || []).map(Number), add = (X, Y) => { c.push(at(X, Y)); x = X; y = Y; };
    if (k === 'M') { c = []; out.push(c); add(n[0], n[1]); for (let i = 2; i < n.length; i += 2) add(n[i], n[i + 1]); }
    else if (k === 'L') for (let i = 0; i < n.length; i += 2) add(n[i], n[i + 1]);
    else if (k === 'H') add(n[0], y); else if (k === 'V') add(x, n[0]);
    else if (k === 'C') { const X = x, Y = y; for (let i = 1; i <= 12; i++) { const u = i / 12, v = 1 - u; add(v*v*v*X + 3*v*v*u*n[0] + 3*v*u*u*n[2] + u*u*u*n[4], v*v*v*Y + 3*v*v*u*n[1] + 3*v*u*u*n[3] + u*u*u*n[5]); } }
    else if (k === 'Q') for (let j = 0; j < n.length; j += 4) { const X = x, Y = y; for (let i = 1; i <= 6; i++) { const u = i / 6, v = 1 - u; add(v*v*X + 2*v*u*n[j] + u*u*n[j + 2], v*v*Y + 2*v*u*n[j + 1] + u*u*n[j + 3]); } }
    else if (k === 'Z') { const p = c[0], q = c[c.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > .01) c.push([...p]); }
  } return out;
}
function makeLogo(key, width) {
  const raw = RAW[key], xs = [], ys = []; raw.forEach(p => flatten(p.d, p.m).forEach(c => c.forEach(q => { xs.push(q[0]); ys.push(q[1]); })));
  if (key === 'arma') { xs.push(16, 584); ys.push(16, 584); }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = width / (x1 - x0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const lg = {key, k, w: width, h: (y1 - y0) * k, rule: key === 'ibre' || key === 'arma' ? 'nonzero' : 'evenodd'};
  lg.parts = raw.map(p => {
    const m = p.m.map((v, i) => i < 4 ? v * k : (v - (i === 4 ? mx : my)) * k), cs = flatten(p.d, m).map(line), path = new Path2D(); cs.forEach(c => { path.addPath(c.path); path.closePath(); });
    const X = cs.flatMap(c => c.pts.map(q => q[0])), Y = cs.flatMap(c => c.pts.map(q => q[1])), b = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
    return {g: p.g, ch: p.ch, f: p.f, a: (p.a || 0) * Math.PI / 180, rule: p.r || 'evenodd', contours: cs, path, x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1], cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2};
  });
  lg.get = g => lg.parts.filter(p => p.g === g); lg.sym = lg.get('sym'); lg.t1 = lg.get('t1'); lg.t2 = lg.get('t2'); lg.tip = lg.get('tip')[0]; lg.letters = [...lg.t1, ...lg.t2];
  lg.all = new Path2D(); lg.parts.forEach(p => { if (p.f !== 'bg') lg.all.addPath(p.path); });
  if (key === 'arma') { // halka, çizgi, yıldızlar, kadran
    lg.r1 = 284 * k; lg.r0 = 196 * k; lg.rg = 272 * k;
    lg.stars = [-1, 1].map(s => { const x = s * 234 * k, a = 26 * k, b = 8 * k; return [[x, -a], [x + b, -b], [x + a, 0], [x + b, b], [x, a], [x - b, b], [x - a, 0], [x - b, -b]]; });
    lg.ring = (g, ink) => { g.fillStyle = ink; g.beginPath(); g.arc(0, 0, lg.r1, 0, TAU); g.arc(0, 0, lg.r0, 0, TAU, true); g.fill(); };
    lg.groove = (g, bg) => { g.strokeStyle = bg; g.lineWidth = 4 * k; disc(g, 0, 0, lg.rg); g.stroke(); g.fillStyle = bg; lg.stars.forEach(s => { poly(g, s); g.fill(); }); };
    lg.ticks = (g, ink, a = 0) => { g.strokeStyle = ink; for (const big of [0, 1]) { g.lineWidth = (big ? 3.4 : 1.8) * k; g.beginPath(); for (let i = 0; i < 72; i++) if ((i % 6 === 0) == big) { const q = i * TAU / 72 + a, r = 186 * k, s = r - (big ? 16 : 8) * k; g.moveTo(r * Math.sin(q), -r * Math.cos(q)); g.lineTo(s * Math.sin(q), -s * Math.cos(q)); } g.stroke(); } };
  }
  lg.fill = (g, p, col) => { g.fillStyle = col; g.fill(p.path, p.rule); };
  lg.draw = (g, {ink = '#fff', red = '#F0503C', bg = '#0F1E36'} = {}) => {
    if (key === 'arma') { lg.ring(g, ink); lg.groove(g, bg); lg.ticks(g, ink); }
    lg.parts.forEach(p => lg.fill(g, p, p.f === 'ink' ? ink : p.f === 'red' ? red : bg));
  };
  // tek renk, saydam zeminli resim; px = birim başına piksel
  lg.img = (px, ink = '#fff', red = ink, pad = 6) => {
    const w = lg.w + pad * 2, h = lg.h + pad * 2, c = layer(w * px, h * px, g => {
      g.scale(px, px); g.translate(w / 2, h / 2); if (key !== 'arma') return lg.draw(g, {ink, red});
      lg.ring(g, ink); g.globalCompositeOperation = 'destination-out'; lg.groove(g, '#000'); lg.letters.forEach(p => lg.fill(g, p, '#000')); g.globalCompositeOperation = 'source-over'; lg.ticks(g, ink); lg.sym.forEach(p => lg.fill(g, p, ink));
    });
    return {c, x: -w / 2, y: -h / 2, w, h, put(g, dx = 0, dy = 0) { g.drawImage(c, dx - w / 2, dy - h / 2, w, h); }};
  };
  return lg;
}

/* ── Görünüm: (0, 0) logonun ortası; 540 × 700 birim her ekrana sığar ── */
const V = {W: 0, H: 0, dpr: 1, S: 1, L: 0, R: 0, T: 0, B: 0, px: 1, c: .46};
function world(g, z = 1, fx = 0, fy = 0, dx = 0, dy = 0) { const k = V.px * z; g.setTransform(k, 0, 0, k, V.dpr * V.W / 2 - fx * k + dx * V.px, V.dpr * V.H * V.c - fy * k + dy * V.px); }
function fillAll(g, c) { g.globalAlpha = 1; g.fillStyle = c; g.fillRect(V.L - 60, V.T - 60, V.R - V.L + 120, V.B - V.T + 120); }

/* Tek açılış: ibre kuzeyi bulur, halkanın altı çapaya açılır.
   Arkada kesintisiz bir gün vardır: güneş doğudan (sağdan) doğar, öğlen tepeye çıkar,
   akşam batıya (sola) iner, gece ufkun altında kaybolur ve ay çıkar. */
const DAY = [
  {id: 'gece',   name: 'Gece',   say: 'Hayırlı vardiyalar',      sky: ['#060D1A', '#0C1A30', '#142B4A', '#1E4166', '#315F88'], sea: ['#1D4366', '#112E4C', '#081A30'], ink: '#0D1B31', tip: '#FFC85C', sun: '#FF7A45', cloud: '#2B4566', haze: 0,   core: .3},
  {id: 'sabah',  name: 'Sabah',  say: 'Günaydın',                sky: ['#1F5A96', '#3E82BD', '#7CB2D9', '#FFC6A6', '#FFE8C2'], sea: ['#5C9CC6', '#2F74A8', '#185083'], ink: '#134071', tip: '#FF7A59', sun: '#FFF0C4', cloud: '#FFE3D6', haze: .6,  core: .5},
  {id: 'gunduz', name: 'Gündüz', say: 'Rüzgârın kolayına olsun', sky: ['#0A5CAE', '#1C7BCD', '#48A1E4', '#97D0F4', '#DDF2FD'], sea: ['#2E92D2', '#1670B2', '#0B4F8C'], ink: '#0B4583', tip: '#FFB52E', sun: '#FFF9E2', cloud: '#FFFFFF', haze: .9,  core: .5},
  {id: 'aksam',  name: 'Akşam',  say: 'Pruvan neta olsun',       sky: ['#14244C', '#2E3E72', '#8A4F6B', '#EC6A42', '#FFB662'], sea: ['#8A5566', '#3E3F68', '#1A2448'], ink: '#14244C', tip: '#FF8A5C', sun: '#FFB057', cloud: '#F3A184', haze: .55, core: .35}
];
const moodNow = (h = new Date().getHours()) => h >= 7 && h < 10 ? 1 : h >= 10 && h < 17 ? 2 : h >= 17 && h < 21 ? 3 : 0;

const Splash = (() => {
  const lg = makeLogo('arma', 446), sym = lg.sym[0], Q = sym.h / 363.9, CY = 202.4, R1 = 188, R0 = 181, HZ = 342;
  const LOCK = 1.2, OPEN = 1.3, SHUT = 1.86, DONE = 2.6;
  const head = [[256, 100.5], [288.7, 147], [223.3, 147]], rest = new Path2D('M240.3 146.4H271.7V186.7H366.2V163.8L416.8 202.4L366.2 240.9V218H271.7V265.3H240.3V218H145.8V240.9L95.2 202.4L145.8 163.8V186.7H240.3Z');
  // halkanın alt yarısı → çapa: [bezier, halka açısı baş, son, yarıçap baş, son]
  const half = [[[256,464.4,293.5,430.5,343.2,411.6,393.7,411.3],0,48,R1,R1],[[393.7,411.3,403.6,391.6,410.9,369.8,417.1,348.1],48,70,R1,R1],[[417.1,348.1,422.4,327.5,427.3,305.8,428.7,284.7],70,90,R1,R1],[[428.7,284.7,411.9,307.4,390.6,326,365.4,338.6],90,90,R1,R0],[[365.4,338.6,373.4,340,381.3,341.4,389.3,342.8],90,82,R0,R0],[[389.3,342.8,372.3,367.8,337.7,378.7,308.9,370.4],82,20,R0,R0],[[308.9,370.4,271.3,361.6,273.4,330.6,273.6,299.3],20,5.6,R0,R0],[[273.6,299.3,268,299.3,262,299.3,256,299.3],5.6,0,R0,R0]], P = [];
  for (const [b, f0, f1, r0, r1] of half) for (let i = 0; i < 24; i++) { const u = i / 24, v = 1 - u, q = k => v*v*v*b[k] + 3*v*v*u*b[k + 2] + 3*v*u*u*b[k + 4] + u*u*u*b[k + 6], f = mix(f0, f1, u) * Math.PI / 180, r = mix(r0, r1, u); P.push([256 + r * Math.sin(f), CY + r * Math.cos(f), q(0), q(1)]); }
  const stars = Array.from({length: 70}, (_, i) => [rnd(i), rnd(i + 20) ** 1.3, .5 + rnd(i + 90) * 1.1, .25 + .6 * rnd(i + 50), rnd(i + 7) * 6]);
  const X = () => Math.min(V.R - 62, 430), LOW = HZ - 24, high = () => V.wide ? V.T + 62 : (V.T - 229) / 2, size = () => V.wide ? 25 : clamp((-229 - V.T) / 2 - 8, 26, 42);
  const arc = a => [X() * Math.cos(a), LOW - (LOW - high()) * Math.sin(a)]; // 0: doğu ufku, 90°: tepe, 180°: batı ufku
  const sunAt = p => p <= 1 ? [X() + 14 * (1 - p), LOW + 128 * (1 - p)] : p >= 3 ? [-X() - 14 * (p - 3), LOW + 128 * (p - 3)] : V.wide && p === 2 ? [V.R * .58, high()] : arc((p - 1) * HALF);
  const puffs = [[-196, -352, .78, 9], [206, -268, .62, 14], [-236, 262, .5, 6], [420, -330, .9, 10], [-470, -180, .85, 8], [520, 120, .6, 12]], lowPuffs = [[215, 236, .6, 8], [470, 180, .55, 7], [-470, 200, .5, 6]];
  function puff(g, x, y, s) { g.beginPath(); for (const [u, v, r] of [[-56, 0, 22], [-24, -16, 31], [18, -20, 36], [54, -3, 25]]) { g.moveTo(x + (u + r) * s, y + v * s); g.arc(x + u * s, y + v * s, r * s, 0, TAU); } g.rect(x - 56 * s, y - 2 * s, 110 * s, 24 * s); g.fill('nonzero'); }

  function arma(g, t, M) {
    // arma: önce pusula ortada, çapa açılırken yukarı kayar
    const pan = mix(-(sym.y + (CY - 100.5) * Q), 0, smooth(seg(t, OPEN, SHUT + .1))), bob = 2.6 * Math.sin((t - SHUT) * 1.5) * smooth(seg(t, SHUT, SHUT + 1.4)); g.save(); g.translate(0, pan + bob - 6);
    const o = seg(t, 1.52, 2.2), O = 1 - (1 - o) ** 4; if (o > 0) { g.save(); g.globalAlpha = clamp(o * 5); g.beginPath(); g.arc(0, 0, mix(lg.r0, lg.r1 + 1, O), 0, TAU); g.arc(0, 0, lg.r0 - 1, 0, TAU, true); g.clip(); g.rotate(-.55 * (1 - O)); lg.ring(g, '#fff'); g.fillStyle = M.ink; lg.stars.forEach(s => { poly(g, s); g.fill(); }); lg.letters.forEach(l => lg.fill(g, l, M.ink)); g.restore(); g.globalAlpha = M.core * O; g.fillStyle = M.ink; disc(g, 0, 0, lg.r0); g.fill(); g.save(); g.globalAlpha = smooth(seg(t, 1.8, 2.3)); lg.ticks(g, 'rgba(255,255,255,.9)'); g.restore(); }
    g.translate(0, sym.y); g.scale(Q, Q); g.translate(-256, -100.5); g.lineCap = 'round'; g.strokeStyle = g.fillStyle = '#fff';
    const sweep = smooth(seg(t, .08, .78)) * Math.PI, topOut = 1 - smooth(seg(t, OPEN - .02, OPEN + .3)); g.lineWidth = 7;
    if (sweep > 0) { const a = Math.min(sweep, HALF); g.globalAlpha = topOut; g.beginPath(); g.arc(256, CY, 184.5, -HALF - a, -HALF + a); g.stroke(); }
    g.globalAlpha = 1; const raw = seg(t, OPEN, SHUT), m = smooth(raw), k = t - SHUT + .12, give = k > 0 ? 9 * Math.exp(-5 * k) * Math.sin(9 * k) : 0;
    if (t < OPEN) { if (sweep > HALF) for (const s of [1, -1]) { g.beginPath(); g.arc(256, CY, 184.5, s > 0 ? 0 : Math.PI, s > 0 ? sweep - HALF : 3 * HALF - sweep, s < 0); g.stroke(); } }
    else { g.beginPath(); P.forEach((p, i) => { const x = mix(p[0], p[2], m), y = mix(p[1], p[3], m) + give; i ? g.lineTo(x, y) : g.moveTo(x, y); }); for (let i = P.length - 1; i > 0; i--) g.lineTo(512 - mix(P[i][0], P[i][2], m), mix(P[i][1], P[i][3], m) + give); g.closePath(); g.fill(); }
    const reach = smooth(seg(t, LOCK - .06, OPEN + .02)); if (reach > 0) { const tip = mix(CY + R0 + 3, 303, m) + give, e = mix(262, tip, reach), wd = mix(15.7, 17.4, m); poly(g, [[240.3, 258], [271.7, 258], [256 + wd, e], [256 - wd, e]]); g.fill(); }
    // ibre: kuzeyi arar, yumuşakça durur
    const n = Math.max(0, t - .12), show = smooth(seg(t, .1, .5)), ang = -150 * Math.exp(-2.7 * n) * Math.cos(4.4 * n) * (1 - smooth(seg(t, .95, LOCK))), z = mix(.8, 1, out3(seg(t, .1, .7))) * (1 + .035 * bell(t, LOCK + .08, .11)); if (show > 0) { g.save(); g.globalAlpha = show; g.translate(256, CY); g.rotate(ang * Math.PI / 180); g.scale(z, z); g.translate(-256, -CY); g.fillStyle = '#fff'; g.fill(rest); g.fillStyle = M.tip; g.globalAlpha = show; poly(g, head); g.fill(); g.restore(); }
    const pul = seg(t, LOCK, LOCK + .9); if (pul > 0 && pul < 1) { g.globalAlpha = .4 * (1 - pul) ** 2; g.lineWidth = 5 * (1 - pul) + 1; disc(g, 256, CY, mix(188, 330, out3(pul))); g.stroke(); }
    g.restore();
  }

  // t: armanın saati, p: günün anı (0 gece, 1 sabah, 2 gündüz, 3 akşam, 4 yine gece)
  // show: 'all' açılış, 'arma' yalnızca gökyüzü ve arma, 'sky' yalnızca gökyüzü
  function draw(g, t, p, show = 'all') {
    p = ((p % 4) + 4) % 4; const i = Math.floor(p), k = p - i, a = DAY[i], b = DAY[(i + 1) % 4], c = (x, y) => blend(x, y, k), n = (x, y) => mix(x, y, k), {L, R, T, B} = V, w = R - L + 80;
    const M = {ink: c(a.ink, b.ink), tip: k < .5 ? blend(a.tip, b.tip, k) : blend(a.tip, b.tip, k), core: n(a.core, b.core)}, night = 1 - seg(Math.min(p, 4 - p), .18, .72);
    world(g); g.globalAlpha = 1; const at = y => clamp((y - T) / (HZ - T)), S = a.sky.map((x, q) => c(x, b.sky[q]));
    g.fillStyle = grad(g, 0, T, 0, HZ, V.wide ? [[0, S[0]], [.3, S[1]], [.62, S[2]], [.88, S[3]], [1, S[4]]] : [[0, S[0]], [at(-130), S[1]], [at(150), S[2]], [Math.max(at(288), .8), S[3]], [1, S[4]]]); g.fillRect(L - 40, T - 40, w, HZ - T + 56);
    if (night > 0) { g.fillStyle = '#fff'; for (const [x, y, r, al, q] of stars) { g.globalAlpha = al * night * (.7 + .3 * Math.sin(t * 1.6 + q)); disc(g, mix(L, R, x), mix(T + 10, HZ - 40, y), r); g.fill(); } }
    // güneş
    const [sx, sy] = sunAt(p), r = size(), alt = clamp((LOW - sy) / (LOW - high())), up = p > .05 && p < 3.95 ? 1 : 0, warm = seg(p, 2.3, 3), r2 = r * (1 + .3 * bell(p, 3, .6) + .12 * bell(p, 1, .5));
    g.save(); g.beginPath(); g.rect(L - 40, T - 40, w, HZ - T + 41); g.clip(); const low = 1 - seg(sy, LOW, LOW + 120); spot(g, '255,240,200', sx, sy, 300, .7 * low * (1 - warm) * up); spot(g, '255,176,96', sx, sy, 340, .85 * low * warm * up); if (alt < .5) spot(g, warm > .5 ? '255,150,80' : '255,226,180', sx, HZ, 420, .6 * low * (1 - alt * 2) * up, 120); g.globalAlpha = up; g.fillStyle = c(a.sun, b.sun); disc(g, sx, sy, r2); g.fill();
    // ay: güneş batarken doğudan yükselir
    const q = p > 2 ? p - 4 : p, ma = q < 0 ? mix(-.16, 1.16, smooth(seg(q, -.72, 0))) : mix(1.16, 1.75, seg(q, 0, .8)), mo = (q < 0 ? seg(q, -.72, -.5) : 1 - seg(q, .25, .7)), [mx, my] = V.wide ? [V.R * .74, high() + 4] : arc(ma); if (mo > 0) { spot(g, '190,215,245', mx, my, 150, .5 * mo); g.globalAlpha = mo; g.fillStyle = '#EDF4FF'; disc(g, mx, my, r * .74); g.fill(); g.fillStyle = 'rgba(150,178,214,.45)'; for (const [u, v, z] of [[-.28, -.2, .17], [.24, .14, .22], [-.1, .38, .12]]) { disc(g, mx + u * r * .74, my + v * r * .74, z * r * .74); g.fill(); } }
    // bulutlar
    const hz = n(a.haze, b.haze); if (hz > .02) { g.fillStyle = c(a.cloud, b.cloud); for (const [x, y, s, v] of V.wide ? lowPuffs : puffs) { if (Math.abs(x) > R + 90) continue; g.globalAlpha = hz * .8; puff(g, x - (p - 2) * 34 + v * Math.sin(t * .12 + x), y, s); } } g.restore();
    // durgun deniz
    [[HZ, 2.2, .012, .7, 0, 0], [HZ + 62, 5, .0095, .55, 2, 1], [HZ + 132, 7, .008, .45, 4, 2]].forEach(([y, m, f, s, h, j]) => { g.globalAlpha = 1; g.fillStyle = c(a.sea[j], b.sea[j]); g.beginPath(); g.moveTo(L - 40, B + 40); for (let x = L - 40; x <= R + 48; x += 12) g.lineTo(x, y + m * Math.sin(x * f + t * s + h) + m * .4 * Math.sin(x * f * 2.3 - t * s * 1.4)); g.lineTo(R + 48, B + 40); g.fill(); });
    const glint = (x, al, col, wide) => { if (al <= .01) return; g.fillStyle = col; for (let j = 0; j < 7; j++) { const l = (58 - j * 5) * wide * (1 + .12 * Math.sin(t * 1.5 + j)); g.globalAlpha = al * (1 - j / 8); box(g, x - l + 5 * Math.sin(t * 1.1 + j * 1.3), HZ + 7 + j * 7, l * 2, 2.6, 1.3); g.fill(); } }; glint(sx, up * mix(.62, .3, alt) * (1 - seg(sy, LOW + 30, LOW + 100)), c(a.sun, b.sun), 1 + alt * .9); glint(mx, .42 * mo * seg(ma, 0, .5), '#CFE2FA', 1);
    if (show === 'sky') return;
    if (show === 'arma') return arma(g, t, M);
    const veil = 1 - smooth(seg(t, .02, .55)); if (veil > 0) { g.globalAlpha = veil; g.fillStyle = '#0F1E36'; g.fillRect(L - 40, T - 40, w, B - T + 80); }

    arma(g, t, M);
    // selam: her durakta kendi sözü
    const m = Math.round(p) % 4, far = Math.abs(p - Math.round(p)), s = smooth(seg(t, 1.95, 2.5)) * (1 - smooth(seg(far, .06, .24))); if (s > 0) { g.globalAlpha = s; g.fillStyle = '#fff'; g.font = `600 27px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(DAY[m].say, 0, HZ + 97 + 8 * (1 - s)); }
  }
  // açılışta güneş bir önceki andan gelir: sabah doğar, gündüz yükselir, akşam iner, gece batar
  const LEAD = [.72, .8, 1, 1], opening = (m, t) => (m || 4) - LEAD[m] * (1 - smooth(seg(t, .15, 2.5)));
  return {draw, opening, DONE};
})();

/* ================= UYGULAMAYA BAĞLAMA ================= */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function fit(canvas, dprMax) {
  V.W = canvas.clientWidth; V.H = canvas.clientHeight;
  if (!V.W || !V.H) return null;
  V.dpr = Math.min(window.devicePixelRatio || 1, dprMax);
  const w = Math.round(V.W * V.dpr), h = Math.round(V.H * V.dpr);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  return canvas.getContext('2d');
}
function frameView(scale, centerRatio, wide) {
  V.S = scale; V.c = centerRatio; V.wide = wide; V.px = V.S * V.dpr;
  V.L = -V.W / 2 / V.S; V.R = -V.L; V.T = -V.H * V.c / V.S; V.B = V.H * (1 - V.c) / V.S;
}
function paint(canvas, g, t, p, show) { g.save(); Splash.draw(g, t, p, show); g.restore(); g.globalAlpha = 1; }

/* Durağan gökyüzleri: ana ekranın üstü ve giriş ekranı aynı saatin manzarasını gösterir */
const stills = [];
function drawStill(s) {
  const g = fit(s.canvas, 2); if (!g) return;
  if (s.show === 'sky') { const S = V.H / 262; frameView(S, -(342 - .8 * 262) * S / V.H, true); }
  else { // çentikli telefonda arma durum çubuğunun altında kalsın
    const inset = parseFloat(getComputedStyle(s.canvas.parentElement).paddingTop) || 0, h = V.H - inset;
    frameView(Math.min(V.W / 520, h / 660), (inset + h * .42) / V.H, false);
  }
  paint(s.canvas, g, 9, moodNow() || 4, s.show);
}
function still(id, show) {
  const canvas = document.getElementById(id); if (!canvas) return;
  const s = {canvas, show}; stills.push(s);
  if (window.ResizeObserver) new ResizeObserver(() => drawStill(s)).observe(canvas); else { drawStill(s); addEventListener('resize', () => drawStill(s)); }
}

/* Açılış: 2,6 saniyede tamamlanır, selam okunsun diye kısa süre bekler. Dokununca beklemeden geçilir. */
const HOLD = .3;
function intro() {
  const root = document.getElementById('splash-screen'), canvas = document.getElementById('splash-canvas');
  let finish; const done = new Promise(r => { finish = r; });
  if (!root || !canvas) { finish(); return done; }
  try {
    const g = canvas.getContext('2d'), mood = moodNow(); let start = null;
    const view = () => { const big = canvas.clientWidth * canvas.clientHeight > 700000; if (!fit(canvas, big ? 1.5 : 2)) return false; const wide = V.W > V.H * .8; frameView(Math.min(V.W / 540, V.H / (wide ? 900 : 780)), wide ? .4 : .43, false); return true; };
    root.addEventListener('click', finish);
    if (reduced) { if (view()) paint(canvas, g, 9, mood || 4, 'all'); document.fonts?.load(`600 27px ${FONT}`).then(() => { if (view()) paint(canvas, g, 9, mood || 4, 'all'); }).catch(() => {}); setTimeout(finish, 1400); return done; }
    let hiddenAt = 0;
    const tick = now => {
      if (root.classList.contains('splash-hidden')) { hiddenAt ||= now; if (now - hiddenAt > 700) { canvas.width = canvas.height = 1; return; } }
      if (start === null) start = now;
      const t = (now - start) / 1000;
      if (view()) paint(canvas, g, t, Splash.opening(mood, t), 'all');
      if (t > Splash.DONE + HOLD) finish();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(finish, 6000);
  } catch (e) { console.error('Açılış ekranı çizilemedi:', e); finish(); }
  return done;
}

window.TPSky = {
  introDone: intro(),
  greeting: () => DAY[moodNow()].say,
  still,
  refresh: () => stills.forEach(drawStill)
};
})();

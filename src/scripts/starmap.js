// Eryxian star map. Draws real stars and Eryxian locations on one <canvas>.
// Used by src/components/StarMap.astro in two modes: "full" (the star map page) and "embed" (small map on other pages).
// Data: /universe/star-map/data.json (built from src/content/locations/) and /starmap/sky.json (stars, constellations, Milky Way).
// See docs/STARMAP.md before changing this file.

const D2R = Math.PI / 180;
const R0 = 26700; // distance from the Sun to the galactic centre, light years
const NGP_RA = 192.85948 * D2R, NGP_DEC = 27.12825 * D2R, L_NCP = 122.93192 * D2R;

// Looks: colours and marker styles. "obs" follows the site's colours.
const LOOKS = {
  obs: { name: 'Observatory', bg: ['#111a2a', '#07090f'], ink: '#e9e4d8', dim: 'rgba(169,177,191,.85)', line: 'rgba(169,177,191,.3)', grid: 'rgba(169,177,191,.12)', mw: [190, 200, 225, 0.045], star: 'bv', glow: 1, font: '"Inter Variable", Inter, system-ui, sans-serif', mark: 'ring', arm: [200, 205, 225], halo: 'rgba(0,0,0,.6)',
    k: { home: '#f0642f', faction: '#35c9b4', landmark: '#e9e4d8', extreme: '#e3b341', dark: '#b28cff', cargo: '#7fb4ff' } },
  holo: { name: 'Tactical scan', lens: 'hazard', bg: ['#03261c', '#010806'], ink: '#c8ffe9', dim: 'rgba(90,255,180,.75)', line: 'rgba(60,255,170,.4)', grid: 'rgba(60,255,170,.16)', mw: [60, 255, 170, 0.045], star: 'mono', mono: [200, 255, 233], glow: 0, font: '"JetBrains Mono", ui-monospace, monospace', mark: 'bracket', arm: [60, 255, 170], halo: 'rgba(0,0,0,.6)',
    k: { home: '#f4ff6a', faction: '#3dffb0', landmark: '#9ad9c0', extreme: '#ff5a5a', dark: '#ffffff', cargo: '#5ad1ff' } },
  atlas: { name: 'Star atlas', bg: ['#ffffff', '#e9eef6'], ink: '#13294b', dim: 'rgba(19,41,75,.75)', line: 'rgba(19,41,75,.5)', grid: 'rgba(19,41,75,.12)', mw: [70, 110, 170, 0.06], star: 'ink', glow: 0, font: 'Georgia, "Times New Roman", serif', mark: 'ink', arm: [40, 70, 130], halo: 'rgba(255,255,255,.9)',
    k: { home: '#d7263d', faction: '#1f6feb', landmark: '#13294b', extreme: '#7a1fa2', dark: '#000000', cargo: '#0b7a4b' } },
  nebula: { name: 'Nebula', lens: 'life', bg: ['#2a0d44', '#05020b'], ink: '#ffeef6', dim: 'rgba(255,200,230,.8)', line: 'rgba(255,160,210,.3)', grid: 'rgba(255,160,210,.1)', mw: [255, 90, 170, 0.06], mw2: [85, 230, 255, 0.05], star: 'bv', glow: 2, font: '"Space Grotesk Variable", system-ui, sans-serif', mark: 'glow', arm: [255, 120, 200], halo: 'rgba(0,0,0,.6)',
    k: { home: '#ffcf5a', faction: '#55e6ff', landmark: '#ffd6ec', extreme: '#ff5c8a', dark: '#c9a2ff', cargo: '#9dff8a' } },
};
const KIND = { home: 'Home system', faction: 'Faction system', landmark: 'Landmark', extreme: 'Extreme object', dark: 'Black hole candidate', cargo: 'Cargo trilogy' };
const STATUS = { canon: 'Canon', proposed: 'Proposed', candidate: 'Candidate', portal: 'Past the Stellar Portal', 'not-canon': 'Not canon' };
// Hazard scan: label, colour, number of threat rings.
const HZ = { flare: ['Flare star', '#ff7a45', 3], radiation: ['Strong radiation', '#ff4fd8', 3], blackhole: ['Black hole', '#ffffff', 4], supernova: ['Supernova risk', '#ff3b3b', 4], debris: ['Debris and impacts', '#e3b341', 2], cold: ['Brown dwarf, cold', '#5ad1ff', 1], dust: ['Dust cloud', '#8a8f9c', 2], remnant: ['Stellar remnant', '#c9a2ff', 2], unknown: ['Unexplained', '#a78bfa', 2], none: ['No known hazard', '#4b6b5e', 0] };
// Life cycle lens: label, colour.
const LIFE = { nursery: ['Star nursery', '#ff6fb0'], young: ['Young, under 0.6 Gyr', '#7fd1ff'], mature: ['Mature', '#ffd36e'], ancient: ['Ancient, 8 Gyr and more', '#ff9a3c'], dying: ['Dying giant', '#ff4d4d'], failed: ['Failed star', '#8fa3b8'], remnant: ['Dead remnant', '#b28cff'] };
const LAYERS = [
  ['stars', 'Background stars', 1], ['cons', 'Constellations', 1], ['mw', 'Milky Way and spiral arms', 1], ['grid', 'Coordinate grid', 0],
  ['rings', 'Distance rings and light time', 1], ['temp', 'Temperature scan', 0], ['hazard', 'Hazard scan', 0], ['life', 'Life cycle', 0],
  ['kepler', 'Kepler field', 1], ['factions', 'Faction influence (lore)', 0], ['cargo', 'Cargo trilogy places', 1], ['routes', 'Hauler routes', 1],
  ['dark', 'Gaia black holes', 1], ['lore', 'Lore vs science flags', 1], ['labels', 'Labels', 1], ['bw', 'Black and white (atlas look)', 0],
];
const PRIO = { home: 9, faction: 7, extreme: 5, dark: 4, landmark: 3, cargo: 2 };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const fmtD = (d) => (d === 0 ? 'Here' : `${d < 100 ? d.toLocaleString('en', { maximumFractionDigits: 1 }) : Math.round(d).toLocaleString('en')} light years`);
const BV = [[-0.3, [155, 178, 255]], [0, [202, 215, 255]], [0.3, [248, 247, 255]], [0.6, [255, 244, 232]], [0.9, [255, 210, 161]], [1.4, [255, 173, 81]], [2, [255, 106, 59]]];
function bvRGB(bv) {
  for (let i = 1; i < BV.length; i++) {
    if (bv <= BV[i][0]) { const [a, c0] = BV[i - 1], [b, c1] = BV[i]; const t = Math.max(0, (bv - a) / (b - a)); return c0.map((v, j) => Math.round(v + (c1[j] - v) * t)); }
  }
  return BV[BV.length - 1][1];
}
const tempBV = (t) => (t >= 30000 ? -0.3 : Math.max(-0.3, Math.min(2, (5000 / t - 0.6) * 1.25 + 0.15)));
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');

function galactic(ra, dec) {
  const a = ra * D2R, d = dec * D2R;
  const b = Math.asin(Math.sin(d) * Math.sin(NGP_DEC) + Math.cos(d) * Math.cos(NGP_DEC) * Math.cos(a - NGP_RA));
  const l = L_NCP - Math.atan2(Math.cos(d) * Math.sin(a - NGP_RA), Math.sin(d) * Math.cos(NGP_DEC) - Math.cos(d) * Math.sin(NGP_DEC) * Math.cos(a - NGP_RA));
  return [l, b];
}
// Top-down galaxy: galactic centre at (0,0), the Sun below it, viewed from the north galactic pole.
const world = (l, b, d) => [-d * Math.cos(b) * Math.sin(l), -R0 + d * Math.cos(b) * Math.cos(l)];

// Schematic spiral arms and local star dust, the same on every visit.
function makeGalaxy() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const gauss = () => { let u = 0; for (let i = 0; i < 4; i++) u += rnd(); return (u - 2) / 1.15; };
  const parts = [], dust = [], pitch = Math.tan(12.5 * D2R);
  for (const [rp, w] of [[17500, 1], [21500, 0.7], [33000, 1], [43000, 0.6]]) {
    for (let i = 0; i < 2600 * w; i++) {
      const r = 3500 + rnd() ** 0.8 * 50000, th = -Math.PI / 2 + Math.log(r / rp) / pitch + gauss() * 0.06, rr = r + gauss() * 900;
      parts.push([rr * Math.cos(th), rr * Math.sin(th), rnd() * 0.8 + 0.2]);
    }
  }
  for (let i = 0; i < 900; i++) { const r = Math.abs(gauss()) * 4500, th = rnd() * Math.PI * 2; parts.push([r * Math.cos(th) * 1.6, r * Math.sin(th) * 0.7, 1]); }
  for (let i = 0; i < 500; i++) { const r = 24000 + rnd() * 6000, th = -Math.PI / 2 + ((r - R0) / R0) * 0.9 + gauss() * 0.05; parts.push([r * Math.cos(th), r * Math.sin(th), 0.5]); }
  for (let i = 0; i < 2600; i++) { const r = Math.sqrt(rnd()) * (i < 900 ? 60 : i < 1800 ? 600 : 5000), th = rnd() * Math.PI * 2; dust.push([r * Math.cos(th), -R0 + r * Math.sin(th), rnd(), rnd()]); }
  return { parts, dust };
}

let skyData = null, mapData = null, galaxy = null;
const getJSON = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });

function mount(root) {
  const full = root.dataset.mode === 'full';
  const st = { game: root.dataset.game || null, view: root.dataset.view === 'gal' ? 'gal' : 'sky', look: 'obs', on: {}, sel: null, hover: null, sky: { ra: 290, dec: 30, z: 0 }, gal: { x: 0, y: -R0, s: 0 } };
  LAYERS.forEach(([k, , v]) => (st.on[k] = !!v));
  if (!full) Object.assign(st.on, { grid: false, temp: false, hazard: false, life: false, factions: false, bw: false });
  if (full) {
    try { const s = JSON.parse(localStorage.getItem('eryx-starmap') || '{}'); if (LOOKS[s.look]) st.look = s.look; if (s.on) for (const k in s.on) if (k in st.on) st.on[k] = !!s.on[k]; } catch (e) { /* storage unavailable */ }
  }
  const save = () => { if (!full) return; try { localStorage.setItem('eryx-starmap', JSON.stringify({ look: st.look, on: st.on })); } catch (e) { /* storage unavailable */ } };

  root.innerHTML = `
    ${full ? `<div class="sm-bar">
      <div class="sm-seg" role="group" aria-label="View"><button type="button" data-view="sky">Sky from Earth</button><button type="button" data-view="gal">Galaxy</button></div>
      <div class="sm-looks" role="group" aria-label="Look"><span>Look</span>${Object.entries(LOOKS).map(([k, l]) => `<button type="button" data-look="${k}" title="${l.name}" aria-label="${l.name} look"></button>`).join('')}</div>
    </div>` : ''}
    <div class="sm-stage">
      <canvas aria-label="Star map of the Eryxian universe. The list of places on this page has the same content."></canvas>
      ${full ? `<details class="sm-panel sm-layers" open><summary>Scan layers</summary><div class="sm-body">
        <label class="sm-gamepick">Show places from <select class="sm-game" aria-label="Show places from a game"><option value="">All games and lore</option></select></label>
        <input class="sm-q" type="search" placeholder="Find a place or star" aria-label="Find a place or star" autocomplete="off">
        <div class="sm-layerlist">${LAYERS.map(([k, n]) => `<label><input type="checkbox" data-layer="${k}"> ${n}</label>`).join('')}</div>
        <div class="sm-presets"></div><p class="sm-note"></p></div></details>
      <aside class="sm-panel sm-card" aria-live="polite"><button type="button" class="sm-close" aria-label="Close">×</button><div class="sm-cardbody"></div></aside>
      <div class="sm-panel sm-legend"></div>
      <div class="sm-print" role="dialog" aria-label="Printable map"><div><img alt="Black and white star map"><div class="sm-presets"><button type="button" data-print>Print</button><button type="button" data-close>Close</button></div></div></div>`
      : `<a class="sm-open" href="/universe/star-map/${root.dataset.game ? '#' + esc(root.dataset.game) : root.dataset.focus ? '#' + esc(root.dataset.focus) : ''}">Open the full star map</a>`}
      <p class="sm-status">Loading the star map…</p>
    </div>`;
  const $ = (s) => root.querySelector(s), $$ = (s) => root.querySelectorAll(s);
  const stage = $('.sm-stage'), cv = $('canvas'), cx = cv.getContext('2d');
  let W = 0, H = 0, hits = [], labels = [], raf = 0, LOC = [], ROUTES = [], GAMES = {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => LOOKS[st.look];
  const bw = () => st.on.bw && st.look === 'atlas';
  const visible = (p) => !((p.kind === 'dark' && !st.on.dark) || (p.kind === 'cargo' && !st.on.cargo));

  function sky(ra, dec) {
    const { ra: r0, dec: d0, z } = st.sky, l = (ra - r0) * D2R, p = dec * D2R, p0 = d0 * D2R;
    const cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    if (cc < -0.4) return null;
    const k = 2 / (1 + cc);
    return [W / 2 - k * Math.cos(p) * Math.sin(l) * z, H / 2 - k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)) * z, cc];
  }
  const gs = (x, y) => [W / 2 + (x - st.gal.x) * st.gal.s, H / 2 - (y - st.gal.y) * st.gal.s];

  function label(txt, x, y, col, size, bold, force) {
    cx.font = `${bold ? 600 : 400} ${size}px ${L().font}`;
    const w = cx.measureText(txt).width, r = [x, y - size, w, size + 4];
    if (!force && labels.some((q) => r[0] < q[0] + q[2] && r[0] + r[2] > q[0] && r[1] < q[1] + q[3] && r[1] + r[3] > q[1])) return;
    labels.push(r);
    cx.lineWidth = 3; cx.strokeStyle = L().halo; cx.strokeText(txt, x, y); cx.fillStyle = col; cx.fillText(txt, x, y);
  }

  function marker(p, x, y) {
    const lk = L();
    let c = lk.k[p.kind];
    if (st.on.temp && p.temp > 0) c = hex(bvRGB(tempBV(p.temp)));
    if (st.on.life && LIFE[p.stage]) c = LIFE[p.stage][1];
    if (st.on.hazard && HZ[p.hz]) c = st.look === 'atlas' && p.hz === 'blackhole' ? '#000000' : HZ[p.hz][1];
    if (bw()) c = '#000000';
    const sel = st.sel === p, hov = st.hover === p;
    const r = (p.kind === 'home' ? 7 : p.kind === 'cargo' ? 4.5 : 5.5) + (sel ? 3 : 0) + (hov ? 1.5 : 0);
    const out = st.game && !p.gameIds.includes(st.game), dim = out || p.status !== 'canon';
    cx.save(); cx.globalAlpha = out ? 0.28 : dim ? 0.75 : 1; cx.strokeStyle = c; cx.fillStyle = c; cx.lineWidth = sel ? 2.2 : 1.6;
    if (lk.mark === 'ring') {
      if (lk.glow) { const g = cx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, c + '66'); g.addColorStop(1, c + '00'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r * 3, 0, 7); cx.fill(); cx.fillStyle = c; }
      cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.stroke(); cx.beginPath(); cx.arc(x, y, 1.8, 0, 7); cx.fill();
    } else if (lk.mark === 'bracket') {
      const s = r + 2, q = s * 0.5; cx.beginPath();
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { cx.moveTo(x + a * s, y + b * s - b * q); cx.lineTo(x + a * s, y + b * s); cx.lineTo(x + a * s - a * q, y + b * s); }
      cx.stroke(); cx.fillRect(x - 1.5, y - 1.5, 3, 3);
      if (sel) { cx.setLineDash([3, 4]); cx.beginPath(); cx.arc(x, y, s + 8, 0, 7); cx.stroke(); cx.setLineDash([]); }
    } else if (lk.mark === 'ink') {
      cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.stroke();
      cx.beginPath(); cx.arc(x, y, r * 0.45, 0, 7); cx.fillStyle = c; cx.fill();
      if (p.kind === 'home') { cx.beginPath(); cx.arc(x, y, r + 4, 0, 7); cx.lineWidth = 1; cx.stroke(); }
    } else {
      const g = cx.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, '#ffffff'); g.addColorStop(0.2, c); g.addColorStop(1, c + '00');
      cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r * 4, 0, 7); cx.fill();
    }
    if (st.on.hazard && HZ[p.hz] && HZ[p.hz][2]) {
      cx.globalAlpha = 0.55; cx.lineWidth = 1;
      for (let i = 1; i <= HZ[p.hz][2]; i++) for (const a0 of [0, Math.PI]) { cx.beginPath(); cx.arc(x, y, r + 4 + i * 5, a0 - 0.9 + i, a0 + 0.9 + i); cx.stroke(); }
      cx.globalAlpha = out ? 0.28 : dim ? 0.75 : 1;
    }
    if (p.portal) { cx.setLineDash([2, 3]); cx.beginPath(); cx.arc(x, y, r + 5, 0, 7); cx.lineWidth = 1; cx.stroke(); cx.setLineDash([]); }
    if (st.on.lore && p.differs) {
      cx.fillStyle = bw() ? '#000' : lk.k.extreme; cx.beginPath(); cx.moveTo(x + r + 2, y - r - 9); cx.lineTo(x + r + 8, y - r + 1); cx.lineTo(x + r - 4, y - r + 1); cx.closePath(); cx.fill();
      cx.fillStyle = st.look === 'atlas' ? '#fff' : '#000'; cx.font = 'bold 8px sans-serif'; cx.fillText('!', x + r + 1, y - r);
    }
    cx.restore(); hits.push([p, x, y]);
    return [c, r];
  }

  function background() {
    if (bw()) { cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); return; }
    const lk = L(), g = cx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H / 2, Math.max(W, H) * 0.75);
    g.addColorStop(0, lk.bg[0]); g.addColorStop(1, lk.bg[1]); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  }
  const prio = (p) => (st.sel === p ? 100 : 0) + (st.game && p.gameIds.includes(st.game) ? 50 : 0) + (PRIO[p.kind] || 0) - (p.portal ? 1 : 0);
  const labelCol = (p, c) => (p.kind === 'landmark' ? L().ink : c);
  const polyline = (pts) => { cx.beginPath(); let pen = false; for (const q of pts) { if (!q) { pen = false; continue; } pen ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); pen = true; } cx.stroke(); };

  function drawSky() {
    const lk = L(), S = skyData, z = st.sky.z, zf = Math.pow(z / (Math.min(W, H) * 0.55), 0.35);
    if (st.on.mw) {
      const cols = lk.mw2 && !bw() ? [lk.mw, lk.mw2] : [bw() ? [120, 120, 120, 0.06] : lk.mw];
      S.mw.forEach(([, pts], i) => {
        const c = cols[i % cols.length]; cx.beginPath();
        for (let j = 0; j < pts.length; j += 2) { const q = sky(pts[j], pts[j + 1]); if (!q) return; j ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); }
        cx.fillStyle = rgba(c, c[3]); cx.fill();
      });
    }
    if (st.on.grid) {
      cx.strokeStyle = lk.grid; cx.lineWidth = 1;
      for (let ra = 0; ra < 360; ra += 15) { const pts = []; for (let d = -80; d <= 80; d += 4) pts.push(sky(ra, d)); polyline(pts); }
      for (let d = -60; d <= 60; d += 30) { const pts = []; for (let ra = 0; ra <= 360; ra += 3) pts.push(sky(ra, d)); polyline(pts); }
    }
    if (st.on.cons) {
      cx.strokeStyle = bw() ? 'rgba(0,0,0,.55)' : lk.line; cx.lineWidth = st.look === 'atlas' ? 1.1 : 1;
      for (const seg of S.lines) { const pts = []; for (let j = 0; j < seg.length; j += 2) { const q = sky(seg[j], seg[j + 1]); pts.push(q && q[2] > -0.1 ? q : null); } polyline(pts); }
    }
    if (st.on.stars) {
      const s = S.stars;
      for (let i = 0; i < s.length; i += 4) {
        const m = s[i + 2], q = sky(s[i], s[i + 1]);
        if (!q || q[0] < -5 || q[0] > W + 5 || q[1] < -5 || q[1] > H + 5) continue;
        let r = Math.max(0.45, (6.3 - m) * 0.5) * zf, col;
        if (st.on.temp && !bw()) { col = bvRGB(s[i + 3]); r *= 1.15; } else if (lk.star === 'mono') col = lk.mono; else if (lk.star === 'ink') col = bw() ? [0, 0, 0] : [19, 41, 75]; else col = bvRGB(s[i + 3]);
        const a = lk.star === 'ink' ? Math.min(1, 0.35 + (6 - m) * 0.15) : Math.min(1, 0.35 + (6.5 - m) * 0.16);
        if (lk.glow && m < 2.5) { const g = cx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 4); g.addColorStop(0, rgba(col, 0.45 * a)); g.addColorStop(1, rgba(col, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], r * 4, 0, 7); cx.fill(); }
        cx.fillStyle = rgba(col, a); cx.beginPath(); cx.arc(q[0], q[1], r, 0, 7); cx.fill();
      }
    }
    if (st.on.cons && st.on.labels) for (const [n, ra, de, rk] of S.cons) { if (rk > 2 && z < Math.min(W, H) * 0.8) continue; const q = sky(ra, de); if (q && q[2] >= 0) label(n, q[0] - n.length * 3, q[1], bw() ? '#000' : lk.dim, 12, false, false); }
    if (st.on.kepler) {
      const pts = []; for (let a = 0; a <= 360; a += 10) pts.push(sky(290.67 + (6.2 * Math.cos(a * D2R)) / Math.cos(44.5 * D2R), 44.5 + 6.2 * Math.sin(a * D2R)));
      if (pts.every(Boolean)) { const c = bw() ? '#000' : lk.k.faction; cx.strokeStyle = c; cx.setLineDash([5, 5]); cx.lineWidth = 1.2; polyline(pts); cx.setLineDash([]); const q = sky(296, 51.5); if (q && st.on.labels) label('Kepler field (approx.)', q[0], q[1], c, 12, false, true); }
    }
    if (st.on.factions) for (const p of LOC) {
      if (!p.lore.faction || p.ra == null) continue; const q = sky(p.ra, p.dec); if (!q) continue;
      const R = Math.max(26, z * 0.06), c = lk.k.faction, g = cx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R);
      g.addColorStop(0, c + '40'); g.addColorStop(1, c + '00'); cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], R, 0, 7); cx.fill();
    }
    for (const p of LOC.filter((p) => p.ra != null && visible(p)).sort((a, b) => prio(b) - prio(a))) {
      const q = sky(p.ra, p.dec); if (!q || q[2] < -0.2) continue;
      if (p.size) { const R = Math.max(6, ((p.size / 2) * D2R * z * 2) / (1 + q[2])); cx.strokeStyle = bw() ? '#000' : lk.k[p.kind]; cx.globalAlpha = 0.6; cx.setLineDash([3, 3]); cx.beginPath(); cx.arc(q[0], q[1], R, 0, 7); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; }
      const [c, r] = marker(p, q[0], q[1]);
      if (st.on.labels && !(st.game && !p.gameIds.includes(st.game))) label(p.name, q[0] + r + 6, q[1] + 4, labelCol(p, c), p.kind === 'home' ? 15 : 13, p.kind !== 'cargo', st.sel === p);
    }
  }

  function drawGal() {
    const lk = L(), s = st.gal.s, ink = bw() ? [0, 0, 0] : null;
    if (st.on.mw) {
      const a = Math.max(0.05, Math.min(0.9, 0.9 - Math.max(0, Math.log10(s) + 1.5) * 0.45)), r = Math.max(1, Math.min(6, 900 * s));
      for (const [x, y, w] of galaxy.parts) { const q = gs(x, y); if (q[0] < -4 || q[0] > W + 4 || q[1] < -4 || q[1] > H + 4) continue; cx.fillStyle = rgba(ink || lk.arm, a * w * 0.6); cx.fillRect(q[0] - r / 2, q[1] - r / 2, r, r); }
      if (st.on.labels) { const g = gs(0, 0); label('Galactic centre', g[0] + 10, g[1] - 10, lk.dim, 12, false, false); }
    }
    if (st.on.stars) for (const [x, y, m, c] of galaxy.dust) {
      const q = gs(x, y); if (q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H) continue;
      const col = ink || (lk.star === 'mono' ? lk.mono : lk.star === 'ink' ? [19, 41, 75] : bvRGB(c * 1.6 - 0.2));
      cx.fillStyle = rgba(col, 0.25 + m * 0.45); cx.beginPath(); cx.arc(q[0], q[1], 0.5 + m * 1.1, 0, 7); cx.fill();
    }
    const o = gs(0, -R0);
    if (st.on.grid) {
      cx.strokeStyle = lk.grid; cx.lineWidth = 1; const far = Math.min((1.1 / s) * Math.min(W, H) * 0.42, 60000);
      for (let l = 0; l < 360; l += 30) {
        const a = l * D2R, e = gs(-60000 * Math.sin(a), -R0 + 60000 * Math.cos(a)); cx.beginPath(); cx.moveTo(o[0], o[1]); cx.lineTo(e[0], e[1]); cx.stroke();
        if (st.on.labels) { const t = gs(-far * Math.sin(a), -R0 + far * Math.cos(a)); label('l ' + l + '°', t[0] + 4, t[1], lk.dim, 11, false, false); }
      }
    }
    if (st.on.rings) {
      cx.strokeStyle = bw() ? '#000' : lk.line; cx.lineWidth = 1;
      for (const d of [10, 100, 1000, 10000]) {
        const R = d * s; if (R < 14 || R > Math.max(W, H) * 2) continue;
        cx.setLineDash([4, 6]); cx.beginPath(); cx.arc(o[0], o[1], R, 0, 7); cx.stroke(); cx.setLineDash([]);
        if (st.on.labels) { const y = new Date().getFullYear() - d; label(`${d.toLocaleString('en')} ly · light left in ${y > 0 ? y + ' AD' : (1 - y).toLocaleString('en') + ' BC'}`, o[0] + R * 0.71 + 4, o[1] - R * 0.71, bw() ? '#000' : lk.dim, 12, false, false); }
      }
    }
    if (st.on.kepler) {
      const l = 76.3 * D2R, c = bw() ? '#000' : lk.k.faction; cx.fillStyle = bw() ? 'rgba(0,0,0,.05)' : 'rgba(127,209,255,.07)'; cx.strokeStyle = c; cx.setLineDash([5, 5]); cx.beginPath(); cx.moveTo(o[0], o[1]);
      for (const da of [-7, 7]) { const a = l + da * D2R, e = gs(-3000 * Math.sin(a), -R0 + 3000 * Math.cos(a)); cx.lineTo(e[0], e[1]); }
      cx.closePath(); cx.fill(); cx.stroke(); cx.setLineDash([]);
      if (st.on.labels) { const e = gs(-1500 * Math.sin(l + 0.2), -R0 + 1500 * Math.cos(l + 0.2)); label('Kepler field of view', e[0], e[1], c, 12, false, false); }
    }
    if (st.on.cargo) {
      cx.strokeStyle = bw() ? '#000' : lk.k.cargo; cx.globalAlpha = 0.35; cx.lineWidth = 1;
      for (const p of LOC) { if (p.kind !== 'cargo' || p.id === 'sol' || p.portal || p.status !== 'canon') continue; const q = gs(p.wx, p.wy); cx.beginPath(); cx.moveTo(o[0], o[1]); cx.lineTo(q[0], q[1]); cx.stroke(); }
      cx.globalAlpha = 1;
    }
    if (st.on.routes) {
      const byId = (id) => LOC.find((p) => p.id === id), c = bw() ? '#000' : lk.k.home;
      for (const rt of ROUTES) rt.legs.forEach(([a, b], i) => {
        const A = byId(a), B = byId(b); if (!A || !B) return;
        const p = gs(A.wx, A.wy), q = gs(B.wx, B.wy), ang = Math.atan2(q[1] - p[1], q[0] - p[0]), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        cx.strokeStyle = c; cx.fillStyle = c; cx.lineWidth = 2; cx.setLineDash([8, 5]); cx.beginPath(); cx.moveTo(p[0], p[1]); cx.lineTo(q[0], q[1]); cx.stroke(); cx.setLineDash([]);
        cx.beginPath(); cx.moveTo(mx + Math.cos(ang) * 7, my + Math.sin(ang) * 7); cx.lineTo(mx + Math.cos(ang + 2.5) * 7, my + Math.sin(ang + 2.5) * 7); cx.lineTo(mx + Math.cos(ang - 2.5) * 7, my + Math.sin(ang - 2.5) * 7); cx.fill();
        if (i === 0 && st.on.labels) label(rt.name, mx + 8, my - 8, c, 12, false, true);
      });
    }
    if (st.on.factions) for (const p of LOC) {
      if (!p.lore.faction) continue; const q = gs(p.wx, p.wy), R = Math.max(18, Math.max(40, p.dist * 0.18) * s), c = lk.k.faction;
      const g = cx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R); g.addColorStop(0, c + '45'); g.addColorStop(1, c + '00'); cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], R, 0, 7); cx.fill();
    }
    for (const p of LOC.filter(visible).sort((a, b) => prio(b) - prio(a))) {
      const q = gs(p.wx, p.wy); if (q[0] < -20 || q[0] > W + 20 || q[1] < -20 || q[1] > H + 20) continue;
      const [c, r] = marker(p, q[0], q[1]);
      if (st.on.labels && !(st.game && !p.gameIds.includes(st.game))) label(p.name, q[0] + r + 6, q[1] + 4, labelCol(p, c), p.kind === 'home' ? 15 : 13, p.kind !== 'cargo', st.sel === p);
    }
    // minimap of the whole galaxy and a scale bar
    const mw = Math.min(150, W * 0.28), mx = W - mw - 14, my = H - mw - 40, ms = mw / 110000, mc = [mx + mw / 2, my + mw / 2];
    cx.fillStyle = st.look === 'atlas' ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.45)'; cx.strokeStyle = lk.grid; cx.beginPath(); cx.roundRect(mx, my, mw, mw, 10); cx.fill(); cx.stroke();
    for (let i = 0; i < galaxy.parts.length; i += 6) { const [x, y] = galaxy.parts[i]; cx.fillStyle = rgba(ink || lk.arm, 0.35); cx.fillRect(mc[0] + x * ms, mc[1] - y * ms, 1, 1); }
    cx.fillStyle = bw() ? '#000' : lk.k.home; cx.beginPath(); cx.arc(mc[0], mc[1] + R0 * ms, 2.5, 0, 7); cx.fill();
    const vw = (W / s) * ms, vh = (H / s) * ms; cx.strokeStyle = lk.ink; cx.lineWidth = 1; cx.strokeRect(mc[0] + st.gal.x * ms - vw / 2, mc[1] - st.gal.y * ms - vh / 2, Math.max(2, vw), Math.max(2, vh));
    const nice = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], v = nice.find((n) => n >= (120 / s) * 0.6) || 50000;
    cx.strokeStyle = lk.ink; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(mx, my - 12); cx.lineTo(mx + v * s, my - 12); cx.stroke();
    label(v.toLocaleString('en') + ' light years', mx, my - 18, lk.dim, 12, false, true);
  }

  function render() {
    if (!W || !skyData) return;
    hits = []; labels = []; background(); st.view === 'sky' ? drawSky() : drawGal();
    if (full) legend();
  }
  const draw = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };

  function legend() {
    let h = '';
    if (st.on.hazard) { const used = new Set(LOC.filter(visible).map((p) => p.hz)); h += '<h4>Hazard scan</h4><ul>' + Object.entries(HZ).filter(([k]) => used.has(k)).map(([, v]) => `<li><i style="background:${v[1]}"></i>${v[0]}</li>`).join('') + '</ul>'; }
    if (st.on.life) h += '<h4>Life cycle</h4><ul>' + Object.values(LIFE).map((v) => `<li><i style="background:${v[1]}"></i>${v[0]}</li>`).join('') + '</ul>';
    if (st.on.temp) h += '<h4>Star surface temperature</h4><div class="sm-tbar"></div><div class="sm-ticks"><span>O/B 30,000 K</span><span>G 5,800</span><span>M 3,000</span></div>';
    const el = $('.sm-legend'); if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; } el.classList.toggle('on', !!h);
    $('.sm-note').textContent = st.look === 'atlas' ? 'Star atlas: switch on Black and white for a map you can print.' : st.on.hazard ? 'Hazard scan: rings show how dangerous a place is for ships and colonies.' : st.on.life ? 'Life cycle: where each place is in the life of its stars, from nursery to remnant.' : '';
  }

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1); W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!st.sky.z) st.sky.z = Math.min(W, H) * (full ? 0.55 : 0.9);
    if (!st.gal.s) st.gal.s = Math.min(W, H) / 2 / 1400;
    if (first) { first = false; focus(); }
    render();
  }
  let first = true;
  function focus() {
    const want = full ? location.hash.slice(1) : root.dataset.focus;
    if (full && GAMES[want]) { setGame(want, true); return; }
    if (!full && st.game) { setGame(st.game, true); return; }
    const p = LOC.find((x) => x.id === want) || (full ? LOC.find((x) => x.id === 'gordian') : null);
    if (!p) return;
    reveal(p);
    if (full) select(p, false); else st.sel = p;
    if (!full || location.hash) fly(p, true);
  }

  // camera
  function anim(apply) {
    if (reduce) { apply(1); render(); return; }
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 650), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; apply(e); render(); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function fly(p, instant) {
    const go = instant ? (f) => { f(1); render(); } : anim;
    if (st.view === 'sky' && p.ra != null) {
      const a = { ...st.sky }, dr = ((p.ra - a.ra + 540) % 360) - 180;
      go((e) => { st.sky.ra = a.ra + dr * e; st.sky.dec = a.dec + (p.dec - a.dec) * e; });
    } else {
      const a = { ...st.gal }, m = Math.min(W, H) / 2;
      const t = p.id === 'sol' ? m / 30 : p.dist > 3000 ? m / Math.max(3000, p.dist * 0.6) : Math.max(a.s, m / Math.max(30, p.dist * 0.9));
      go((e) => { st.gal.x = a.x + (p.wx - a.x) * e; st.gal.y = a.y + (p.wy - a.y) * e; st.gal.s = a.s * Math.pow(t / a.s, e); });
    }
  }
  function setView(v) { st.view = v; $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); presets(); draw(); }
  function setLook(k) { st.look = k; root.dataset.look = k; $$('[data-look]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.look === k))); draw(); }
  function setLayer(k, v) { st.on[k] = v; const el = root.querySelector(`[data-layer="${k}"]`); if (el) el.checked = v; }
  function reveal(p) { if (p.kind === 'cargo') setLayer('cargo', true); if (p.kind === 'dark') setLayer('dark', true); if (p.ra == null && st.view === 'sky') setView('gal'); }

  // games: show one game's places and frame them
  const inGame = (g) => LOC.filter((p) => p.gameIds.includes(g));
  function fitGame(instant) {
    const all = inGame(st.game), list = all.filter((p) => p.status !== 'not-canon'); if (!list.length) return;
    all.forEach(reveal);
    list.forEach(reveal);
    const go = instant || reduce ? (f) => { f(1); render(); } : anim, m = Math.min(W, H) / 2;
    const onSky = list.every((p) => p.ra != null);
    let spread = 0;
    if (onSky) {
      const v = list.reduce((a, p) => { const r = p.ra * D2R, d = p.dec * D2R; return [a[0] + Math.cos(d) * Math.cos(r), a[1] + Math.cos(d) * Math.sin(r), a[2] + Math.sin(d)]; }, [0, 0, 0]);
      const n = Math.hypot(...v), ra = ((Math.atan2(v[1], v[0]) / D2R) + 360) % 360, dec = Math.asin(v[2] / (n || 1)) / D2R;
      for (const p of list) { const c = Math.acos(Math.max(-1, Math.min(1, Math.sin(dec * D2R) * Math.sin(p.dec * D2R) + Math.cos(dec * D2R) * Math.cos(p.dec * D2R) * Math.cos((p.ra - ra) * D2R)))); spread = Math.max(spread, c); }
      if (spread < 75 * D2R && n > 0.3) {
        if (st.view !== 'sky') setView('sky');
        const z = Math.max(m * 0.5, Math.min(m * 3, (m * 0.8) / Math.max(0.12, 2 * Math.tan(spread / 2)))), a = { ...st.sky }, dr = ((ra - a.ra + 540) % 360) - 180;
        go((e) => { st.sky.ra = a.ra + dr * e; st.sky.dec = a.dec + (dec - a.dec) * e; st.sky.z = a.z * Math.pow(z / a.z, e); });
        return;
      }
    }
    if (st.view !== 'gal') setView('gal');
    const xs = list.map((p) => p.wx), ys = list.map((p) => p.wy), cxw = (Math.min(...xs) + Math.max(...xs)) / 2, cyw = (Math.min(...ys) + Math.max(...ys)) / 2;
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 20), t = (m * 1.5) / span, a = { ...st.gal };
    go((e) => { st.gal.x = a.x + (cxw - a.x) * e; st.gal.y = a.y + (cyw - a.y) * e; st.gal.s = a.s * Math.pow(t / a.s, e); });
  }
  function setGame(g, instant) {
    st.game = g && GAMES[g] ? g : null;
    const sel = $('.sm-game'); if (sel) sel.value = st.game || '';
    if (full) try { history.replaceState(null, '', st.game ? '#' + st.game : location.pathname); } catch (e) { /* ignore */ }
    if (st.game) { card(null); st.sel = null; fitGame(instant); }
    draw();
  }

  // card
  function card(p) {
    const c = $('.sm-card'); if (!c) return;
    if (!p) { c.classList.remove('on'); return; }
    const R = p.real, rows = [['Real object', R.name], ['Constellation', R.con], ['Distance', fmtD(p.dist)], ['Stars', R.spec], ['How to see it', R.see]].filter((r) => r[1]);
    $('.sm-cardbody').innerHTML = `<h2>${esc(p.name)}</h2><span class="sm-chip">${esc(KIND[p.kind])}</span><span class="sm-chip">${esc(STATUS[p.status])}</span>${p.cargo && p.cargo !== p.name ? `<span class="sm-chip">Cargo: ${esc(p.cargo)}</span>` : ''}
      <h3>In our sky</h3><dl>${rows.map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>${R.notes ? `<p>${esc(R.notes)}</p>` : ''}
      <h3>In the Eryxian universe</h3><p>${esc(p.lore.summary)}</p>${p.lore.faction ? `<p>Faction: ${esc(p.lore.faction)}</p>` : ''}${p.lore.note ? `<p>${esc(p.lore.note)}</p>` : ''}${p.games.length ? `<p>Appears in: ${esc(p.games.join(', '))}</p>` : ''}
      ${p.differs ? `<h3>Where the story bends the science</h3><p class="sm-warn">${esc(p.differs)}</p>` : ''}
      <div class="sm-presets">${p.ra != null ? '<button type="button" data-go="sky">Show in sky</button>' : ''}<button type="button" data-go="gal">Show in galaxy</button><a href="${esc(p.url)}">Read more</a></div>`;
    c.classList.add('on');
    c.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { setView(b.dataset.go); fly(p); }));
  }
  function select(p, flyTo) {
    st.sel = p || null; card(st.sel);
    if (full) try { history.replaceState(null, '', p ? '#' + p.id : location.pathname); } catch (e) { /* ignore */ }
    if (p && flyTo) fly(p); draw();
  }

  function presets() {
    const el = $('.sm-layers .sm-presets'); if (!el) return;
    const find = (id) => LOC.find((p) => p.id === id);
    const list = st.view === 'sky'
      ? [['Lyra and Cygnus', () => { const a = { ...st.sky }; anim((e) => { st.sky.ra = a.ra + (290 - a.ra) * e; st.sky.dec = a.dec + (36 - a.dec) * e; }); }], ['Orion', () => fly(find('eryxia'))], ['Galactic centre', () => fly(find('sgr-a'))]]
      : [['Cargo neighbourhood', () => fly(find('sol'))], ['Kepler worlds', () => fly(find('pyra'))], ['Whole galaxy', () => { const a = { ...st.gal }, t = Math.min(W, H) / 110000; anim((e) => { st.gal.x = a.x * (1 - e); st.gal.y = a.y * (1 - e); st.gal.s = a.s * Math.pow(t / a.s, e); }); }]];
    list.push(['Printable map', printMap]);
    el.innerHTML = list.map((p, i) => `<button type="button" data-i="${i}">${p[0]}</button>`).join('');
    el.querySelectorAll('button').forEach((b) => (b.onclick = () => list[b.dataset.i][1]()));
  }
  function printMap() {
    const was = [st.look, st.on.bw]; st.look = 'atlas'; st.on.bw = true; render();
    $('.sm-print img').src = cv.toDataURL('image/png');
    st.look = was[0]; st.on.bw = was[1]; render(); $('.sm-print').classList.add('on');
  }

  // pointer: drag to pan, wheel or pinch to zoom, tap to select
  const ptrs = new Map(); let moved = 0, pinch = 0;
  const pick = (x, y) => { let best = null, bd = 18 * 18; for (const [p, hx, hy] of hits) { const d = (hx - x) ** 2 + (hy - y) ** 2; if (d < bd) { bd = d; best = p; } } return best; };
  function zoomAt(f, x, y) {
    const m = Math.min(W, H);
    if (st.view === 'sky') st.sky.z = Math.max(m * 0.25, Math.min(m * 40, st.sky.z * f));
    else { const g = st.gal, wx = g.x + (x - W / 2) / g.s, wy = g.y - (y - H / 2) / g.s; g.s = Math.max(m / 130000, Math.min(m / 4, g.s * f)); g.x = wx - (x - W / 2) / g.s; g.y = wy + (y - H / 2) / g.s; }
    draw();
  }
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.offsetX, e.offsetY]); moved = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  cv.addEventListener('pointermove', (e) => {
    const p0 = ptrs.get(e.pointerId);
    if (!p0) { const h = pick(e.offsetX, e.offsetY); if (h !== st.hover) { st.hover = h; cv.style.cursor = h ? 'pointer' : ''; draw(); } return; }
    const dx = e.offsetX - p0[0], dy = e.offsetY - p0[1]; ptrs.set(e.pointerId, [e.offsetX, e.offsetY]); moved += Math.abs(dx) + Math.abs(dy);
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; return; }
    cv.classList.add('drag');
    if (st.view === 'sky') { const k = 1 / st.sky.z / D2R; st.sky.ra += ((dx * k) / Math.max(0.2, Math.cos(st.sky.dec * D2R))) * 0.5; st.sky.dec = Math.max(-89, Math.min(89, st.sky.dec + dy * k * 0.5)); }
    else { st.gal.x -= dx / st.gal.s; st.gal.y += dy / st.gal.s; }
    draw();
  });
  const up = (e) => {
    ptrs.delete(e.pointerId); cv.classList.remove('drag'); if (ptrs.size < 2) pinch = 0;
    if (e.type === 'pointerup' && moved < 6 && !ptrs.size) {
      const p = pick(e.offsetX, e.offsetY);
      if (!full) { if (p) location.href = p.url; return; }
      select(p);
    }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { if (!full && !e.ctrlKey && !root.matches(':focus-within')) return; e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY); }, { passive: false });

  // controls
  if (full) {
    $$('[data-view]').forEach((b) => (b.onclick = () => setView(b.dataset.view)));
    $$('[data-look]').forEach((b) => (b.onclick = () => { const k = b.dataset.look; setLayer('hazard', LOOKS[k].lens === 'hazard'); setLayer('life', LOOKS[k].lens === 'life'); if (k !== 'atlas') setLayer('bw', false); setLook(k); save(); }));
    $$('[data-layer]').forEach((el) => { el.checked = st.on[el.dataset.layer]; el.onchange = () => { st.on[el.dataset.layer] = el.checked; save(); draw(); }; });
    $('.sm-game').onchange = (e) => setGame(e.target.value);
    $('.sm-close').onclick = () => select(null);
    $('[data-close]').onclick = () => $('.sm-print').classList.remove('on');
    $('[data-print]').onclick = () => window.print();
    const q = $('.sm-q');
    q.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return; const t = q.value.trim().toLowerCase(); if (!t) return;
      const p = LOC.find((p) => [p.name, p.real.name, p.cargo].some((s) => s && s.toLowerCase().includes(t)));
      if (p) { reveal(p); select(p, true); }
    });
    if (innerWidth < 760) $('.sm-layers').open = false;
    addEventListener('hashchange', () => { const h = location.hash.slice(1); if (GAMES[h]) { if (st.game !== h) setGame(h); return; } const p = LOC.find((x) => x.id === h); if (p) { reveal(p); select(p, true); } });
    document.querySelectorAll('[data-starmap-go]').forEach((a) => a.addEventListener('click', (e) => { const p = LOC.find((x) => x.id === a.dataset.starmapGo); if (!p) return; e.preventDefault(); reveal(p); select(p, true); root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }));
  }
  setLook(full ? st.look : 'obs'); setView(st.view);

  // load data, then draw
  galaxy = galaxy || makeGalaxy();
  Promise.all([skyData || getJSON('/starmap/sky.json'), mapData || getJSON(root.dataset.src || '/universe/star-map/data.json')]).then(([s, m]) => {
    skyData = s; mapData = m; ROUTES = m.routes; GAMES = m.games || {};
    const gs0 = $('.sm-game'); if (gs0) gs0.insertAdjacentHTML('beforeend', Object.entries(GAMES).map(([id, n]) => `<option value="${esc(id)}">${esc(n)}</option>`).join(''));
    LOC = m.locations.map((p) => { const q = { ...p }; if (p.ra == null) { q.wx = 0; q.wy = -R0; } else { const [l, b] = galactic(p.ra, p.dec); [q.wx, q.wy] = world(l, b, p.dist); } return q; });
    $('.sm-status').remove();
    new ResizeObserver(resize).observe(stage);
    if (document.fonts) document.fonts.ready.then(draw);
  }).catch(() => { $('.sm-status').textContent = 'The star map could not load. The list of places on this page has the same information.'; });
}

export function mountAll() {
  const roots = document.querySelectorAll('.starmap:not([data-ready])');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); }
  }, { rootMargin: '200px' });
  roots.forEach((r) => { r.dataset.ready = '1'; io.observe(r); });
}

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Toronto Pearson Terminal 3: the curved departures hall (glass slope towards the road, white half vault towards the
// aircraft), its metal and flat roofs, the white wave roof of the east hall, two glazed towers, the glass pyramid and two piers.
import { masonry, beam, skin, outward, offset } from './toronto-pearson-terminal-3-parts.js';
import { SPEC, PALETTES } from './config.js';

/** The hall is an arc of a circle: centre and radius of its crown line, fitted to the laser heights. */
const CX = 175.5, CZ = -235.1, R = 288.5, RAD = Math.PI / 180;
/** Point at `deg` round the hall, `d` metres from the crown line (positive towards the aircraft). */
const arc = (deg, d) => [CX + (R + d) * Math.cos(deg * RAD), CZ + (R + d) * Math.sin(deg * RAD)];
const span = (a, b, step) => { const n = Math.max(1, Math.round(Math.abs(b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };

const MAIN = 11, PIER = 10.9, HALL = [95, 165.8];
/** Vault towards the aircraft: distance from the crown line, height. */
const VAULT = [[0, 19.2], [2, 19], [4, 18.35], [6, 17.2], [7.4, 15.9], [8, 14.9]];
/** Wave roof of the east hall: z, height, from the glass foot on the road side to the apron. */
const WAVE = [[44, 11.4], [46, 13], [48, 14.7], [50, 16.8], [52, 18.7], [54, 20], [57, 21], [60, 21.4], [64, 21.35], [68, 20.7], [72, 19.6], [76, 18.5], [80, 17.45], [84, 16.6], [88, 15.9], [92, 15.2], [97, 14.65], [103, 14.15], [109, 13.85], [116, 13.7]];
const EAST = [158, 206.5];

const AIRSIDE = [[212, 42], [216, 42], [216, 58], [213, 59], [217, 81], [224, 84], [226, 93], [222, 99], [224, 112], [215, 116], [162, 117], [137, 114], [128, 108], [127, 112], [100, 127], [59, 114], [41, 83], [19, 79], [-34, 47], [-86, 0], [-118, -12], [-155, -16], [-150, -60], [-178, -117], [-171, -135], [-160, -148], [-146, -154], [-142, -171], [-136, -172], [-115, -170]];
const SOUTH = [[100, 127], [93, 127], [90, 142], [79, 180], [63, 234], [46, 289], [41, 309], [41, 325], [44, 341], [50, 376], [59, 406], [55, 413], [33, 413], [6, 404], [-23, 385], [-41, 364], [-49, 346], [-44, 341], [-13, 312], [2, 306], [21, 237], [30, 208], [46, 153], [59, 114]];
const WEST = [[-155, -16], [-118, -12], [-251, 84], [-244, 94], [-280, 119], [-292, 117], [-308, 95], [-306, 83], [-270, 58]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { dark: 'glass', seam: 'white', steel: 'panel' } }), { near } = k;
  const face = (mat, a, c, y0, y1) => { const n = [c[1] - a[1], 0, a[0] - c[0]]; k.quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]], n); };
  /** Apron front: plain ground floor with service doors, a ribbon of glass at gate level, metal above. */
  function front(a, c, top, { doors = true } = {}) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.floor(L / 13), low = 5.4, high = Math.min(9, top - 1.4);
    if (L < 9) { face('panel', a, c, 0, top); return; }
    k.wall('panel', a, c, 0, low, near && doors ? Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: 6, y0: 0, y1: 4.2, glass: 'dark', depth: .5 })) : []);
    face('glass', a, c, low, high); face('panel', a, c, high, top);
    if (near) k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { const m = Math.max(2, Math.round(L / 6.5)); for (let i = 1; i < m; i++) k.quad('panel', [i * L / m - .2, low, -.14], [i * L / m + .2, low, -.14], [i * L / m + .2, high, -.14], [i * L / m - .2, high, -.14], [0, 0, -1]); k.block('trim', [L / 2, top - .2, -.12], [L, .4, .24], { skip: 's' }); });
  }
  /** Fronts round part of a ring that already has the outside on its left. */
  const fronts = (ring, from, to, top, opt) => { for (let i = from; i < to; i++) front(ring[i], ring[(i + 1) % ring.length], top, opt); };
  /** Raised roof standing on a lower one: glass or metal sides, own roof on top. */
  const raised = (ring, y0, y1, side = 'glass', cap = 'roof') => k.prism(side, ring, y0, y1, { cap });

  // ---- Main building: flat roof at 11 m on the outline of the apron and the road side.
  const step = near ? 2 : 6, road = span(165.6, 83.5, step).map((t) => arc(t, -17)), body = [...road, ...AIRSIDE], ring = outward(body);
  k.flat('roof', ring, MAIN);
  const same = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .01;
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], ends = (a, b) => (same(p, a) && same(q, b)) || (same(p, b) && same(q, a));
    if (ends([100, 127], [59, 114]) || ends([-118, -12], [-155, -16])) { face('panel', p, q, PIER, MAIN); return; }
    if (road.includes(p) && road.includes(q)) { // road side: arrivals below, departures doors above, both glazed behind the canopy
      face('panel', p, q, 0, 5.4); face('glass', p, q, 5.4, 9); face('panel', p, q, 9, MAIN); return;
    }
    front(p, q, MAIN);
  });

  // ---- The curved hall.
  const T = span(HALL[0], HALL[1], near ? 1.02 : 4), low = -9;
  for (let i = 1; i < T.length; i++) {
    const [a, b] = [T[i - 1], T[i]], at = (t, d, y) => { const p = arc(t, d); return [p[0], y, p[1]]; }, m = arc((a + b) / 2, 0), into = [m[0] - CX, 0, m[1] - CZ], l = Math.hypot(into[0], into[2]);
    k.quad('hall', at(a, low, MAIN), at(b, low, MAIN), at(b, 0, 19.2), at(a, 0, 19.2), [-into[0] / l, 1, -into[2] / l]);
    if (!near) k.quad('white', at(a, 0, 19.2), at(b, 0, 19.2), at(b, 5, 17.9), at(a, 5, 17.9), [0, 1, 0]);
    if (!near) k.quad('white', at(a, 5, 17.9), at(b, 5, 17.9), at(b, 8, 14.9), at(a, 8, 14.9), [into[0] / l, 1, into[2] / l]);
  }
  if (near) {
    skin(k, 'white', T.map((t) => VAULT.map(([d, y]) => { const p = arc(t, d); return [p[0], y, p[1]]; })), (p) => { const r = [p[0] - CX, p[2] - CZ], l = Math.hypot(...r); return [r[0] / l, 1, r[1] / l]; });
    const at = (t, d, y) => { const p = arc(t, d); return [p[0], y, p[1]]; }, side = (t) => [-Math.sin(t * RAD), 0, Math.cos(t * RAD)];
    T.forEach((t, i) => { // rafters of the glass slope; every second one runs on as a seam of the vault
      beam(k, 'steel', at(t, low, MAIN + .12), at(t, 0, 19.32), .22, .26, { side: side(t) });
      if (i % 2) return;
      for (let j = 1; j < VAULT.length; j++) beam(k, 'seam', at(t, VAULT[j - 1][0], VAULT[j - 1][1] + .06), at(t, VAULT[j][0], VAULT[j][1] + .06), .3, .3, { side: side(t) });
    });
    for (const f of [.25, .5, .75]) for (let i = 2; i < T.length; i += 2) { const d = low * (1 - f), y = MAIN + 8.2 * f + .12; beam(k, 'steel', at(T[i - 2], d, y), at(T[i], d, y), .16, .16); }
    for (let i = 2; i < T.length; i += 2) beam(k, 'seam', at(T[i - 2], 0, 19.32), at(T[i], 0, 19.32), .5, .4);
  }
  for (const [t, s] of [[HALL[0], 1], [HALL[1], -1]]) { const at = (d, y) => { const p = arc(t, d); return [p[0], y, p[1]]; }; k.poly('glass', [at(low, MAIN), ...VAULT.map(([d, y]) => at(d, y)), at(8, MAIN)], [s * Math.sin(t * RAD), 0, -s * Math.cos(t * RAD)]); }

  // ---- Behind it: a pale metal roof at 17 m, a lower one at 14.7 m with a sloping skylight along its edge.
  const sector = (a, b, d0, d1) => { const t = span(a, b, near ? 2 : 6); return outward([...t.map((q) => arc(q, d0)), ...t.reverse().map((q) => arc(q, d1))]); };
  raised(sector(96, 146, 8, 21), MAIN, 17, 'panel', 'metal'); raised(sector(146, 157, 8, 24), MAIN, 17, 'panel', 'metal');
  raised(sector(96, 142, 21, 34), MAIN, 14.7, 'panel', 'metal'); raised(sector(142, 146, 21, 36), MAIN, 14.7, 'panel', 'metal');
  for (const [a, b] of [[112, 139], [157, 165]]) {
    const t = span(a, b, near ? 2 : 6), P = (q, d, y) => { const p = arc(q, d); return [p[0], y, p[1]]; };
    if (b > 160) raised(sector(a, b, 28, 34), MAIN, 14.7, 'panel', 'metal');
    for (let i = 1; i < t.length; i++) { const m = arc((t[i] + t[i - 1]) / 2, 0), h = [(m[0] - CX) / R, 1, (m[1] - CZ) / R]; k.quad('hall', P(t[i - 1], 34, 14.7), P(t[i], 34, 14.7), P(t[i], 38, MAIN), P(t[i - 1], 38, MAIN), h); }
    for (const [q, s] of [[a, 1], [b, -1]]) k.poly('panel', [P(q, 34, MAIN), P(q, 34, 14.7), P(q, 38, MAIN)], [s * Math.sin(q * RAD), 0, -s * Math.cos(q * RAD)]);
    if (near) for (const q of span(a, b, 1.35)) beam(k, 'steel', P(q, 34, 14.8), P(q, 38, MAIN + .08), .16, .16, { side: [-Math.sin(q * RAD), 0, Math.cos(q * RAD)] });
  }

  // ---- Raised roofs over the gate halls at both ends, and their round and oval rooflights.
  const far = (a, b) => span(a, b, near ? 3 : 7).map((t) => arc(t, 34));
  raised([...far(94, 111), [58, 84], [68, 104], [82, 110], [102, 104], [106, 88], [150, 94], [157.9, 94]], MAIN, 14.4, 'glass');
  raised([...far(139.5, 146), [-122, -57], [-117, -36], [-90, -22]], MAIN, 14.4, 'glass');
  raised([[-171, -106], [-150, -115], [-141, -97], [-130, -84], [-131, -76], [-154, -63]], MAIN, 16.5, 'panel');
  raised([[-176, -122], [-170, -134], [-164, -134], [-161, -121], [-170, -114]], MAIN, 16, 'glass');
  raised([[-150, -57], [-144, -57], [-146, -30], [-152, -30]], MAIN, 14.7, 'glass');
  const drum = (x, z, y0, y1, rx = 8, rz = rx) => { const n = near ? 24 : 10, c = (r) => Array.from({ length: n }, (_, i) => [x + r * rx * Math.cos(i / n * Math.PI * 2), z + r * rz * Math.sin(i / n * Math.PI * 2)]); k.walls('glass', c(1), y0, y1 - .7); k.prism('trim', c(1.03), y1 - .7, y1, { cap: 'roof', bottom: near }); };
  drum(-140, -158, 0, 17.5); drum(-92, -53, 14.4, 16.4); drum(80, 72, 14.4, 17.2); drum(147, 85, 14.4, 18.1); drum(65, 88, 14.4, 18, 5.5, 9);
  if (near) for (const [x, z, w, h, d, y] of [[-118, -128, 9, 2.4, 12, 11], [-104, -96, 6, 3.2, 16, 11], [-96, -80, 6, 3.2, 14, 11], [-60, 8, 7, 1.6, 4, 11], [-20, 48, 6, 1.4, 5, 11], [30, 68, 5, 1.6, 7, 11], [-150, -90, 8, 1.8, 6, 16.5], [128, 100, 7, 1.7, 5, 11], [10, 335, 7, 1.8, 5, 15.1], [-20, 356, 5, 1.6, 6, 15.1], [22, 372, 6, 1.6, 6, 15.1]]) k.block('steel', [x, y + h / 2, z], [w, h, d]);

  // ---- East hall: glass quarter round towards the road, then a white wave falling to a raked glass screen over the apron.
  const [E0, E1] = EAST, wave = near ? WAVE : WAVE.filter((_, i) => [0, 2, 4, 7, 9, 11, 13, 16, 19].includes(i)), up = () => [0, 1, 0];
  const cols = near ? span(E0, E1, 6) : [E0, E1], glassEnd = 52, lo = wave.filter(([z]) => z <= glassEnd), hi = wave.filter(([z]) => z >= glassEnd);
  skin(k, 'hall', lo.map(([z, y]) => cols.map((x) => [x, y, z])), () => [0, 1, -1]); skin(k, 'white', hi.map(([z, y]) => cols.map((x) => [x, y, z])), up);
  for (const s of [0, 1]) { const x = EAST[s], foot = s ? MAIN : 14.4, pts = wave.filter(([, y]) => y > foot); k.poly('panel', [[x, foot, pts[0][0]], ...pts.map(([z, y]) => [x, y, z]), [x, foot, 116]].filter((p, i, l) => !i || Math.hypot(...p.map((v, j) => v - l[i - 1][j])) > .01), [s ? 1 : -1, 0, 0], undefined); }
  if (near) {
    for (const x of cols.slice(1, -1)) for (let i = 1; i < hi.length; i++) beam(k, 'seam', [x, hi[i - 1][1] + .06, hi[i - 1][0]], [x, hi[i][1] + .06, hi[i][0]], .22, .28);
    for (const x of cols) for (let i = 1; i < lo.length; i++) beam(k, 'steel', [x, lo[i - 1][1] + .08, lo[i - 1][0]], [x, lo[i][1] + .08, lo[i][0]], .24, .24);
    for (const x of [E0 - .1, E1 + .1]) for (let i = 1; i < wave.length; i++) beam(k, 'trim', [x, wave[i - 1][1], wave[i - 1][0]], [x, wave[i][1], wave[i][0]], .5, .55, { ends: i === 1 || i === wave.length - 1 });
  }
  k.wall('panel', [E1, 116], [E0, 116], MAIN, 13.7);
  // the screen: a glazed box leaning out over the apron
  { const A = [160, 5.2, 117.2], B = [204.5, 5.2, 117.2], C = [204.5, 12.8, 120], D = [160, 12.8, 120];
    k.quad('hall', A, B, C, D, [0, -.3, 1]); k.quad('trim', D, C, [204.5, 12.8, 115.9], [160, 12.8, 115.9], [0, 1, 0]); k.quad('panel', A, B, [204.5, 5.2, 115.9], [160, 5.2, 115.9], [0, -1, 0]);
    for (const [x, s] of [[160, -1], [204.5, 1]]) k.quad('panel', [x, 5.2, 115.9], [x, 5.2, 117.2], [x, 12.8, 120], [x, 12.8, 115.9], [s, 0, 0]);
    if (near) { for (const x of span(160, 204.5, 5)) beam(k, 'trim', [x, 5.2, 117.3], [x, 12.8, 120.1], .35, .35); for (const f of [.02, .35, .68, .98]) beam(k, 'trim', [159.8, 5.2 + 7.6 * f, 117.3 + 2.8 * f], [204.7, 5.2 + 7.6 * f, 117.3 + 2.8 * f], f > .9 || f < .1 ? .6 : .25, f > .9 || f < .1 ? .6 : .25, { ends: true }); } }
  raised([[206.6, 45], [212, 45], [212, 58], [206.6, 58]], MAIN, 17.9, 'glass', 'hall');

  // ---- Two glazed lift towers on the road side, with steel frames, crossed bracing and pyramid roofs.
  for (const t of [144.4, 107]) {
    const [x, z] = arc(t, -15.8);
    k.within({ x, z, r: (t - 90) * RAD }, () => {
      const w = 5, top = 32.6, sq = [[-w, -w], [w, -w], [w, w], [-w, w]], y0 = MAIN;
      k.walls('glass', sq, 0, top); k.spire('hall', sq.map((p) => p.map((v) => v * 1.06)), top + .5, 35.5); k.prism('trim', sq.map((p) => p.map((v) => v * 1.06)), top, top + .5, { top: false, bottom: near });
      if (!near) { // pale frame and one cross a face
        for (let s = 0; s < 4; s++) k.within({ r: s * Math.PI / 2 }, () => { const z = -w - .14, bar = (x0, y0, x1, y1, t = .45) => k.quad('trim', [x0 - t, y0, z], [x0 + t, y0, z], [x1 + t, y1, z], [x1 - t, y1, z], [0, 0, -1]); bar(-w + .4, 0, -w + .4, top); bar(w - .4, 0, w - .4, top); for (const [a, b] of [[y0, 21.8], [21.8, top]]) { bar(-w + .4, a, w - .4, b); bar(w - .4, a, -w + .4, b); } });
        return;
      }
      for (const [a, b] of sq) k.block('trim', [a * 1.02, top / 2, b * 1.02], [.7, top, .7]);
      for (let s = 0; s < 4; s++) k.within({ r: s * Math.PI / 2 }, () => { for (let i = 0; i < 4; i++) { const h = (top - y0) / 4, a = y0 + i * h; k.block('trim', [0, a, -w - .16], [2 * w, .45, .32], { skip: 's' }); beam(k, 'trim', [-w, a, -w - .16], [w, a + h, -w - .16], .3, .3); beam(k, 'trim', [w, a, -w - .16], [-w, a + h, -w - .16], .3, .26); } });
    });
  }
  { const [x, z] = arc(128, -13); k.within({ x, z, r: 38 * RAD }, () => k.block('panel', [0, 14.6, 0], [7, 7.6, 6])); } // stair head at the footbridge

  // ---- Glass pyramid over the hall behind the vault.
  k.within({ x: -2, z: 16, r: 35 * RAD }, () => {
    const h = 10.4, sq = [[-h, -h], [h, -h], [h, h], [-h, h]]; k.walls('panel', sq, 14, 17.3); k.spire('hall', sq, 17.3, 25.9);
    if (near) { for (const [a, b] of sq) beam(k, 'trim', [a, 17.35, b], [0, 26, 0], .35, .35); for (let s = 0; s < 4; s++) k.within({ r: s * Math.PI / 2 }, () => { for (const f of [.25, .5, .75]) { const q = h * (1 - f), y = 17.3 + 8.6 * f + .08; beam(k, 'trim', [-q, y, -q - .04], [q, y, -q - .04], .2, .2); } for (const f of [-.5, 0, .5]) beam(k, 'trim', [f * h, 17.38, -h], [f * h, 17.3 + 8.6 * (1 - Math.abs(f)) + .06, -h * Math.abs(f)], .2, .2, { side: [1, 0, 0] }); k.block('trim', [0, 17.2, -h - .1], [2 * h, .4, .2], { skip: 's' }); }); }
  });

  // ---- Canopy along the departures road: folded bays hung from masts.
  { const t = span(110, 160, near ? 2 : 10), P = (q, d, y) => { const p = arc(q, d); return [p[0], y, p[1]]; };
    for (let i = 1; i < t.length; i++) { const a = t[i - 1] + .03, b = t[i] - .03, m = (a + b) / 2; if (near) { for (const [q, r, o0, o1] of [[a, m, -24.5, -26.5], [m, b, -26.5, -24.5]]) for (const [s, dy] of [[1, .18], [-1, 0]]) k.quad('trim', P(q, -17.05, 10.6 + dy), P(r, -17.05, 10.6 + dy), P(r, o1, 11.6 + dy), P(q, o0, 11.6 + dy), [0, s, 0]); for (const [q, r, o0, o1] of [[a, m, -24.5, -26.5], [m, b, -26.5, -24.5]]) k.quad('trim', P(q, o0, 11.6), P(r, o1, 11.6), P(r, o1, 11.78), P(q, o0, 11.78), [CX - arc(m, 0)[0], 0, CZ - arc(m, 0)[1]]); } else for (const s of [1, -1]) k.quad('trim', P(a, -17.05, 10.7 + s * .08), P(b, -17.05, 10.7 + s * .08), P(b, -25.5, 11.7 + s * .08), P(a, -25.5, 11.7 + s * .08), [0, s, 0]); }
    if (near) for (let i = 0; i < t.length; i += 1) { const q = t[i]; if (Math.abs(q - 144.4) < 1.6 || Math.abs(q - 128) < 1.2) continue; const foot = P(q, -16.4, 0); k.block('trim', [foot[0], 14.2, foot[2]], [.35, 6.4, .35]); for (const s of [-1, 1]) if (t[i + s]) beam(k, 'trim', P(q, -16.5, 17.2), P(q + s * .85, -25.6, 11.75), .12, .12); } }

  // ---- South pier: arched skylight down its length, raised rooms alternating on either side, a fan-shaped head.
  { const r = outward(SOUTH), n = r.length; k.flat('roof', r, PIER);
    r.forEach((p, i) => { const q = r[(i + 1) % n]; if ((same(p, [59, 114]) && same(q, [100, 127])) || (same(q, [59, 114]) && same(p, [100, 127]))) return; front(p, q, PIER); });
    k.within({ x: 59, z: 130, r: 105.5 * RAD }, () => {
      const arch = [[-13, 13.2], [-11, 14.6], [-7.5, 15.4], [-4, 14.6], [-2, 13.2]], a = -48, b = 182, hint = (p) => [0, 1, (p[2] + 7.5) / 5];
      const s = near ? span(a, b, 8) : [a, b]; skin(k, 'hall', s.map((u) => arch.map(([v, y]) => [u, y, v])), hint);
      for (const [v, h] of [[-13, -1], [-2, 1]]) k.quad('glass', [a, PIER, v], [b, PIER, v], [b, 13.2, v], [a, 13.2, v], [0, 0, h]);
      for (const [u, h] of [[a, -1], [b, 1]]) k.poly('glass', [[u, PIER, -13], ...arch.map(([v, y]) => [u, y, v]), [u, PIER, -2]], [h, 0, 0]);
      if (near) for (const u of span(a, b, 4)) for (let i = 1; i < arch.length; i++) beam(k, 'trim', [u, arch[i - 1][1] + .06, arch[i - 1][0]], [u, arch[i][1] + .06, arch[i][0]], .18, .2);
      for (const [u0, u1, v0, v1] of [[24, 66, -28, -13.1], [66, 110, -1.9, 6], [112, 140, -26, -13.1], [146, 180, -1.9, 6]]) raised([[u0, v0], [u1, v0], [u1, v1], [u0, v1]], PIER, 14.7, 'glass');
    });
    const head = [[40, 334], [46, 377], [52, 402], [34, 406], [9, 397], [-18, 380], [-34, 362], [-41, 347], [-9, 320], [6, 318]];
    k.loft('hall', outward(head), PIER, offset(outward(head), -3.4), 15.1); k.flat('roof', offset(outward(head), -3.4), 15.1);
  }

  // ---- West pier: a raised strip with a sloping skylight, and an eight-sided head with a glass lantern.
  { const r = outward(WEST), n = r.length; k.flat('roof', r, PIER);
    r.forEach((p, i) => { const q = r[(i + 1) % n]; if ((same(p, [-155, -16]) && same(q, [-118, -12])) || (same(q, [-155, -16]) && same(p, [-118, -12]))) return; front(p, q, PIER); });
    k.within({ x: -118, z: -12, r: -36.6 * RAD }, () => {
      raised([[-160, -28], [-104, -28], [-104, -21.5], [-78, -21.5], [-78, -28], [6, -28], [6, -16], [-160, -16]], PIER, 14.8, 'glass');
      k.quad('hall', [-160, 14.8, -16], [6, 14.8, -16], [6, PIER, -12], [-160, PIER, -12], [0, 1, 1]); for (const [u, h] of [[-160, -1], [6, 1]]) k.poly('panel', [[u, PIER, -16], [u, 14.8, -16], [u, PIER, -12]], [h, 0, 0]);
      if (near) for (const u of span(-160, 6, 4)) beam(k, 'trim', [u, 14.9, -16], [u, PIER + .08, -12], .18, .18, { side: [1, 0, 0] });
    });
    const head = [[-252, 91], [-281, 111], [-289, 110], [-300, 94], [-299, 87], [-270, 66]];
    k.loft('hall', outward(head), PIER, offset(outward(head), -2.6), 16.3); k.flat('roof', offset(outward(head), -2.6), 16.3);
    const oct = (q) => Array.from({ length: 8 }, (_, i) => [-279 + q * Math.cos((i + .5) * Math.PI / 4), 90 + q * Math.sin((i + .5) * Math.PI / 4)]);
    k.walls('glass', oct(6), 16.3, 22.4); k.spire('hall', oct(6.5), 22.4, 25.4); if (near) k.flat('trim', oct(6.5), 22.4, false);
  }
  return k.finish();
}

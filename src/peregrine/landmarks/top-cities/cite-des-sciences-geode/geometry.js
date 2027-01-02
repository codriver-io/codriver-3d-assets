// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, circle } from './cite-des-sciences-geode-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u towards the park (south-east), v towards the south-west end.
const UE = 34.2, UW = -70.4, VN = -138, VS = 116, TOP = 40, EAVE = 34;
const PIERS = [[-143, -136], [-84, -70], [-19, -6], [48, 62], [113.5, 121.6]];
const HOUSES = [[-124, -92], [-58, -26], [72, 104]];
const GEO = { u: 111.5, v: 25, r: 18, y: 17.8, base: 5.3 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'panel', steel: 'panel', concrete: 'granite', white: 'granite', water: 'mirror', steelLo: 'window' } }), { near } = k;
  const box = (mat, u0, u1, v0, v1, y0, y1, skip = 'b') => k.block(mat, [(u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2], [u1 - u0, y1 - y0, v1 - v0], { skip });
  /** Square bar between two points (any direction). */
  const bar = (mat, a, b, t) => {
    const d = [0, 1, 2].map((i) => b[i] - a[i]), L = Math.hypot(...d), e = d.map((x) => x / L);
    const up = Math.abs(e[1]) > .95 ? [1, 0, 0] : [0, 1, 0], x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], unit = (p) => p.map((c) => c / Math.hypot(...p));
    const s = unit(x(e, up)), w = x(s, e), c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [0, 1, 2].map((n) => (s[n] * i + w[n] * j) * t / 2));
    for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4], add = (o, f) => o.map((v, n) => v + f[n]); k.quad(mat, add(a, p), add(b, p), add(b, q), add(a, q), [0, 1, 2].map((n) => p[n] + q[n])); }
  };
  /** Long wall facing +u (s = 1) or -u (s = -1); openings are placed by v. */
  const long = (mat, u, s, v0, v1, y0, y1, list = []) => k.wall(mat, [u, s > 0 ? v0 : v1], [u, s > 0 ? v1 : v0], y0, y1, list.map((o) => ({ ...o, u: s > 0 ? o.v - v0 : v1 - o.v })));
  /** Curtain wall bay between two piers: dark open ground floor, three window bands, panel joints. */
  const facade = (u, s, v0, v1, skipRow, holes = []) => {
    const L = v1 - v0, list = [...holes], add = (n, y0, y1, gap, depth, glass = 'window') => { for (let i = 0; i < n; i++) { const v = v0 + (i + .5) * L / n, w = L / n - gap; if (skipRow?.(v, w, y0, y1)) continue; list.push({ v, w, y0, y1, depth, glass }); } };
    const n = Math.max(1, Math.round(L / (near ? 6.2 : 13)));
    add(n, .4, 7.6, near ? 1 : 2, 1.2, 'glass');
    // The park front is nearly all glass between thin posts; the city front is mostly steel panels.
    if (s > 0) for (const y of [10.4, 18.4, 27.4]) add(n, y, y + 4.4, near ? .4 : 1.4, .35);
    else { add(n, 11, 14.2, near ? 1 : 2.4, .35); add(n, 28.5, 31.6, near ? 1 : 2.4, .35); }
    long(s > 0 ? 'panel' : 'steel', u, s, v0, v1, 0, EAVE, list);
    if (!near) return;
    for (const y of [8.6, 9.8, 15.6, 17.4, 23.6, 25.2, 26.8, 32.6]) if (!(skipRow && y > 9 && y < 19.5)) box('joint', Math.min(u, u + s * .24), Math.max(u, u + s * .24), v0, v1, y, y + .22, s > 0 ? 'bw' : 'be');
    const m = Math.round(L / 3.1); for (let i = 1; i < m; i++) { const v = v0 + i * L / m; for (const [a, b] of [[23.85, 25.15], [32.85, 33.95]]) box('joint', Math.min(u, u + s * .22), Math.max(u, u + s * .22), v - .08, v + .08, a, b, s > 0 ? 'bwt' : 'bet'); }
  };
  k.within({ x: 0, z: 0, r: 52.5 * Math.PI / 180 }, () => {
  // ---- Long sides, bay by bay between the granite piers.
  const spans = [[VN, -84], [-70, -19], [-6, 48], [62, 113.5]];
  for (const [a, b] of spans) facade(UE, 1, a, b);
  for (const [a, b] of spans) facade(UW, -1, a, b, a === -6 ? (v, w, y0) => y0 > 8 || Math.abs(v - 21) < 13 + w / 2 : null, a === -6 ? [{ v: 21, w: 26, y0: 9.3, y1: 19, glass: null, depth: .2, keepDepth: true }, { v: 21, w: 53, y0: 20.4, y1: 23, glass: 'window', depth: .8 }] : []);
  // Main entrance recess on the city side, with its glass wall and deck.
  { const a = 8, b = 34, u1 = UW + 4;
    k.wall('glass', [u1, b], [u1, a], 9.3, 19, []);
    for (const [v, f] of [[a, 1], [b, -1]]) k.quad('concrete', [UW, 9.3, v], [u1, 9.3, v], [u1, 19, v], [UW, 19, v], [0, 0, f]);
    k.quad('concrete', [UW, 19, a], [u1, 19, a], [u1, 19, b], [UW, 19, b], [0, -1, 0]); k.flat('concrete', rect(3.4, b - a, UW + 2.3, (a + b) / 2), 9.3);
    if (near) for (let v = a + 3.25; v < b - 1; v += 3.25) box('joint', u1 - .2, u1, v - .1, v + .1, 9.3, 19, 'bet');
    box('concrete', -85, UW, -2, 45, 8.4, 9.36, ''); for (let v = 1; v <= 43; v += 10.5) for (const u of [-83, -74]) box('concrete', u - .6, u + .6, v - .6, v + .6, 0, 8.4, 'bt');
    if (near) box('steel', -85, -84.8, -2, 45, 10.2, 10.4, ''); if (near) for (let v = -1.9; v <= 45; v += 3.9) box('steel', -84.98, -84.82, v - .06, v + .06, 9.3, 10.2, 'bt'); }
  // ---- Attic set back behind the trusses, roof.
  const AE = 32, AW = -68.6;
  long('window', AE, 1, VN, VS, EAVE, TOP); long('window', AW, -1, VN, VS, EAVE, TOP);
  k.flat('roof', rect(UE - AE, VS - VN, (UE + AE) / 2, (VN + VS) / 2), EAVE); k.flat('roof', rect(AW - UW, VS - VN, (AW + UW) / 2, (VN + VS) / 2), EAVE);
  k.flat('roof', rect(AE - AW, VS - VN, (AE + AW) / 2, (VN + VS) / 2), TOP);
  for (const u of [AW, AE]) box('joint', u - .35, u + .35, VN, VS, TOP, TOP + .7, 'b');
  // ---- Blue trusses along both long sides, from pier to pier.
  for (const [u, wall] of [[36.6, AE], [-72.8, AW]]) {
    const s = Math.sign(u), v0 = -143, v1 = 121.6, t = near ? 1 : 1.3;
    for (const y of [34.5, 39.4]) box('truss', u - t / 2, u + t / 2, v0, v1, y - t / 2, y + t / 2, '');
    const n = near ? 40 : 20, step = (v1 - v0) / n;
    for (let i = 0; i < n; i++) { const a = v0 + i * step; bar('truss', [u, i % 2 ? 39.4 : 34.5, a], [u, i % 2 ? 34.5 : 39.4, a + step], near ? .65 : 1); }
    for (let i = 0; i <= n; i += near ? 4 : 4) { const v = Math.min(v1 - .5, Math.max(v0 + .5, v0 + i * step)); bar('truss', [u, 34.5, v], [u, 39.4, v], near ? .65 : 1); bar('truss', [u, 39.4, v], [wall - s * .2, 39.4, v], .6); if (near) bar('truss', [u, 34.6, v], [wall, 38.6, v], .4); }
  }
  // ---- Granite piers: square towers on the long sides.
  for (const [v0, v1] of PIERS) for (const [a, b, s] of [[UE - .6, 37.6, 1], [-73.6, UW + .6, -1]]) {
    const u = s > 0 ? b : a; box('granite', a, b, v0, v1, 0, EAVE - 1, 'b'); box('concrete', a - .25, b + .25, v0 - .25, v1 + .25, EAVE - 1, EAVE - .6, '');
    if (near) { const face = (mat, p, q, y0, y1) => box(mat, Math.min(u, u + s * .25), Math.max(u, u + s * .25), p, q, y0, y1, s > 0 ? 'w' : 'e');
      face('window', (v0 + v1) / 2 - 1, (v0 + v1) / 2 + 1, 9, 30);
      for (let y = 4; y < EAVE - 1; y += 4) { face('joint', v0 + .1, (v0 + v1) / 2 - 1.2, y, y + .16); face('joint', (v0 + v1) / 2 + 1.2, v1 - .1, y, y + .16); } }
  }
  // ---- End walls: four deep fins each, a low glazed range between them and banded wall above.
  for (const [s, v, out, tip] of [[-1, VN, -143.2, -151], [1, VS, 121.6, 130]]) {
    const wall = (mat, z, u0, u1, y0, y1, list) => k.wall(mat, [s < 0 ? u0 : u1, z], [s < 0 ? u1 : u0, z], y0, y1, list);
    const W = UE - UW, win = (y0, y1, n, gap, d) => bays(n, 1, W - 1, { w: (W - 2) / n - gap, y0, y1, depth: d, glass: 'window' });
    wall('panel', v, UW, UE, 20, TOP, [...win(23, 26.5, near ? 18 : 9, near ? 1.2 : 2.6, .35), ...win(30, 33.5, near ? 18 : 9, near ? 1.2 : 2.6, .35), ...win(35, 39, near ? 24 : 9, near ? .6 : 2, .5)]);
    wall('glass', out, UW, UE, 0, 20, win(.4, 6.6, near ? 16 : 8, near ? 1.4 : 3, .8));
    k.flat('roof', rect(W, Math.abs(out - v), (UW + UE) / 2, (out + v) / 2), 20);
    for (const [u, f] of [[UW, -1], [UE, 1]]) k.quad('panel', [u, 0, v], [u, 0, out], [u, 20, out], [u, 20, v], [f, 0, 0]);
    if (near) for (let i = 0; i <= 30; i++) { const u = UW + 2 + i * (W - 4) / 30; box('joint', u - .09, u + .09, Math.min(out, out + s * .22), Math.max(out, out + s * .22), 7, 19.8, s < 0 ? 'bs' : 'bn'); }
    if (near) for (const y of [11, 15.4, 19.7]) box('joint', UW + 2, UE - 2, Math.min(out, out + s * .46), Math.max(out, out + s * .46), y, y + .25, s < 0 ? 's' : 'n');
    for (const u of [-71, -36.6, -.5, 35.4]) { const a = Math.min(v, tip), b = Math.max(v, tip), mid = v + (tip - v) * .55;
      box('granite', u - 1.6, u + 1.6, Math.min(v, mid), Math.max(v, mid), 0, 32, 'b'); box('granite', u - 1.6, u + 1.6, Math.min(mid, tip), Math.max(mid, tip), 0, 26, 'b'); }
  }
  // ---- Glass greenhouses over the moat, braced back to the hall.
  for (const [v0, v1] of HOUSES) {
    const a = 39.5, b = 47.5, top = 33.6, mid = (v0 + v1) / 2;
    box('concrete', a - .5, b + .5, v0 - .5, v1 + .5, 0, .8, 'b'); box('glass', a, b, v0, v1, .8, top - .6, 'bt'); box('steelHi', a - .2, b + .2, v0 - .2, v1 + .2, top - .6, top, '');
    const t = near ? .24 : .5, nv = near ? 8 : 4, rows = near ? [4.8, 8.8, 12.8, 16.8, 20.8, 24.8, 28.8] : [8.8, 16.8, 24.8];
    for (let i = 0; i <= nv; i++) { const v = v0 + i * (v1 - v0) / nv; box('steelHi', b, b + (near ? .25 : .55), v - t / 2, v + t / 2, .8, top - .6, 'bwt'); }
    for (const y of rows) { box('steelHi', b, b + (near ? .22 : .53), v0, v1, y, y + t, 'w'); for (const [z, f] of [[v0, -1], [v1, 1]]) box('steelHi', a, b, Math.min(z, z + f * (near ? .22 : .55)), Math.max(z, z + f * (near ? .22 : .55)), y, y + t, f < 0 ? 's' : 'n'); }
    for (const [z, f] of [[v0, -1], [v1, 1]]) { for (const u of [a + .2, (a + b) / 2, b - .1]) box('steelHi', u - t / 2, u + t / 2, Math.min(z, z + f * (near ? .24 : .56)), Math.max(z, z + f * (near ? .24 : .56)), .8, top - .6, f < 0 ? 'bts' : 'btn');
      if (near) for (let y = .8; y < 32; y += 8) { bar('steel', [a + .3, y, z + f * .3], [b - .2, y + 8, z + f * .3], .14); bar('steel', [b - .2, y, z + f * .3], [a + .3, y + 8, z + f * .3], .14); } }
    if (near) for (let i = 0; i < nv; i += 2) { const p = v0 + i * (v1 - v0) / nv, q = p + 2 * (v1 - v0) / nv; for (let y = .8; y < 32; y += 16) { bar('steel', [b + .3, y, p], [b + .3, y + 8, (p + q) / 2], .13); bar('steel', [b + .3, y + 8, (p + q) / 2], [b + .3, y, q], .13); bar('steel', [b + .3, y + 16, p], [b + .3, y + 8, (p + q) / 2], .13); bar('steel', [b + .3, y + 8, (p + q) / 2], [b + .3, y + 16, q], .13); } }
    for (const y of [8, 16, 24]) box('joint', UE, a, mid - 5, mid + 5, y, y + .4, 'w');
    for (const v of [v0 + 2, v1 - 2]) bar('truss', [UE, 34, v], [a + 1, top - .1, v], .45);
  }
  // Polished lift drums between the greenhouses.
  for (const v of [-131, -64.5, 67]) { k.lathe('steelHi', 37, v, [[3.8, 0], [3.8, 26], [3.4, 27], [0, 27.4]], near ? 20 : 10); if (near) for (const y of [6, 12, 18, 24]) k.lathe('joint', 37, v, [[4.06, y], [4.06, y + .3]], 20); }
  // ---- Two roof lanterns on their white square platforms, and a little roof plant.
  for (const [v, a, b] of [[8, -8, 23.3], [39, 23.3, 54]]) { box('white', -37, 1, a, b, TOP, TOP + .5, 'b'); const u = -18.5, n = near ? 32 : 16;
    k.lathe('steelHi', u, v, [[8.5, TOP + .5], [8.5, 46.4], [9, 46.7], [9, 47.2], [8.2, 47.2]], n); k.lathe('glass', u, v, [[8.2, 47.2], [5.5, 48.8], [0, 50]], n, { facet: true });
    if (near) { for (let i = 0; i < 32; i++) { const t = i / 32 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); bar('window', [u + c * 8.58, 41.6, v + s * 8.58], [u + c * 8.58, 45.6, v + s * 8.58], .7); } for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2; bar('steelHi', [u + Math.cos(t) * 8.2, 47.3, v + Math.sin(t) * 8.2], [u, 50.05, v], .18); } } }
  for (const [u0, u1, v0, v1, h] of [[-30, -8, -128, -112, 2.6], [-2, 18, -122, -100, 3], [-22, 4, -100, -92, 1.8], [8, 22, -96, -88, 2.2]]) box('steel', u0, u1, v0, v1, TOP, TOP + h);
  if (near) { for (let v = -76; v <= 104; v += 12) for (const u of [-58, -46, 12, 24]) if (!(v > 66 && v < 100 && u < 0)) box('white', u - 1.3, u + 1.3, v - .8, v + .8, TOP, TOP + .5);
    for (const [u, v] of [[-60, 70], [-50, 70], [-30, 70], [-20, 70], [-30, 77], [-20, 77], [-40, 94], [-12, 94]]) k.lathe('steelHi', u, v, [[2.2, TOP], [2.2, TOP + .9], [0, TOP + 1.1]], 12); }
  // ---- Two footbridges across the moat to the Géode's side.
  for (const v of [-9, 57]) { box('concrete', UE, 92, v - 2.6, v + 2.6, 8.7, 9.7, ''); for (let u = 52; u <= 80; u += 14) box('concrete', u - .5, u + .5, v - .5, v + .5, 0, 8.7, 'bt'); box('concrete', 88.5, 93.5, v - 3.2, v + 3.2, 0, 8.7, 'bt');
    for (const f of [-1, 1]) { box('steel', UE, 92, v + f * 2.45 - .08, v + f * 2.45 + .08, 10.7, 10.9, ''); if (near) for (let u = 36; u <= 92; u += 4) box('steel', u - .07, u + .07, v + f * 2.45 - .06, v + f * 2.45 + .06, 9.7, 10.7, 'bt'); } }
  // ---- La Géode: its square base with a water basin, then the sphere of steel triangles.
  const { u: gu, v: gv, r: R, y: cy, base } = GEO;
  box('concrete', 88, 136, -2, 53, 0, base, 'b');
  k.flat('water', rect(42, 49, 112, 25.5), base + (near ? .25 : .6));
  for (const [a, b, c, d] of [[88, 136, -2, -1], [88, 136, 52, 53], [88, 89, -1, 52], [135, 136, -1, 52]]) box('concrete', a, b, c, d, base, base + (near ? .7 : 1.2));
  const f = (1 + Math.sqrt(5)) / 2, V = [[-1, f, 0], [1, f, 0], [-1, -f, 0], [1, -f, 0], [0, -1, f], [0, 1, f], [0, -1, -f], [0, 1, -f], [f, 0, -1], [f, 0, 1], [-f, 0, -1], [-f, 0, 1]];
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const N = near ? 14 : 6, cut = base + .1;
  const at = (A, B, C, i, j) => { const p = [0, 1, 2].map((n) => A[n] + (B[n] - A[n]) * i / N + (C[n] - A[n]) * j / N), l = Math.hypot(...p); return [gu + p[0] / l * R, cy + p[1] / l * R, gv + p[2] / l * R]; };
  const rim = (p) => { if (p[1] >= cut) return p; const h = Math.hypot(p[0] - gu, p[2] - gv) || 1, w = Math.sqrt(R * R - (cut - cy) ** 2); return [gu + (p[0] - gu) / h * w, cut, gv + (p[2] - gv) / h * w]; };
  const tri = (pts) => { if (pts.every((p) => p[1] < cut)) return; const q = pts.map(rim), m = [0, 1, 2].map((n) => (q[0][n] + q[1][n] + q[2][n]) / 3);
    // A mirror shows its surroundings: blue sky, a pale haze, the dark line of trees and roofs, then the basin. One bright glint.
    const n = [(m[0] - gu) / R, (m[1] - cy) / R, (m[2] - gv) / R], az = Math.atan2(n[2], n[0]), wave = .05 * Math.sin(az * 5 + 1) + .035 * Math.sin(az * 11), glint = n[0] * .55 + n[1] * .75 + n[2] * .37;
    const mat = glint > .955 ? 'steelHi' : n[1] > .2 + wave * .5 ? 'mirror' : n[1] > -.06 + wave ? 'steelHi' : n[1] > -.42 ? 'steelLo' : 'mirror';
    k.poly(mat, q, [m[0] - gu, m[1] - cy, m[2] - gv]); };
  for (const [a, b, c] of F) for (let i = 0; i < N; i++) for (let j = 0; j < N - i; j++) { tri([at(V[a], V[b], V[c], i, j), at(V[a], V[b], V[c], i + 1, j), at(V[a], V[b], V[c], i, j + 1)]); if (i + j < N - 1) tri([at(V[a], V[b], V[c], i + 1, j), at(V[a], V[b], V[c], i + 1, j + 1), at(V[a], V[b], V[c], i, j + 1)]); }
  });
  return k.finish();
}

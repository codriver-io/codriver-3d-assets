// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, outward, offset } from './gare-d-annecy-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the front (towards the east), z towards the station square on the south. y = 0 is the square.
const LOW = 4.6, DRUM = 9.6;
/** Upper face of the hall roof along the front, measured every four metres. */
const WAVE = [[-118, 4.6], [-92, 4.6], [-72, 4.7], [-68, 4.85], [-64, 5.3], [-60, 6.1], [-56, 6.7], [-52, 7.2], [-48, 7.7], [-44, 8.05], [-40, 8.33], [-36, 8.55], [-32, 8.7], [-28, 8.78], [-24, 8.75], [-20, 8.65], [-16, 8.47], [-12, 8.22], [-8, 7.9], [-4, 7.5], [0, 7.03]];
const roofAt = (x) => { let i = 1; while (i < WAVE.length - 1 && x > WAVE[i][0]) i++; const [a, p] = WAVE[i - 1], [b, q] = WAVE[i]; return p + (q - p) * Math.min(1, Math.max(0, (x - a) / (b - a))); };
const OVAL = outward([[31.9, 25.1], [30.1, 27.2], [28.3, 29], [24.4, 31], [21, 32.3], [17, 33.1], [14.1, 33.4], [11.5, 33.6], [8.6, 33.6], [5.9, 33.2], [3.9, 32.6], [1.6, 31.3], [-1, 29.9], [-3.7, 27], [-4.6, 23.8], [-4, 21], [-2.3, 18.3], [0, 16], [2.5, 14.1], [5.6, 12.4], [8.2, 11.5], [10.8, 10.6], [14.8, 9.9], [19.4, 9.8], [25, 10.6], [29.2, 11.9], [31.6, 13.9], [33.4, 17.1], [33.9, 19.2], [33.5, 22.3]]);
/** n points at equal distances round a ring. */
const evenly = (ring, n) => { const d = ring.map((p, i) => { const q = ring[(i + 1) % ring.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), all = d.reduce((s, v) => s + v, 0); return Array.from({ length: n }, (_, j) => { let t = all * j / n, i = 0; while (t > d[i]) t -= d[i++]; const p = ring[i], q = ring[(i + 1) % ring.length], f = t / d[i]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; }); };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { soffit: 'roof', column: 'fin', edge: 'frame', metal: 'fin' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  // The station lies along the tracks, 14 degrees off east.
  k.within({ r: -14 * Math.PI / 180 }, () => {
  /** Thin roof between two edges: a list of [x, z, y] on the back edge and on the front edge. */
  const ribbon = (back, front, t = .3, skip = '') => {
    const low = (p) => [p[0], p[2] - t, p[1]], top = (p) => [p[0], p[2], p[1]];
    for (let i = 1; i < back.length; i++) { const [a, b, c, d] = [back[i - 1], back[i], front[i], front[i - 1]], n = (p, q) => { const x = q[0] - p[0], z = q[1] - p[1], l = Math.hypot(x, z); return [z / l, 0, -x / l]; };
      k.quad('roof', top(a), top(b), top(c), top(d), [0, 1, 0]); k.quad('soffit', low(a), low(b), low(c), low(d), [0, -1, 0]);
      if (!skip.includes('b')) k.quad('edge', low(a), low(b), top(b), top(a), n(a, b)); if (!skip.includes('f')) k.quad('edge', low(d), low(c), top(c), top(d), n(c, d)); }
    for (const [i, s] of [[0, -1], [back.length - 1, 1]]) if (!skip.includes(s < 0 ? 'w' : 'e')) k.quad('edge', low(back[i]), low(front[i]), top(front[i]), top(back[i]), [s, 0, 0]);
  };
  const post = (x, z, y0, y1, r = .18) => k.lathe('column', x, z, [[r, y0], [r, y1]], near ? 10 : 4);
  // ---- Hall: a wave of thin white roof over three glazed sides.
  const hall = [-61, ...WAVE.map(([x]) => x).filter((x) => x > -61 && x < -18.4), -18.4]; ribbon(hall.map((x) => [x, 18, roofAt(x)]), hall.map((x) => [x, 33, roofAt(x)]), .3, 'f');
  const strip = [...WAVE.map(([x]) => x), -61].sort((a, b) => a - b), E = [[1.9, 34.4, 6.75, 2.4, 37.6, 6.3], [6.3, 35.4, 6.05, 7, 38.7, 5.65], [10.2, 35.7, 5.6, 9.8, 39, 5.4], [15.2, 35.6, 5.2, 13.6, 39, 5.1], [18.8, 35.1, 4.95, 17.9, 38.4, 4.9], [23.4, 33.4, 4.8, 24.2, 36.5, 4.75], [30.1, 29.8, 4.75, 31.4, 32.9, 4.7], [36.2, 25.6, 4.75, 37.6, 28.6, 4.7], [41.8, 22, 4.75, 42.8, 25.2, 4.7], [46.6, 20.7, 4.75, 47.3, 22.1, 4.7]];
  ribbon([...strip.map((x) => [x, 33, roofAt(x)]), ...E.map((e) => e.slice(0, 3))], [...strip.map((x) => [x, 37.5, roofAt(x) - (x < -66 ? 0 : .5)]), ...E.map((e) => e.slice(3))], .3, '');
  // Glass wall: dark panes in bays of 1.7 m (3.4 m from afar), a few pale green panels at the west end.
  const glazed = (L, top, tint, foot = 0) => { const n = Math.round(L / (near ? 1.75 : 3.5)), w = L / n; for (let i = 0; i < n; i++) { const a = i * w, b = a + w, g = near ? .05 : .16, rows = [[foot, 3.1], [3.1, 5.9], [5.9, 99]]; rows.forEach(([lo, hi], r) => { const ya = Math.min(hi, top(a + g)), yb = Math.min(hi, top(b - g)); if (Math.min(ya, yb) <= lo + .1) return; const cut = near || r === 0 ? 0 : .2; k.quad(tint(i, n, r) ? 'mint' : 'glass', [a + g, lo + cut, 0], [b - g, lo + cut, 0], [b - g, yb, 0], [a + g, ya, 0], [0, 0, -1]); }); }
    for (let i = 0; i <= n; i++) { const a = Math.min(L, i * w); if (near) { const u = Math.min(L - .07, Math.max(.07, a)); slab('frame', u - .07, u + .07, foot, Math.min(top(u - .07), top(u + .07)), .16, 'sbt'); } else { const p = Math.max(0, a - .16), q = Math.min(L, a + .16); k.quad('frame', [p, foot, 0], [q, foot, 0], [q, top(q), 0], [p, top(p), 0], [0, 0, -1]); } }
    for (const y of [3.1, 5.9]) if (near) { for (let i = 0; i < n; i++) if (Math.min(top(i * w), top(i * w + w)) > y + .2) slab('frame', i * w + .07, i * w + w - .07, y - .08, y + .08, .13, 'sew'); } else for (let i = 0; i < n; i++) if (y > 0 && Math.min(top(i * w), top(i * w + w)) > y + .4) k.quad('frame', [i * w + .16, y, 0], [i * w + w - .16, y, 0], [i * w + w - .16, y + .2, 0], [i * w + .16, y + .2, 0], [0, 0, -1]); };
  const under = (x) => roofAt(x) - .43; edge([.2, 34.3], [-56.3, 34.3], (L) => glazed(L, (u) => under(.2 - u), (i, n, r) => (i > n * .86 && r < 2) || (i === Math.round(n * .3) && r === 0)));
  edge([3.1, 32.6], [.2, 34.3], (L) => glazed(L, () => under(0), () => false)); edge([-56.3, 34.3], [-56.3, 18.6], (L) => glazed(L, () => under(-56.3), (i, n, r) => r === 0 && i % 3 === 1)); k.wall('wall', [-56.3, 18.4], [-18.6, 18.4], LOW, 6.5); for (let i = 0; i < hall.length - 1; i++) { const a = Math.max(-56.3, hall[i]), b = Math.min(-18.6, hall[i + 1]); if (b > a) k.quad('wall', [a, 6.5, 18.4], [b, 6.5, 18.4], [b, roofAt(b) - .28, 18.4], [a, roofAt(a) - .28, 18.4], [0, 0, -1]); }
  k.quad('wall', [-18.6, LOW, 18.4], [-18.6, LOW, 33.3], [-18.6, roofAt(-18.6) - .28, 33.3], [-18.6, roofAt(-18.6) - .28, 18.4], [1, 0, 0]); for (let x = -18.6; x < 1; x += 4.9) k.quad('wall', [x, LOW, 33.3], [x + 4.9, LOW, 33.3], [x + 4.9, roofAt(x + 4.9) - .28, 33.3], [x, roofAt(x) - .28, 33.3], [0, 0, -1]); k.quad('wall', [-56.3, 0, 18.4], [-55.6, 0, 18.4], [-55.6, 6.4, 18.4], [-56.3, 6.4, 18.4], [0, 0, -1]);
  for (let x = -54.5; x < 0; x += 9) post(x, 35.9, 0, roofAt(x) - .5); for (let x = -114; x < -60; x += near ? 8.8 : 17.6) post(x, 35.3, 0, roofAt(x) - .28, .2); for (const [x, z, y] of [[7.6, 37.4, 5.6], [15.2, 37.6, 4.85], [23, 35.4, 4.5], [30.6, 31.6, 4.45], [37.6, 27, 4.45], [44.2, 22.6, 4.45]]) post(x, z, 0, y, .22);
  // ---- Rotunda: tinted glass between upright metal fins whose tips fold outwards.
  const n = near ? 68 : 34, O = evenly(OVAL, n), I = offset(O, -.55), out = O.map((p, i) => { const a = O[(i + n - 1) % n], b = O[(i + 1) % n], x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z); return [z / l, -x / l]; });
  O.forEach((a, i) => { const j = (i + 1) % n, b = O[j]; edge(a, b, (L) => { const q = (mat, x0, x1, lo, hi) => k.quad(mat, [x0, lo, 0], [x1, lo, 0], [x1, hi, 0], [x0, hi, 0], [0, 0, -1]); if (near) q('bronze', 0, L, 0, 8.3); else { q('bronze', .5, L - .5, 0, 8.3); q('fin', 0, .5, 0, 8.3); q('fin', L - .5, L, 0, 8.3); } if (near) slab('fin', .25, L - .25, 6.3, 6.45, .13, 'sew'); }); k.quad('metal', [a[0], 8.3, a[1]], [b[0], 8.3, b[1]], [I[j][0], DRUM, I[j][1]], [I[i][0], DRUM, I[i][1]], [out[i][0], .4, out[i][1]]); });
  k.flat('gravel', I, DRUM); O.forEach((p, i) => { const [nx, nz] = out[i], tx = nz, tz = -nx, w = near ? .17 : .4, at = (s, d, y) => [p[0] + tx * s + nx * d, y, p[1] + tz * s + nz * d];
    if (near) { for (const [s, h] of [[-w, -1], [w, 1]]) { k.quad('fin', at(s, 0, 0), at(s, .5, 0), at(s, .5, 8.7), at(s, 0, 8.7), [tx * h, 0, tz * h]); k.quad('metal', at(s, 0, 8.3), at(s, .5, 8.7), at(s, -.1, 10.1), at(s, -.55, 9.6), [tx * h, 0, tz * h]); } k.quad('fin', at(-w, .5, 0), at(w, .5, 0), at(w, .5, 8.7), at(-w, .5, 8.7), [nx, 0, nz]); k.quad('metal', at(-w, .5, 8.7), at(w, .5, 8.7), at(w, -.1, 10.1), at(-w, -.1, 10.1), [nx, .4, nz]); }
    // folded tip, a plate standing off the crown
    const g = near ? .34 : .6, foot = near ? 10.05 : 9.5, back = near ? -.12 : -.35; for (const [e, h] of [[0, 1], [-.12, -1]]) k.quad('metal', at(-g, back + e, foot), at(g, back + e, foot), at(g, .55 + e, 11.4), at(-g, .55 + e, 11.4), [nx * h, -.4 * h, nz * h]); });
  if (near) { k.block('gravel', [8.5, 10.6, 23], [3.6, 2, 3.2]); k.block('gravel', [17, 9.95, 21], [5, .7, 2.6]); k.block('gravel', [24.5, 9.95, 18], [2.6, .7, 4]); }
  // ---- Low service building along the platform.
  const S = outward([[-55.6, 18.3], [-55.6, 12.7], [-19.9, 12.7], [-17, 12.1], [-6.5, 11.1], [2.3, 8.7], [19.7, 5.5], [33.2, 2.6], [43.7, .2], [50, -1.3], [62.3, -4.9], [68.4, -6.6], [69.3, 9.8], [56.2, 18.3], [53.4, 16.5], [46.6, 20.9], [41.8, 22], [33.7, 23.3], [30, 21], [14, 21], [2, 27], [1.2, 33.2], [-18.5, 33.2], [-18.5, 18.3]]);
  S.forEach((a, i) => { const b = S[(i + 1) % S.length], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], inside = mid[0] > -19 && mid[0] < 32 && mid[1] > 14 || (mid[1] > 18 && mid[0] < -18.6 + .2); if (inside) return; edge(a, b, (L) => k.wall('wall', [0, 0], [L, 0], 0, LOW, L > 8 ? bays(Math.max(1, Math.round(L / 5)), .6, L - .6, { w: 3.6, y0: .5, y1: 3.2, depth: .15, side: 'frame', mull: 2, bar: .06 }) : [])); }); k.flat('gravel', S, LOW);
  // ---- Canopy of the first platform.
  const B = [[-214.4, 13], [-114.8, 12.95], [-56, 12.6], [-29.9, 12.6], [-17, 12], [-6.5, 11], [2.3, 8.6], [19.7, 5.4], [33.2, 2.5], [43.7, .1], [50, -1.4], [62.3, -5]], F = [[-214.4, 9.1], [-114.7, 9.6], [-56, 10], [-29.9, 9.7], [-17, 8.6], [-8, 7.7], [.6, 6.6], [18.6, 3.1], [32, .5], [42.6, -1.8], [49.2, -3.6], [61.6, -7]];
  ribbon(F.map(([x, z]) => [x, z, 3.95]), B.map(([x, z]) => [x, z, 3.95]), .25, ''); for (let i = 1; i < 3; i++) { const [a, b] = [B[i - 1], B[i]], m = Math.round((b[0] - a[0]) / (near ? 9 : 27)); for (let j = 0; j < m; j++) { const f = (j + .5) / m; k.block('column', [a[0] + (b[0] - a[0]) * f, 1.86, 11.3], [.22, 3.72, .22], { skip: 'bt' }); } }
  });
  return k.finish();
}

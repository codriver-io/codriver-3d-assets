// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, offset } from './mc2-grenoble-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x towards the east, z towards the south. y = 0 is the park. The prow of the main building points west.
const TOP = 17.5, SOFFIT = 8.2, DECK = 4.2, HANG = -14.7;
const HULL = outward([[-51.8, -.8], [-52.5, 1.8], [-52.5, 4.5], [-51.8, 7.1], [-50.7, 9.5], [-49.5, 11.2], [-47.5, 13.6], [-45.2, 15.8], [-41.8, 17.9], [-38, 19.5], [-34.2, 20.9], [-30.2, 22.1], [-26.2, 22.8], [-22.2, 23.3], [53.6, 21.6], [52.5, -19.5], [HANG, -17.9], [-19.6, -17.6], [-23.8, -17.2], [-27.7, -16.7], [-31.8, -15.6], [-35.9, -14.3], [-39.9, -12.6], [-43.3, -10.5], [-46.5, -8.2], [-49.1, -5.5], [-51, -2.4]]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'black', dark: 'roof', zinc: 'roof', column: 'panel', frame: 'panel' } }), { near } = k;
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
  const line = (mat, x0, x1, y0, y1, by = .12) => k.quad(mat, [x0, y0, -by], [x1, y0, -by], [x1, y1, -by], [x0, y1, -by], [0, 0, -1]);
  /** White stone panels: level joints and staggered upright joints, broken at the windows. */
  const panels = (L, y0, y1, list = [], pitch = 1.55, w = 1.6) => {
    k.wall('panel', [0, 0], [L, 0], y0, y1, list); if (!near) { if (y0 === SOFFIT) for (const y of [10.5, 12.8, 15.1]) line('joint', 0, L, y, y + .16, .2); return; } const rows = Math.max(1, Math.round((y1 - y0) / pitch)), h = (y1 - y0) / rows, hit = (a, b, lo, hi) => list.some((o) => b > o.u - o.w / 2 && a < o.u + o.w / 2 && hi > o.y0 && lo < o.y1);
    for (let r = 1; r < rows; r++) { let spans = [[.02, L - .02]]; const y = y0 + r * h; for (const o of list) if (y > o.y0 - .05 && y < o.y1 + .05) spans = spans.flatMap(([a, b]) => [[a, Math.min(b, o.u - o.w / 2)], [Math.max(a, o.u + o.w / 2), b]]).filter(([a, b]) => b - a > .1); for (const [a, b] of spans) line('joint', a, b, y - .035, y + .035); }
    if (L > 6) for (let r = 0; r < rows; r++) for (let x = w * (r % 2 ? 1 : 1.5); x < L - .3; x += w) { const lo = y0 + r * h + .06, hi = lo + h - .12; if (!hit(x - .1, x + .1, lo, hi)) line('joint', x - .03, x + .03, lo, hi); } else for (let r = 0; r < rows; r++) line('joint', L * (r % 2 ? .5 : .02), L * (r % 2 ? .5 : .02) + .06, y0 + r * h + .06, y0 + (r + 1) * h - .06);
  };
  const strip = (x0, x1, y0, y1, step = 1.6) => ({ u: (x0 + x1) / 2, w: x1 - x0, y0, y1, depth: .5, side: 'frame', mull: near ? Math.max(1, Math.round((x1 - x0) / step) - 1) : 0, bar: .05 });
  const sides = (ring, fn) => ring.forEach((a, i) => edge(a, ring[(i + 1) % ring.length], (L) => fn(L, i, a)));
  /** Dark metal box or drum above the roofs, with upright ribs. */
  const dark = (ring, y0, y1, rib) => sides(ring, (L) => { k.wall('black', [0, 0], [L, 0], y0, y1); if (near) { const n = Math.max(1, Math.round(L / rib)); for (let i = 0; i < n; i++) slab('rib', L * (i + .5) / n - .06, L * (i + .5) / n + .06, y0, y1, .14, 'sbt'); } });
  // ---- Terrace the main building stands on, with long low steps down to the park on the west and the north.
  k.prism('concrete', [[-68, -12], [-50, -12], [-44, -18.6], [HANG, -18.6], [HANG, 23.4], [-22.2, 23.4], [-22.2, 30], [-68, 30]], 0, DECK, { cap: 'paving' });
  { const at = (t) => [[-68 - 9 * t, 30], [-68 - 9 * t, -12 - 10 * t], [-50, -12 - 10 * t], [-44, -18.6 - 6 * t], [HANG, -18.6 - 6 * t]], n = near ? 8 : 1, up = (p, y) => [p[0], y, p[1]]; for (let i = 0; i < n; i++) { const p = at(i / n), q = at((i + 1) / n), y = DECK * (1 - (i + 1) / (n + 1)), yo = near ? y : .05, yi = near ? y : DECK, yb = near ? y - DECK / (n + 1) : 0;
    for (let j = 0; j < 4; j++) { k.quad('planting', up(p[j], yi), up(p[j + 1], yi), up(q[j + 1], yo), up(q[j], yo), [0, 1, 0]); if (near) k.quad('concrete', up(q[j], yb), up(q[j + 1], yb), up(q[j + 1], y), up(q[j], y), j === 0 ? [-1, 0, 0] : [0, 0, -1]); }
    k.quad('concrete', up(p[0], 0), up(q[0], 0), up(q[0], yo), up(p[0], yi), [0, 0, 1]); k.quad('concrete', up(p[4], 0), up(q[4], 0), up(q[4], yo), up(p[4], yi), [1, 0, 0]); } }
  // ---- Main building: a white hull carried on slender columns at its prow.
  sides(HULL, (L, i, a) => {
    const b = HULL[(i + 1) % HULL.length], long = Math.abs(b[0] - a[0]) > 40, end = Math.abs(b[1] - a[1]) > 30;
    if (long && a[1] < 0) { // north side, x runs from HANG
      const at = (x) => x - HANG, w = [[8.7, 9.9], [10.9, 12.1], [13.1, 14.3], [15.2, 16.2]].map(([lo, hi]) => strip(at(-11), at(9), lo, hi, 2)), v = near ? [5, 7.6, 10.2, 12.8, 15.4].flatMap((y) => [strip(at(13), at(15.6), y, y + .5, 9), strip(at(43), at(45.6), y - .8, y - .3, 9)]) : []; panels(L, 0, TOP, [...w, ...v]);
    } else if (long) { const at = (x) => b[0] < a[0] ? a[0] - x : x - a[0], s = (x0, x1, y0, y1, q) => strip(Math.min(at(x0), at(x1)), Math.max(at(x0), at(x1)), y0, y1, q); panels(L, 0, TOP, [s(-7.6, 18.6, 15.1, 16.2, 1.6), s(-7.6, 18.6, 12.2, 14.2, 1.6), s(-7.6, 18.6, 9.7, 11.8, 1.6), s(-21, -13.5, 9.7, 11.8, 1.6), ...(near ? [3, 5.6, 8.2, 10.8, 13.4].flatMap((y) => [s(23, 25.4, y, y + .5, 9), s(42.4, 45, y + .9, y + 1.4, 9)]) : [])]); } else if (end) panels(L, 0, TOP, near ? [3, 5.6, 8.2, 10.8, 13.4].map((y) => strip(L / 2 - 1.3, L / 2 + 1.3, y, y + .5, 9)) : []); else panels(L, SOFFIT, TOP);
  });
  k.flat('roof', HULL, TOP - .25); { const inner = offset(HULL, -.5); k.flat('panel', HULL, TOP, true, [[...inner].reverse()]); inner.forEach((a, i) => { const b = inner[(i + 1) % inner.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); k.quad('panel', [a[0], TOP - .25, a[1]], [b[0], TOP - .25, b[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], [-(b[1] - a[1]) / l, 0, (b[0] - a[0]) / l]); }); }
  const prow = HULL.filter(([x]) => x <= HANG); k.flat('panel', prow, SOFFIT, false); const core = [[HANG, -10], [-34, -7], [-41, 0], [-41, 6], [-34, 13], [-22.2, 17]]; for (let i = 1; i < core.length; i++) edge(core[i], core[i - 1], (L) => { k.quad('glass', [0, DECK, 0], [L, DECK, 0], [L, SOFFIT, 0], [0, SOFFIT, 0], [0, 0, -1]); if (near) for (let j = 0; j <= 4; j++) slab('frame', Math.max(0, L * j / 4 - .06), Math.min(L, L * j / 4 + .06), DECK, SOFFIT, .14); }); k.wall('panel', [HANG, -10], [HANG, -17.9], DECK, SOFFIT); k.wall('panel', [-22.2, 23.3], [-22.2, 17], DECK, SOFFIT);
  const under = offset(prow, -1.3).filter(([x]) => x < HANG - 2); under.forEach(([x, z], i) => { if (i % 2 === 0) k.lathe('column', x, z, [[.36, DECK], [.36, SOFFIT]], near ? 8 : 4); });
  // Drum of the turning theatre, the hall roof beside it and the stage tower, all in dark metal.
  const n = near ? 40 : 20, drum = circle(20.4, n, -25, 3, 0, 16); dark(drum, TOP - .25, 25.2, 1.6); const ringAt = (f, y) => circle(20.4 * f, n, -25, 3, 0, 16 * f).map(([x, z]) => [x, y, z]); let last = ringAt(1, 25.2); for (const [f, y] of [[.7, 26.2], [.35, 26.75]]) { const q = ringAt(f, y); last.forEach((p, i) => { const j = (i + 1) % n; k.quad('zinc', p, last[j], q[j], q[i], [0, 1, 0]); }); last = q; } k.poly('zinc', last, [0, 1, 0]);
  const box = (x0, x1, z0, z1, y0, y1, rib) => { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); dark(r, y0, y1, rib); k.flat('zinc', r, y1); }; box(-6.5, 20.2, -12.4, 15, TOP - .25, 18.9, 2); box(24.5, 40.6, -18.7, 21.3, TOP - .25, 28.4, 1.6); if (near) for (const z of [-11, -3, 5, 13]) for (const x of [28, 36.5]) k.block('panel', [x, 28.65, z], [3, .5, 3.4]);
  // ---- Low annexe on the south with its round stair.
  const S = [[20.8, 22.4], [21.1, 34.8], [-19.5, 35.6], [-19.5, 33.8], [-22, 33.8], [-22.2, 23.4]]; S.slice(0, -1).forEach((a, i) => edge(a, S[i + 1], (L) => panels(L, 0, 9.5, i === 1 ? [strip(9, 19.5, 5.2, 7.2, 1.5), strip(20.8, 31.5, 7.4, 8.4, 1.5), strip(22, 34, 1, 3.2, 1.5)] : i === 0 ? [strip(3, 9, 4, 6, 1.5)] : []))); k.flat('roof', S, 9.5); k.lathe('panel', -7, 27.5, [[3.1, 9.5], [3.1, 10.8]], near ? 20 : 10); k.flat('roof', circle(3.1, near ? 20 : 10, -7, 27.5), 10.8);
  // ---- North building: white boxes over a band of glass and an open ground floor.
  const raised = (ring, y1) => { sides(ring, (L) => { panels(L, 7.4, y1); k.quad('glass', [0, 5, .35], [L, 5, .35], [L, 7.4, .35], [0, 7.4, .35], [0, 0, -1]); if (near) { const m = Math.max(1, Math.round(L / 2.1)); for (let j = 0; j <= m; j++) k.block('frame', [Math.min(L - .4, Math.max(.4, L * j / m)), 6.2, .3], [.09, 2.4, .14], { skip: 'sbt' }); } line('panel', 0, L, 4.6, 5, 0); }); k.flat('panel', ring, 4.6, false); k.flat('panel', ring, 7.4, false); k.flat('roof', ring, y1); k.walls('dark', offset(ring, -3.6), 0, 4.6); for (const [x, z] of offset(ring, -1).flatMap((p, i, q) => { const b = q[(i + 1) % q.length]; return [p, [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2]]; })) k.block('column', [x, 2.3, z], [.55, 4.6, .55], { skip: 'bt' }); };
  raised([[-35.8, -81.6], [-10, -80.8], [-9.7, -63], [-35.2, -63]], 14.9); raised([[-30, -58.6], [-14.4, -58.6], [-14.4, -36.4], [-29.8, -36]], 12.2);
  const LOW = [[-28.4, -63], [-9.7, -63], [-9.5, -66.6], [3.7, -66.9], [3.5, -81], [44, -82], [44.2, -76.7], [45, -39.7], [-14.4, -38.2], [-14.4, -58.6], [-28.4, -58.6]]; sides(LOW, (L, i) => { if (i < 2 || (i > 6 && i < 10)) return; const m = L > 6 ? [1, 5, 8.4].map((y) => strip(.8, L - .8, y, y + 1.9, 2.4)) : L > 4 ? [strip(.5, L - .5, 5.1, 6.9, 1.4), strip(.5, L - .5, 8.6, 10.2, 1.4)] : []; k.wall('panel', [0, 0], [L, 0], 0, 11.6, m); }); k.flat('roof', LOW, 11.6); edge([45, -39.7], [-14.4, -38.2], (L) => panels(L, 0, 11.6, [strip(2, 12, 6, 7.6, 2), strip(20, 46, 9, 10.4, 2), strip(20, 34, 1, 3.4, 2)]));
  const HALL = [[7, -74.6], [46.8, -73.9], [47.4, -47.8], [7, -47]]; sides(HALL, (L, i) => panels(L, i === 1 ? 0 : 11.6, 18.1, i === 1 ? [strip(3, L - 3, 6, 7.6, 2)] : [])); k.flat('roof', HALL, 18.1); const R = rect(9.8, 18.2, -9, -49.2); sides(R, (L) => { panels(L, 11.6, 16); k.quad('glass', [0, 16, 0], [L, 16, 0], [L, 18, 0], [0, 18, 0], [0, 0, -1]); if (near) for (let j = 0; j <= 6; j++) slab('frame', Math.max(0, L * j / 6 - .08), Math.min(L, L * j / 6 + .08), 16, 18, .14); }); k.prism('zinc', rect(10, 18.4, -9, -49.2), 18, 18.3);
  // ---- Two glazed footbridges.
  for (const [x, w, z0, z1] of [[-8, 3.8, -38.4, -18.1], [29.6, 2.5, -39.3, -19]]) { const c = (z0 + z1) / 2, l = z1 - z0; k.block('panel', [x, 4.85, c], [w, .5, l], { skip: 'ns' }); k.block('panel', [x, 7.55, c], [w, .4, l], { skip: 'ns' }); k.block('glass', [x, 6.22, c], [w - .3, 2.25, l], { skip: 'nstb' }); if (near) for (let j = 0; j < 9; j++) for (const s of [-1, 1]) k.block('frame', [x + s * (w / 2 - .1), 6.22, z0 + l * (j + .5) / 9], [.16, 2.25, .12], { skip: 'tb' }); k.block('column', [x, 2.3, c], [.6, 4.6, .6], { skip: 'bt' }); }
  return k.finish();
}

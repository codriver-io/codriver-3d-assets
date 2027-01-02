// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, circle } from './gare-d-aix-les-bains-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x towards the square on the east, z towards the south along the tracks. y = 0 is the square.
const box4 = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'cream', white: 'cream' } }), { near } = k;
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
  const sides = (ring, fn) => ring.forEach((a, i) => edge(a, ring[(i + 1) % ring.length], (L) => fn(L, i)));
  /** Hipped roof with its ridge along z; the eaves stand out by `o`. */
  const hip = (x0, x1, z0, z1, y, h, i0, i1, o = .5) => { const a = x0 - o, b = x1 + o, c = z0 - (i0 ? o : 0), d = z1 + (i1 ? o : 0), m = (x0 + x1) / 2, p = [m, y + h, z0 + i0], q = [m, y + h, z1 - i1]; k.quad('tile', [a, y, c], [a, y, d], q, p, [-1, 1, 0]); k.quad('tile', [b, y, c], [b, y, d], q, p, [1, 1, 0]); if (i0) k.poly('tile', [[a, y, c], [b, y, c], p], [0, 1, -1]); if (i1) k.poly('tile', [[a, y, d], [b, y, d], q], [0, 1, 1]); const r = box4(a, b, c, d); k.flat('trim', r, y - .02, false); if (near) { k.block('trim', [m, y + h + .06, (p[2] + q[2]) / 2], [.4, .2, q[2] - p[2]], { skip: '' }); } };
  const segs = (L, n, y0, y1, w = 1.5, rise = .35) => bays(n, .7, L - .7, { w, y0, y1, arch: rise, depth: .3, side: 'trim', mull: 1, bar: .08 });
  /** Two-storey pavilion: arched ground floor, square windows above, rusticated corners, string course and cornice. */
  const pavilion = (x0, x1, z0, z1, eave, ridge, n, blind = '') => { const ring = box4(x0, x1, z0, z1); sides(ring, (L, i) => {
    const no = blind.includes('nesw'[i]), c = Math.max(1, Math.round(L / n)), low = no ? [] : segs(L, c, .5, 3.6), up = low.map((o) => ({ u: o.u, w: 1.2, y0: 5.6, y1: 7.4, depth: .25, side: 'trim', mull: 1, bar: .07 })); k.wall('cream', [0, 0], [L, 0], 0, eave, [...low, ...up]); slab('trim', 0, L, eave - .4, eave - .02, .35); slab('trim', 0, L, 4.65, 4.95, .16); slab('trim', 0, L, 0, .5, .13);
    if (near) { for (const o of low) { slab('trim', o.u - .22, o.u + .22, 3.5, 4.05, .16); slab('trim', o.u - .85, o.u + .85, 5.3, 5.5, .2); slab('trim', o.u - .78, o.u + .78, 7.45, 7.7, .16); } for (const x of [.35, L - .35]) for (let y = .55; y < eave - .6; y += .56) slab('trim', x - .35, x + .35, y, y + .44, .13); } });
    hip(x0, x1, z0, z1, eave, ridge - eave, Math.min(6.6, (z1 - z0) / 2 - 1), Math.min(6.6, (z1 - z0) / 2 - 1), .7); };
  /** Single-storey wing with a ridge along the tracks; the callback adds or replaces openings on the square side. */
  const wing = (x0, x1, z0, z1, eave, ridge, n, front) => { for (const [a, c, s] of [[[x1, z0], [x1, z1], 1], [[x0, z1], [x0, z0], 0]]) edge(a, c, (L) => { const o = s && front ? front(L) : segs(L, n, .5, 3.7, 2.2, .25); k.wall('cream', [0, 0], [L, 0], 0, eave, o); slab('trim', 0, L, eave - .35, eave - .02, .3); slab('trim', 0, L, 0, .5, .12); if (near) for (const w of o) { k.archivolt('trim', [0, 0], [L, 0], w.u, 3.45, w.w / 2, .28, .12, { steps: 6, rise: .25 }); for (const s of [-1, 1]) slab('trim', w.u + s * (w.w / 2 + .14) - .14, w.u + s * (w.w / 2 + .14) + .14, .5, 3.45, .12, 's'); slab('trim', w.u - w.w / 2, w.u + w.w / 2, 2.55, 2.68, .02 - .1); } if (near && o.length) for (let i = 1; i < n; i += 2) { const x = .7 + (L - 1.4) * i / n; slab('trim', x - .3, x + .3, .5, eave - .35, .13, 's'); } }); hip(x0, x1, z0, z1, eave, ridge - eave, 0, 0); };
  k.within({ r: -4.6 * Math.PI / 180 }, () => {
    wing(8.6, 18.2, -48.4, 15.9, 5.1, 8, 15, (L) => segs(L, 15, .5, 3.7, 2.2, .25).filter((o) => o.u - 48.4 < -28.6 || o.u - 48.4 > -4.6)); wing(8.8, 22.6, 36.6, 61.2, 5.45, 8.25, 6);
    pavilion(8, 21.7, -68, -48.4, 9.1, 11.75, 3.9); pavilion(9.3, 23, 15.9, 36.6, 8.75, 11.35, 4.1); pavilion(9.7, 24.7, 61.2, 82.4, 9.15, 11.75, 4.2, 'e'); pavilion(25.4, 36.6, 64.6, 82.4, 9.1, 11.05, 3.7, 'w'); k.walls('cream', box4(24.7, 25.4, 65, 82), 0, 8.8, () => [], { skip: [1, 3] }); k.flat('steel', box4(24.7, 25.4, 65, 82), 8.8);
    sides(box4(10, 17.6, -76.3, -69.8), (L, i) => { k.wall('cream', [0, 0], [L, 0], 0, 5.3, i === 2 ? [] : segs(L, 2, .5, 3.2, 1.3)); slab('trim', 0, L, 5, 5.3, .2); }); hip(10, 17.6, -76.3, -69.8, 5.3, 2.1, 2.4, 2.4, .4);
    // ---- Glazed front of the hall: dark steel grid, clerestory strip, white fascia with a raised middle, thin canopy.
    const Z0 = -28.2, Z1 = -5, G = 19.2; edge([G, Z0], [G, Z1], (L) => { k.quad('glass', [0, .35, 0], [L, .35, 0], [L, 4.95, 0], [0, 4.95, 0], [0, 0, -1]); slab('dark', 0, L, 0, .35, .12); slab('dark', 0, L, 4, 4.2, .14); const n = near ? 16 : 8; for (let i = 0; i <= n; i++) { const x = .08 + i * (L - .16) / n; slab('dark', x - .06, x + .06, .35, 4.95, .13, 's'); } if (near) for (const y of [1.1, 1.8, 2.5, 3.2]) for (const [a, b] of [[0, L * .3], [L * .42, L * .6], [L * .72, L]]) slab('dark', a, b, y - .03, y + .03, .12, 's'); for (const u of [L * .36, L * .66]) { slab('dark', u - 1.4, u + 1.4, 2.5, 2.75, .2); if (near) for (const s of [-1.35, 0, 1.35]) slab('dark', u + s - .07, u + s + .07, .35, 2.5, .2, 's'); }
      k.block('white', [L / 2, 5.45, -.05], [L, .95, .7], { skip: '' }); slab('white', 0, L, 4.36, 4.96, .2, ''); k.block('white', [L * .52, 6.1, -.05], [L * .72, .38, .7], { skip: 'b' }); });
    k.flat('steel', box4(17.6, G + .1, Z0, Z1), 4.95); for (const z of [Z0, Z1]) k.quad('white', [18.2, 0, z], [G, 0, z], [G, 5, z], [18.2, 5, z], [0, 0, z === Z0 ? -1 : 1]);
    k.prism('steel', box4(G + .02, 22, -30.4, -2.6), 3.98, 4.24, { bottom: true }); k.block('dark', [22.06, 4.12, -16.5], [.14, .42, 28.2], { skip: '' }); const m = near ? 8 : 4; for (let i = 0; i <= m; i++) { const z = -29.8 + i * 26.6 / m; k.block('dark', [21.2, 2, z], [.16, 3.98, .16], { skip: 'bt' }); if (near) k.block('dark', [20.3, 3.86, z], [3, .24, .14], { skip: 't' }); }
    // ---- Station clock standing on the roof above the hall.
    k.block('dark', [17.2, 6.75, -15.2], [.12, 1, .12], { skip: 'b' }); for (const [x, s] of [[17.35, 1], [17.05, -1]]) { const face = circle(.9, near ? 20 : 10, 0, 0); k.poly('dark', face.map(([a, b]) => [x, 7.55 + a, -15.2 + b]), [s, 0, 0]); if (near) { const hand = (t, l) => k.quad('white', [x + s * .11, 7.55 - .04, -15.2], [x + s * .11, 7.55 + .04, -15.2], [x + s * .11, 7.55 + l * Math.cos(t) + .03, -15.2 - s * l * Math.sin(t)], [x + s * .11, 7.55 + l * Math.cos(t) - .03, -15.2 - s * l * Math.sin(t)], [s, 0, 0]); hand(1.05, .46); hand(5.24, .7); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; k.quad('white', [x + s * .11, 7.55 + .7 * Math.cos(t) - .035, -15.2 + .7 * Math.sin(t) - .035], [x + s * .11, 7.55 + .7 * Math.cos(t) + .035, -15.2 + .7 * Math.sin(t) - .035], [x + s * .11, 7.55 + .7 * Math.cos(t) + .035, -15.2 + .7 * Math.sin(t) + .035], [x + s * .11, 7.55 + .7 * Math.cos(t) - .035, -15.2 + .7 * Math.sin(t) + .035], [s, 0, 0]); } } } { const c = circle(.9, near ? 20 : 10, 0, 0); c.forEach((a, i) => { const b = c[(i + 1) % c.length]; k.quad('dark', [17.05, 7.55 + a[0], -15.2 + a[1]], [17.35, 7.55 + a[0], -15.2 + a[1]], [17.35, 7.55 + b[0], -15.2 + b[1]], [17.05, 7.55 + b[0], -15.2 + b[1]], [0, a[0] + b[0], a[1] + b[1]]); }); }
    // ---- Platform roof along the building: flat, on one row of steel posts, boarded underneath.
    const C = box4(2.7, 8, -78, 86); k.prism('steel', C, 4, 4.25); k.flat('timber', C, 4, false); k.block('timber', [2.62, 4.08, 4], [.14, .5, 164], { skip: '' }); const p = near ? 19 : 9; for (let i = 0; i <= p; i++) { const z = -76 + i * 160 / p; k.block('dark', [4.2, 1.9, z], [.26, 4.2, .3], { skip: 'bt' }); if (near) k.block('dark', [5.3, 3.86, z], [5.1, .26, .2], { skip: 't' }); } k.prism('paving', box4(1.6, 8, -78, 86), -.4, .12);
  });
  return k.finish();
}

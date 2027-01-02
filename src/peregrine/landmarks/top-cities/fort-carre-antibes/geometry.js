import { masonry, outward, circle } from './fort-carre-antibes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres, +X east and +Z south, unturned. y = 0 is the ground at the lowest point of the walls, under the east bastion.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'upper' } }), { near } = k;
  // Each corner: x, z of the parapet, then x, z of the foot, then the height of the parapet.
  const P = [
    [20.5, -53, 21.4, -63, 19.6], [21.5, -26, 25.5, -26.5, 19.4], [17, -22.5, 20.5, -23, 19.4], [23.5, -8, 27, -9.5, 19.4], [28, -9, 30, -12.5, 20.1],
    [46, 8, 57.5, 12.5, 20.3], [23, 10.5, 22, 14, 19.8], [20, 8, 19.8, 11, 16.6], [9, 11, 10.5, 13.6, 16.6], [8, 17.5, 11, 18, 19],
    [-12.5, 41, -15, 50, 19.2], [-13.5, 12, -17.2, 11.5, 19], [-9.5, 9, -12.4, 7.6, 19], [-15, -3, -18, -2, 19.2], [-21, -4, -21.5, -.4, 19.2],
    [-38, -22.5, -53, -28.5, 19.4], [-15, -24, -14.6, -28, 19.8], [-12.5, -18.5, -10.5, -22, 19], [3, -24.5, 1, -28, 19.6], [2.5, -35, -1, -36, 19.4],
  ], n = P.length, C = 15.6, D = 16, top = P.map((p) => [p[0], p[1]]), foot = P.map((p) => [p[2], p[3]]);
  const inn = (() => { const t = 1.5, r = top; return r.map((p, i) => { const a = r[(i + n - 1) % n], b = r[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), nu = [u[1] / lu, -u[0] / lu], nv = [v[1] / lv, -v[0] / lv], s = Math.max(.3, 1 + nu[0] * nv[0] + nu[1] * nv[1]); return [p[0] - (nu[0] + nv[0]) * t / s, p[1] - (nu[1] + nv[1]) * t / s]; }); })();
  // Battered scarp, round cordon, upright parapet with arched gun openings, and the walk behind it.
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = top[i], c = top[j], L = Math.hypot(c[0] - a[0], c[1] - a[1]), out = [c[1] - a[1], .3 * L, a[0] - c[0]], ya = P[i][4], yc = P[j][4];
    k.quad('stone', [foot[i][0], 0, foot[i][1]], [foot[j][0], 0, foot[j][1]], [c[0], C, c[1]], [a[0], C, a[1]], out);
    const gun = L > 24 && i !== 19 || i === 5 ? ([4, 5].includes(i) ? [.42, .66] : [.42, .56, .7]).map((t) => ({ u: L * t, w: [4, 5].includes(i) ? 3 : 2.3, y0: C + .8, y1: C + (i === 4 || i === 5 ? 3.3 : 3.05), arch: true, depth: 1.1, glass: 'dark', keepDepth: true })) : [];
    k.wall('upper', a, c, C, ya, gun, { top: [[L, yc], [0, ya]] }); k.wall('upper', inn[j], inn[i], D, yc, [], { top: [[Math.hypot(inn[i][0] - inn[j][0], inn[i][1] - inn[j][1]), ya], [0, yc]] });
    k.quad('trim', [a[0], ya, a[1]], [c[0], yc, c[1]], [inn[j][0], yc, inn[j][1]], [inn[i][0], ya, inn[i][1]], [0, 1, 0]);
    k.face(a, c, () => k.slab('trim', 0, L, C - .3, C + .1, .28));
  }
  k.flat('deck', inn, D, true, [[...outward(circle(14.2, near ? 32 : 16, 4, -5.8))].reverse()]);
  // Raised gun platforms in the west and east bastions.
  k.prism('upper', [[-34.2, -21], [-17, -22], [-17.5, -8.5], [-21.2, -6.6]], D, 18.9, { cap: 'deck' }); k.prism('upper', [[29, -5.5], [41.5, 6.3], [31, 7.3]], D, 17.2, { cap: 'deck' });
  // Horns over the points of the bastions, and the small gabled watch room on the north one.
  for (const [i, h] of [[5, 2.5], [10, 1.5], [15, 1.5]]) { const [x, z] = top[i], q = inn[i]; k.within({ x: (x + q[0]) / 2, z: (z + q[1]) / 2, r: Math.atan2(q[1] - z, q[0] - x) }, () => { const y = P[i][4]; k.block('upper', [.1, y + h / 2 - .2, 0], [1.4, h + .4, 1.3], { skip: 'b' }); k.quad('dark', [.82, y + .1, -.3], [.82, y + .1, .3], [.82, y + 1.2, .3], [.82, y + 1.2, -.3], [1, 0, 0]); k.roof('trim', 1.7, 1.6, y + h, .6, { x: .1, gable: 'upper' }); }); }
  k.within({ x: 19.8, z: -49, r: Math.PI / 2 }, () => { k.block('upper', [0, 20.6, 0], [2.4, 2.4, 2], { skip: 'bt' }); k.roof('tile', 2.8, 2.6, 21.8, .8, { gable: 'upper' }); });
  // Round tower of Saint-Laurent: thick ring with a tiled roof falling to an open round court.
  const s = near ? 32 : 16, X = 4, Z = -5.8; k.lathe('upper', X, Z, [[14.2, D], [14.2, 20.6]], s, { crisp: true }); k.lathe('tile', X, Z, [[14.2, 20.6], [14.5, 20.6], [14.5, 21], [13.8, 21.15]], s, { crisp: true }); k.lathe('tile', X, Z, [[13.8, 21.15], [6.6, 17.8]], s);
  { const r = 6.6; for (let i = 0; i < s; i++) { const t = (i / s) * 2 * Math.PI, u = ((i + 1) / s) * 2 * Math.PI, p = (q, y) => [X + r * Math.cos(q), y, Z + r * Math.sin(q)], m = (t + u) / 2; k.quad('upper', p(t, 12.4), p(u, 12.4), p(u, 17.8), p(t, 17.8), [-Math.cos(m), 0, -Math.sin(m)]); if (near && i % 4 === 0) k.quad('dark', ...[[t, 13], [u, 13], [u, 15], [t, 15]].map(([q, y]) => [X + (r - .12) * Math.cos(q), y, Z + (r - .12) * Math.sin(q)]), [-Math.cos(m), 0, -Math.sin(m)]); } k.flat('deck', outward(circle(r, s, X, Z)), 12.4); }
  k.block('upper', [-8.4, 20.9, -6], [3, 3.4, 3.4]); k.block('trim', [-8.4, 22.7, -6], [3.4, .3, 3.8], { skip: '' });
  // Governor's house on the south bastion.
  k.within({ x: -1, z: 18.6, r: 2.27 }, () => { const w = 12.4, d = 10.2; for (const [a, c] of [[[-w / 2, -d / 2], [w / 2, -d / 2]], [[w / 2, -d / 2], [w / 2, d / 2]], [[w / 2, d / 2], [-w / 2, d / 2]], [[-w / 2, d / 2], [-w / 2, -d / 2]]]) { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('upper', a, c, C, 21.6, [0, 1, 2].map((i) => ({ u: l * (i + 1) / 4, w: 1, y0: 18.6, y1: 20.4, depth: .3, glass: 'dark' }))); } k.roof('tile', w + .8, d + .8, 21.6, 1.7, { hip: 3, eave: true }); });
  k.prism('upper', [[20.6, 3.2], [24.6, 3.4], [24.4, 8.6], [21.3, 8.2]], D, 21.8, { cap: 'trim' });
  // Gate in the south curtain, behind a small three-sided outwork reached by a bridge.
  k.face([20, 8], [9, 11], (L) => { k.slab('upper', L / 2 - 2.6, L / 2 + 2.6, 0, 16.4, 2.2); k.quad('dark', [L / 2 - 1.1, 9.6, -2.32], [L / 2 + 1.1, 9.6, -2.32], [L / 2 + 1.1, 12.6, -2.32], [L / 2 - 1.1, 12.6, -2.32], [0, 0, -1]); k.slab('trim', L / 2 - 1.2, L / 2 + 1.2, 8.9, 9.4, 4.6, 's', 2.2); });
  k.rampart('stone', outward([[21.6, 15], [21.4, 29.5], [11.5, 22.5]]), 0, 9.6, { by: .9, ph: 1.4, t: .8, deck: 'deck', trim: 'trim' });
  k.lathe('trim', -7, 21, [[.09, 18], [.06, 29]], 4);
  return k.finish();
}

import { masonry, rect, bays, circle } from './gare-de-saint-etienne-chateaucreux-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x along the building towards the east, z towards the square, tracks behind. y = 0 is the square.
const BACK = 7.3, FACE = 21.8, EAVE = 6.6, RIDGE = 10, P0 = -11.9, P1 = 14.5, PF = 23, HIGH = 11.1, TOP = 14.1;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { tilework: 'band', base: 'cream' } }), { near } = k;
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
  /** Slanting glazing bar between two points of a front. */
  const bar2 = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), a = -(y1 - y0) / l * .05, b = (x1 - x0) / l * .05; k.quad('red', [x0 - a, y0 - b, .1], [x1 - a, y1 - b, .1], [x1 + a, y1 + b, .1], [x0 + a, y0 + b, .1], [0, 0, -1]); };
  // Iron-framed wall of one storey and a half: stone foot, banded brick below, patterned brick above, red posts between the bays.
  const wing = (L, n, o = {}) => {
    const c = (i) => L * (i + .5) / n, w = Array.from({ length: n }, (_, i) => [{ u: c(i), w: 1.7, y0: 0, y1: 3.1, depth: .3, glass: i % 3 === 1 ? 'red' : 'glass', side: 'red' }, { u: c(i), w: 1.7, y0: 4.35, y1: 5.7, depth: .25, side: 'red' }]).flat();
    k.wall('cream', [0, 0], [L, 0], 0, o.top || EAVE, w); if (!near) { for (let i = 0; i < n; i++) for (const d of [-1, 1]) for (const [y, h] of [[1.2, 1.3], [4.5, 1]]) { const a = c(i) + d * .95, e = c(i) + d * (L / n / 2 - .12); k.quad('band', [Math.min(a, e), y, -.2], [Math.max(a, e), y, -.2], [Math.max(a, e), y + h, -.2], [Math.min(a, e), y + h, -.2], [0, 0, -1]); } for (let i = 0; i <= n; i++) slab('red', Math.max(0, L * i / n - .15), Math.min(L, L * i / n + .15), 0, EAVE, .5); return; }
    for (let i = 0; i < n; i++) { for (const y of [1.05, 1.75, 2.45]) for (const d of [-1, 1]) { const a = c(i) + d * .95, e = c(i) + d * (L / n / 2 - .12); slab('band', Math.min(a, e), Math.max(a, e), y, y + .34, .12); } for (const d of [-1, 1]) { const a = c(i) + d * .95, e = c(i) + d * (L / n / 2 - .12); slab('base', Math.min(a, e), Math.max(a, e), 0, .75, .16); for (const y of [4.45, 5.15]) slab('tilework', Math.min(a, e) + .12, Math.max(a, e) - .12, y, y + .45, .12); slab('red', c(i) + d * .85 - .07, c(i) + d * .85 + .07, 0, 5.8, .14); } k.block('red', [c(i), 5.05, .18], [.1, 1.3, .1], { skip: 'bts' }); slab('red', c(i) - .9, c(i) + .9, 3.1, 3.3, .16); slab('red', c(i) - .9, c(i) + .9, 5.7, 5.85, .16); }
    for (let i = 0; i <= n; i++) slab('red', Math.max(0, L * i / n - .12), Math.min(L, L * i / n + .12), 0, EAVE - .4, .22); slab('red', 0, L, 3.75, 3.95, .2); slab('red', 0, L, EAVE - .5, EAVE - .1, .3);
  };
  k.within({ r: 13.9 * Math.PI / 180 }, () => {
    // ---- Long low wings and the two end pavilions that come forward to the square.
    const W0 = -59, W1 = -46.2, E0 = 48.8, E1 = 61.5, FP = 40.4;
    edge([P0, FACE], [W1, FACE], (L) => wing(L, 9)); edge([E0, FACE], [P1, FACE], (L) => wing(L, 9)); edge([W1, FACE], [W1, FP], (L) => wing(L, 5)); edge([E0, FP], [E0, FACE], (L) => wing(L, 5));
    edge([W1, FP], [W0, FP], (L) => wing(L, 3)); edge([E1, FP], [E0, FP], (L) => wing(L, 3)); edge([W0, FP], [W0, BACK], (L) => wing(L, 8)); edge([E1, BACK], [E1, FP], (L) => wing(L, 8)); edge([W0, BACK], [E1, BACK], (L) => wing(L, near ? 30 : 15));
    k.block('cream', [E1 + 1.35, 2.05, 21.75], [2.7, 4.1, 7.5], { skip: 'bw' }); k.block('lead', [E1 + 1.4, 4.2, 21.75], [2.9, .2, 7.8], { skip: 'w' });
    // Tiled roofs: a long gable with a valley at each hipped end pavilion.
    const e = .75, y0 = EAVE, zm = (BACK + FACE) / 2, zb = BACK - e, zf = FP + e, ze = FACE + e, xw = (W0 + W1) / 2, xe = (E0 + E1) / 2, Y = RIDGE, tri = (hint, ...p) => k.poly('tile', p, hint);
    for (const [xm, out, inn] of [[xw, W0 - e, W1 + e], [xe, E1 + e, E0 - e]]) {
      const h = Math.abs(xm - out), o = Math.sign(out - xm); tri([o, 2, 0], [out, y0, zb], [out, y0, zf], [xm, Y, zf - h], [xm, Y, zm]); tri([0, 2, 1], [out, y0, zf], [inn, y0, zf], [xm, Y, zf - h]); tri([-o, 2, 0], [inn, y0, zf], [inn, y0, ze], [xm, Y, zm], [xm, Y, zf - h]);
    }
    tri([0, 2, -1], [W0 - e, y0, zb], [E1 + e, y0, zb], [xe, Y, zm], [xw, Y, zm]); tri([0, 2, 1], [W1 + e, y0, ze], [P0, y0, ze], [P0, Y, zm], [xw, Y, zm]); tri([0, 2, 1], [P1, y0, ze], [E0 - e, y0, ze], [xe, Y, zm], [P1, Y, zm]);
    for (const [a, b, z, d] of [[W1 + e, P0, FACE + e, 1], [P1, E0 - e, FACE + e, 1], [W0 - e, W1 + e, FP + e, 1], [E0 - e, E1 + e, FP + e, 1], [W0 - e, E1 + e, BACK - e, -1]]) { k.quad('red', [a, y0 - .3, z], [b, y0 - .3, z], [b, y0, z], [a, y0, z], [0, 0, d]); k.quad('red', [a, y0 - .3, z], [b, y0 - .3, z], [b, y0 - .3, z - d * e], [a, y0 - .3, z - d * e], [0, -1, 0]); }
    for (const [x, d, a, b] of [[W0 - e, -1, BACK - e, FP + e], [E1 + e, 1, BACK - e, FP + e], [W1 + e, 1, FACE + e, FP + e], [E0 - e, -1, FACE + e, FP + e]]) { k.quad('red', [x, y0 - .3, a], [x, y0 - .3, b], [x, y0, b], [x, y0, a], [d, 0, 0]); k.quad('red', [x, y0 - .3, a], [x, y0 - .3, b], [x - d * e, y0 - .3, b], [x - d * e, y0 - .3, a], [0, -1, 0]); }
    // ---- Central hall: three great windows in red iron between piers of patterned brick.
    const Z0 = 12.2; for (const [a, c] of [[[P1, Z0], [P1, PF]], [[P0, PF], [P0, Z0]], [[P0, Z0], [P1, Z0]]]) k.wall('cream', a, c, 4, HIGH, []);
    for (const [a, c] of [[[P1, PF - 1.3], [P1, PF]], [[P0, PF], [P0, PF - 1.3]]]) k.wall('cream', a, c, 0, 4, []);
    edge([P1, PF], [P0, PF], (L) => {
      const c = [L / 2 - 8.05, L / 2, L / 2 + 8.05], w = c.flatMap((u) => [{ u, w: 5.75, y0: 4.7, y1: 9.35, depth: .3, side: 'red' }, { u, w: 5.75, y0: 0, y1: 3.9, depth: .3, side: 'red' }]); k.wall('cream', [0, 0], [L, 0], 0, HIGH, w); const posts = c.flatMap((u) => [u - 3, u + 3]).concat([.18, 1.1, L - 1.1, L - .18, L / 2 - 4.05, L / 2 + 4.05]);
      for (const u of posts) slab('red', u - .13, u + .13, 0, HIGH - .5, .32); for (const y of [4.35, 9.45, 10.35]) slab('red', 0, L, y, y + .22, .36); slab('red', 0, L, HIGH - .45, HIGH, .7);
      for (const u of c) { for (const d of [-1, 1]) { k.block('red', [u + d * .98, 4.7, .1], [.18, 9.3, .22], { skip: 'bts' }); if (near) { bar2(u + d * 2.85, 9.15, u + d * .98, 7.8); bar2(u + d * .98, 7.8, u + d * 2.85, 6.1); k.block('red', [u + d * 1.95, 7.05, .16], [1.8, .1, .12], { skip: 'sew' }); k.block('red', [u + d * 1.95, 2.9, .16], [1.8, .1, .12], { skip: 'sew' }); } } if (near) for (const y of [5.6, 8.3]) k.block('red', [u, y, .16], [1.8, .1, .12], { skip: 'sew' }); k.block('red', [u, 2.9, .12], [1.9, .16, .16], { skip: 'sew' }); }
      const piers = [[.32, .96], [1.24, c[0] - 3.14], [c[0] + 3.14, L / 2 - 4.2], [L / 2 - 3.9, L / 2 - 3.14], [L / 2 + 3.14, L / 2 + 3.9], [L / 2 + 4.2, c[2] - 3.14], [c[2] + 3.14, L - 1.24], [L - .96, L - .32]];
      for (const [a, b] of piers) { slab('base', a, b, 0, .9, .22); if (near) { for (const y of [1.35, 2.15, 2.95]) slab('band', a, b, y, y + .4, .14); for (let y = 4.75; y < 9.2; y += .78) slab('tilework', a + .08, b - .08, y, y + .5, .14); } } if (near) for (const { u } of bays(20, .1, L - .1, {})) if (Math.abs(u - L / 2) > 2) slab('tilework', u - .38, u + .38, 9.72, 10.26, .14); if (near) slab('white', L / 2 - 1.95, L / 2 + 1.95, 9.76, 10.24, .5);
      // Zigzag glazed canopy, lifted over each of the three doors.
      const n = [[-.6, 3.6]]; for (const u of c) n.push([u - 3.05, 3.6], [u - 1.35, 5.05], [u + 1.35, 5.05], [u + 3.05, 3.6]); n.push([L + .6, 3.6]); for (let i = 0; i + 1 < n.length; i++) { const [x0, h0] = n[i], [x1, h1] = n[i + 1], z = -3.2, zi = -.36; k.quad('canopy', [x0, h0, z], [x1, h1, z], [x1, h1 + .35, zi], [x0, h0 + .35, zi], [0, 1, 0]); k.quad('lead', [x0, h0 - .06, z], [x1, h1 - .06, z], [x1, h1 + .29, zi], [x0, h0 + .29, zi], [0, -1, 0]); k.quad('red', [x0, h0 - .28, z - .02], [x1, h1 - .28, z - .02], [x1, h1 + .02, z - .02], [x0, h0 + .02, z - .02], [0, 0, -1]); if (near) { const m = Math.max(2, Math.round((x1 - x0) / .75)); for (let j = 0; j <= m; j++) { const t = j / m, x = x0 + (x1 - x0) * t, h = h0 + (h1 - h0) * t; k.quad('red', [x - .05, h + .08, z], [x + .05, h + .08, z], [x + .05, h + .43, zi], [x - .05, h + .43, zi], [0, 1, 0]); } } }
      if (near) for (const [x] of n.slice(1, -1).filter((_, i) => i % 4 === 0 || i % 4 === 3)) k.quad('red', [x, 2.5, -.3], [x, 2.8, -.3], [x, 3.5, -2.6], [x, 3.4, -2.6], [1, 0, 0]);
      // Clock on the edge of the roof.
      k.block('red', [L / 2, 12.6, -.35], [1.85, 2.9, .45], { skip: '' }); k.poly('white', circle(.8, near ? 20 : 10, L / 2, 12.95).map(([u, y]) => [u, y, -.72]), [0, 0, -1]); if (near) { for (let j = 0; j < 12; j++) { const t = j * Math.PI / 6; k.block('dark', [L / 2 + Math.cos(t) * .66, 12.95 + Math.sin(t) * .66, -.85], [.09, .09, .02], { skip: 's' }); } k.block('dark', [L / 2 + .2, 13.05, -.86], [.45, .07, .03], { skip: 's' }); k.block('dark', [L / 2, 13.2, -.86], [.07, .55, .03], { skip: 's' }); for (const d of [-1, 1]) { k.block('red', [L / 2 + d * 1.25, 12.8, -.35], [.12, 1.3, .16], { skip: '' }); k.quad('red', [L / 2 + d * 1.3, 12.2, -.4], [L / 2 + d * 1.3, 12.45, -.4], [L / 2 + d * 2.3, 11.55, -.4], [L / 2 + d * 2.3, 11.3, -.4], [0, 0, -1]); } }
    });
    const cx = (P0 + P1) / 2, cz = (Z0 + PF) / 2; k.roof('tile', P1 - P0 + 1.5, PF - Z0 + 1.5, HIGH + .2, TOP - HIGH - .2, { hip: true, hipW: 6.4, hipE: 6.4, x: cx, z: cz }); k.prism('red', rect(P1 - P0 + 1.5, PF - Z0 + 1.5, cx, cz), HIGH - .15, HIGH + .2, { top: false });
    // ---- Platform side: the canopy against the building and the two island canopies, all on slim posts.
    const canopy = (x0, x1, a, b, ya, ym, yb, zs, n) => { const m = (a + b) / 2; for (const [z0, h0, z1, h1] of [[a, ya, m, ym], [m, ym, b, yb]]) { k.quad('lead', [x0, h0, z0], [x1, h0, z0], [x1, h1, z1], [x0, h1, z1], [0, 1, 0]); k.quad('red', [x0, h0 - .16, z0], [x1, h0 - .16, z0], [x1, h1 - .16, z1], [x0, h1 - .16, z1], [0, -1, 0]); } for (const [z, h, d] of [[a, ya, -1], [b, yb, 1]]) k.quad('red', [x0, h - .45, z], [x1, h - .45, z], [x1, h, z], [x0, h, z], [0, 0, d]); for (const x of [x0, x1]) k.poly('red', [[x, ya - .3, a], [x, ya, a], [x, ym, m], [x, yb, b], [x, yb - .3, b], [x, ym - .3, m]], [Math.sign(x - cx), 0, 0]); for (let i = 0; i < n; i++) for (const z of zs) { const x = x0 + (x1 - x0) * (i + .5) / n; k.block('red', [x, ym / 2 - .08, z], [.24, ym - .16, .24], { skip: 'bt' }); if (near) k.block('red', [x, ym - .3, z], [.16, .2, 2.6], { skip: 't' }); } };
    canopy(W0, E1, 2.6, 7.1, 3.9, 3.75, 4.15, [3.4], near ? 24 : 12); canopy(-60.6, 62.4, -10.9, -5.3, 3.65, 3.45, 3.7, [-8.1], near ? 20 : 10); canopy(-60.4, 62.5, -25, -19.3, 3.65, 3.45, 3.7, [-22.1], near ? 20 : 10);
  });
  return k.finish();
}

// New York Life Building: red sandstone block with arcaded top storeys, clock tower and corner turret.
import { masonry, rect, circle } from './new-york-life-building-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Window rows [sill, head]; the last one ends in round arches. Shared by the square and the street front. */
export const ROWS = [[2.4, 6.6], [8.7, 11.7], [13.9, 16.4], [18.4, 20.8], [21.7, 24.1], [25.9, 27.9], [28.8, 30.7], [31.5, 34.2]];
const BANDS = [[12.9, 13.5, .45], [17.1, 17.6, .3], [24.7, 25.2, .3]], TOP = 35.5;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', door: 'glass' } }), { near } = k;
  const rows = (us, w = 2.1) => ROWS.flatMap(([y0, y1], i) => us.map((u) => ({ u, w, y0, y1, arch: i === 7 ? true : undefined, depth: .4, mull: 1, bar: .06 }))).map((o) => (o.arch ? { ...o, y1: o.y1 + .1 } : o));
  /** Fronts towards the square and rue Saint-Jacques: windows, bands, pilasters round the arcade, quoins, balustrade. */
  function front(a, c, list, piers, y1 = TOP) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    k.wall('base', a, c, 0, 1.9, piers.base, { left: true, depth: .3 }); k.wall('stone', a, c, 1.9, y1, list, { left: true });
    if (near) k.surround('trim', a, c, list.filter((o) => !o.arch && o.y0 > 7), .2, .1, { left: true });
    k.within({ x: a[0], z: a[1], r }, () => {
      const at = (u) => L - u; for (const [y, z, by] of BANDS) k.block('trim', [L / 2, (y + z) / 2, -by / 2], [L, z - y, by], { skip: 's' });
      for (const u of piers.at) { k.block('stone', [at(u), 29.4, -.2], [.9, 8.4, .4], { skip: 'sbt' }); if (near) { k.block('trim', [at(u), 33.2, -.28], [1.15, .5, .56], { skip: 's' }); k.block('trim', [at(u), 15.2, -.2], [.7, 1.3, .4], { skip: 's' }); } }
      if (near) for (const [u0, u1, lo, hi] of piers.quoins) for (let y = lo; y < hi - .3; y += .95) if (!BANDS.some(([p, q]) => y + .5 > p && y < q)) k.block('trim', [at((u0 + u1) / 2), y + .27, -.07], [u1 - u0, .54, .14], { skip: 's' });
    });
  }
  const rail = (a, c, y, n) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, y + 1.25, .2], [L, .28, .5], { skip: '' }); for (let i = 0; i <= n; i++) k.block('trim', [.35 + i * (L - .7) / n, y + .75, .2], [.75, 1.5, .62], { skip: 'b' }); if (near) for (let i = 0; i < n; i++) for (let j = 1; j < 7; j++) k.block('trim', [.35 + (i + j / 7) * (L - .7) / n, y + .58, .2], [.17, 1.12, .17], { skip: 'bt' }); else k.block('stone', [L / 2, y + .55, .2], [L, 1.1, .2], { skip: 'bt' }); }); };
  const cornice = (a, c, y, by = .7) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, y - .25, -by / 2], [L + 2 * by, .5, by], { skip: 's' }); k.block('trim', [L / 2, y - .7, -by * .3], [L + by, .4, by * .6], { skip: 'st' }); }); };

  k.within({ x: -18, z: -14, r: 28 * Math.PI / 180 }, () => {
    const [x0, x1, z0, z1, tx, tz] = [-15.9, 7.9, -19.2, 13.4, -3.6, .8], W = x1 - x0, D = z1 - z0;
    // ---- Square front: three bays and the clock tower with its entrance arch.
    const bays = [2.9, 6.35, 9.8], t = W - 5.75, side = [t - 3.5, t + 3.5], low = ({ u, w }) => ({ u, w, y0: .5, y1: 1.5, depth: .3 });
    const tower = [...ROWS.slice(2, 7).map(([y0, y1]) => ({ u: t, w: 2.3, y0, y1, depth: .4, mull: 1, bar: .06 })), { u: t, w: 2.2, y0: 31.4, y1: 34, arch: true, depth: .4 }, ...ROWS.slice(2, 7).flatMap(([y0, y1]) => side.map((u) => ({ u, w: .95, y0: y0 + .1, y1, depth: .35 })))];
    front([x1, z1], [x0, z1], [...rows(bays), ...tower, { u: t, w: 5.4, y0: 1.95, y1: 11.2, arch: true, depth: 1.6, glass: 'door', keepDepth: true }], { base: [...bays.map((u) => low({ u, w: 2.2 }))], at: [1.15, 4.62, 8.07, 11.6, W - 8, W - 3.5], quoins: [[.05, .9, 2, TOP - 1], [11.95, 12.9, 2, TOP - 1], [W - .95, W - .05, 2, TOP - 1]] });
    if (near) k.archivolt('trim', [x1, z1], [x0, z1], W - t, 11.2 - 2.7, 2.7, .75, .22, { steps: 12 });
    // Steps into the arch.
    k.block('base', [x0 + t, .95, z1 + .5], [5.6, 1.9, 1], { skip: 'nb' });
    // ---- Rue Saint-Jacques: ten bays.
    const ten = Array.from({ length: 10 }, (_, i) => 2.6 + i * (D - 5.2) / 9), step = (D - 5.2) / 9;
    front([x0, z1], [x0, z0], rows(ten, 2), { base: ten.map((u) => low({ u, w: 2 })), at: ten.slice(1).map((u) => u - step / 2), quoins: [[.05, 1.1, 2, TOP - 1], [D - 1.1, D - .05, 2, TOP - 1]] });
    // ---- Plain sides, light well in the east side, rear wall.
    const few = (n, L) => [9, 14, 19, 24, 29].flatMap((y) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: 1.3, y0: y, y1: y + 2, depth: .25 })));
    const wz = -9.2, wx = -1.2; k.wall('brick', [x1, tz], [x1, z1], 0, 44.8); k.wall('brick', [x1, z0], [x1, wz], 0, 38, few(3, wz - z0)); k.wall('brick', [x1, wz], [x1, tz], 0, 31);
    k.wall('brick', [x1, wz], [wx, wz], 31, 38); k.wall('brick', [wx, wz], [wx, tz], 31, 38); k.flat('roof', rect(x1 - wx, tz - wz, (x1 + wx) / 2, (tz + wz) / 2), 31); k.wall('brick', [x0, z0], [x1, z0], 0, TOP, few(6, W)); k.wall('brick', [wx, tz], [x1, tz], 31, 44.8);
    // ---- Cornice, balustrade and the set-back roof storey.
    cornice([tx, z1], [x0, z1], TOP); cornice([x0, z1], [x0, z0], TOP); rail([tx, z1], [x0, z1], TOP, 3); rail([x0, z1], [x0, z0], TOP, 6);
    k.flat('roof', [[x0, z0], [x1, z0], [x1, wz], [wx, wz], [wx, tz], [tx, tz], [tx, z1], [x0, z1]], TOP); const s0 = x0 + 2.4, sz = z1 - 2.6;
    k.wall('brick', [tx, sz], [s0, sz], TOP, 38); k.wall('brick', [s0, sz], [s0, z0], TOP, 38); k.wall('brick', [s0, z0], [x1, z0], TOP, 38); k.flat('roof', [[s0, z0], [x1, z0], [x1, wz], [wx, wz], [wx, tz], [tx, tz], [tx, sz], [s0, sz]], 38.01);
    if (near) for (const [x, z, w, d, h] of [[-8, -15, 5, 4, 2.4], [-1, -16, 4, 3, 2], [-9, -4, 2, 2, 1.2]]) k.block('brick', [x, 38 + h / 2, z], [w, h, d]);

    // ---- Clock tower over the roof: two pairs of small windows, clock rings on the square and the east side, balustrade.
    const T = x1 - tx, Z = z1 - tz, pair = [T / 2 - .9, T / 2 + .9].flatMap((u) => [37.1, 38.8].map((y0) => ({ u, w: .85, y0, y1: y0 + 1.35, depth: .3 })));
    k.wall('stone', [x1, z1], [tx, z1], TOP, 44.8, pair, { left: true }); k.wall('stone', [tx, z1], [tx, tz], TOP, 44.8); k.wall('brick', [tx, tz], [wx, tz], 38, 44.8);
    for (const [a, c] of [[[x1, z1], [tx, z1]], [[tx, z1], [tx, tz]], [[tx, tz], [x1, tz]], [[x1, tz], [x1, z1]]]) { cornice(a, c, 44.8, .55); rail(a, c, 44.8, 2); }
    k.block('trim', [(tx + x1) / 2, TOP + .2, z1 + .22], [T, .5, .44], { skip: 'n' }); k.flat('roof', rect(T, Z, (tx + x1) / 2, (tz + z1) / 2), 44.8);
    const clock = (x, z, r) => k.within({ x, y: 42.2, z, r }, () => {
      const ring = (r0, r1, by, n) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, P = (q, t, d) => [Math.cos(t) * q, Math.sin(t) * q, -d], m = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0]; k.quad('gild', P(r0, a, by), P(r1, a, by), P(r1, b, by), P(r0, b, by), [0, 0, -1]); if (near) k.quad('gild', P(r1, a, 0), P(r1, b, 0), P(r1, b, by), P(r1, a, by), m); } };
      ring(near ? 1.75 : 1.6, 2.15, .18, near ? 24 : 12); if (!near) for (const [x, y] of [[-.85, .55], [.3, 1.4]]) { const l = Math.hypot(x, y), n = [-y / l * .14, x / l * .14]; k.quad('gild', [n[0], n[1], -.17], [x + n[0], y + n[1], -.17], [x - n[0], y - n[1], -.17], [-n[0], -n[1], -.17], [0, 0, -1]); } if (near) { ring(.75, .92, .18, 16); for (let i = 0; i < 12; i++) k.within({}, () => { const t = i / 12 * Math.PI * 2, d = [Math.cos(t), Math.sin(t)], n = [-d[1] * .06, d[0] * .06]; k.quad('gild', [d[0] * .92 + n[0], d[1] * .92 + n[1], -.17], [d[0] * 1.75 + n[0], d[1] * 1.75 + n[1], -.17], [d[0] * 1.75 - n[0], d[1] * 1.75 - n[1], -.17], [d[0] * .92 - n[0], d[1] * .92 - n[1], -.17], [0, 0, -1]); }); }
      for (const [t, l, w] of [[2.4, 1.05, .11], [.75, 1.5, .08]]) { const d = [Math.cos(t), Math.sin(t)], n = [-d[1] * w, d[0] * w]; k.quad('door', [n[0], n[1], -.3], [d[0] * l + n[0] * .4, d[1] * l + n[1] * .4, -.3], [d[0] * l - n[0] * .4, d[1] * l - n[1] * .4, -.3], [-n[0], -n[1], -.3], [0, 0, -1]); }
    });
    clock((tx + x1) / 2, z1, Math.PI); clock(x1, (tz + z1) / 2, Math.PI / 2);
    // Turret corbelled out of the corner beside the balustrade.
    const cx = tx + .2, cz = z1 - .2, n = near ? 12 : 6; k.lathe('stone', cx, cz, [[.15, 38.2], [1.25, 40.2], [1.25, 47.2]], n); k.lathe('trim', cx, cz, [[1.25, 46.9], [1.5, 47.2], [1.5, 47.5], [1.3, 47.5]], n, { crisp: true }); k.lathe('copper', cx, cz, [[1.45, 47.5], [0, SPEC.height]], n);
    if (near) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .3; k.within({ x: cx + Math.cos(a) * 1.27, z: cz + Math.sin(a) * 1.27, r: a + Math.PI / 2 }, () => k.block('glass', [0, 45.9, -.05], [.4, 1.2, .1], { skip: 's' })); }
    // Small green dome on the corner of the street front.
    k.lathe('trim', x0 + .5, z1 - .5, [[1, TOP], [1, TOP + 1.7]], n); k.dome('copper', x0 + .5, z1 - .5, 1.15, TOP + 1.7, .8, n, near ? 4 : 2);
  });
  return k.finish();
}

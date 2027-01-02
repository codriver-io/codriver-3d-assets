import { masonry, classic, outward, offset, rect } from './opera-de-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, CX = -8.3, CZ = -.3, R = 15.9;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', door: 'glass', step: 'stone' } }), { near } = k, q = classic(k);
  const at = (r, t) => [CX + r * Math.cos(t * DEG), CZ + r * Math.sin(t * DEG)], BAYS = [-3, -2, -1, 0, 1, 2, 3].map((i) => 180 + 22.5 * i);
  const angles = [90, 101.25, ...BAYS.flatMap((c) => [c - 7.4, c + 7.4, c + 11.25]), 270], arc = (r) => angles.map((t) => at(r, t));
  // A band that follows the half round, closed along the diameter.
  const round = (mat, r, y0, y1, by, o) => k.band(mat, outward(arc(r)), y0, y1, by, o);
  // Half-round front: two arcades with engaged columns, then the attic carrying ten statues.
  const P = arc(R);
  for (let i = 0; i < P.length - 1; i++) {
    const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), win = BAYS.some((c) => Math.abs(angles[i] - (c - 7.4)) < .01);
    const o = (y0, y1, w) => (win ? [{ u: L / 2, w, y0, y1, arch: true, depth: near ? .45 : .3, glass: 'glass' }] : []);
    k.wall('stone', P[i], P[i + 1], 0, 9, o(1.1, 7.3, 3), { side: 'trim' }); k.wall('stone', P[i], P[i + 1], 9, 17.4, o(9.9, 15.4, 2.9), { side: 'trim' });
    if (win) q.along(P[i], P[i + 1], (l) => {
      k.archivolt('trim', [0, 0], [l, 0], l / 2, 5.8, 1.5, .32, .16); k.archivolt('trim', [0, 0], [l, 0], l / 2, 13.95, 1.45, .32, .16);
      for (const [y0, y1, w, s] of [[1.1, 7.3, 3, 5.8], [9.9, 15.4, 2.9, 13.95]]) { k.block('trim', [l / 2, s, near ? .3 : .16], [w, near ? .22 : .3, .2], { skip: 'sew' }); for (const u of near ? [-.5, .5] : [0]) k.block('trim', [l / 2 + u * w / 2.6, (y0 + s) / 2, near ? .3 : .16], [near ? .13 : .22, s - y0, .16], { skip: 'sbt' }); if (near) for (const y of [y0 + 1.5, y0 + 3]) if (y < s - .4) k.block('trim', [l / 2, y, .34], [w, .09, .1], { skip: 'sew' }); }
    });
  }
  for (const t of [101.25, ...BAYS.map((c) => c + 11.25).slice(0, -1), 258.75]) {
    const [x, z] = at(R + .12, t), [a, b] = at(R + .3, t); k.column('trim', x, z, .52, 1, 7.6, { seg: near ? 8 : 4 }); k.column('trim', x, z, .44, 10.2, 15.6, { seg: near ? 8 : 4 });
    if (near) k.within({ x, z, r: (t + 90) * DEG }, () => { k.block('trim', [0, .75, 0], [1.4, 1.5, 1.4], { skip: 'b' }); k.block('trim', [0, 9.65, 0], [1.2, 1.1, 1.2], { skip: 'b' }); k.block('trim', [0, 18.5, .3], [1.3, 2.2, 1.1], { skip: 'b' }); });
    q.figure(...at(R - .15, t), 19.6, 2, 'trim');
  }
  round('trim', R, .02, 1, .32, { lid: true }); round('trim', R, 7.6, 8.5, .35, { lid: true, under: true }); round('trim', R, 8.5, 8.95, .8, { lid: true, under: true });
  round('trim', R, 15.7, 16.7, .35, { under: true }); round('trim', R, 16.7, 17.4, 1.05, { lid: true, under: true });
  if (near) for (const c of BAYS) { const e = [at(R + .5, c - 8.6), at(R + .5, c + 8.6)]; q.balustrade(e, 9, .85, { posts: 0, pitch: .34 }); }
  const attic = arc(R - .7); for (let i = 0; i < attic.length - 1; i++) k.wall('stone', attic[i], attic[i + 1], 17.4, 19.5); k.band('trim', outward(attic), 19.15, 19.6, .35, { under: true });
  // Two broad steps up from the square.
  for (const [r, y] of [[R + 3, .28], [R + 2.1, .56]]) { const g = outward(arc(r)); k.walls('step', g, 0, y, null, { keep: true }); k.flat('step', g, y); }
  // Copper roofs: a gutter terrace, the upper drum of the auditorium, its half cone and the stage house behind.
  const side = (x1, d) => [...arc(R - .36), [x1, CZ - d], [x1, CZ + d]];
  k.flat('copper', outward([...arc(R - .74), [20.5, CZ - 15.1], [20.5, CZ + 15.1]]), 19.6); k.wall('stone', [20.5, CZ - 15.1], [20.5, CZ + 15.1], 0, 19.5);
  const ts = near ? Array.from({ length: 17 }, (_, i) => 90 + i * 11.25) : Array.from({ length: 9 }, (_, i) => 90 + i * 22.5), up = 10.7, Q = ts.map((t) => at(up, t)); Q.unshift([1.2, CZ + up]); Q.push([1.2, CZ - up]);
  for (let i = 0; i < Q.length - 1; i++) k.wall('stone', Q[i], Q[i + 1], 19.4, 23);
  k.band('trim', outward(Q), 22.6, 23.1, .4, { lid: true, under: true });
  const ring = (r, y) => ts.map((t) => [CX + r * Math.cos(t * DEG), y, CZ + r * Math.sin(t * DEG)]), LV = [[up + .3, 23.1], [7.2, 25.4], [3.4, 27.6], [.01, 28.3]].map(([r, y]) => ring(r, y));
  for (let j = 0; j < 3; j++) for (let i = 0; i < ts.length - 1; i++) { const n = (t) => [Math.cos(t * DEG) * .6, 1, Math.sin(t * DEG) * .6], a = n(ts[i]), b = n(ts[i + 1]), V = [LV[j][i], LV[j][i + 1], LV[j + 1][i + 1], LV[j + 1][i]]; k.smooth('copper', V, [a, b, b, a]); }
  for (const s of [-1, 1]) for (const [[d0, y0], [d1, y1]] of [[[up + .3, 23.1], [7.2, 25.4]], [[7.2, 25.4], [3.4, 27.6]], [[3.4, 27.6], [0, 28.3]]]) k.quad('copper', [CX, y0, CZ + s * d0], [1.2, y0, CZ + s * d0], [1.2, y1, CZ + s * d1], [CX, y1, CZ + s * d1], [0, 1, s * .5]);
  k.block('trim', [CX, 28.4, CZ], [1.1, .6, 1.1], { skip: 'b' });
  const S = rect(21, 21.4, 11.7, CZ); k.walls('stone', S, 19.4, 26); k.band('trim', S, 25.6, 26.1, .35, { lid: true, under: true });
  for (const s of [-1, 1]) k.quad('copper', [1, 26.1, CZ + s * 10.9], [22.4, 26.1, CZ + s * 10.9], [22.4, 30.9, CZ], [1, 30.9, CZ], [0, 1, s * .4]);
  for (const [x, d] of [[1.2, -1], [22.2, 1]]) k.poly('stone', [[x, 26, CZ - 10.7], [x, 26, CZ + 10.7], [x, 30.8, CZ]], [d, 0, 0]);
  if (near) for (const x of [6, 11, 16]) for (const s of [-1, 1]) k.block('trim', [x, 28.6, CZ + s * 5.4], [1.6, .8, 1.4], { skip: 'b' });

  // Wings either side of the rotunda: arcades, two square-windowed floors, a balcony and an attic floor below slates.
  const EAVE = 18.6, rows = [{ y0: 9.4, y1: 11.4, w: 1.35, dress: 'full', mull: 1 }, { y0: 12.9, y1: 14.9, w: 1.35, dress: 'full', mull: 1 }, { y0: 16.7, y1: 18, w: 1.3, dress: 'head', mull: 1 }];
  const face = (a, c, n, o = {}) => {
    q.front(a, c, 0, 8, { n, e: 1, rows: [{ y0: .1, y1: 5.9, w: 3.1, arch: true, depth: near ? 1.1 : .4, glass: 'shade', dress: 'full' }], belts: [[7.7, .5, .22, true]] }); q.front(a, c, 8, EAVE, { n, e: 1, rows, mat: 'plaster', quoins: o.quoins, belts: [[8.6, .22, .14], [15.8, .5, .7, true], [EAVE - .15, .35, .5, true]] });
    if (near) { q.along(a, c, (L) => { k.block('rail', [L / 2, 17, -.72], [L, .07, .07], { skip: 'ew' }); for (let i = 0, m = Math.round(L / .9); i <= m; i++) k.block('rail', [i * L / m, 16.5, -.72], [.06, 1, .06], { skip: 'bt' }); }); }
  };
  for (const s of [-1, 1]) {
    const zi = CZ + s * 16, zo = s < 0 ? -38 : 37.8, ends = (x) => (s < 0 ? [[x, zi], [x, zo]] : [[x, zo], [x, zi]]);
    face(...ends(-8.5), 5, { quoins: true }); if (s < 0) face([-8.5, zo], [23.6, zo], 7, { quoins: true }); else face([23.4, zo], [-8.5, zo], 7, { quoins: true });
    k.wall('plaster', ...(s < 0 ? [[23.6, zo], [23.6, zi]] : [[23.4, zi], [23.4, zo]]), 0, EAVE);
    // Slate roof on a U round a small court that opens on the theatre's side.
    const zc = s < 0 ? -23.2 : 24, U = outward([[-8.9, zo + s * .4], [23.9, zo + s * .4], [23.9, zi], [14.2, zi], [14.2, zc], [5.4, zc], [5.4, zi], [-8.9, zi]]), T = offset(U, -4.2);
    k.loft('slate', U, EAVE, T, 23.6); k.flat('lead', T, 23.6); k.flat('lead', outward([[5.4, zc], [14.2, zc], [14.2, zi], [5.4, zi]]), 11); k.wall('plaster', ...(s < 0 ? [[14.2, zc], [5.4, zc]] : [[5.4, zc], [14.2, zc]]), 11, EAVE); k.wall('plaster', [5.4, Math.min(zc, zi)], [5.4, Math.max(zc, zi)], 11, EAVE); k.wall('plaster', [14.2, Math.max(zc, zi)], [14.2, Math.min(zc, zi)], 11, EAVE);
    q.along(...ends(-8.5), (L) => { for (let i = 0; i < 4; i++) q.dormer(L * (i + 1) / 5, EAVE + .4, -.1, 1.25, 1.6, 2.4, { style: 'tri', g: .6, open: .6 }); });
    q.along(...(s < 0 ? [[-8.5, zo], [23.6, zo]] : [[23.4, zo], [-8.5, zo]]), (L) => { for (let i = 0; i < 6; i++) q.dormer(L * (i + 1) / 7, EAVE + .4, -.1, 1.25, 1.6, 2.4, { style: 'tri', g: .6, open: .6 }); });
    for (const [x, z, a, b] of [[-2.6, zi + s * 5.8, 1.1, 2.6], [-2.6, zo - s * 6, 1.1, 2.6], [7, zo - s * 5, 2.6, 1.1], [16, zo - s * 5, 2.6, 1.1]]) q.chimney(x, z, a, b, 21, 26.3, 'plaster');
  }
  return k.finish();
}

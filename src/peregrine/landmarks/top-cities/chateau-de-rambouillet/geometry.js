import { masonry, classic, circle, offset, outward } from './chateau-de-rambouillet-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { step: 'trim', plaster: 'stone', void: 'glass' } }), { near } = k, q = classic(k);
  // Outline of the two ranges, clockwise from the north end of the west wing; the third side of the old courtyard is gone.
  const EAVE = 12.4, R = outward([[-27.2, -26.6], [-7.6, -26.6], [-3.2, 0], [24.4, -2.6], [24.9, 1.2], [9, 23.6], [3.6, 23.1], [-18.6, 7.9], [-20.4, 3.8]]);
  const low = { y0: .9, y1: 2.9, w: 1.3, dress: 'head' }, first = { y0: 4.5, y1: 8, w: 1.5, dress: 'full', mull: 1 }, second = { y0: 9, y1: 11.3, w: 1.4, dress: 'full' };
  const brick = { ...first, y1: 7.9, arch: .35 }, belts = [[3.9, .4, .3, true], 8.55];
  const side = (i, n, o = {}) => q.front(R[i], R[(i + 1) % R.length], 0, EAVE, { n, rows: [low, first, second], belts, ...o });
  side(0, 3); // Court fronts: tall plain windows below, brick-headed arches breaking up under the eaves above.
  const court = [{ y0: .9, y1: 4.5, w: 1.5, dress: 0, mull: 1 }, { y0: 7, y1: 11.3, w: 1.7, arch: true, dress: 'full', mull: 1 }]; side(1, 7, { rows: court, dressMat: 'brick', dw: .42 });
  side(2, 7, { mat: 'plaster', rows: [{ y0: .1, only: [3], y1: 3.8, w: 2.4, arch: true, depth: .6, glass: 'void' }, { ...court[0], skip: [3] }, court[1]], dressMat: 'brick', dw: .42 });
  side(4, 7, { mat: 'plaster', rows: [low, { ...first, y0: 4.2, y1: 8.4 }, second] });
  // South-west front towards the gardens: three arched French windows on a balcony in the middle.
  side(6, 9, { rows: [low, { ...first, skip: [3, 4, 5] }, { ...first, only: [3, 4, 5], y0: 4, y1: 8.4, w: 2, arch: true }, { ...second, w: 1.2 }] });
  side(8, 8, { rows: [{ ...low, w: 1.6, y1: 3.2, arch: .4 }, brick, { ...second, arch: .3 }], dressMat: 'brick', dw: .35 });
  for (const i of [3, 5, 7]) side(i, 0);
  k.band('trim', R, EAVE - .5, EAVE, .45);
  // Slate slopes all round, then a nearly flat lead top.
  const E = offset(R, .45), T = offset(R, -3.3), U = offset(R, -5.4); k.flat('trim', E, EAVE - .02, true, [[...T].reverse()]);
  k.loft('slate', E, EAVE, T, 18.2); if (near) k.band('lead', T, 18, 18.35, .14); k.loft('lead', T, 18.2, U, 19.1); k.flat('lead', U, 19.1);
  const dormers = (i, n, o = {}) => q.along(R[i], R[(i + 1) % R.length], (L) => { for (let j = 0; j < n; j++) { if (o.skip?.includes(j)) continue; q.dormer(1.6 + (j + .5) * (L - 3.2) / n, EAVE + .5, .25, 1.8, 2.3, 1.5, { style: 'arc', mat: o.mat, ...o }); } });
  dormers(1, 6); dormers(2, 6); dormers(4, 7, { mat: 'brick' }); dormers(6, 7); dormers(8, 7, { mat: 'brick' });
  for (const [x, z, w, d, t] of [[-15, -12, 1.4, 2.6, 21.6], [-12.4, -2, 1.4, 2.6, 21.6], [-17.6, -4, 1.3, 2.4, 21], [-8, 8.6, 2.4, 1.3, 21.8], [2, 6, 2.6, 1.3, 21.6], [11.6, 4.4, 2.6, 1.3, 21.4], [10.4, 15.6, 1.5, 2.6, 23], [8.6, 19, 1.2, 1.9, 22.4], [17, 6.6, 1.3, 2.2, 21.4]]) q.chimney(x, z, w, d, 17.6, t);

  // Three slender garden towers under cones, white on the south-east side.
  const tower = (x, z, r, top, tip, mat) => { q.round(x, z, r, 0, top, { n: 16, far: 9, every: 4, mat, rows: [{ y0: 5, y1: 7.6, w: 1.1, dress: 0 }, { y0: 9.4, y1: 11.4, w: 1 }], belts: [[4.1, .4, .3], [8.7, .25, .12]], cornice: .6, ov: .4, cone: tip - top }); k.lathe('lead', x, z, [[.34, tip - .7], [.16, tip + .1], [.42, tip + .5], [.1, tip + .9], [.05, tip + 2.2], [0, tip + 2.3]], near ? 6 : 4); };
  tower(6.4, 23.8, 3.3, 14.6, 23.6, 'plaster'); tower(-21.2, 7.9, 3.4, 13.4, 21.2, 'stone'); tower(25.7, -1.2, 2.8, 13.4, 20.8, 'plaster'); q.chimney(8, 21.6, 1.3, 1.6, 14, 23.4);

  // Tower of Francis I: rough grey stone, corbelled parapet with merlons, a small stair turret above it.
  k.within({ x: -13.3, z: -24 }, () => {
    const r = 6.6, n = near ? 24 : 12, O = outward(circle(r, n)), P = outward(circle(r + .7, n));
    k.walls('rubble', O, 0, 17.6, (i, L) => (i % (near ? 4 : 3) === 0 ? [{ y0: 1.4, y1: 3.4, w: 1.1 }, { y0: 5, y1: 8, w: 1.3 }, { y0: 9.6, y1: 12.2, w: 1.3 }, { y0: 13.6, y1: 15.4, w: 1.1 }].map((o) => ({ ...o, u: L / 2, depth: .4, side: 'trim' })) : []), {});
    k.loft('rubble', O, 17, P, 18); k.walls('rubble', P, 18, 19.4); k.flat('lead', O, 18.6); const I = offset(P, -.6); k.walls('rubble', [...I].reverse(), 18.6, 19.4, null, { keep: true }); k.flat('rubble', P, 19.4, true, [[...I].reverse()]);
    if (near) for (let i = 0; i < n; i++) k.within({ r: (i / n) * Math.PI * 2 }, () => k.block('rubble', [r + .22, 17.3, 0], [.5, .9, .5], { skip: 'wt' }));
    const c = near ? 20 : 12; for (let i = 0; i < c; i++) k.within({ r: ((i + .5) / c) * Math.PI * 2 }, () => k.block('rubble', [r + .4, 19.95, 0], [.6, 1.1, near ? 1.15 : 1.9]));
    k.within({ x: 4.6, z: 2.6 }, () => { q.round(0, 0, 1.7, 17, 21.6, { n: 10, far: 6, mat: 'rubble', cornice: .4, ov: .25, dome: 1.5 }); k.lathe('lead', 0, 0, [[.1, 23], [.07, 27.4], [0, 27.5]], 4); });
  });
  // Balcony round the garden fronts.
  if (near) for (const [i, d] of [[4, 1.1], [6, 1.1], [8, 1.1]]) q.along(R[i], R[(i + 1) % R.length], (L) => { k.block('trim', [L / 2, 4.2, -d / 2], [L - 5, .2, d], { skip: 's' }); q.balustrade([[2.6, -d + .15], [L - 2.6, -d + .15]], 4.3, 1, { mat: 'lead', open: true, posts: 0, pitch: 1 }); });
  return k.finish();
}

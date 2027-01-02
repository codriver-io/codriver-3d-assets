import { masonry, classic, rect, offset } from './parlement-de-bretagne-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, G = 6.6, WALL = 15.2, TOP = 16.8;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', door: 'void' } }), { near } = k, q = classic(k);
  const base = { y0: 1.6, y1: 5.2, w: 1.9, arch: .4, dress: 'head', mull: 2 }, tall = { y0: 7.8, y1: 12.6, w: 2.3, arch: true, dress: 'full', mull: 2 }, square = { y0: 8, y1: 12, w: 2.1, dress: 'full', hood: 'tri', mull: 2 };
  // Brown granite below, white tufa above; a Doric order and a pierced parapet before the slates.
  const front = (a, c, n, up, o = {}) => {
    q.front(a, c, 0, G, { n, e: o.e ?? .8, rows: [{ ...base, skip: o.lowSkip }], mat: 'granite', dressMat: 'granite', add: o.lowAdd, belts: [[.45, .9, .12], [G - .2, .4, .22, true]] });
    q.front(a, c, G, WALL, { n, e: o.e ?? .8, rows: [up], add: o.add, belts: [[7.4, .25, .16], [13.4, .25, .18], [WALL - .3, .6, .55, true]], pil: { w: .7, by: .28, y0: 7.4, y1: 13.4, ...o.pil }, more: o.more });
    if (o.plain) return;
    q.along(a, c, (L) => { k.block('stone', [L / 2, (WALL + TOP) / 2, .1], [L, TOP - WALL, .5], { skip: 'b' }); k.block('trim', [L / 2, TOP, .1], [L + .3, .2, .7]); if (near) { const P = (L - 1.6) / n; for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) k.block('shade', [.8 + (i + .5) * P + (j - 3) * .36, WALL + .8, -.17], [.17, .8, .04], { skip: 's' }); } });
  };
  const crest = (a, c, y) => { q.along(a, c, (L) => { k.block('lead', [L / 2, y + .1, 0], [L, .35, .5], { skip: 'b' }); if (near) { for (let u = .4, n = Math.round(L / 1.3), i = 0; i < n; i++) k.spire('lead', rect(.34, .2, u + i * (L - .8) / (n - 1), 0), y + .25, y + .95); } }); };
  k.within({ r: .6 * DEG }, () => {
    const S = 22.4, P = 30.6, W = -32, E = 31.4, N = -31.7;
    // Seven arched bays between two pavilions, the middle one carrying the sundial attic.
    const L = 35.8, mid = -.7, u0 = L / 2;
    front([17.3, S], [-18.5, S], 7, { ...tall, skip: [3] }, { lowSkip: [3], lowAdd: [{ u: u0, w: 2.7, y0: .6, y1: 5.4, arch: true, depth: .7, glass: 'door', dress: 'full' }], add: [{ ...tall, u: u0, y0: 7.2 }], e: .6 });
    q.along([17.3, S], [-18.5, S], () => {
      for (const s of [-1, 1]) { k.block('granite', [u0 + s * 3.1, G / 2, -.6], [2.6, G, 1.2], { skip: 'sb' }); k.block('trim', [u0 + s * 3.1, 3, -1.24], [1.7, 3.8, .1], { skip: 's' }); for (const d of near ? [2.4, 3.6] : [3]) k.column('trim', u0 + s * d, -.75, near ? .4 : .8, G + .3, 13.4); }
      k.block('trim', [u0, G + .1, -.75], [8.8, .4, 1.5], { skip: 's' }); k.block('trim', [u0, 14.3, -.7], [8.8, 1.8, 1.4], { skip: 's' });
      k.block('stone', [u0, 17.6, .2], [8, 4.8, 1.8]); if (near) for (const s of [-1, 1]) for (const d of [2.4, 3.6]) k.block('trim', [u0 + s * d, 17.4, -.8], [.6, 4.2, .2], { skip: 's' });
      k.block('trim', [u0, 20, .1], [8.8, .4, 2.3], { skip: '' }); q.hood('arc', u0, 19.95, 8.8, 1); k.block('trim', [u0, 17.5, -.82], [3.4, 3.2, .25], { skip: 's' }); if (near) { k.block('void', [u0, 17.8, -1], [.1, 1.3, .1], { skip: 's' }); k.boss('gold', u0, 21, -1, .7, .6, .25); }
    });
    // Pavilions, then the long side ranges, the rear range and the court.
    for (const [x0, x1] of [[W, -18.5], [17.3, E]]) { front([x1, P], [x0, P], 2, square, { pil: { w: .8, by: .3 } }); front(...(x0 === W ? [[x1, S], [x1, P]] : [[x0, P], [x0, S]]), 1, square, {}); }
    front([W, P], [W, N], 12, { ...square, hood: undefined }, { pil: { w: .7 } }); front([E, N], [E, P], 12, { ...square, hood: undefined }, { pil: { w: .7 } }); front([W, N], [E, N], 11, { ...square, hood: undefined }, { pil: { w: .7 } });
    const C = [[-13.4, -16.4], [12.5, -16.4], [12.5, 2.7], [-13.4, 2.7]], court = { ...tall, w: 2, dress: undefined, mull: 1 };
    front(C[1], C[0], 5, court, { plain: true }); front(C[2], C[1], 4, court, { plain: true }); front(C[3], C[2], 5, court, { plain: true }); front(C[0], C[3], 4, court, { plain: true });
    k.flat('step', [...C].reverse(), .12);
    // Court gallery terrace, then slates: the front range is slightly lower than its flanks.
    k.flat('lead', rect(26.4, 6.6, -.45, 6), WALL + .4); k.wall('stone', [-13.4, 9.2], [12.5, 9.2], WALL, 17);
    const slope = (x, z, r, l, d, y, h, o) => k.within({ x, z, r }, () => k.roof('slate', l, d, y, h, o));
    slope(-.6, 15.2, 0, 44, 13, 16.6, 7.9, {}); crest([-19, 15.2], [18, 15.2], 24.4);
    slope(-22.6, -6, Math.PI / 2, 42.4, 18.4, 16.5, 9.6, { hip: 0 }); slope(21.9, -6, Math.PI / 2, 42.4, 18.4, 16.5, 9.6, { hip: 0 }); slope(-.4, -24.2, 0, 50, 14.6, 16.6, 7.6, {});
    if (near) { crest([-22.6, 14], [-22.6, -19], 26); crest([21.9, -19], [21.9, 14], 26); }
    for (const [x0, x1] of [[W, -18.5], [17.3, E]]) {
      k.within({ x: (x0 + x1) / 2, z: 19.8 }, () => { const R = rect(x1 - x0 - .9, 21), T = offset(R, -4.5); k.loft('slate', R, 16.5, T, 26.6); k.flat('lead', T, 26.6); T.forEach((p, i) => crest(p, T[(i + 1) % 4], 26.6)); for (const [x, z] of T.filter((p) => p[1] > 0)) { k.block('lead', [x, 27.4, z], [.7, 1.6, .7]); q.figure(x, z, 28.2, 2.6, 'gold'); if (near) { k.block('gold', [x, 30.1, z], [1.5, .22, .22], { skip: '' }); } } });
      k.within({ x: x0 === W ? -24.4 : 23.6, z: -25 }, () => { const R = rect(14.4, 13.4), T = offset(R, -4.4); k.loft('slate', R, 16.6, T, 29.8); k.flat('lead', T, 29.8); if (near) k.band('lead', T, 29.6, 30, .15); });
    }
    if (near) for (const x of [-22.6, 21.9]) for (const z of [-12, 4]) q.chimney(x + (x < 0 ? -3.4 : 3.4), z, 1.3, 2.6, 21, 27.4, 'granite');
    // Front terrace and its flight of steps.
    k.prism('granite', rect(35.6, 8.6, -.6, 26.7), 0, .6, { cap: 'step' }); k.within({ x: -.6, z: 31, r: Math.PI }, () => q.steps(0, 0, 33, .6, 3.6, near ? 4 : 2, 'step'));
    for (const x of [-13.5, 12.3]) k.block('granite', [x, .75, 32], [1.5, 1.5, 2.2]);
    for (const [a, c] of [[[-19.6, 33.6], [-32, 33.6]], [[31.4, 33.6], [18.4, 33.6]]]) { q.balustrade([a, c], .05, 1.1, { open: true, posts: 4, mat: 'granite' }); }
  });
  return k.finish();
}

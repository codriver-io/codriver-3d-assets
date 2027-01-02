import { masonry, classic, rect, circle, offset, outward } from './chateau-de-chantilly-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { void: 'glass', step: 'trim', base: 'stone', door: 'glass' } }), { near } = k, q = classic(k, { chim: 'trim' });
  const COURT = 6.2, MAIN = { y0: 7.4, y1: 11, w: 1.6, dress: 'full', mull: 1 }, UP = { y0: 12.3, y1: 15, w: 1.6, dress: 'full', mull: 1 }, LOW = { y0: 2.6, y1: 4.8, w: 1.1, arch: true };
  const foot = (o) => q.wing({ ...o, h: 1.8, y0: 0, rows: [], mat: 'base', cornice: [.3, .35], roof: undefined, dor: undefined, chim: undefined, f: undefined, belts: [], pil: undefined, L: o.L + .5, D: o.D + .5, skip: '' });
  const range = (o) => { foot(o); q.wing({ y0: 1.8, belts: [[5.9, .4, .3, true], 11.7], cornice: [.9, .55], ...o }); };
  /** Round water tower: banded foot, windows between pilasters, dome and little lantern. */
  const tower = (x, z, r, H, dome, o = {}) => k.within({ x, z }, () => {
    k.lathe('base', 0, 0, [[r + 1.1, 0], [r + .55, 3.4], [r + .3, 5.6]], near ? 16 : 10); if (near) for (const y of [1, 2.2, 3.4, 4.6]) k.band('trim', circle(r + .95 - y * .13, 16), y, y + .45, .16);
    q.round(0, 0, r, 5.4, H, { n: 16, far: 10, every: 4, first: 1, rows: [{ ...MAIN, w: 1.4 }, ...(H > 16 ? [{ ...UP, w: 1.4 }] : [])], belts: [[6.2, .5, .35], [11.8, .4, .25]], cornice: 1, ov: .6 });
    if (near) for (let i = 0; i < 16; i += 2) { const t = (i + .5) * Math.PI / 8 - Math.PI / 16; k.within({ x: Math.cos(t) * r, z: Math.sin(t) * r, r: t + Math.PI / 2 }, () => k.block('trim', [0, (H + 5.6) / 2, 0], [.55, H - 6.6, .5], { skip: 'bt' })); }
    q.balustrade(circle(r + .35, near ? 12 : 8), H, .9, { posts: 0 }); const R = r - .5;
    k.walls('trim', outward(circle(R, near ? 16 : 10)), H, H + 1.2); k.lathe('slate', 0, 0, Array.from({ length: near ? 7 : 5 }, (_, i, n = near ? 6 : 4) => [i === n ? .9 : R * 1.03 * Math.cos((i / n) * 1.38), H + 1.2 + dome * Math.sin((i / n) * Math.PI / 2)]), near ? 16 : 10);
    if (o.plain) { k.lathe('lead', 0, 0, [[.9, H + 1.1 + dome], [.5, H + 2 + dome], [0, H + 3 + dome]], 6); return; }
    const L = H + 1.1 + dome; k.lathe('trim', 0, 0, [[1.2, L - .2], [1.2, L + .4]], 8); k.flat('trim', outward(circle(1.2, 8)), L + .4); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; k.block('trim', [.8 * Math.cos(t), L + 1.4, .8 * Math.sin(t)], [.28, 2, .28], { skip: 'bt' }); } k.prism('trim', outward(circle(1.25, 8)), L + 2.4, L + 2.7, { bottom: true }); k.lathe('slate', 0, 0, [[1.1, L + 2.7], [.8, L + 3.4], [.2, L + 3.9], [.06, L + 4.4], [.04, L + 6.6], [0, L + 6.7]], near ? 8 : 5);
  });

  // Courts and the rock they stand on.
  const ring = outward([[-12, -42], [18, -40], [52, -25], [45, -3], [42, 12], [31, 38], [22, 38], [13, 16], [-2, -8]]); k.walls('base', ring, 0, COURT - .02, null, { keep: true }); k.flat('court', ring, COURT);

  // Grand Château. West range with its long steep roof, and the picture gallery behind the north wall.
  range({ x: -.3, z: -4.6, r: 60.4, L: 48, D: 10.2, h: 15.2, n: 9, m: 2, rows: [LOW, MAIN, UP], roof: { kind: 'hip', h: 8.6, hip: 5 }, dor: { n: { n: 8, w: 1.9, h: 2.6, inset: .5 }, s: { n: 8, w: 1.9, h: 2.6, inset: .5, skip: [4, 5] } }, chim: [[-19, -2.6, 1.5, 2.4, 25.6], [-7, 2.6, 1.5, 2.4, 25.4], [6, -2.6, 1.5, 2.4, 25.4], [18, 2.4, 1.5, 2.4, 25.6]] });
  range({ x: 5.4, z: -34, r: -26, L: 29, D: 10.6, h: 14.4, n: 7, m: 1, rows: [MAIN], side: [], roof: { kind: 'trunc', h: 5, in: 3.4, cap: 'skylight' }, cornice: [.8, .5] });
  range({ x: 1.2, z: -43.2, r: 4.6, L: 34, D: 3.8, h: 13.4, n: 8, m: 1, rows: [{ ...LOW, w: 1.6, y1: 5 }, { y0: 8.6, y1: 11.8, w: 3, dress: 'full', mull: 3 }], side: [], roof: { kind: 'flat', mat: 'lead' } }); q.wing({ x: -12.4, z: -34.5, r: 82, L: 18, D: 4, h: 14, n: 3, rows: [MAIN], side: [], belts: [[5.9, .4, .3, true]], roof: { kind: 'flat', mat: 'lead' } });
  if (near) k.within({ x: 1.2, z: -43.2, r: 4.6 * DEG }, () => { for (let i = 0; i < 8; i++) { const x = -14 + i * 4; q.pinnacle(x, -1.7, .6, 13.4, 14.4, 16.2); } }); k.within({ x: 1.2, z: -43.2, r: 4.6 * DEG }, () => q.balustrade([[-17, -1.9], [17, -1.9]], 13.4, 1, { open: true, posts: 4 }));
  // North-east front and its return pavilion.
  range({ x: 36.9, z: -29.6, r: 21.7, L: 35, D: 9.2, h: 16, n: 7, m: 2, rows: [LOW, MAIN, UP], roof: { kind: 'trunc', h: 7.2, in: 3, crest: .8 }, dor: { n: { n: 5, w: 2, h: 2.7, inset: .4, style: 'arc' }, s: { n: 5, w: 2, h: 2.7, inset: .4, style: 'arc' } }, pil: { w: .5, by: .22, y0: 6.3, y1: 15.2 }, chim: [[-12, -1.4, 1.6, 2.4, 25.8], [-4, 1.6, 1.6, 2.4, 25.8], [5, -1.4, 1.6, 2.4, 25.8], [13, 1.4, 1.6, 2.4, 25.8]] });
  range({ x: 45.4, z: -20.5, r: 21.7, L: 12.4, D: 11.4, h: 16, n: 3, m: 2, rows: [MAIN, UP], roof: { kind: 'hip', h: 8, hip: 5.4 }, dor: { s: { n: 1, w: 2.8, h: 3.2, inset: .2 }, e: { n: 1, w: 2.2, h: 2.8, inset: .4 } }, pil: { w: .5, by: .22, y0: 6.3, y1: 15.2 } });
  for (const [x, z] of [[-18, -45.8], [20, -41], [55, -26]]) tower(x, z, 4.4, 17.6, 5);
  // Tribune with its glazed octagon, and the domed stair hall in the court.
  k.within({ x: -7.4, z: -34 }, () => { const O = outward(circle(5.4, 8, 0, 0, .3)); k.walls('stone', O, 6, 18.4, (i, L) => [{ ...UP, y0: 15, y1: 17.2, u: L / 2, w: 1.5 }], { side: 'trim' }); k.band('trim', O, 17.8, 18.5, .5); k.lathe('slate', 0, 0, [[5.8, 18.5], [5, 20.4], [3.6, 21.4]], 8, { facet: true, from: .3 }); k.lathe('skylight', 0, 0, [[3.6, 21.4], [0, 22.4]], 8, { facet: true, from: .3 }); });
  k.within({ x: 11.4, z: -2.8 }, () => {
    const O = outward(circle(5.2, 8, 0, 0, Math.PI / 8)); k.walls('stone', O, COURT, 15.4, (i, L) => [{ u: L / 2, w: 2.8, y0: COURT, y1: 13, arch: true, glass: 'void', depth: .9, side: 'trim', keepDepth: true }], { side: 'trim' }); k.band('trim', O, 14.4, 15.4, .6); for (const p of O) { k.lathe('trim', p[0] * 1.04, p[1] * 1.04, [[.45, COURT], [.38, 14.4]], near ? 8 : 4); q.pinnacle(p[0] * 1.02, p[1] * 1.02, .7, 15.4, 16.4, 18.6); }
    k.dome('slate', 0, 0, 4.9, 15.4, 4.6, near ? 16 : 8, near ? 5 : 3); k.lathe('trim', 0, 0, [[1.1, 19.6], [1, 21.4], [1.3, 21.5], [.9, 22.4], [.2, 23], [0, 24.6]], near ? 8 : 5);
  });
  // Gate pavilion between two open galleries that crown the wall over the water.
  const gallery = (x, z, r, L, n) => { range({ x, z, r, L, D: 4.6, h: 12.4, n, m: 1, side: [], f: { n: { n, rows: [LOW, { y0: 7.2, y1: 11, w: 3, arch: true, glass: 'void', depth: 1.4, dress: 'full' }] }, s: { n, rows: [{ y0: 7.2, y1: 11, w: 3, arch: true, glass: 'void', depth: 1.4, dress: 'full' }] } }, roof: { kind: 'flat', mat: 'lead' } }); k.within({ x, z, r: r * DEG }, () => { q.balustrade([[-L / 2, -2.4], [L / 2, -2.4]], 12.4, 1, { open: true, posts: 4, vase: true }); q.balustrade([[L / 2, 2.4], [-L / 2, 2.4]], 12.4, 1, { open: true, posts: 4, vase: true }); }); };
  gallery(44.6, -6.6, 110.8, 17, 4); gallery(33.6, 22.4, 112.4, 20.5, 5); gallery(16.6, 25, 238, 19, 4);
  range({ x: 38.6, z: 7.6, r: 20.6, L: 9.2, D: 9.4, h: 16.2, n: 1, m: 1, side: [], f: { e: { n: 1, rows: [{ y0: 6.2, y1: 11.6, w: 4, arch: true, glass: 'void', depth: 1.6, dress: 'full', keepDepth: true }, { y0: 13, y1: 15.2, w: 1.4, arch: true, dress: 'full' }] }, w: { n: 1, rows: [{ y0: 6.2, y1: 11.6, w: 4, arch: true, glass: 'void', depth: 1.6, dress: 'full' }] } }, pil: { w: .7, by: .35, y0: 6.3, y1: 15.2, at: [.8, 2.3, 6.9, 8.4], far: true }, roof: { kind: 'dome', h: 5.6, cap: 1.4 }, cornice: [1, .6] }); k.within({ x: 38.6, z: 7.6 }, () => k.lathe('trim', 0, 0, [[1.1, 21.7], [1, 23], [1.3, 23.1], [0, 24.6]], 8));
  for (const [x, z] of [[45.2, 2], [40, 16.4]]) k.within({ x, z }, () => { k.lathe('base', 0, 0, [[4, 0], [3.4, 5.4]], near ? 14 : 8); q.round(0, 0, 3.2, 5.2, 9.2, { n: 14, far: 8, belts: [[6.2, .5, .35]], cornice: .6, flat: true }); q.balustrade(circle(3.3, near ? 10 : 6), 9.2, 1, { posts: 0 }); });
  // Bridge from the terrace, with a ramped landing on the flat side.
  k.within({ x: 43.4, z: 9.4, r: 20.6 * DEG }, () => { const w = 2.8, p = [[0, 0], [15, 0], [15, 5], [0, COURT]]; for (const s of [-1, 1]) { k.wall('stone', s < 0 ? [0, -w] : [15, w], s < 0 ? [15, -w] : [0, w], 0, COURT, [{ u: 7.5, w: 5, y0: 0, y1: 4.6, arch: true, glass: 'void', depth: 2.2, side: 'trim', keepDepth: true }]); q.balustrade([[0, s * w], [15, s * w]], COURT, 1, { open: true, posts: 5 }); k.poly('stone', [[15, 0, s * w], [33, 0, s * w], [15, COURT, s * w]], [0, 0, s]); q.beam('trim', [15, COURT + 1, s * (w + .1)], [33, 1, s * (w + .1)], .5, 1.3); k.block('trim', [15, COURT + .8, s * (w + .1)], [1.1, 1.6, 1.1]); } k.flat('court', [[0, -w], [15, -w], [15, w], [0, w]], COURT); k.quad('court', [15, COURT, -w], [33, .02, -w], [33, .02, w], [15, COURT, w], [.3, 1, 0]); });

  // Chapel and its apse tower, under the tallest spire of the castle.
  k.within({ x: 25.3, z: 37.4, r: 84.2 * DEG }, () => {
    q.wing({ L: 13, D: 7.6, h: 19.6, n: 2, m: 1, mat: 'stone', rows: [LOW, { y0: 10, y1: 17.4, w: 2.6, arch: 2.2, pointed: true, dress: 0, mull: 2, depth: .5 }], belts: [[5.9, .4, .35, true], [9, .4, .3]], side: [], pil: { w: .9, by: .7, y0: 0, y1: 18.6, far: true }, cornice: [1, .6], roof: { kind: 'trunc', h: 8.4, in: 3.3, cap: 'lead' } });
    for (const x of [-6.4, 6.4]) for (const z of [-3.7, 3.7]) { k.lathe('trim', x, z, [[1, 14], [1, 21]], 8); k.lathe('trim', x, z, [[1.25, 21], [1.25, 21.5], [.9, 21.6], [.8, 23], [1, 23.1], [.5, 24.2], [0, 25.6]], near ? 8 : 5); }
    k.lathe('trim', 0, 0, [[1.3, 27.8], [1.2, 29]], 8); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; k.block('lead', [.85 * Math.cos(t), 30.6, .85 * Math.sin(t)], [.22, 3.4, .22], { skip: 'bt' }); } k.flat('lead', outward(circle(1.2, 8)), 29); k.lathe('lead', 0, 0, [[1.25, 32.2], [1.25, 32.6], [.9, 32.7], [.7, 34.4], [.25, 37.6], [.06, 39.4], [.04, 41.8], [0, 42]], near ? 8 : 5); k.flat('lead', outward(circle(1.25, 8)), 32.2, false);
  });
  tower(27, 48.2, 4.7, 16.2, 3.4, { plain: true });

  // Petit Château (Capitainerie): lower ranges round their own court, close to the water.
  const small = { belts: [[6, .4, .25, true]], cornice: [.7, .45], pil: { w: .5, by: .2, y0: 1.6, y1: 8.6 } }, P0 = { y0: 1.4, y1: 4.8, w: 1.5, arch: .4, dress: 'full', mull: 1 }, P1 = { y0: 6.6, y1: 8.8, w: 1.4, dress: 'full', mull: 1 };
  q.wing({ x: -12.1, z: 12.6, r: -27.2, L: 32, D: 14.8, h: 10.4, n: 8, m: 3, rows: [P0, P1], ...small, roof: { kind: 'mansard', knee: 4.2, h: 6.8, in: 1.9, hip: 5 }, dor: { n: { n: 8, w: 1.8, h: 2.6, inset: .3, style: 'arc' }, s: { n: 8, w: 1.8, h: 2.6, inset: .3, style: 'arc' } }, chim: [[-10, 1.5, 1.4, 2.4, 19.6], [2, -1.5, 1.4, 2.4, 19.6]] });
  q.wing({ x: -31.2, z: 18.8, r: -27.2, L: 9.2, D: 9, h: 10.4, n: 2, m: 2, rows: [P0, P1], ...small, roof: { kind: 'hip', h: 5.6, hip: 4.4 }, chim: [[1.6, 0, 1.2, 2, 18]] });
  q.wing({ x: -19.4, z: 40.4, r: 60.8, L: 36, D: 6.8, h: 8.4, n: 10, m: 2, rows: [P0, { ...P1, y1: 7.8 }], ...small, pil: { w: .5, by: .2, y0: 1.6, y1: 7.4 }, roof: { kind: 'hip', h: 5, hip: 3.4 }, dor: { n: { n: 10, w: 1.6, h: 2.1, inset: .2 }, s: { n: 10, w: 1.6, h: 2.1, inset: .2 } }, chim: [[-9, 0, 1.2, 2, 16], [2, 0, 1.2, 2, 16], [12, 0, 1.2, 2, 16]] });
  q.wing({ x: -1.1, z: 56, r: -28.5, L: 26.2, D: 8.4, h: 9.6, n: 5, m: 2, rows: [{ ...P0, skip: [2] }, { ...P1, skip: [1, 2, 3] }], ...small, roof: { kind: 'hip', h: 6.8, hip: 4 }, dor: { s: { at: [-9.6, 9.6], w: 2.1, h: 2.8, inset: 0 }, n: { n: 3, w: 1.8, h: 2.4, inset: .2 } }, chim: [[-8, 1.4, 1.3, 2.2, 17.8], [8, 1.4, 1.3, 2.2, 17.8]] });
  k.within({ x: -1.1, z: 56, r: -28.5 * DEG + Math.PI }, () => k.within({ z: -4.2 }, () => { // frontispiece of the south pavilion: coupled columns and a broken arch over the door
    k.wall('trim', [-5.6, -.9], [5.6, -.9], 0, 9.8, [{ u: 5.6, w: 2.4, y0: .4, y1: 4.6, arch: true, depth: .8, glass: 'door', keepDepth: true }, { u: 5.6, w: 2, y0: 6.6, y1: 9.2, depth: .5 }]); for (const s of [-1, 1]) k.quad('trim', [s * 5.6, 0, -.9], [s * 5.6, 0, 0], [s * 5.6, 9.8, 0], [s * 5.6, 9.8, -.9], [s, 0, 0]); for (const x of [-4.9, -3.6, 3.6, 4.9]) { k.block('trim', [x, .9, -1.35], [1, 1.8, .9], { skip: 'sb' }); k.column('trim', x, -1.35, .38, 1.8, 6.6, { keep: false }); } for (const s of [-1, 1]) k.block('trim', [s * 4.25, 7, -1.3], [2.8, .8, 1], { skip: 's' });
    const n = near ? 10 : 6, at = (i, r) => { const t = i / n * Math.PI; return [Math.cos(t) * r, 9.8 + Math.sin(t) * r * .5]; }; k.poly('stone', Array.from({ length: n + 1 }, (_, i) => [...at(i, 5.6), -.9]), [0, 0, -1]); for (let i = 0; i < n; i++) { const [a, b] = at(i, 5.6), [c, d] = at(i + 1, 5.6), [e, f] = at(i, 6.2), [g, h] = at(i + 1, 6.2); k.quad('trim', [a, b, -1.4], [c, d, -1.4], [g, h, -1.4], [e, f, -1.4], [0, 0, -1]); k.quad('trim', [e, f, -1.4], [g, h, -1.4], [g, h, 1.8], [e, f, 1.8], [e + g, f, 0]); k.quad('trim', [a, b, -1.4], [c, d, -1.4], [c, d, -.9], [a, b, -.9], [-a - c, -1, 0]); } for (const s of [-1, 1]) k.quad('trim', [s * 5.6, 9.8, -1.4], [s * 6.2, 9.8, -1.4], [s * 6.2, 9.8, .2], [s * 5.6, 9.8, .2], [0, -1, 0]);
  }));
  return k.finish();
}

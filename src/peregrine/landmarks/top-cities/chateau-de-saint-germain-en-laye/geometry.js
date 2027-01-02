import { masonry, classic, rect, circle, offset, outward } from './chateau-de-saint-germain-en-laye-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { void: 'glass', step: 'trim', slate: 'lead', door: 'brick' } }), { near } = k, q = classic(k, { roof: 'lead', lean: true });
  const WALK = 9.2, TOP = 21.2;
  const outer = [{ y0: 11, y1: 14.9, w: 1.7, arch: true, dress: 'full', mull: 1 }, { y0: 16, y1: 20, w: 1.7, arch: true, dress: 'full', mull: 1 }];
  const court = [{ y0: .2, y1: 4.8, w: 2.3, arch: true, dress: 'full', glass: 'void', depth: .8 }, { y0: 6.2, y1: 10, w: 1.7, arch: true, dress: 'full', mull: 1 }, { y0: 11.2, y1: 15, w: 1.7, arch: true, dress: 'full', mull: 1 }, { y0: 16.1, y1: 20, w: 1.7, arch: true, dress: 'full', mull: 1 }];
  const arches = (n, L, z, w) => { if (!near) return; const st = (L - .8) / n; for (let i = 0; i < n; i++) k.archivolt('trim', [-L / 2, z], [L / 2, z], .4 + (i + .5) * st, 19.4, w / 2, .35, .75, { rise: Math.min(w / 2, 1.5), steps: 6 }); };
  /** Range with its outside towards -Z: a plain lower storey carrying a wall-walk on corbels, two storeys of brick-dressed windows between buttresses, a terrace roof. */
  const range = ({ x, z, r, L, D, n, top = TOP, ends = '', low = 1, chim = [], court: inside = true, walk = 1.9, m = 2 }) => k.within({ x, z, r: r * DEG }, () => {
    const Z = D / 2, up = { n, e: .4, rows: outer, belts: [15.5, [top - .5, .7, .4, true]], pil: { w: .95, by: .75, y0: WALK, y1: top - .8, far: true, plain: true }, dressMat: 'brick', dw: .28 };
    q.front([-L / 2, -Z], [L / 2, -Z], WALK - .5, top, up); arches(n, L, -Z, (L - .8) / n - .95);
    if (inside) { q.front([L / 2, Z], [-L / 2, Z], 0, top, { n, e: .4, rows: court, belts: [5.6, 10.6, 15.5, [top - .5, .7, .4, true]], pil: { w: .7, by: .55, y0: 0, y1: top - .8, far: true, plain: true }, dressMat: 'brick', dw: .28 }); }
    for (const e of ends) { const E = e === 'e' ? 1 : -1, a = [E * L / 2, -E * Z], c = [E * L / 2, E * Z]; q.front(a, c, 0, top, { n: m, rows: outer, belts: [[WALK, .6, .5, true], 15.5, [top - .5, .7, .4, true]], pil: { w: .95, by: .6, y0: WALK, y1: top - .8, plain: true, far: true }, dressMat: 'brick', dw: .28 }); }
    // lower storey, corbelled wall-walk and its balustrade
    if (low) { const o = -Z - walk; q.front([-L / 2, o + .5], [L / 2, o + .5], 0, WALK - .6, { n, e: .4, rows: [{ y0: 1, y1: 3.4, w: 1.2, arch: true }, { y0: 6.2, y1: 7.7, w: 1, mull: 1 }], belts: [4.6] });
      k.block('trim', [0, WALK - .3, -Z - walk / 2], [L, .6, walk], { skip: 's' }); if (near) for (let i = 0, c = Math.round(L / 1.1); i < c; i++) k.block('trim', [-L / 2 + (i + .5) * L / c, WALK - 1.1, o + .25], [.4, 1, .5], { skip: 'st' });
      q.balustrade([[-L / 2, o + .2], [L / 2, o + .2]], WALK, 1, { open: true, posts: 0 }); for (const s of [-1, 1]) if (ends.includes(s > 0 ? 'e' : 'w')) k.wall('stone', s > 0 ? [L / 2, o + .5] : [-L / 2, -Z], s > 0 ? [L / 2, -Z] : [-L / 2, o + .5], 0, WALK - .6); }
    k.roof('lead', L, D, top + .2, 1.3, { hip: 0 }); if (!inside || ends) for (const s of [-1, 1]) k.poly('lead', [[s * L / 2, top + .2, -Z], [s * L / 2, top + .2, Z], [s * L / 2, top + 1.5, 0]], [s, 0, 0]);
    q.balustrade([[-L / 2, -Z], [L / 2, -Z]], top + .15, 1.1, { open: true, posts: L / n, vase: true }); if (inside) q.balustrade([[L / 2, Z], [-L / 2, Z]], top + .15, 1.1, { open: true, posts: L / n, vase: true });
    for (const s of [-1, 1]) if (ends.includes(s > 0 ? 'e' : 'w')) q.balustrade([[s * L / 2, -Z], [s * L / 2, Z]], top + .15, 1.1, { open: true, posts: 4, vase: true });
    for (const [cx, cz, w = 4.2] of chim) { k.block('brick', [cx, top + 3.6, cz], [1.5, 6.6, w]); k.block('trim', [cx, top + 5.6, cz], [1.75, .35, w + .3], { skip: near ? '' : 'b' }); k.block('brick', [cx, top + 7, cz], [1.8, .5, w + .3], { skip: '' }); if (near) for (let i = 0; i < 3; i++) k.block('trim', [cx, top + 7.6, cz + (i - 1) * w / 3], [.8, .7, .8]); }
  });
  const turret = (x, z, r, top, o = {}) => q.round(x, z, r, 0, top, { n: 14, every: 3, rows: near ? [{ y0: 5, y1: 7, w: .8, arch: true, dress: 0 }, { y0: 11.6, y1: 14, w: .9, arch: true }, { y0: 16.4, y1: 18.8, w: .9, arch: true }] : [], belts: [[WALK, .6, .3], [15.6, .3, .2]], cornice: .6, ov: .35, ...o });

  // Five unequal ranges round the pentagonal court.
  range({ x: 4.6, z: -12.4, r: -16.6, L: 73, D: 12.4, n: 13, chim: [[-22, 2], [-9.5, 2], [-13, -3], [14, 2.4], [21, 2.4], [30, -2]] });
  range({ x: 44.6, z: -5.8, r: 90, L: 27, D: 12, n: 5, walk: 2.2, chim: [[-6, 0]] });
  range({ x: 21.2, z: 26.2, r: 147.5, L: 48, D: 11.4, n: 9, chim: [[-15, 1], [-3, 1], [5, 1], [14, 1]] });
  range({ x: -39.4, z: 21, r: 278.5, L: 40, D: 14, n: 7, chim: [] });
  // Taller corner blocks.
  const block = (x, z, r, L, D, top, n, m, chim) => { k.within({ x, z, r: r * DEG }, () => { const rows = [...(top > 25.5 ? [{ y0: 21.4, y1: 24.8, w: 1.6, arch: true, dress: 'full', mull: 1 }] : [])], o = (c) => ({ n: c, rows: [{ y0: 5.8, y1: 7.6, w: 1.1, dress: 'head' }, ...outer, ...rows], belts: [4.6, [WALK, .7, .7, true], 15.5, [top - .5, .8, .5, true]], dressMat: 'brick', dw: .28, pil: { w: 1, by: .6, y0: WALK, y1: top - .9, plain: true, far: true } }), R = rect(L, D); R.forEach((p, i) => q.front(p, R[(i + 1) % 4], 0, top, o(i % 2 ? m : n))); k.flat('lead', R, top); q.balustrade(R, top, 1.2, { posts: 4, vase: true }); for (const [a, b] of chim || []) { k.block('brick', [a, top + 2.4, b], [1.5, 4.8, 3.4]); k.block('trim', [a, top + 4.9, b], [1.8, .35, 3.7], { skip: '' }); } }); };
  block(45, -25.4, -14, 14.2, 14.6, 24, 3, 3, [[-2, 0]]); block(45.6, 9.4, -20, 13.4, 12.6, 24, 3, 3); block(-.6, 39.2, -30, 9.6, 9.6, 24, 2, 2); block(-44, 46.2, 7, 14.6, 12.4, 24.4, 3, 2); block(-36.2, -4.6, 2, 12.4, 10.4, 26.8, 2, 2, [[-3, -2]]);
  // Corner and court turrets, domed or battlemented.
  for (const [x, z, r, t] of [[53.4, -33, 2.9, 24.4], [54, 13.4, 2.9, 24.4], [-.8, 46, 3.1, 25], [-51.6, 51, 2.8, 25]]) { turret(x, z, r, t, { flat: true }); k.within({ x, z }, () => q.balustrade(circle(r, near ? 10 : 6), t, 1.1, { posts: 0 })); }
  turret(-35.2, 54.6, 2.1, 25.6, { dome: 2.2 }); for (const [x, z] of [[36.2, -12.8], [-25.4, 7.6], [-30, 33]]) turret(x, z, 2.9, 23.6, { dome: 2.6 }); turret(-44.2, 2, 2.6, 14.4, { dome: 2.4 });
  // Stair pavilion breaking the north front.
  k.within({ x: 9.4, z: -22.6, r: -16.6 * DEG }, () => { q.wing({ L: 7.4, D: 9.4, h: 22, n: 1, m: 1, rows: [{ y0: 0, y1: 5.6, w: 2.6, arch: true, glass: 'void', depth: 1.2, dress: 'full' }, { y0: 10, y1: 15, w: 3, arch: true, dress: 'full', glass: 'void', depth: .8 }, { y0: 16, y1: 20.4, w: 2.6, arch: true, dress: 'full', mull: 1 }], side: [], belts: [[WALK, .6, .5, true], 15.5], pil: { w: 1, by: .5, y0: 0, y1: 21, far: true }, cornice: [.8, .5] }); k.flat('lead', rect(7.4, 9.4), 22); q.balustrade(rect(7.4, 9.4), 22, 1.2, { posts: 3.6, vase: true }); });
  // Clock lantern on the old keep.
  k.within({ x: -31.6, z: -.6 }, () => { k.prism('slate', outward(circle(1.9, 8)), 26.8, 29.4); for (let i = 0; i < 8; i++) { const t = (i + .5) * Math.PI / 4; k.block('slate', [1.45 * Math.cos(t), 30.8, 1.45 * Math.sin(t)], [.28, 2.8, .28], { skip: 'bt' }); } k.prism('slate', outward(circle(2, 8)), 32.1, 32.5, { bottom: true }); k.lathe('slate', 0, 0, [[1.9, 32.5], [1.6, 33.6], [.7, 34.4], [.55, 35.6], [.7, 35.8], [.15, 36.8], [0, 39]], near ? 8 : 6); });
  // West gate: door between columns, arms and clock over it, a bridge from the square.
  k.within({ x: -48.4, z: 16.6, r: 278.5 * DEG }, () => { k.block('trim', [0, 7.6, -1.1], [6.4, 15.2, 2.2], { skip: 'sb' }); k.within({ z: -2.2 }, () => { k.wall('trim', [-3.2, -.02], [3.2, -.02], 0, 6.6, [{ u: 3.2, w: 3.4, y0: 0, y1: 5, arch: true, depth: 1, glass: 'door', keepDepth: true }]); for (const x of [-2.5, 2.5]) k.column('trim', x, -.55, .3, 0, 5.8); k.block('trim', [0, 6.2, -.5], [6.4, .7, 1.1], { skip: 's' }); if (near) for (let i = 0; i < 5; i++) k.boss('trim', (i - 2) * .85, 8.2, -.02, .5, .8, .3, i); k.within({}, () => q.clock(0, 12.6, 1.1, .2)); q.balustrade([[-3.2, 0], [3.2, 0]], 15.2, 1, { open: true, posts: 0 }); }); });
  // Sainte-Chapelle: tall traceried bays between buttresses, a pale metal roof hipped over the apse.
  k.within({ x: -20.4, z: 44.6, r: 5 * DEG }, () => {
    const X0 = -13, X1 = 7.4, Z = 5.9, H = 14.6, bays = 4, st = (X1 - X0) / bays, tall = { w: 3.5, y0: 3.4, y1: 13.2, arch: 2.6, pointed: true, depth: .5, mull: 3 };
    const apse = [[X1, Z], [X1 + 4.6, 3.6], [X1 + 6.2, 0], [X1 + 4.6, -3.6], [X1, -Z]];
    q.front([X1, Z], [X0, Z], 0, H, { n: bays, e: 0, rows: [tall], belts: [2.6, [H - .4, .6, .4, true]] }); q.front([X0, -Z], [X1, -Z], 0, H, { n: bays, e: 0, rows: [tall], belts: [2.6, [H - .4, .6, .4, true]] });
    for (let i = 0; i < 4; i++) q.front(apse[i + 1], apse[i], 0, H, { add: [{ ...tall, w: 2.4, arch: 2, mull: 2, c: 0 }], belts: [2.6, [H - .4, .6, .4, true]] });
    q.front([X0, Z], [X0, -Z], 0, H, {});
    for (let i = 0; i <= bays; i++) for (const s of [0, 1]) k.within({ r: s * Math.PI }, () => { const u = (s ? -1 : 1) * (X0 + i * st); k.within({ z: -Z }, () => q.buttress(u, 1, [[7, 1.8], [H - .6, 1.3]])); q.pinnacle(u, -Z - .7, .8, H - .6, H + 1.2, H + 3.4); });
    for (const p of apse.slice(1, 4)) { const t = Math.atan2(p[1], p[0] - X1 + 2); k.within({ x: p[0], z: p[1], r: t + Math.PI / 2 }, () => q.buttress(0, 1, [[7, 1.8], [H - .6, 1.3]])); q.pinnacle(p[0] + Math.cos(t) * .7, p[1] + Math.sin(t) * .7, .8, H - .6, H + 1.2, H + 3.4); }
    if (near) { q.balustrade([[X0, Z], [X1, Z]], H, 1, { open: true, posts: 0, pitch: .7 }); q.balustrade([[X0, -Z], [X1, -Z]], H, 1, { open: true, posts: 0, pitch: .7 }); q.balustrade(apse, H, 1, { open: true, posts: 0, pitch: .7 }); }
    const R = 19.9, z = Z - .4, y = H + .2; for (const s of [-1, 1]) k.quad('zinc', [X0, y, s * z], [X1, y, s * z], [X1, R, 0], [X0, R, 0], [0, .8, s]); const e = [[X1, z], ...apse.slice(1, 4).map(([a, b]) => [a - .4, b * .93]), [X1, -z]]; for (let i = 0; i < 4; i++) k.poly('zinc', [[e[i][0], y, e[i][1]], [e[i + 1][0], y, e[i + 1][1]], [X1, R, 0]], [1, .8, e[i][1] + e[i + 1][1]]); k.poly('stone', [[X0, H, z], [X0, H, -z], [X0, R + .3, 0]], [-1, 0, 0]); k.lathe('lead', X1, 0, [[.14, R - .1], [.07, R + 3.6], [0, R + 3.7]], 4); if (near) k.block('lead', [X1, R + 2.8, 0], [.9, .12, .12], { skip: '' });
  });
  return k.finish();
}

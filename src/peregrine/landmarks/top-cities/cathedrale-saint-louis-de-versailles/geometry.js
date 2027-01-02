import { masonry, classic, outward, circle, rect, offset } from './cathedrale-saint-louis-de-versailles-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { gold: 'gold' }, far: { void: 'glass', step: 'trim', door: 'glass' } }), { near } = k, q = classic(k);
  const [cx, cz, r] = [20, 33, 23];
  k.within({ x: cx, z: cz, r: r * DEG }, () => {
    const AISLE = 14.8, EAVE = 26, RIDGE = 32, W = 18.9, V = 8.3;
    const tall = { y0: 5.4, y1: 12.2, w: 2.5, arch: true, dress: 'full', mull: 1 }, clear = { y0: 18.6, y1: 24, w: 2.5, arch: true, dress: 'full', mull: 1 };
    // Nave and choir vessel with its round apse; slate roof hipped round the end.
    const apse = Array.from({ length: near ? 9 : 6 }, (_, i, n = near ? 8 : 5) => { const t = (i / n) * Math.PI; return [V * Math.cos(t), 24.4 + V * Math.sin(t)]; });
    for (const s of [0, 1]) { const x = s ? -V : V, run = (a, b, n) => q.front(s ? [x, b] : [x, a], s ? [x, a] : [x, b], AISLE - .6, EAVE, { n, rows: [clear], belts: [[25.4, .9, .5, true]], pil: { w: .8, by: .3, y0: AISLE, y1: 24.9 } }); run(-28, -5, 4); run(9.6, 24.4, 3); }
    for (let i = 0; i < apse.length - 1; i++) q.front(apse[i], apse[i + 1], AISLE - .6, EAVE, { add: i % 2 ? [{ ...clear, w: 2, c: 0 }] : [], belts: [[25.4, .9, .5, true]] });
    for (const s of [-1, 1]) k.quad('slate', [s * (V + .6), EAVE, -31], [s * (V + .6), EAVE, 24.4], [0, RIDGE, 24.4], [0, RIDGE, -31], [s, 1, 0]);
    for (let i = 0; i < apse.length - 1; i++) { const f = 1.07, a = apse[i], b = apse[i + 1], o = (p) => [p[0] * f, EAVE, 24.4 + (p[1] - 24.4) * f]; k.poly('slate', [o(a), o(b), [0, RIDGE, 24.4]], [a[0] + b[0], 9, a[1] + b[1] - 48.8]); }

    // Aisles, buttress walls over them, curved ambulatory.
    const amb = Array.from({ length: near ? 11 : 7 }, (_, i, n = near ? 10 : 6) => { const t = (i / n) * Math.PI; return [19.3 * Math.cos(t), 23.6 + 20 * Math.sin(t)]; });
    for (const s of [0, 1]) { const x = s ? -W : W, run = (a, b, n) => q.front(s ? [x, b] : [x, a], s ? [x, a] : [x, b], 0, AISLE, { n, rows: [tall], belts: [[1.6, .5, .25, true], [14.1, 1, .5, true]], pil: { w: 1, by: .35, y0: 1.8, y1: 13.6 } }); run(-28, -4.6, 4); run(9.6, 23.6, 2); }
    for (let i = 0; i < amb.length - 1; i++) q.front(amb[i], amb[i + 1], 0, AISLE, { add: [{ ...tall, w: 2.2, c: 0 }], belts: [[1.6, .5, .25, true], [14.1, 1, .5, true]] });
    k.flat('lead', outward([[-W, -28], [W, -28], [W, 23.6], ...amb.slice(1, -1), [-W, 23.6]]), AISLE - .1);
    for (const z of [-22.3, -16.5, -10.7, 14.4, 19.4]) for (const s of [-1, 1]) { k.block('stone', [s * 16.4, 16.6, z], [3.6, 3.8, 1.1], { skip: 'b' }); k.within({}, () => q.beam('stone', [s * 14.8, 18.4, z], [s * V, 22.2, z], 1, 1.1)); }

    // Transept arms: tall fronts between quarter columns, a slate roof hipped over each end.
    for (const s of [0, 1]) k.within({ z: 2.2, r: s ? Math.PI / 2 : -Math.PI / 2 }, () => {
      const Z = -21, end = [[-7.4, -18.6], [-4, Z], [4, Z], [7.4, -18.6]];
      q.front(end[1], end[2], 0, EAVE, { add: [{ c: 0, w: 2.6, y0: 1, y1: 6, arch: true, dress: 'full', glass: 'door' }, { c: 0, w: 3.4, y0: 17.6, y1: 23.8, arch: true, dress: 'full', mull: 2 }], belts: [[1.6, .5, .25], [14.1, 1, .5, true], [25.4, .9, .5, true]], pil: { w: .9, by: .5, y0: 1.8, y1: 24.9, at: [.6, 1.9, 6.1, 7.4], far: true } });
      if (near) k.within({ z: Z }, () => { q.hood('arc', 0, 10.6, 5, .5); q.pediment(0, EAVE, 4.2, 1.7, .5, 1); });
      for (const [a, b] of [[end[0], end[1]], [end[2], end[3]]]) q.front(a, b, 0, EAVE, { add: [{ c: 0, w: 1.5, y0: 18.6, y1: 23.4, arch: true, dress: 'full' }, { c: 0, w: 1.4, y0: 5, y1: 9, arch: true, dress: 'full' }], belts: [[14.1, 1, .5, true], [25.4, .9, .5, true]] });
      q.front([-7.4, -8], end[0], 0, EAVE, { belts: [[25.4, .9, .5, true]] }); q.front(end[3], [7.4, -8], 0, EAVE, { belts: [[25.4, .9, .5, true]] });
      const e = [[-8, -8], [-8, -18.9], [-4.3, -21.6], [4.3, -21.6], [8, -18.9], [8, -8]], ridge = [0, 31, -15]; k.poly('slate', [[-8, EAVE, -8], [-8, EAVE, -18.9], ridge, [0, 31, -5]], [-1, 1, 0]); k.poly('slate', [[8, EAVE, -8], [8, EAVE, -18.9], ridge, [0, 31, -5]], [1, 1, 0]); for (let i = 1; i < 4; i++) k.poly('slate', [[e[i][0], EAVE, e[i][1]], [e[i + 1][0], EAVE, e[i + 1][1]], ridge], [e[i][0] + e[i + 1][0], 6, -9]);
    });

    // Crossing: square base, slate dome with small round windows, two-stage lantern, gilt ball and cross.
    k.within({ z: 2.2 }, () => {
      const O = outward(rect(14.6, 14.6).flatMap(([a, b]) => [[a, b * .55], [a * .55, b]]).sort((p, t) => Math.atan2(p[1], p[0]) - Math.atan2(t[1], t[0]))); k.walls('stone', O, 28, 34.2); k.band('trim', O, 33.4, 34.2, .5, { lid: true });
      const n = near ? 16 : 10; k.lathe('slate', 0, 0, [[7.3, 34.2], [6.9, 36.6], [5.9, 39.4], [4.3, 41.8], [2.5, 43.4], [2.1, 43.8]], n); if (near) for (let i = 0; i < 8; i++) k.within({ r: (i + .5) * Math.PI / 4 }, () => { k.block('lead', [6.5, 37.4, 0], [1.7, 1.9, 1.7], { skip: 'wb' }); k.block('void', [7.4, 37.4, 0], [.12, 1.1, 1.1], { skip: 'w' }); });
      k.prism('lead', outward(circle(2.5, 8)), 43.6, 44.3, { bottom: true }); for (let i = 0; i < 8; i++) { const t = (i + .5) * Math.PI / 4; k.block('lead', [1.75 * Math.cos(t), 45.7, 1.75 * Math.sin(t)], [.45, 2.8, .45], { skip: 'bt' }); } if (near) k.lathe('void', 0, 0, [[1.2, 44.3], [1.2, 47.1]], 8);
      k.prism('lead', outward(circle(2.4, 8)), 47.1, 47.6, { bottom: true }); k.lathe('slate', 0, 0, [[2.1, 47.6], [1.5, 49], [.9, 50], [1.2, 50.3], [1, 52], [.6, 53.2], [.28, 56.4]], near ? 8 : 6); k.lathe('gold', 0, 0, [[0, 56.2], [.55, 56.8], [0, 57.4]], 6); k.block('gold', [0, 58.8, 0], [.18, 3, .18], { skip: 'b' }); k.block('gold', [0, 59.4, 0], [1.5, .18, .18], { skip: '' });
    });
    // Domed chapel on the axis beyond the ambulatory.
    k.within({ x: .4, z: 41 }, () => { q.round(0, 0, 8, 0, 15.2, { n: 20, far: 12, every: 4, first: 1, rows: [{ ...tall, w: 2.2 }], belts: [[1.8, .5, .25]], cornice: 1, ov: .5, prof: [[8.5, 0], [7.9, 1.9], [6.4, 4.4], [4, 6.4], [1.5, 7.4]] }); k.lathe('lead', 0, 0, [[2.6, 22.1], [1.9, 22.9], [1.35, 24.2], [1.15, 25], [1.5, 25.3], [1.1, 26.4], [.7, 27.6], [.35, 29.4], [0, 31]], near ? 8 : 5); });

    // West front: three storeys of paired columns, a pediment, scrolls, and two square bell stages with leaded caps.
    k.within({ z: -38.6 }, () => {
      const L1 = 16.4, col = (u, y0, y1, rr, by) => k.column('trim', u, -by, rr, y0, y1, { keep: true });
      q.front([-18.9, 0], [18.9, 0], 0, L1, { add: [{ c: 0, w: 4.2, y0: 1.4, y1: 9, arch: true, dress: 'full', depth: 1, glass: 'door' }, ...[-11.8, 11.8].flatMap((c) => [{ c, w: 2.2, y0: 1.4, y1: 5.4, dress: 'full', glass: 'door', hood: 'tri' }, { c, w: 1.8, y0: 8.4, y1: 11.4, dress: 'full' }])], belts: [[1.2, .8, .4, true], [L1 - .7, 1.4, 1, true]] });
      for (const s of [-1, 1]) { for (const u of [4.4, 6, 7.6, 16.2, 17.9]) col(s * u, 1.6, 15, .62, .55); k.block('trim', [s * 6, 15.7, -.9], [5, 1.4, 1.8], { skip: 's' }); k.block('trim', [s * 6, .8, -.7], [5, 1.6, 1.5], { skip: 'sb' }); }
      q.front([-8.6, .8], [8.6, .8], L1, 30, { add: [{ c: 0, w: 3.2, y0: 18, y1: 25.6, arch: true, dress: 'full', mull: 2 }], belts: [[17.2, .5, .3], [29.2, 1.5, .9, true]] }); for (const s of [-1, 1]) for (const u of [3.6, 5.2, 7.2]) col(s * u, 17.4, 28.5, .55, -.35);
      k.within({ z: .8 }, () => { q.pediment(0, 30, 8.4, 4.4, .9, 9); q.clock(0, 26.6, 1.3, .35, { face: 'void', rim: 'gold' }); }); for (const s of [-1, 1]) { k.quad('stone', [s * 8.6, L1, .8], [s * 8.6, L1, 10], [s * 8.6, 30, 10], [s * 8.6, 30, .8], [s, 0, 0]); k.poly('trim', [[s * 8.6, L1, 1.4], [s * 11, L1, 1.4], [s * 9.4, 20.4, 1.4], [s * 8.6, 25, 1.4]], [0, 0, -1]); }
      { const d = near ? .16 : .55; for (const s of [-1, 1]) k.quad('slate', [s * 9.2, 30 + d, .9], [0, 34.7 + d, .9], [0, 34.7 + d, 10.2], [s * 9.2, 30 + d, 10.2], [s * 4.6, 9, 0]); }
      k.poly('stone', [[-8.6, 26, 9.8], [8.6, 26, 9.8], [8.6, 30, 9.8], [0, 34.4, 9.8], [-8.6, 30, 9.8]], [0, 0, 1]);
      q.steps(0, -1.6, 26, 1.2, 3.4, near ? 6 : 3, 'step', 1);
      k.within({}, () => { for (const s of [0, 1]) q.front(s ? [18.9, 0] : [-18.9, 11], s ? [18.9, 11] : [-18.9, 0], 0, L1, { belts: [[1.2, .8, .4], [L1 - .7, 1.4, .8, true]], add: [{ c: 0, w: 2, y0: 6, y1: 11, arch: true, dress: 'full' }] }); });
      k.flat('lead', outward([[-18.9, 0], [18.9, 0], [18.9, 11], [-18.9, 11]]), L1);
      for (const s of [-1, 1]) k.within({ x: s * 14.7, z: 4.6 }, () => {
        q.wing({ y0: L1, L: 7.8, D: 8.2, h: 28.4, n: 1, m: 1, rows: [{ y0: 19, y1: 25.6, w: 2.8, arch: true, dress: 'full', glass: 'void', depth: .8 }], belts: [[17.8, .5, .3]], pil: { w: 1.1, by: .5, y0: 17.2, y1: 27.4, far: true }, cornice: [1, .7] }); k.flat('lead', rect(7.8, 8.2), 28.42);
        q.balustrade(rect(7.6, 8), 28.4, 1.2, { posts: 0 }); for (const [a, b] of rect(7.4, 7.8)) k.lathe('trim', a, b, [[.5, 28.4], [.35, 29.4], [.55, 30.1], [.2, 30.7], [0, 31.1]], near ? 6 : 4);
        const O = outward(circle(2.8, 8, 0, 0, Math.PI / 8)); k.walls('trim', O, 28.4, 31.3, (i, L) => (i % 2 === 0 ? [{ u: L / 2, w: 1.2, y0: 29, y1: 30.9, arch: true, glass: 'void', depth: .4 }] : []), {}); k.band('trim', O, 31, 31.4, .35); k.lathe('slate', 0, 0, [[3.1, 31.4], [2.9, 32.4], [2, 33.5], [.8, 34.1], [.6, 35], [.85, 35.3], [.45, 36], [.12, 36.8], [0, 37.8]], near ? 8 : 6);
      });
    });

    // Low sacristy range to the east, passage to the west.
    const small = { rows: [{ y0: 2, y1: 5, w: 1.4, dress: 'head' }], cornice: [.5, .35] };
    q.wing({ x: 30.4, z: 16.4, L: 23, D: 11, h: 7.4, n: 6, m: 0, ...small, roof: { kind: 'hip', h: 3.4, hip: 3 } }); q.wing({ x: 46.6, z: 14.4, L: 10, D: 7.7, h: 7.8, n: 3, m: 2, ...small, roof: { kind: 'hip', h: 3.2, hip: 3 } }); q.wing({ x: -24.4, z: 17.6, L: 9.6, D: 9, h: 5.6, n: 2, m: 2, ...small, roof: { kind: 'flat', mat: 'lead' } });
  });
  return k.finish();
}

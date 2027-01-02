import { masonry, rect, circle, bays } from './chateau-vaux-le-vicomte-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out on the garden axis: -Z is the forecourt, +Z the gardens. y = 0 is the garden beside the moat.
export const FRAME = { x: 3.4, z: 4, r: -6.1 * Math.PI / 180 };
const F = 3.2, E = 18.2, box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
// East half of the plan at the upper floor, clockwise from the entrance pavilion; windows per side.
const HALF = [[5.3, -5.6], [13.3, -5.6], [13.3, -11.7], [22, -11.7], [22, -19.8], [33.9, -19.8], [33.9, -8.2], [31.2, -8.2], [31.2, 2.4], [33.9, 2.4], [33.9, 13.7], [18.2, 13.7], [18.2, 12.9], [9.6, 12.9], [8.4, 15.9], [5.5, 17.5], [5.5, 18.8]];
const BAYS = [2, 0, 2, 1, 2, 2, 0, 3, 0, 2, 3, 0, 2, 1, 1, 0], GIANT = { 4: 1, 5: 1, 9: 1, 10: 1 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { gold: 'trim', gravel: 'base' } }), { near } = k;
  const storeys = (n, L, up) => bays(n, .35, L - .35, 0).flatMap(({ u }) => [...(up ? [] : [{ u, w: 1.95, y0: 5.9, y1: 10.4, depth: .4, glass: 'glass', mull: 1, bar: .06, side: 'trim' }, ...(near ? [{ u, w: 1.5, y0: 3.6, y1: 4.7, depth: .3, glass: 'glass' }] : [])]), { u, w: 1.6, y0: 13.4, y1: 16.3, depth: .4, glass: 'glass', mull: 1, bar: .06, side: 'trim' }]);
  /** Round lucarne at the foot of a roof; the frame faces -Z in the current frame. */
  const lucarne = (x, y, z, r) => k.within({ x, y, z, r }, () => { const n = 10, p = (R, i, d) => [R * Math.cos(i / n * 2 * Math.PI), R * Math.sin(i / n * 2 * Math.PI) + .9, -d]; k.poly('trim', Array.from({ length: n }, (_, i) => p(.95, i, 0)), [0, 0, -1]); k.poly('glass', Array.from({ length: n }, (_, i) => p(.6, i, .14)), [0, 0, -1]); for (let i = -1; i < 7; i++) k.quad('slate', p(.95, i, 0), p(.95, i + 1, 0), p(.95, i + 1, -1.9), p(.95, i, -1.9), [Math.cos((i + .5) / n * 6.283), Math.sin((i + .5) / n * 6.283), 0]); });
  const urn = (x, z, y, h = 2) => { if (near) k.lathe('trim', x, z, [[.42, y], [.3, y + h * .2], [.5, y + h * .5], [.24, y + h * .78], [.3, y + h * .86], [0, y + h]], 6); };
  const chimney = (x, z, y0, y1, w = 1.1, d = 2) => { k.block('stone', [x, (y0 + y1) / 2, z], [w, y1 - y0, d]); if (near) k.block('trim', [x, y1 + .12, z], [w + .4, .3, d + .4], { skip: '' }); };
  const parapet = (a, b, y) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]), n = Math.max(1, Math.round(L / 3.4)); k.within({ x: a[0], y, z: a[1], r }, () => { if (!near) { k.block('trim', [L / 2, .5, .25], [L, 1, .4]); return; } k.block('trim', [L / 2, .12, .3], [L, .24, .5]); k.block('trim', [L / 2, .95, .3], [L, .18, .5], { skip: '' }); for (let i = 0; i <= n; i++) k.block('trim', [Math.min(L - .3, Math.max(.3, i * L / n)), .55, .3], [.6, .65, .46], { skip: 'tb' }); for (let i = 0; i < n * 5; i++) if (i % 5) k.lathe('trim', i * L / n / 5, .3, [[.1, .24], [.17, .45], [.08, .86]], 4); }); };

  k.within(FRAME, () => {
    const M = HALF.map(([x, z]) => [-x, z]), ring = [[-5.3, -5.6], [5.3, -5.6], ...HALF.slice(1), ...[...M].reverse().slice(0, -1)];
    for (const s of [1, -1]) HALF.slice(0, -1).forEach((p, i) => {
      const q = HALF[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = [p[0] * s, p[1]], b = [q[0] * s, q[1]], [c, d] = s > 0 ? [a, b] : [b, a], up = i === 0;
      k.wall('stone', c, d, up ? 12.1 : F - .1, E, BAYS[i] ? storeys(BAYS[i], L, up) : []);
      if (near) k.within({ x: c[0], z: c[1], r: Math.atan2(d[1] - c[1], d[0] - c[0]) }, () => {
        if (GIANT[i]) for (let j = 0; j <= BAYS[i]; j++) { const x = .75 + j * (L - 1.5) / BAYS[i]; k.block('trim', [x, 11.1, -.14], [.95, 12.6, .28], { skip: 'sbt' }); k.block('trim', [x, 17, -.2], [1.2, .75, .4], { skip: 's' }); }
        for (const { u } of BAYS[i] ? bays(BAYS[i], .35, L - .35, 0) : []) { if (!up) k.block('trim', [u, 10.75, -.12], [2.5, .35, .25], { skip: 's' }); k.block('trim', [u, 13.15, -.12], [2.1, .25, .25], { skip: 's' }); }
      });
    });
    k.band('trim', ring, 17.5, 18.5, .5, { lid: false }); if (near) k.band('trim', ring, 11.4, 11.9, .2);
    // Entrance pavilion: three doors behind columns, sculpted pediment, clock storey and balustrade.
    k.wall('stone', [-5.3, -9.6], [5.3, -9.6], F, 21.4, [...[-2.9, 0, 2.9].map((u) => ({ u: 5.3 + u, w: 2, y0: 5, y1: 9.7, arch: true, depth: .5, glass: 'glass', mull: 1, bar: .06, side: 'trim' })), ...[-3.3, 3.3].map((u) => ({ u: 5.3 + u, w: 1.7, y0: 13.8, y1: 17.2, arch: true, depth: .5, glass: 'glass', side: 'trim' }))]);
    k.wall('stone', [5.3, -9.6], [5.3, -2], 12.1, 21.4); k.wall('stone', [-5.3, -2], [-5.3, -9.6], 12.1, 21.4); k.flat('trim', box(-5.3, 5.3, -9.6, -2), 21.4);
    k.block('trim', [0, 11.6, -10.3], [10.6, 1.1, 1.5], { skip: 's' }); k.poly('trim', [[-5.3, 12.15, -10.6], [5.3, 12.15, -10.6], [0, 15.3, -10.6]], [0, 0, -1]); for (const x of [-1, 1]) k.quad('trim', [x * 5.3, 12.15, -10.6], [x * 5.3, 12.15, -9.6], [0, 15.3, -9.6], [0, 15.3, -10.6], [x, 1.5, 0]);
    for (const x of near ? [-4.6, -1.9, -1.1, 1.1, 1.9, 4.6] : [-4.6, -1.5, 1.5, 4.6]) k.column('trim', x, -10.6, .36, 4.9, 11.05);
    k.block('trim', [0, 18.4, -9.75], [10.9, .5, .4], { skip: 's' }); k.poly('trim', Array.from({ length: 12 }, (_, i) => [1.35 * Math.cos(i * Math.PI / 6), 20.3 + 1.35 * Math.sin(i * Math.PI / 6), -9.8]), [0, 0, -1]); k.poly('gold', Array.from({ length: 12 }, (_, i) => [.95 * Math.cos(i * Math.PI / 6), 20.3 + .95 * Math.sin(i * Math.PI / 6), -9.95]), [0, 0, -1]);
    { const [a, b, c, d] = [[-4.9, -9.1], [4.9, -9.1], [4.9, 1], [-4.9, 1]], t = [0, 28, -2.6], u = [0, 28, 1], v = ([x, z]) => [x, 21.4, z]; k.poly('slate', [v(a), v(b), t], [0, .6, -1]); k.quad('slate', v(b), v(c), u, t, [1, .6, 0]); k.quad('slate', v(d), v(a), t, u, [-1, .6, 0]); }
    for (const s of [1, -1]) {
      // Ground-floor galleries with a terrace over them.
      const a = [5.3 * s, -9.1], b = [13.3 * s, -9.1], [c, d] = s > 0 ? [a, b] : [b, a]; k.wall('stone', c, d, F - .1, 12.1, storeys(2, 8, false).filter((o) => o.y0 < 12)); k.flat('trim', s > 0 ? box(5.3, 13.3, -9.1, -5.6) : box(-13.3, -5.3, -9.1, -5.6), 12.1); parapet(c, d, 12.1);
      // Roofs: steep pavilion roofs, a hipped mansard on each block.
      k.roof('slate', 12.9, 12.6, 18.4, 9.5, { hip: 3.3, x: s * 27.95, z: -14 });
      k.roof('slate', 16.7, 12.3, 18.4, 9.5, { hipE: s > 0 ? 3.6 : 2, hipW: s > 0 ? 2 : 3.6, x: s * 26.05, z: 8.05 });
      const lo = box(Math.min(s * 12.8, s * 31.7), Math.max(s * 12.8, s * 31.7), -12.2, 4), hi = box(Math.min(s * 15.2, s * 29.3), Math.max(s * 15.2, s * 29.3), -9.8, 1.6); k.loft('slate', lo, 18.4, hi, 21.4); k.roof('slate', 14.1, 11.4, 21.4, 6, { hip: 5.6, x: s * 22.25, z: -4.1 });
      // Pediment over the forecourt front of each pavilion.
      const x0 = s * 27.95; k.poly('stone', [[x0 - 6.4, 18.5, -20.1], [x0 + 6.4, 18.5, -20.1], [x0, 21.3, -20.1]], [0, 0, -1]); for (const h of [-1, 1]) { k.quad('trim', [x0 + h * 6.8, 18.5, -20.5], [x0, 21.5, -20.5], [x0, 21.95, -20.5], [x0 + h * 6.8, 18.95, -20.5], [0, 0, -1]); k.quad('slate', [x0 + h * 6.8, 18.95, -20.5], [x0, 21.95, -20.5], [x0, 21.95, -17.4], [x0 + h * 6.8, 18.95, -19.6], [h * .4, 1, 0]); if (near) k.quad('trim', [x0 + h * 6.8, 18.5, -20.5], [x0, 21.5, -20.5], [x0, 21.5, -20.1], [x0 + h * 6.8, 18.5, -20.1], [0, -1, 0]); }
      // The two slopes of the central range.
      const X = [s * 4, s * 20.4], sl = (z0, y0, z1, y1) => k.quad('slate', [X[0], y0, z0], [X[1], y0, z0], [X[1], y1, z1], [X[0], y1, z1], [0, 1, Math.sign(z0 - z1)]); sl(-6.1, 18.4, -1.8, 22.3); sl(-1.8, 22.3, 3.5, 24.9); sl(13.4, 18.4, 8.4, 22.3); sl(8.4, 22.3, 3.5, 24.9);
      chimney(s * 17.6, 10.4, 19.5, 28.6, 1.4, 2.4); chimney(s * 29.2, 8.05, 26.5, 29.6, 1.6, .9); chimney(s * 25.4, -14, 26.5, 30, 1.6, .9); chimney(s * 26.2, -3, 23, 28.6, 1, 2); chimney(s * 16.4, -3.6, 21.5, 27.4, 1, 2);
      if (near) {
        for (const u of [20.8, 26, 31.2]) lucarne(s * u, 18.8, 13.4, Math.PI); for (const u of [11.9, 15.9]) lucarne(s * u, 18.8, 12.6, Math.PI); for (const u of [15.5, 19.8]) lucarne(s * u, 18.8, -11.2, 0); for (const u of [7.4, 11.3]) lucarne(s * u, 18.8, -5.1, 0); for (const v of [5.4, 10.8]) lucarne(s * 33.6, 18.8, v, s * Math.PI / 2); for (const v of [-5.5, -.5]) lucarne(s * 30.8, 18.8, v, s * Math.PI / 2);
        for (const u of [18.9, 23.5, 28.6, 33.5]) urn(s * u, 13.8, 18.5, 2.6); for (const [u, z] of [[24.9, -14], [31, -14], [19.8, 8.05], [30.8, 8.05], [21, -4.1], [23.5, -4.1]]) urn(s * u, z, z === -4.1 ? 27.3 : 27.8);
      }
    }
    // Garden front: columned frontispiece before the oval saloon.
    k.wall('stone', [5.5, 18.8], [-5.5, 18.8], F, E, [...[-3.3, 0, 3.3].flatMap((u) => [{ u: 5.5 + u, w: 2.2, y0: 5, y1: 9.9, arch: true, depth: .6, glass: 'glass', mull: 1, bar: .06, side: 'trim' }, { u: 5.5 + u, w: 1.7, y0: 13.4, y1: 16.3, depth: .4, glass: 'glass', mull: 1, bar: .06, side: 'trim' }])]);
    k.block('trim', [0, 11.5, 19.5], [11, 1, 1.4], { skip: 'n' }); k.poly('stone', [[-5.9, 18.5, 19.3], [5.9, 18.5, 19.3], [0, 21.4, 19.3]], [0, 0, 1]);
    for (const x of [-1, 1]) { k.quad('trim', [x * 6, 18.5, 19.7], [0, 21.5, 19.7], [0, 22, 19.7], [x * 6, 19, 19.7], [0, 0, 1]); k.quad('slate', [x * 6, 19, 19.7], [0, 22, 19.7], [0, 22, 16.5], [x * 6, 19, 14.5], [x * .5, 1, 0]); }
    for (const x of [-5, -1.7, 1.7, 5]) { k.column('trim', x, 19.7, .5, 4.9, 11); k.block('trim', [x, 15, 18.95], [.8, 5, .3], { skip: 'nbt' }); if (near) k.lathe('trim', x, 19.7, [[.45, 12], [.36, 12.8], [.5, 14], [.2, 14.6], [.24, 14.9], [0, 15.2]], 6); }
    // The oval slate dome and its open lantern.
    const oval = circle(1, near ? 28 : 14).map(([c, s]) => [c * 9.9, 10.8 + s * 8.1]); k.band('trim', oval, 18.2, 18.9, .3);
    const n = near ? 28 : 14, m = near ? 7 : 4; k.surface('slate', (u, v) => { const t = u * 2 * Math.PI, g = v * 1.3; return [9.9 * Math.cos(g) * Math.cos(t), 18.7 + 9.9 * Math.sin(g), 10.8 + 8.1 * Math.cos(g) * Math.sin(t)]; }, n, m, { side: -1 });
    k.within({ z: 10.8 }, () => {
      const q = near ? 12 : 8; k.lathe('trim', 0, 0, [[2.75, 27.9], [2.75, 28.6], [0, 28.6]], q, { crisp: true }); if (near) { k.lathe('trim', 0, 0, [[2.6, 29.5], [2.75, 29.5], [2.75, 29.75], [2.6, 29.75]], q, { crisp: true }); for (let i = 0; i < 24; i++) { const t = i / 24 * 2 * Math.PI; k.block('trim', [2.66 * Math.cos(t), 29.05, 2.66 * Math.sin(t)], [.14, .95, .14], { skip: 'tb', r: t }); } }
      for (let i = 0; i < 8; i++) { const t = (i + .5) / 8 * 2 * Math.PI; k.lathe('trim', 1.75 * Math.cos(t), 1.75 * Math.sin(t), [[.32, 28.6], [.28, 33.6]], near ? 6 : 4); } k.lathe('trim', 0, 0, [[1.5, 33.5], [2.2, 33.6], [2.35, 34.4], [2, 34.5]], q, { crisp: true });
      k.dome('slate', 0, 0, 2.05, 34.5, 2.6, q, near ? 4 : 3); k.lathe('gold', 0, 0, [[.3, 36.9], [.25, 37.7], [.62, 38.4], [.3, 39.1], [.08, 39.4], [0, 41.4]], near ? 8 : 5);
    });
    // Moated platform: forecourt, planted side strips, garden terrace and stairs.
    const B = 'base', S = 33, N = -80, foot = -2.2, w = (a, b, y1 = F, y0 = foot) => k.wall(B, a, b, y0, y1);
    w([-S, N], [-19, N]); w([-19, N], [-4.5, N], 2); w([4.5, N], [19, N], 2); w([19, N], [S, N]); w([S, N], [S, 23.5]); w([S, 23.5], [17.5, 23.5]); w([17.5, 23.5], [17.5, 30.5]); w([17.5, 30.5], [9, 30.5]); w([-9, 30.5], [-17.5, 30.5]); w([-17.5, 30.5], [-17.5, 23.5]); w([-17.5, 23.5], [-S, 23.5]); w([-S, 23.5], [-S, N]);
    w([-19, N], [-19, -24], F, 2); w([19, -24], [19, N], F, 2); k.flat('gravel', box(-19, 19, N, -24), 2); k.quad('gravel', [-19, 2, -24], [19, 2, -24], [19, F, -20.5], [-19, F, -20.5], [0, 1, 0]);
    for (const s of [-1, 1]) { const x = (a, b) => (s > 0 ? [a, b] : [-b, -a]); k.flat('gravel', box(...x(19, 22), N, -20.5), F); k.flat('gravel', box(...x(30, S), N, -20.5), F); k.flat('gravel', box(...x(22, 30), N, -66), F); k.flat('lawn', box(...x(22, 30), -66, -24), F); k.flat('gravel', box(...x(22, 30), -24, -20.5), F); }
    k.flat('gravel', box(-S, S, -20.5, 23.5), F); k.flat('gravel', box(-17.5, 17.5, 23.5, 30.5), F);
    const steps = (x, z0, y0, z1, y1, c) => { const n = near ? c : 1, d = Math.sign(z1 - z0); for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, p = y0 + (y1 - y0) * (i + 1) / n; k.block(B, [0, (p + Math.min(y0, y1) - .4) / 2, (a + b) / 2 + 0], [x, p - Math.min(y0, y1) + .4, Math.abs(b - a)], { skip: d > 0 ? 'sb' : 'nb' }); } };
    steps(24, -17, F, -13.2, 4.9, 5); k.block(B, [0, 4, -11.35], [24, 1.8, 3.7], { skip: 'nsb' }); steps(21, 27.5, F, 24, 4.6, 5); k.block(B, [0, 3.9, 21.4], [21, 1.4, 5.2], { skip: 'nsb' });
    { const n = near ? 9 : 1; for (let i = 0; i < n; i++) { const a = 30.5 + 5 * i / n, b = 30.5 + 5 * (i + 1) / n, y = near ? F - (i + 1) * F / (n + 1) : F * .5; k.block(B, [0, (y - 2.2) / 2, (a + b) / 2], [18, y + 2.2, b - a], { skip: 'nb' }); } }
    k.quad('gravel', [-4.5, .15, -92], [4.5, .15, -92], [4.5, 2, N], [-4.5, 2, N], [0, 1, 0]); for (const s of [-1, 1]) k.poly(B, [[s * 4.5, foot, -92], [s * 4.5, .15, -92], [s * 4.5, 2, N], [s * 4.5, foot, N]], [s, 0, 0]);
    for (const [a, b, y = F] of [[[-S, N], [-19, N]], [[19, N], [S, N]], [[-19, N], [-4.5, N], 2], [[4.5, N], [19, N], 2], [[S, N], [S, -20.5]], [[-S, -20.5], [-S, N]], [[S, 23.5], [17.5, 23.5]], [[-17.5, 23.5], [-S, 23.5]], [[17.5, 23.5], [17.5, 30.5]], [[-17.5, 30.5], [-17.5, 23.5]], [[17.5, 30.5], [9, 30.5]], [[-9, 30.5], [-17.5, 30.5]]]) parapet(a, b, y);
  });
  return k.finish();
}

import { masonry, rect, bays, offset, outward } from './citadelle-lion-belfort-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z looks over the town, +X runs north-east along the barracks. y = 0 is the town side at 359 m.
// Cross-sections of the hill: [x, foot of the cliff z y, top of the cliff z y, slope in front at 1/4..4/4, ground behind at 1/3..3/3].
const ROCK = [
  [-88, 9, 27.3, 18, 54.3, 27, 25, 16, 6, 53, 41, 37], [-80, 6, 27.8, 15, 54.1, 25, 26, 16, 6, 54, 42, 39], [-72, 4, 28.3, 15, 54.2, 24, 26, 17, 7, 53, 44, 39], [-64, 4, 29.7, 14, 55.7, 25, 25, 19, 7, 54, 50, 41], [-56, 0, 28.2, 14, 56.6, 24, 25, 17, 7, 56, 54, 43], [-48, -2, 27.7, 15, 57, 23, 24, 16, 7, 57, 54, 48], [-40, -4, 26.3, 13, 57, 21, 23, 15, 7, 57, 56, 52], [-32, -7, 25.3, 6, 56.3, 20, 18, 13, 6, 56, 56, 52],
  [-27.5, -9, 27, -4.8, 49.5, 20, 18, 13, 6, 56, 56, 52], [-20, -11.5, 28, -5, 49.5, 27, 27, 27, 27, 56, 56, 52], [-12, -12.5, 29, -6.7, 50.5, 27, 27, 27, 27, 56, 56, 54], [-6, -11, 30, -6.8, 51, 27, 27, 27, 27, 56, 56, 56], [0, -10.8, 30, -6.8, 51.5, 27, 27, 27, 27, 56, 56, 56], [6, -11.5, 30, -6.8, 50.5, 27, 27, 27, 27, 56, 56, 56], [12, -12.5, 28, -5.4, 49, 27, 27, 27, 27, 56, 56, 56], [19, -12, 27, -5.3, 48.5, 25, 23, 15, 10, 56, 56, 55], [25.2, -6, 28.5, -5, 48.5, 24, 23, 15, 10, 56, 56, 54],
  [32, -4, 29.5, 4, 53, 24, 24, 14, 9, 55, 56, 53], [40, -5, 28.8, 6, 53, 26, 23, 14, 9, 53, 56, 52], [48, -7, 27.6, 4, 47.5, 27, 21, 14, 9, 48, 54, 53], [56, -2, 30.2, 6, 48.5, 26, 22, 14, 9, 50, 51, 53], [64, 0, 30.9, 10, 53, 27, 22, 14, 9, 51, 52, 52], [72, 2, 31.7, 12, 54, 27, 22, 13, 9, 54, 54, 52], [80, 4, 31.9, 13, 53, 27, 22, 14, 9, 53, 54, 52], [88, 6, 31.9, 14, 52.9, 27, 21, 14, 9, 52, 53, 53],
];
const FRONT = -45, TOE = -53, BACK = 52, HEEL = 78, SIDE = 30;
const TERRACE = [[-23, -47], [20.4, -38.4], [18.5, -13], [-26.2, -8.5]], DECK = 27.2;
// Horseshoe rampart round the courtyard, outer and inner edge, from the south-west end to the north-east one.
const OUT = [[-47, 6.5], [-47.5, 13], [-43, 21], [-34, 29], [-23.2, 36.1], [.8, 48.3], [26.2, 44.5], [39.4, 31.6], [41, 1.6]], INN = [[-27.6, 4.4], [-27.6, 8], [-27.4, 11], [-27, 13], [-26, 16], [2.3, 31.3], [23.8, 26.2], [27.9, 2.4]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // Hill: grass apron, limestone cliff, plateau and a raked fall at the back and the ends.
    const cols = near ? ROCK : ROCK.filter((c, i) => i % 2 === 0 || c[0] === 19), N = near ? 4 : 2;
    const line = (c, i) => { const [x, zf, yf, zt, yt, a, b, d, e, p, q, r] = c, L = (z0, z1, t) => z0 + (z1 - z0) * t; const cliff = Array.from({ length: N - 1 }, (_, j) => { const t = (j + 1) / N, edge = x > -29 && x < 27 ? .5 : 1; return [L(zf, zt, t ** 1.35) + rnd(i, j) * 1.5 * edge, L(yf, yt, t) + rnd(i, j + 9) * 1.4]; });
      return { x, foot: 5, top: 5 + N, pts: [[TOE, 0], [FRONT, e], [L(zf, FRONT, .75), d], [L(zf, FRONT, .5), b], [L(zf, FRONT, .25), a], [zf, yf], ...cliff, [zt, yt], [L(zt, BACK, .33), p], [L(zt, BACK, .67), q], [BACK, r], [L(BACK, HEEL, .35), r * .72], [HEEL, 0]] }; };
    const H = cols.map(line), mat = (j, x = 99) => (j >= 5 && j < 5 + N ? (Math.abs(x + .5) < 7 && j < 5 + N - 1 ? 'niche' : 'rock') : 'grass'), side = (z, l) => (l ? -26.2 + (z + 8.5) * (3.2 / -38.5) : 18.5 + (z + 13) * (1.9 / -25.4));
    for (let i = 0; i < H.length - 1; i++) for (let j = 0; j < H[i].pts.length - 1; j++) {
      const A = H[i], B = H[i + 1], mid = (A.x + B.x) / 2; if (j < 5 && A.x > -28 && B.x < 20) continue; // the lion's terrace stands here
      if (j >= 5 + N && j < 7 + N && mid > -27 && mid < 25 && A.pts[j][0] < 20 && B.pts[j][0] < 20 && j === 5 + N) continue; // courtyard and barracks
      const P = (h, q) => [q < 5 && h.x === -27.5 ? side(h.pts[q][0], 1) : q < 5 && h.x === 19 ? side(h.pts[q][0], 0) : h.x, h.pts[q][1], h.pts[q][0]], hint = j < 5 + N ? [0, 1, -1] : [0, 1, j > 7 + N ? 1 : 0];
      const [a, b, c, d] = [P(A, j), P(B, j), P(B, j + 1), P(A, j + 1)]; if ((i + j) % 2) { k.poly(mat(j, mid), [a, b, c], hint); k.poly(mat(j, mid), [a, c, d], hint); } else { k.poly(mat(j, mid), [a, b, d], hint); k.poly(mat(j, mid), [b, c, d], hint); }
    }
    for (const [h, s] of [[H[0], -1], [H.at(-1), 1]]) { const out = h.pts.map(([z, y]) => [h.x + s * SIDE * (y / 56) ** .8, z]); for (let j = 0; j < h.pts.length - 1; j++) { const [z0, y0] = h.pts[j], [z1, y1] = h.pts[j + 1]; const f = [[h.x, y0, z0], [h.x, y1, z1], [out[j + 1][0], 0, z1], ...(y0 > .1 ? [[out[j][0], 0, z0]] : [])]; k.poly('grass', f, [s, 0, 0]); if (j > 3 && j < 6 + N) k.poly('grass', f, [-s, 0, 0]); } } // the rock face folds back on itself, so both sides are drawn there

    for (const [x, l] of [[-27.5, 1], [19, 0]]) { const { pts } = H.find((h) => h.x === x), at = (q) => [side(pts[q][0], l), pts[q][1], pts[q][0]]; k.poly('wall', [at(0), at(1), [at(1)[0], 0, FRONT]], [l ? 1 : -1, 0, 0]); }

    // Bastion terrace in front of the cliff.
    const tier = (o) => TERRACE.map(([x, z], i) => [x + (i === 0 || i === 3 ? -o * .25 : o * .25), z - (i < 2 ? o : 0)]), low = tier(7.5), hedge = tier(0);
    for (const i of [0, 1, 3]) { const j = (i + 1) % 4, a = low[i], b = low[j], c = hedge[i], d = hedge[j]; k.wall('wall', a, b, 0, 14.6, i === 0 && near ? bays(6, 2, Math.hypot(b[0] - a[0], b[1] - a[1]) - 2, { w: 1.1, y0: 9.5, y1: 11.3, depth: .3, glass: 'glass' }) : []); k.quad('grass', [a[0], 14.9, a[1]], [b[0], 14.9, b[1]], [d[0], 25.4, d[1]], [c[0], 25.4, c[1]], [i === 1 ? 1 : i === 3 ? -1 : 0, 1, i ? 0 : -1]); k.wall('wall', c, d, 25.4, DECK + .5); }
    k.band('trim', low, 14.4, 15, .35); k.poly('grass', TERRACE.map(([x, z]) => [x, DECK - .2, z]), [0, 1, 0]); k.quad('grass', [-26.2, DECK - .2, -8.5], [18.5, DECK - .2, -13], [18.5, 28.6, -10], [-26.2, 28.6, -6], [0, 1, -.3]);

    // Ground behind the terrace, just under the surface: closes the slivers where its back corners meet the slope.
    k.wall('grass', [-28.9, -8.9], [20.6, -11.9], 16, 26.85); k.poly('grass', [[-28.9, 26.85, -8.9], [20.6, 26.85, -11.9], [20.6, 26.85, -5], [-28.9, 26.85, -5]], [0, 1, 0]);

    // Barracks of Vauban's castle, raised in red sandstone by Haxo.
    const X0 = -27.5, X1 = 25.2, Z0 = -5.3, Z1 = 10.1, F = X1 - X0, top = 67, win = (n, a, b, y, h = 1.9) => bays(n, a, b, { w: near ? 1.2 : 1.7, y0: y, y1: y + h, depth: .3, glass: 'glass', side: 'trim', mull: 1, bar: .06 });
    k.wall('stone', [X0, Z0], [X1, Z0], 47, top, [...win(9, 1, F - 1, 63), ...win(9, 1, F - 1, 59.2), ...win(3, 1, F / 3 - 1, 55.2), ...win(3, F * 2 / 3 + 1, F - 1, 55.2)]);
    k.wall('stone', [X1, Z0], [X1, Z1], 47, top, [...win(2, 2, 13.4, 63), ...win(2, 2, 13.4, 59.2)]); k.wall('stone', [X0, Z1], [X0, Z0], 47, top, [...win(2, 2, 13.4, 63), ...win(2, 2, 13.4, 59.2)]);
    k.wall('stone', [X1, Z1], [X0, Z1], 56.3, top, [...win(11, 1, F - 1, 63.4), ...win(11, 1, F - 1, 59.8, 1.7), ...bays(near ? 11 : 6, 1, F - 1, { w: 1.8, y0: 56.4, y1: 59, arch: true, depth: .3, glass: 'glass' })]);
    k.wall('stone', [-10.8, -6.9], [8.1, -6.9], 48, 58.2, win(4, .8, 18.1, 54.6)); k.wall('stone', [8.1, -6.9], [8.1, Z0], 48, 58.2); k.wall('stone', [-10.8, Z0], [-10.8, -6.9], 48, 58.2); k.flat('gravel', [[-10.8, -6.9], [8.1, -6.9], [8.1, Z0], [-10.8, Z0]], 58.2); k.block('trim', [-1.35, 58.35, -6.95], [19.5, .5, .5], { skip: '' });
    const ring = rect(F, Z1 - Z0, (X0 + X1) / 2, (Z0 + Z1) / 2); for (const y of near ? [58.4, 62.2] : []) k.block('trim', [(X0 + X1) / 2, y, Z0 - .07], [F, .25, .14], { skip: 's' }); k.band('trim', ring, 66.1, 66.8, .4); k.walls('stone', offset(ring, -.6).reverse(), 66.3, top, null, { keep: true }); k.flat('stone', ring, top, true, [offset(ring, -.6).reverse()]); k.flat('gravel', offset(ring, -.6), 66.3);
    k.tube('trim', [-3, 66.3, 3], [-3, 80, 3], .16, .08); // flagstaff

    // Courtyard and the horseshoe rampart that closes it.
    k.flat('gravel', outward([[X0 + 1, Z1], [X1 - 1, Z1], ...[...INN].reverse()]), 56.45);
    const n = OUT.length, inn = [...INN.slice(0, 7), [26.6, 15], [25.3, 2.4]], crest = 64.2;
    for (let i = 0; i < n - 1; i++) { const a = OUT[i], b = OUT[i + 1], e = inn[i], f = inn[i + 1], o = [b[1] - a[1], 0, a[0] - b[0]].map((v) => -v);
      k.quad('stone', [a[0], 51, a[1]], [b[0], 51, b[1]], [b[0], crest, b[1]], [a[0], crest, a[1]], o); k.quad('grass', [a[0], crest, a[1]], [b[0], crest, b[1]], [f[0], 63.2, f[1]], [e[0], 63.2, e[1]], [0, 1, 0]); if (i > 3 && i < n - 2) k.quad('stone', [e[0], 56.2, e[1]], [f[0], 56.2, f[1]], [f[0], 63.2, f[1]], [e[0], 63.2, e[1]], o.map((v) => -v)); else if (i === n - 2) k.quad('stone', [e[0], 56.2, e[1]], [f[0], 56.2, f[1]], [f[0], 63.2, f[1]], [e[0], 63.2, e[1]], [-1, 0, 0]);
      if (near) k.quad('trim', [a[0] * 1.004, 62.6, a[1] * 1.004], [b[0] * 1.004, 62.6, b[1] * 1.004], [b[0] * 1.004, 63, b[1] * 1.004], [a[0] * 1.004, 63, a[1] * 1.004], o); }
    for (const i of [0, n - 1]) { const a = OUT[i], e = inn[i]; k.poly('stone', [[a[0], 48, a[1]], [a[0], crest, a[1]], [e[0], 63.2, e[1]], [e[0], 48, e[1]]], [0, 0, -1]); }
    // Curtain walls along the edge of the cliff on both sides.
    for (const part of [ROCK.filter((c) => c[0] < -45), ROCK.filter((c) => c[0] > 40)]) for (let i = 0; i < part.length - 1; i++) { const [a, b] = [part[i], part[i + 1]], h = (c) => c[4] + (c[0] < 0 ? 3.4 : c[0] < 50 ? 9 : 5); k.wall('wall', [a[0], a[3] + .3], [b[0], b[3] + .3], 44, Math.min(h(a), h(b)), [], { top: [[Math.hypot(b[0] - a[0], b[3] - a[3]), h(b)], [0, h(a)]] }); k.quad('wall', [a[0], 47, a[3] + 1.7], [b[0], 47, b[3] + 1.7], [b[0], h(b), b[3] + 1.7], [a[0], h(a), a[3] + 1.7], [0, 0, 1]); k.quad('trim', [a[0], h(a), a[3] + .3], [b[0], h(b), b[3] + .3], [b[0], h(b), b[3] + 1.7], [a[0], h(a), a[3] + 1.7], [0, 1, 0]); }

    // Bartholdi's lion, 19 m long and 10.6 m high, turned to its left on a rubble plinth.
    k.within({ x: -1.5, y: 30.1, z: -14.2 }, () => {
      const nu = near ? 12 : 7, nv = near ? 7 : 4, ell = (c, r, tilt = 0, m = 'lion') => { const C = Math.cos(tilt), S = Math.sin(tilt); k.patch(m, (u, v) => { const t = u * Math.PI * 2, p = (v - .5) * Math.PI, x = r[0] * Math.cos(p) * Math.cos(t), y = r[1] * Math.sin(p), z = r[2] * Math.cos(p) * Math.sin(t); return [c[0] + x * C - y * S, c[1] + x * S + y * C, c[2] + z]; }, nu, nv, (u, v) => { const t = u * Math.PI * 2, p = (v - .5) * Math.PI, x = Math.cos(p) * Math.cos(t), y = Math.sin(p); return [x * C - y * S, x * S + y * C, Math.cos(p) * Math.sin(t)]; }); };
      const limb = (path, radii) => { for (let i = 0; i < path.length - 1; i++) k.tube('lion', path[i], path[i + 1], radii[i], radii[i + 1], near ? 8 : 5); };
      k.block('wall', [0, -1.6, .6], [20.4, 2.8, 6.4], { skip: 'b' }); k.block('lion', [0, .1, .6], [19.4, .7, 5.6], { skip: 'b' });
      ell([2.4, 3.2, .4], [5.4, 2.5, 2.2], -.16); ell([6.2, 2.6, .3], [2.7, 2.5, 2.4], .2); // barrel and haunch
      ell([-1.9, 4.6, .3], [3.2, 3.6, 2.3], .3); // chest and shoulders
      // Mane: heavy locks cut as flat facets from the crown down between the forelegs.
      const mane = [[2.6, -4.6, 1.1, 1.2], [4.3, -4.3, 2.1, 2.2], [6.2, -3.8, 2.75, 2.75], [8, -3.3, 2.75, 2.7], [9.5, -3, 2.35, 2.3], [10.6, -3.1, 1.5, 1.55], [11, -3.3, .5, .6]], M = near ? 18 : 9;
      const lock = (r, i) => { const [y, cx, a, b] = mane[r], t = (i + (r % 2) * .5) / M * Math.PI * 2, f = near && r && r < 5 ? 1 + ((i + r) % 2 ? .1 : -.06) : 1; return [cx + Math.cos(t) * a * f, y + (near && (i + r) % 2 ? -.35 : 0), Math.sin(t) * b * f]; };
      for (let r = 0; r < mane.length - 1; r++) for (let i = 0; i < M; i++) { const o = r % 2, a = lock(r, i), b = lock(r, i + 1), h = (q) => { const x = (q[0][0] + q[1][0] + q[2][0]) / 3 - mane[r][1], z = (q[0][2] + q[1][2] + q[2][2]) / 3; return [x, r > 3 ? 1.5 : .2, z]; }; const up = o ? [lock(r + 1, i), lock(r + 1, i + 1)] : [lock(r + 1, i - 1), lock(r + 1, i)]; const f1 = [a, b, up[1]], f2 = [a, up[1], up[0]]; k.poly('stone', f1, h(f1)); k.poly('stone', f2, h(f2)); }
      ell([-5, 8.9, 0], [1.6, 1.55, 1.55], 0); ell([-6.2, 8.85, 0], [1.25, .85, 1.1], .12); ell([-5.9, 7.65, 0], [1.05, .5, .85], .1); // skull, muzzle, open jaw
      if (near) { k.block('niche', [-6.1, 8.1, 0], [1.5, .5, 1.3], { skip: '' }); k.block('stone', [-7.25, 9.15, 0], [.4, .45, .8], { skip: '' }); for (const z of [-1, 1]) { ell([-4.3, 10.3, z * 1.45], [.5, .55, .35]); k.block('niche', [-6, 9.6, z * .78], [.5, .3, .35], { skip: '' }); k.block('lion', [-5.75, 9.95, z * .72], [.9, .3, .75], { skip: '' }); } }
      for (const z of [-1.7, 1.6]) { limb([[-3.4, 4.6, z], [-5.7, 2.8, z], [-8, 1.1, z]], [1.6, 1.2, .9]); ell([-8.6, 1, z], [1.25, .7, .95]); }
      limb([[7, 1.9, -1.8], [4.6, 1, -2.1], [2.4, .85, -2.1]], [1.1, .85, .65]); ell([1.9, .8, -2.1], [1, .5, .7]);
      limb([[8.4, 2.2, -.2], [9.2, 1.1, -.9], [8.4, .8, -2], [6, .8, -2.4]], [.55, .5, .42, .5]);
    });
  });
  return k.finish();
}

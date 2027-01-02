import { masonry, outward, offset, circle, rect, bays } from './hotel-dieu-saint-jacques-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** River side of the bent main wing from the north-west corner to the Pont Neuf end, and the court side opposite. */
const RIVER = [[-37, -82], [5, -43], [14, -31], [34, 25]], COURT = [[-52.5, -65.3], [-12.5, -28.5], [-7, -21], [17, 31]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { white: 'stone', brickDark: 'brick', grey: 'stone' } }), { near } = k;
  const edge = near ? .32 : .6;
  /** Rows of bays on a wall seen from outside; every row is [y0, y1, width, options]. */
  const rows = (L, n, list, u0 = 1.2, u1 = L - 1.2) => list.flatMap(([y0, y1, w, o = {}]) => bays(o.n || n, u0, u1, { w, y0, y1, depth: .35, side: 'stone', ...o }));
  /** A wall (outside on the left hand) with its stone courses. */
  const front = (a, c, H, openings, courses = [], tops = H) => { k.wall('brick', a, c, 0, H, openings, tops === H ? {} : { top: tops }); const L = dist(a, c), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => { for (const y of near ? courses : courses.slice(1, 2)) k.block('stone', [L / 2, y, -edge / 2], [L, near ? .4 : .55, edge], { skip: 's' }); }); };
  /** Tiled roof on four eaves corners a-b and d-c, with the ridge between the middles of the ends; hips at either end. */
  const roof = (ring, eave, ridge, hipA = 0, hipB = 0, over = .9) => {
    const [a, b, c, d] = ring, L = dist(mix(a, d, .5), mix(b, c, .5)), R = offset(outward(ring), over), at = (p) => R.reduce((m, q) => (dist(q, p) < dist(m, p) ? q : m)), [A, B, C, D] = [a, b, c, d].map(at);
    const ra = mix(mix(A, D, .5), mix(B, C, .5), hipA / L), rb = mix(mix(A, D, .5), mix(B, C, .5), 1 - hipB / L), P = (p, y) => [p[0], y, p[1]], E = eave + .15;
    k.quad('tile', P(A, E), P(B, E), P(rb, ridge), P(ra, ridge), [0, 1, 0]); k.quad('tile', P(D, E), P(C, E), P(rb, ridge), P(ra, ridge), [0, 1, 0]);
    for (const [p, q, r, h, m] of [[A, D, ra, hipA, B], [B, C, rb, hipB, A]]) k.poly(h ? 'tile' : 'brick', [P(p, E), P(q, E), P(r, ridge)], h ? [0, 1, 0] : [p[0] - m[0], 0, p[1] - m[1]]);
    k.flat('stone', R, E, false);
  };
  /** Plain range: walls with rows of windows on every side, tiled roof. */
  const range = (ring, eave, ridge, list, step, hips = [0, 0]) => { const r = outward(ring); r.forEach((p, i) => { const q = r[(i + 1) % r.length], L = dist(p, q); front(p, q, eave, rows(L, Math.max(1, Math.round((L - 2) / step)), list)); }); roof(ring, eave, ridge, ...hips); };

  // ---- Main wing along the Garonne, bent in the middle.
  const H1 = 19.2, H2 = 18.4, basement = [.3, 2.2, 1.1], attic3 = (L, n, from) => Array.from({ length: n }, (_, i) => 1.2 + (i + .5) * (L - 2.4) / n).flatMap((u, i) => (i >= from ? [-1.25, 0, 1.25] : [0]).map((s) => ({ u: u + s, w: i >= from ? .8 : 1.05, y0: 16.7, y1: 18, depth: .3, side: 'stone' })));
  const tall = (y0, y1, w = 1.35) => [y0, y1, w, { arch: .22, steps: 4, mull: 1, bar: .07, depth: .48 }];
  const river = [tall(4, 9.4), tall(11.6, 15)];
  // `front` runs with the outside on its left: the river side from north-west to south-east.
  { const L = dist(RIVER[2], RIVER[3]), low = rows(L, 11, [basement]).filter((_, i) => i !== 1 && i !== 2); front(RIVER[2], RIVER[3], H2, [...low, ...[1.5, 2.5].map((i) => ({ u: 1.2 + i * (L - 2.4) / 11, w: 3.3, y0: 0, y1: 2.9, arch: true, depth: near ? 1.2 : .6, glass: 'door', side: 'stone', keepDepth: true })), ...rows(L, 11, river), ...attic3(L, 11, 0)], [3.5, 10.4, 16.1]); }
  { const L = dist(RIVER[0], RIVER[1]); front(RIVER[0], RIVER[1], H1, [...rows(L, 12, [basement, ...river]), ...attic3(L, 12, 7)], [3.5, 10.4, 16.1]); }
  // Court side, south to north, with paired small windows under the eaves.
  { const L = dist(COURT[3], COURT[2]); front(COURT[3], COURT[2], H2, [...rows(L, 14, [[.6, 3, 1.3, { arch: .2, steps: 4 }], tall(5.2, 9.2, 1.5), tall(10.9, 14.3, 1.5)]), ...rows(L, 28, [[15.9, 17.4, .85, { arch: .3, steps: 4 }]])], [4.3, 10.1, 15.1]); }
  { const L = dist(COURT[1], COURT[0]); front(COURT[1], COURT[0], H1, [...rows(L, 13, [[.6, 3, 1.3, { arch: .2, steps: 4 }], tall(5.2, 9.2, 1.4), tall(10.9, 14.3, 1.4)]), ...rows(L, 26, [[16, 17.3, .8]])], [4.3, 10.1, 15.1]); }
  // Ends of the wing.
  front(RIVER[3], COURT[3], H2, rows(dist(RIVER[3], COURT[3]), 4, [basement, ...river, [16.7, 18, 1]]), [3.5, 10.4, 16.1]);
  front(COURT[0], RIVER[0], H1, rows(dist(COURT[0], RIVER[0]), 4, [basement, ...river, [16.7, 18, 1]]), [3.5, 10.4, 16.1]);
  // Roof: two slopes that follow the bend, hipped at both ends.
  { const ring = [...RIVER, ...[...COURT].reverse()], O = offset(outward(ring), .95), near2 = (p) => O.reduce((m, q) => (dist(q, p) < dist(m, p) ? q : m)), A = RIVER.map(near2), C = COURT.map(near2), eave = [H1, H1, H2, H2], top = [23, 23, 22.1, 22];
    const mid = A.map((p, i) => mix(p, C[i], .5)); mid[0] = mix(mid[0], mid[1], 9.5 / dist(mid[0], mid[1])); mid[3] = mix(mid[3], mid[2], 8.5 / dist(mid[3], mid[2]));
    const P = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < 3; i++) for (const S of [A, C]) k.quad('tile', P(S[i], eave[i] + .15), P(S[i + 1], eave[i + 1] + .15), P(mid[i + 1], top[i + 1]), P(mid[i], top[i]), [0, 1, 0]);
    for (const i of [0, 3]) k.poly('tile', [P(A[i], eave[i] + .15), P(C[i], eave[i] + .15), P(mid[i], top[i])], [0, 1, 0]);
    k.flat('stone', O, H2 + .14, false); for (let i = 0; i < 2; i++) for (const S of [A, C]) k.quad('stone', P(S[i], H2 + .14), P(S[i + 1], H2 + .14), P(S[i + 1], eave[i + 1] + .15), P(S[i], eave[i] + .15), S === A ? [1, 0, -1] : [-1, 0, 1]);
    // Chimneys along the ridge and the bell turret on the bend.
    for (const [j, t] of [[0, .12], [0, .5], [0, .82], [2, .42], [2, .6], [2, .8]]) { const p = mix(mid[j], mid[j + 1], t); k.block('brickDark', [p[0] - 1.6, 22.9, p[1] + .8], [1.5, 2.2, 1.1], { r: j ? 1.23 : .74 }); }
    k.within({ x: -3.2, z: -32.4, r: .88 }, () => {
      const W = 1.65, Z = .75; for (const s of [-1, 1]) { const a = s < 0 ? [-W, -Z] : [W, Z], c = s < 0 ? [W, -Z] : [-W, Z]; k.wall('brick', a, c, 20.6, 26.1, [{ u: W, w: 1.25, y0: 23.5, y1: 25.6, arch: true, glass: null, depth: Z * 2 * (s < 0 ? 1 : 0), side: 'brick' }]); }
      for (const s of [-1, 1]) k.quad('brick', [s * W, 20.6, -Z], [s * W, 20.6, Z], [s * W, 26.1, Z], [s * W, 26.1, -Z], [s, 0, 0]);
      k.block('stone', [0, 26.2, 0], [4, .3, 2.1], { skip: '' }); k.roof('tile', 4.1, 2.2, 26.35, .65, { hip: 1.6 }); if (near) k.lathe('door', 0, 0, [[.42, 23.9], [.32, 24.4], [0, 24.7]], 8); else k.block('door', [0, 24.2, 0], [.8, .8, .8], { skip: '' });
    });
  }
  // Pavilion on the court side of the bend: arched door, niche, window, clock in the pediment.
  { const a = COURT[2], c = COURT[1], L = dist(a, c), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => {
    const D = 1.1, x0 = .1, x1 = L - .1, m = L / 2, top = 18.3; k.wall('brick', [x0, -D], [x1, -D], 0, top, [{ u: m - x0, w: 2.6, y0: 1.6, y1: 5.6, arch: true, depth: .7, glass: 'door', side: 'stone', keepDepth: true }, { u: m - x0, w: 1.6, y0: 10.9, y1: 14.2, depth: .4, side: 'stone', mull: 1 }]);
    for (const [x, s] of [[x0, -1], [x1, 1]]) k.quad('brick', [x, 0, -D], [x, 0, 1], [x, top, 1], [x, top, -D], [s, 0, 0]);
    for (const x of [x0 + .55, x1 - .55]) k.block('stone', [x, top / 2, -D - edge / 2], [near ? .8 : 1, top, edge], { skip: 'sb' }); for (const y of near ? [6.6, 10.1, 15.1] : [10.1]) k.block('stone', [m, y, -D - edge / 2 - .02], [L - .2, .4, edge + .06], { skip: 's' });
    k.block('stone', [m, top + .25, -.25], [L + .8, .5, 2.7], { skip: '' }); k.poly('stone', [[-.3, top + .5, -D - .3], [L + .3, top + .5, -D - .3], [m, 21.9, -D - .3]], [0, 0, -1]);
    for (const s of [-1, 1]) k.quad('tile', [m + s * (L / 2 + .5), top + .4, -D - .55], [m, 22.1, -D - .55], [m, 22.1, 9], [m + s * (L / 2 + .5), top + .4, 9], [s, 2, 0]);
    k.poly('white', circle(near ? 1 : 1.1, near ? 16 : 8).map(([p, q]) => [m + p, 19.95 + q, -D - (near ? .56 : .9)]), [0, 0, -1]); if (near) { k.block('door', [m, 20.3, -D - .6], [.12, .7, .06], { skip: 's' }); k.block('door', [m + .25, 19.95, -D - .6], [.5, .12, .06], { skip: 's' }); }
    k.poly('stone', [[m - 2.2, 6.9, -D - .6], [m + 2.2, 6.9, -D - .6], [m, 8.2, -D - .6]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('stone', [m + s * 2.2, 6.9, -D - .6], [m, 8.2, -D - .6], [m, 8.2, -D], [m + s * 2.2, 6.9, -D], [s, 1, 0]); if (near) k.block('white', [m, 9.1, -D - .2], [.6, 1.6, .4], { skip: 's' });
    for (let i = 0; i < (near ? 5 : 2); i++) { const n = near ? 5 : 2, h = 1.6 * (n - i) / n; k.block('stone', [m, h / 2, -D - .5 - i * 2.6 / n - .3], [5 + i * .5, h, near ? 1 : 1.8]); }
  }); }
  // River side of the bend: one tall glazed bay under a pediment, above the stump of the old bridge.
  { const a = RIVER[1], c = RIVER[2], L = dist(a, c), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: a[0], z: a[1], r }, () => {
    const m = L / 2, W = 3.6, D = 1.05; k.wall('brick', [0, 0], [L, 0], 0, H2);
    k.wall('brick', [m - W, -D], [m + W, -D], 0, 18.6, [{ u: W, w: 2.5, y0: 4.4, y1: 7.6, depth: .4, glass: 'door', side: 'stone', keepDepth: true }, { u: W, w: 3, y0: 8.8, y1: 15.6, arch: true, depth: .5, side: 'stone', mull: 2, bar: .08 }]);
    for (const s of [-1, 1]) { k.quad('brick', [m + s * W, 0, -D], [m + s * W, 0, 0], [m + s * W, 18.6, 0], [m + s * W, 18.6, -D], [s, 0, 0]); k.block('stone', [m + s * (W - .4), 11.4, -D - edge / 2], [.7, 14.4, edge], { skip: 's' }); k.quad('tile', [m + s * (W + .7), 18.7, -D - .7], [m, 21.8, -D - .7], [m, 21.8, 8], [m + s * (W + .7), 18.7, 8], [s, 1.4, 0]); }
    k.block('stone', [m, 18.55, -.2], [2 * W + .9, .5, 2.2], { skip: '' }); k.poly('stone', [[m - W - .4, 18.8, -D - .4], [m + W + .4, 18.8, -D - .4], [m, 21.6, -D - .4]], [0, 0, -1]);
    if (near) k.poly('door', circle(.65, 10).map(([p, q]) => [m + p, 19.9 + q, -D - .66]), [0, 0, -1]);
    // The arch that still ties the wall to the pier, then the broken pier itself.
    const Z0 = -D + .1, Z1 = -8.6, X = 3.4; for (const s of [-1, 1]) { const p = s < 0 ? [m - X, Z0] : [m + X, Z1], q = s < 0 ? [m - X, Z1] : [m + X, Z0]; const f = s < 0 ? [q, p] : [q, p]; k.wall('brick', f[0], f[1], 0, 4.4, [{ u: (Z0 - Z1) / 2, w: 6, y0: 0, y1: 3, arch: 2.6, glass: null, depth: s < 0 ? X * 2 : 0, side: 'brickDark' }]); }
    k.quad('tile', [m - X, 4.4, Z0], [m + X, 4.4, Z0], [m + X, 4.4, Z1], [m - X, 4.4, Z1], [0, 1, 0]);
    const pier = [[m - 5.6, Z1], [m + 5.6, Z1], [m + 6.6, -13], [m + 4.6, -18.6], [m, -20.4], [m - 5, -18.6], [m - 6.2, -13]]; k.prism('brick', pier, 0, 4.4, { cap: 'tile' }); if (near) k.band('stone', pier, 4.3, 4.75, .3, {});
  }); }

  // ---- West wing, broad and tall, with two rows of great windows to the court.
  { const R = [[-58, -25], [-36, 48], [-55.5, 54], [-76, -9]], H = 20.6, big = (y0, y1, w = 1.7) => [y0, y1, w, { mull: 1, bar: .08, depth: .48 }], great = [[.8, 3.2, 1.6], big(6.6, 11.2), big(13.7, 18.4)];
    front(R[0], R[1], H, rows(dist(R[0], R[1]), 14, great), [4.8, 12.4]);
    { const L = dist(R[1], R[2]); front(R[1], R[2], H, [...rows(L, 2, great, .8, 10.4), ...rows(L, 2, [[.9, 2.8, 1.2], [6.9, 9, 1.2], [12.4, 14.6, 1.2], [16.6, 18.2, 1.2]], 10.6, L - .8)], [4.8]); }
    front(R[2], R[3], H, rows(dist(R[2], R[3]), 14, [[.9, 3, 1.3], [6.9, 9.6, 1.3], [12.4, 14.8, 1.3], [16.6, 18.2, 1.2]]), [4.8]); front(R[3], R[0], H, []);
    roof(R, H, 24.2, 0, 10); for (const t of [.25, .55, .8]) { const p = mix(mix(R[0], R[3], .5), mix(R[1], R[2], .5), t); k.block('brickDark', [p[0] + 1.8, 24, p[1]], [1.4, 1.8, 1.1], { r: 1.27 }); } }

  // ---- Link range between the wings: tall windows, then a gallery of arches under the eaves.
  { const court = [[-34, -48], [-56.5, -26.6]], H = 15.6, C = [[-33, -47.7], [-79, -4.6], [-90.5, -16.8], [-45, -59.4]];
    const L = dist(court[1], court[0]); front(court[0], court[1], H, [...rows(L, 8, [[.6, 3.2, 1.5], tall(5.4, 9.8, 1.6)]), ...rows(L, 14, [[11.6, 14.4, 1.45, { arch: true, steps: near ? 6 : 3 }]])], [4.4, 11]);
    const w = [[-76.5, -30], [-56, -50]]; front(...w, H, [...rows(dist(...w), 7, [[.6, 3.2, 1.4], tall(5.4, 9.8, 1.5), [12, 14, 1.2]])], [4.4, 11]);
    front([-68, -14.9], C[1], H, []); front(C[1], C[2], H, rows(dist(C[1], C[2]), 3, [[.8, 3.2, 1.4], [6, 9, 1.4], [12, 14, 1.2]])); front(C[2], [-76.5, -30], H, []);
    roof(C, H, 17.7, 0, 5); }

  // ---- The older courts towards La Grave.
  const small = [[.8, 3.2, 1.3], [5.6, 8.6, 1.3], [11, 13.4, 1.2]];
  range([[-88, -108], [-50.5, -75], [-59.4, -64.9], [-97, -98]], 17.8, 20.2, [...small, [15.2, 16.8, 1]], 3.6, [0, 0]);
  range([[-73, -66], [-54, -49], [-44, -60], [-63, -77]], 16, 18, small, 3.8);
  range([[-88, -72], [-76, -61], [-69, -69], [-81, -80]], 11.4, 13.4, small.slice(0, 2), 3.6, [3, 0]);
  range([[-118, -82], [-77, -27.5], [-88.5, -19.5], [-129.5, -73.5]], 14.3, 16.4, small, 3.9, [0, 0]);
  range([[-126, -42.5], [-105.5, -57], [-96.5, -43], [-116, -29]], 11.8, 14.6, small.slice(0, 2), 3.8);
  range([[-105, -13], [-88, -25.5], [-79.5, -13.5], [-97, -2]], 8.8, 11, small.slice(0, 2), 3.8);
  range([[-116, -86], [-97.5, -98.5], [-91, -89.5], [-109, -77]], 4.9, 6.5, small.slice(0, 1), 4);
  range([[-143.5, -64.5], [-127, -76.5], [-122, -68.5], [-138.5, -57.5]], 8.8, 10.2, small.slice(0, 2), 3.8);
  k.prism('brick', [[-149, -73], [-137, -82], [-131.5, -74], [-143.5, -65]], 0, 6.8, { cap: 'grey' }); k.prism('brick', [[-138, -57], [-122.5, -68], [-111, -52.5], [-126, -42]], 0, 4.6, { cap: 'grey' });
  if (near) for (let i = 0; i < 9; i++) k.block('glass', [-129 + (i % 3) * 4.4 + Math.floor(i / 3) * 3.2, 4.85, -57 - (i % 3) * 3 + Math.floor(i / 3) * 4.4], [1.7, .5, 1.7], { r: -.6 });
  return k.finish();
}

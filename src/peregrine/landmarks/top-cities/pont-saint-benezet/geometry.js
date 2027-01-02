import { masonry, rect, circle, outward, offset } from './pont-saint-benezet-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the bridge from its broken river end to the town bank, +Z is the downstream side.
// y = 0 is the river; the bank stands about 2.8 m higher and simply covers the feet there.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { pale: 'stone', dark: 'stone', trim: 'stone', bronze: 'void' } }), { near } = k;
  const A = -2.65, B = 2.7, X0 = -82.6, X1 = 83, steps = near ? 18 : 9;
  const PROFILE = [[X0, 11], [-40, 10.6], [0, 10.1], [40, 9.5], [60, 9], [X1, 8.1]];
  const top = (x) => { for (let i = 1; i < PROFILE.length; i++) if (x <= PROFILE[i][0]) { const [a, p] = PROFILE[i - 1], [b, q] = PROFILE[i]; return p + (q - p) * (x - a) / (b - a); } return PROFILE.at(-1)[1]; };
  const arches = [[-75.6, -42, 9.3], [-32, -2.8, 8.9], [9.2, 34, 8.5], [52.5, 77.5, 6.9]].map(([a, b, y]) => ({ x: (a + b) / 2, w: b - a, y0: 0, y1: y, arch: Math.min(y - .6, (b - a) / 2 - .5), glass: null, steps }));
  const vents = [[-36.2, 2.5, 4.7, 8.6], [-1.2, 1.7, 5, 7.4], [3.2, 2.4, 4.6, 8], [7.6, 1.7, 5, 7.4], [39.6, 2.2, 4.6, 7.6]].map(([x, w, y0, y1]) => ({ x, w, y0, y1, arch: true, glass: null, steps: near ? 8 : 5 }));
  let seed = 977; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const c = (A + B) / 2, half = (B - A) / 2, open = [...arches, ...vents];
    for (const s of [0, 1]) k.within(s ? { x: X0 + X1, z: c, r: Math.PI } : { z: c }, () => {
      const U = (x) => (s ? X1 - x : x - X0), a = [X0, -half], b = [X1, -half];
      k.wall('stone', a, b, 0, 9, open.map((o) => ({ ...o, u: U(o.x), side: 'soffit' })), { top: PROFILE.map(([x, y]) => [U(x), y - .3]).sort((p, q) => q[0] - p[0]), depth: s ? 0 : 2 * half, side: 'soffit' });
      if (!near) return;
      for (const o of arches) { const r = (o.w * o.w / 4 + o.arch * o.arch) / (2 * o.arch), t = Math.asin(o.w / 2 / r), cy = o.y1 - r, n = 22, P = (q, i) => { const g = -t + 2 * t * i / n; return [U(o.x) + X0 + q * Math.sin(g), cy + q * Math.cos(g), -half - .14]; }; for (let i = 0; i < n; i++) k.quad(i % 2 ? 'stone' : 'pale', P(r, i), P(r, i + 1), P(r + .95, i + 1), P(r + .95, i), [0, 0, -1]); }
      const L = X1 - X0, used = []; for (let i = 0; i < 330; i++) { const w = .9 + rnd() * 1.6, h = .5, x = X0 + 1 + rnd() * (L - 3), y = .4 + Math.floor(rnd() * 16) * .62; if ((y < 4.4 && [[-85, -74], [-41, -31], [-2, 10]].some(([p, q]) => x + w > p && x < q)) || y + h > top(x) - .6 || y + h > top(x + w) - .6 || open.some((o) => { const g = o.arch === true ? .4 : 1.3; if (x + w < o.x - o.w / 2 - g || x > o.x + o.w / 2 + g) return false; if (o.arch === true) return y + h > o.y0 - .3 && y < o.y1 + .3; const r = (o.w * o.w / 4 + o.arch * o.arch) / (2 * o.arch) + g, dx = Math.max(0, Math.abs(x + w / 2 - o.x) - w / 2), dy = Math.max(0, y - (o.y1 - (r - g))); return dx * dx + dy * dy < r * r; }) || used.some(([p, q, v]) => v === y && x < q + .1 && x + w > p - .1)) continue; used.push([x, x + w, y]); const u = X0 + U(x + (s ? w : 0)); k.quad(rnd() > .5 ? 'dark' : 'pale', [u, y, -half - .1], [u + w, y, -half - .1], [u + w, y + h, -half - .1], [u, y + h, -half - .1], [0, 0, -1]); }
    });
    // Coping and paved deck following the gentle fall to the town.
    for (let i = 1; i < PROFILE.length; i++) { const [x0, p] = PROFILE[i - 1], [x1, q] = PROFILE[i], e = .18, a = A - e, b = B + e; k.quad('paving', [x0, p, a], [x1, q, a], [x1, q, b], [x0, p, b], [0, 1, 0]); for (const [z, s] of [[a, -1], [b, 1]]) { k.quad('trim', [x0, p - .35, z], [x1, q - .35, z], [x1, q, z], [x0, p, z], [0, 0, s]); k.quad('trim', [x0, p - .35, z], [x1, q - .35, z], [x1, q - .35, z - s * .3], [x0, p - .35, z - s * .3], [0, -1, 0]); } }
    // Broken end: the stump of the lost fifth arch.
    k.quad('dark', [X0, 0, A], [X0, 0, B], [X0, 11, B], [X0, 11, A], [-1, 0, 0]);
    k.prism('dark', [[X0 - 1.2, -1.9], [X0, -1.9], [X0, 2], [X0 - 1.2, 2]], 0, 7.4, { skip: [1] }); if (near) for (const [y, z, d] of [[8.2, -.9, .9], [9.3, 1, .7], [10.2, -.4, .5]]) k.block('dark', [X0 - d / 2, y, z], [d, .8, 1.8], { skip: 'e' });
    k.quad('stone', [X1, 0, A], [X1, 0, B], [X1, 8.1, B], [X1, 8.1, A], [1, 0, 0]);
    // Pier feet with their pointed cutwaters, in darker old stone.
    const feet = (ring, h) => { k.prism('dark', ring, 0, h, { cap: 'trim' }); if (near) for (const y of [1.3, 2.7]) k.band('trim', ring, y, y + .16, .1, { under: true, solid: true }); };
    feet([[-83.6, B], [-75, B], [-78, 8.7], [-79.2, 8.5]], 4); feet([[-83.4, A], [-83.4, -5.4], [-78.8, -10.6], [-76.3, -7], [-74.6, A]], 4.5);
    feet([[-40.4, B], [-32, B], [-34, 7.9], [-34.9, 8.4]], 3.9); feet([[-40.4, A], [-37.1, -8.5], [-36.2, -8.3], [-32, A]], 3.9);
    feet([[-1.6, B], [8, B], [6.3, 4.5], [2.8, 8.5]], 3.9);
    // Chapel of Saint Nicholas on the third pier, its apse upstream, a gabled room by the deck and an open bell gable.
    const apse = [[.7, -5.6], [.7, -7.9], [2.8, -10.6], [4.5, -11.8], [6.2, -10.6], [8.3, -7.8], [8.3, -5.6]];
    feet(offset(outward([[-.4, A], ...apse.slice(1, 6), [9, A]]), .7), 4.4);
    const slit = { w: .6, y0: 6.2, y1: 8, arch: true, depth: .35, glass: 'void', side: 'pale' }, ring = outward(apse);
    k.walls('stone', ring, 4.4, 14.3, (i, L) => (L > 1.8 && L < 4 ? [{ ...slit, u: L / 2 }, { ...slit, u: L / 2, w: .8, y0: 10.4, y1: 12.9 }] : [])); k.prism('trim', offset(ring, .25), 14.3, 14.8, { bottom: true, cap: 'roof' });
    k.wall('stone', [8.4, A], [8.4, -5.6], 4.4, 12.7, []); k.wall('stone', [8.4, -.4], [8.4, A], 9.8, 12.7); k.wall('stone', [.7, -5.6], [.7, A], 4.4, 12.4, []); k.wall('stone', [.7, A], [.7, -.4], 9.8, 12.4);
    { const e = .25, zf = -.75, R = [4.5, 14.1]; k.quad('roof', [.7 - e, 12.3, zf], [.7 - e, 12.3, -5.6], [R[0], R[1], -5.6], [R[0], R[1], zf], [-1, 2, 0]); k.quad('roof', [8.4 + e, 12.6, zf], [8.4 + e, 12.6, -5.6], [R[0], R[1], -5.6], [R[0], R[1], zf], [1, 2, 0]); }
    k.wall('stone', [8.4, -.4], [.7, -.4], 9.8, 13, [{ u: 3.9, w: 3.9, y0: 10, y1: 13.2, arch: true, depth: 1.1, glass: 'void', side: 'pale', steps: near ? 10 : 6 }], { top: [[7.7, 13], [3.9, 14.6], [0, 13.1]] }); k.wall('stone', [.7, -.9], [8.4, -.9], 12.4, 13, [], { top: [[7.7, 13.1], [3.8, 14.6], [0, 13]] });
    k.quad('trim', [.7, 13, -.4], [4.5, 14.6, -.4], [4.5, 14.6, -.9], [.7, 13, -.9], [0, 1, 0]); k.quad('trim', [8.4, 13.1, -.4], [4.5, 14.6, -.4], [4.5, 14.6, -.9], [8.4, 13.1, -.9], [0, 1, 0]);
    if (near) k.archivolt('trim', [8.4, -.4], [.7, -.4], 3.9, 11.25, 1.95, .5, .16, { steps: 10 });
    for (const s of [0, 1]) k.within(s ? { x: 9, z: -1.3, r: Math.PI } : {}, () => k.wall('stone', [6.4, -.3], [2.6, -.3], 13.6, 16.6, [{ u: 1.05, w: .95, y0: 14.6, y1: 16.6, arch: true, glass: null }, { u: 2.75, w: .95, y0: 14.6, y1: 16.6, arch: true, glass: null }], { top: [[3.8, 16.8], [3.1, 17.1], [1.9, 18.2], [.7, 17.1], [0, 16.8]], depth: s ? 0 : .7, side: 'soffit' }));
    { const P = [[2.6, 16.8], [3.3, 17.1], [4.5, 18.2], [5.7, 17.1], [6.4, 16.8]]; for (let i = 1; i < 5; i++) k.quad('trim', [P[i - 1][0], P[i - 1][1], -.3], [P[i][0], P[i][1], -.3], [P[i][0], P[i][1], -1], [P[i - 1][0], P[i - 1][1], -1], [0, 1, 0]); for (const [x, n] of [[2.6, -1], [6.4, 1]]) k.quad('stone', [x, 13, -1], [x, 13, -.3], [x, 16.8, -.3], [x, 16.8, -1], [n, 0, 0]); }
    if (!near) { for (const x of [3.65, 5.35]) for (const s of [-1, 1]) k.quad('bronze', [x - .3, 15, -.65], [x + .3, 15, -.65], [x + .15, 15.9, -.65], [x - .15, 15.9, -.65], [0, 0, s]); for (const z of [A + .1, B - .1]) for (const [a, b] of z < 0 ? [[X0 + .3, .3], [9, X1]] : [[X0 + .3, X1]]) { const xs = [a, ...PROFILE.map((p) => p[0]).filter((x) => x > a && x < b), b]; for (let i = 1; i < xs.length; i++) for (const s of [-1, 1]) k.quad('rail', [xs[i - 1], top(xs[i - 1]) + .9, z], [xs[i], top(xs[i]) + .9, z], [xs[i], top(xs[i]) + 1.06, z], [xs[i - 1], top(xs[i - 1]) + 1.06, z], [0, 0, s]); } }
    if (near) for (const x of [3.65, 5.35]) k.lathe('bronze', x, -.65, [[.34, 15], [.24, 15.4], [.15, 15.8], [0, 15.9]], 8);
    if (near) for (const z of [A + .1, B - .1]) { const from = z < 0 ? [[X0 + .3, .3], [9, X1]] : [[X0 + .3, X1]]; for (const [a, b] of from) { const n = Math.round((b - a) / 2.6); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; k.block('rail', [x, top(x) + .5, z], [.09, 1, .09], { skip: 'bt' }); if (i < n) { const x1 = a + (b - a) * (i + 1) / n; for (const h of [.55, 1.02]) for (const [dy, up] of [[.05, 1], [-.05, -1]]) k.quad('rail', [x, top(x) + h + dy, z - .06], [x1, top(x1) + h + dy, z - .06], [x1, top(x1) + h + dy, z + .06], [x, top(x) + h + dy, z + .06], [0, up, 0]); for (const h of [.55, 1.02]) for (const s of [-1, 1]) k.quad('rail', [x, top(x) + h - .05, z + s * .06], [x1, top(x1) + h - .05, z + s * .06], [x1, top(x1) + h + .05, z + s * .06], [x, top(x) + h + .05, z + s * .06], [0, 0, s]); } } } }

    // Gate tower on the bank, which the deck runs into.
    const T = outward(rect(11.6, 13, 88.8, -.1)), side = (i, L) => (L > 12 ? [{ u: L * .24, w: .8, y0: 13.6, y1: 14.8, depth: .4, glass: 'void', side: 'pale' }, { u: L * .7, w: .8, y0: 13.6, y1: 14.8, depth: .4, glass: 'void', side: 'pale' }] : [{ u: L * .55, w: .5, y0: 11, y1: 13, depth: .4, glass: 'void', side: 'pale' }]);
    k.walls('stone', T, 0, 19.2, side); k.prism('trim', offset(T, .14), 19.2, 19.5, { bottom: true, cap: 'trim' });
    // Rounded watch turrets at the corners, a low tiled roof and the slim stair turret on the town side.
    for (const x of [83.7, 93.9]) for (const z of [-5.9, 5.7]) k.lathe('stone', x, z, [[.5, 14.6], [1.5, 16.4], [1.5, 19.7], [0, 19.75]], near ? 14 : 7, { crisp: true });
    { const R = [89.5, 21.4], E = [[85.3, 19.75, -1], [94, 19.7, 1]]; for (const [x, y, s] of E) k.quad('tile', [x, y, -5.3], [x, y, 5.1], [R[0], R[1], 5.1], [R[0], R[1], -5.3], [s, 2.6, 0]); for (const [z, s] of [[-5.1, -1], [4.9, 1]]) k.poly('stone', [[85.5, 19.5, z], [93.8, 19.5, z], [89.5, 21.3, z]], [0, 0, s]); }
    if (near) for (let u = 84.9; u < 93; u += 1.1) k.block('trim', [u, 18.5, -6.85], [.4, 1.2, .5], { skip: 's' });
    k.lathe('stone', 91, 7, [[1.25, 0], [1.25, 22.6], [1.5, 23], [1.5, 23.6], [0, 23.65]], near ? 14 : 7, { crisp: true }); for (let i = 0; i < 4; i++) { const t = Math.PI / 4 + i * Math.PI / 2; k.block('stone', [91 + 1.05 * Math.cos(t), 23.9, 7 + 1.05 * Math.sin(t)], [.7, .65, .7], { skip: 'b' }); }
    k.wall('stone', [X1, B], [X1, A], 8.1, 8.2); // threshold
    k.within({ x: X1 - .12, z: .05, r: -Math.PI / 2 }, () => { k.poly('door', [[-1.4, 8.1, 0], [1.4, 8.1, 0], [1.4, 11, 0], [.9, 11.9, 0], [0, 12.3, 0], [-.9, 11.9, 0], [-1.4, 11, 0]], [0, 0, -1]); });
  });
  return k.finish();
}

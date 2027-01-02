import { masonry } from './tour-magne-nimes-parts.js';
import { SPEC, PALETTES } from './config.js';

const RAD = Math.PI / 180;
/** Corner `i` of the octagonal shaft (0 = south, then south-west, west ...) at vertex radius `r`. */
const V = (i, r = 8.15) => [SPEC.shaft[0] + r * Math.cos((89.2 + 45 * i) * RAD), SPEC.shaft[1] + r * Math.sin((89.2 + 45 * i) * RAD)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - .5; };
  /** Loose stones standing a little proud of a face: dense and irregular on rubble, sparse flat courses on facing. */
  const scatter = (mat, a, c, y0, line, open) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), rough = mat === 'rubble', dy = rough ? .62 : 1.15, du = rough ? 1.05 : 4.6, low = Math.min(...line.map((p) => p[1]));
    k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
      for (let y = y0 + .5, r = 0; y < low - .3; y += dy, r++) for (let u = .5 + (r % 2) * du / 2; u < L - .45; u += du) {
        const U = u + rnd() * du * .5, Y = y + rnd() * dy * .5, w = rough ? .55 + rnd() * .35 : 1 + rnd() * .7, h = rough ? .32 + rnd() * .16 : .26, by = rough ? .16 + rnd() * .12 : .1;
        if (U - w / 2 < .1 || U + w / 2 > L - .1 || open.some((o) => Math.abs(U - o.u) < o.w / 2 + w / 2 + .7 && Y > o.y0 - .4 && Y < o.y1 + .9)) continue;
        k.block(rough ? (rnd() > .22 ? 'stone' : 'rubble') : 'trim', [U, Y, -by / 2 + .05], [w, h, by + .1], { skip: 'sb' });
      }
    });
  };
  /**
   * One upright piece of the ruin. Points are [x, z, height, material of the edge that starts here, roughness, openings];
   * the ring runs with its outside on the left. Broken edges get a ragged crest.
   */
  const piece = (pts, y0, cap = 'rubble') => {
    const rim = [], n = pts.length;
    pts.forEach(([x, z, h, mat, rough = 0, open = []], i) => {
      const [X, Z, H] = pts[(i + 1) % n], L = Math.hypot(X - x, Z - z), m = near && rough ? Math.max(2, Math.round(L / 1.1)) : 1, line = [[0, h]];
      for (let j = 1; j < m; j++) line.push([L * (j + rnd() * .5) / m, h + (H - h) * j / m + rnd() * rough]);
      line.forEach(([u, y]) => rim.push([x + (X - x) * u / L, y, z + (Z - z) * u / L]));
      line.push([L, H]);
      if (mat) k.wall(mat, [x, z], [X, Z], y0, Math.min(...line.map((p) => p[1])), open, { top: [...line].reverse() });
      if (near && mat && L > .8) scatter(mat, [x, z], [X, Z], y0, line, open);
    });
    const c = [0, 1, 2].map((a) => rim.reduce((s, p) => s + p[a], 0) / rim.length);
    rim.forEach((p, i) => k.poly(cap, [c, p, rim[(i + 1) % rim.length]], [0, 1, 0]));
  };
  const at = (p, h, ...rest) => [p[0], p[1], h, ...rest];

  // Irregular Roman base with its two tall blind recesses.
  const recess = (u) => ({ u, w: 3.5, y0: 3.4, y1: 8.7, arch: true, depth: 2.2, glass: 'shade', side: 'rubble', keepDepth: true, steps: near ? 12 : 6 });
  const S = [2.4, 13.3], SW = [-7.4, 9.3], W = [-10.3, .7], Ls = Math.hypot(S[0] - SW[0], S[1] - SW[1]), Lw = Math.hypot(SW[0] - W[0], SW[1] - W[1]);
  piece([
    at(S, 9, 'stone', .3, [recess(Ls * .5)]), at(SW, 10.3, 'stone', .2, [recess(Lw * .5)]), at(W, 10.2, 'stone', .3), [-6.4, -.9, 10.5, 'rubble', .8],
    [-5.2, -6.4, 9.4, 'rubble', .8], [-1.5, -8.7, 10.2, 'rubble', .5], [5.5, -8.7, 10.5, 'stone', .3], [9.2, -9.3, 9.8, 'stone', .4], [11.6, -4, 10.6, 'stone', .3],
    [12.8, 1.5, 10.6, 'rubble', .6], [11.2, 6.3, 9.4, 'rubble', .8], [8.7, 9.4, 8.2, 'rubble', .6],
  ], 0);
  if (near) for (const [a, c, L] of [[S, SW, Ls], [SW, W, Lw]]) k.archivolt('trim', a, c, L / 2, 8.7 - 1.75, 1.78, .6, .12, { steps: 12 });
  // Rubble pier and small door on the north-west, low remains on the south-east, last arch of the ramp on the south.
  piece([[-5.6, -4.2, 6.2, 'rubble', .8], [-6.3, -.9, 7.6, 'rubble', .6], [-9, -1.6, 4.6, 'rubble', .8], [-9.6, -3.6, 3.2, 'rubble', .8]], 0);
  { const a = [-5.75, -4], c = [-5.2, -6.4], t = .62, p = mix(a, c, t), r = Math.atan2(c[1] - a[1], c[0] - a[0]); k.within({ x: p[0], z: p[1], r }, () => k.block('shade', [0, 1.15, -.02], [1.1, 2.3, .5], { skip: 'b' })); }
  piece([[8.7, 9.4, 5.2, 'rubble', .8], [11.2, 6.3, 6.4, null], [12.8, 1.5, 6, 'rubble', .8], [14.2, 3.7, 4.2, 'rubble', .8], [11.6, 9.4, 4, 'rubble', .8]], 0);
  piece([[8.4, 9.6, 7.9, 'rubble', .3], [8.4, 16, 6.9, 'rubble', .3], [4.7, 16, 7, 'stone', .2, [{ u: 2.35, w: 3.1, y0: .5, y1: 6, arch: true, depth: 2.6, glass: 'shade', side: 'rubble', keepDepth: true, steps: near ? 10 : 6 }]], [4.7, 11.4, 8, null]], 0);

  // Shaft: lower tier all round but for the breach on the west-south-west.
  const north = [2, 3, 4, 5, 6];
  piece([at(V(0), 15.4, 'stone'), at(V(1), 15.4, 'rubble', .8), [-2.4, 4.6, 15.4, 'rubble', .8], [-3.3, 2.7, 13.6, 'rubble', .8], ...north.map((i) => at(V(i), 15.3, 'stone')), at(V(7), 15.4, 'stone')], 8);
  // North and west crest, set back above a plain string course.
  piece([[-2, 3, 18.6, 'rubble', .8], [-4.2, 1.9, 17.2, 'rubble', .8], at(V(2, 7.5), 17, 'stone', .4), at(V(3, 7.5), 17.4, 'stone', .4), at(V(4, 7.5), 18.9, 'stone', .4), at(V(5, 7.5), 19.4, 'stone', .4), at(V(6, 7.5), 19.6, null), [6, 1, 19.6, null]], 15.2);
  // Outer shell, two tiers of facing: plain, then pilasters under a cornice.
  const SE = mix(V(0), V(7), .5), se = mix(V(0, 7.8), V(7, 7.8), .5), E = mix(V(6), V(5), .3), e = mix(V(6, 7.8), V(5, 7.8), .3), side = [[-2.1, 4.4], [-.4, 3.1]];
  piece([at(SE, 20.4, 'stone'), at(V(0), 20.4, 'stone'), at(V(1), 20.4, 'rubble', .6), at(side[0], 20.4, 'rubble', .6), at(side[1], 20.4, null), [5, 3.2, 20.4, null]], 15.2);
  piece([at(se, 27, 'stone', .3), at(V(0, 7.8), 27.7, 'stone', .2), at(V(1, 7.8), 27.4, 'rubble', .9), at(side[0], 26.6, 'rubble', .9), at(side[1], 27.8, 'rubble', .5), [3.6, 3.4, 28.6, 'rubble', .8], [5, 4.6, 27.4, 'rubble', 1]], 20.3);
  piece([at(E, 20.4, 'rubble', .5), [7, -.6, 20.4, null], [4.8, 3.2, 20.4, null], at(SE, 20.4, 'stone'), at(V(7), 20.4, 'stone'), at(V(6), 20.4, 'stone')].reverse().map((p, i, a) => { const q = a[(i + 1) % a.length]; return [p[0], p[1], p[2], q[3], q[4]]; }), 15.2);
  piece([at(e, 21, 'stone', .4), at(V(6, 7.8), 23.2, 'stone', .3), at(V(7, 7.8), 23.8, 'stone', .3), at(se, 23.8, null), [4.8, 3.2, 23.4, 'rubble', .8], [7, -.6, 21, 'rubble', .8]], 20.3);
  // Tall inner wall with its hollow north-west side, and the later blocking wall under a small tiled roof.
  const hollow = near ? 6 : 3, A = [-2.3, -.7], B = [3.9, -3.5], arc = Array.from({ length: hollow + 1 }, (_, i) => { const t = i / hollow, b = 4 * t * (1 - t) * 1.45; return [A[0] + (B[0] - A[0]) * t + .4 * b, A[1] + (B[1] - A[1]) * t + .92 * b]; });
  piece([[-.3, 2.1, 29.6, 'rubble', .7], [-2.7, 1.2, 29.4, 'rubble', .8], ...arc.map((p, i) => at(p, 29.9 + 1.3 * Math.min(1, i / hollow * 2), i < hollow ? 'stone' : 'rubble', i < hollow ? .2 : .6)), [6.1, -2.7, 31.3, 'rubble', .5], [6.5, .8, 30, 'rubble', .8], [5.3, 2.4, 28.6, 'rubble', .6]], 16.5);
  k.wall('trim', side[1].map((v, i) => v + (i ? .2 : -1)), [-1.5, 1.5], 16, 24, []);
  k.wall('shade', [-.5, 3.4], [-.6, 1.6], 24, 25.3, []);
  k.poly('tile', [[-2.1, 25, 3.9], [-2.1, 25, 1.1], [1.4, 26, 1.4], [1.4, 26, 3.6]], [0, 1, 0]); k.poly('shade', [[-2.1, 24.98, 3.9], [-2.1, 24.98, 1.1], [1.4, 25.98, 1.4], [1.4, 25.98, 3.6]], [0, -1, 0]);

  // String courses, cornices and the shallow Tuscan pilasters.
  const run = (a, c, y, h, by, mat = 'trim') => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: (a[0] + c[0]) / 2, z: (a[1] + c[1]) / 2, r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => k.block(mat, [0, y + h / 2, -by / 2 + .1], [L + by * .4, h, by + .2], { skip: 's' })); };
  const facets = [[V(0), V(1)], [SE, V(0)], [V(7), SE], [V(6), V(7)]], tops = [[V(0, 7.8), V(1, 7.8), 26.3], [se, V(0, 7.8), 26.3], [V(7, 7.8), se, 23.8], [V(6, 7.8), V(7, 7.8), 23.3]];
  for (const [a, c] of [...facets, ...[2, 3, 4, 5].map((i) => [V(i), V(i + 1)])]) run(a, c, 15.1, .4, .22);
  for (const [a, c] of facets) run(a, c, 20.1, .5, .35);
  tops.forEach(([a, c, y], j) => {
    if (y > 26) { run(a, c, 25.9, .5, .3); if (near) for (const [p, q] of [[0, .31], [.4, .63], [.74, .96]]) run(mix(a, c, p), mix(a, c, q), 26.7, .45, .42, 'stone'); }
    const n = j === 0 || j === 3 ? 4 : 2; for (let i = 0; i < n; i++) { const t = j === 0 || j === 3 ? .07 + .86 * i / 3 : (j === 1 ? [.36, .9] : [.1, .64])[i], p = mix(a, c, t); k.within({ x: p[0], z: p[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { const top = Math.min(y, 25.9); k.block('trim', [0, (20.6 + top) / 2, -.02], [.75, top - 20.6, .4], { skip: 'sb' }); }); }
  });
  // Scaffold holes scattered over the facings.
  if (near) for (const [a, c, lo, hi, n] of [[V(0), V(1), 11.5, 19.5, 9], [V(7), V(0), 11.5, 19.5, 9], [V(6), V(7), 11.5, 19.5, 8], [V(4), V(5), 11, 14.6, 5], [V(3), V(4), 11, 14.6, 5], [V(0, 7.8), V(1, 7.8), 21, 25.5, 6], [S, SW, 1, 9, 9], [SW, W, 1, 9.4, 7]]) for (let i = 0; i < n; i++) {
    const wide = a === S || a === SW, t = wide ? (i % 2 ? .84 : .16) + rnd() * .16 : (i + .5) / n + rnd() * .05, p = mix(a, c, t), y = lo + (hi - lo) * (((i * .618) % 1) + rnd() * .1 + .05);
    k.within({ x: p[0], z: p[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => k.block('shade', [0, y, 0], [.3, .34, .24], { skip: 'sewtb' }));
  }
  return k.finish();
}

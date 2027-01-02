import { masonry } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the bridge; X runs along it, Z across. y = 0 is the low quay, the Seine lies below it.
export const FEET = [-37.5, 37.5], ENDS = [-62, 62], WATER = -2.6, FOOT = -1.1, DECK = 6.6, CROWN = 15.6, HALF = 3.9;
export const deckY = (x) => DECK + 1 * (1 - (x / 62) ** 2);
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rail: 'steel', cap: 'stone', tile: 'stone' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const bar = (z, pts, w, h, mat = 'steel') => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * h / 2, ny = (b[0] - a[0]) / L * h / 2, q = (p, e, s) => [p[0] + nx * e, p[1] + ny * e, z + s * w / 2]; for (const s of [-1, 1]) k.quad(mat, q(a, -1, s), q(b, -1, s), q(b, 1, s), q(a, 1, s), [0, 0, s]); k.quad(mat, q(a, -1, -1), q(a, -1, 1), q(b, -1, 1), q(b, -1, -1), [-nx, -ny, 0]); k.quad(mat, q(a, 1, -1), q(a, 1, 1), q(b, 1, 1), q(b, 1, -1), [nx, ny, 0]); } };
    const R = HALF + .5, arch = (x, o = 0) => { const t = Math.abs(x) / 37.5; return FOOT + (CROWN + o - FOOT) * (1 - t ** 2.15); };
    // River piers: two low round-ended stone blocks a side.
    for (const x of FEET) for (const s of [-1, 1]) k.within({ x, z: s * R }, () => { k.lathe('stone', 0, 0, [[2.6, WATER - .35], [2.4, WATER + .7]], near ? 14 : 8); k.lathe('cap', 0, 0, [[2.5, WATER + .7], [2.5, WATER + 1], [.9, FOOT + .1]], near ? 14 : 8, { crisp: true }); });
    // Main arch: two curved chords with lattice between them, the lower one meeting the pier.
    const N = near ? 32 : 14, xs = [...Array(N + 1)].map((_, i) => 37.5 * Math.sin(Math.PI * (i / N - .5)));
    for (const s of [-1, 1]) {
      const z = s * R, up = xs.map((x) => [x, arch(x) + .1]), lo = xs.map((x) => { const y = arch(x), t = Math.min(1, Math.max(0, (y - DECK) / 4)); return [x * (1 - .035 * t), y - 1.35 * t - .1]; });
      if (near) { bar(z, up, .55, .34); bar(z, lo, .55, .3); for (let i = 5; i < N - 5; i++) { k.limb('steel', [up[i][0], up[i][1], z], [lo[i + 1][0], lo[i + 1][1], z], .09, .09, 3); k.limb('steel', [lo[i][0], lo[i][1], z], [lo[i][0], up[i][1], z], .08, .08, 3); } } else bar(z, up.map((p, i) => [(p[0] + lo[i][0]) / 2, (p[1] + lo[i][1]) / 2]), .55, 1.1);
      // Solid plates where the arch passes the deck and runs down to its foot.
      for (let i = 0; i < N; i++) if (up[i][1] < DECK + 3 && up[i + 1][1] < DECK + 5) { const [a, b, c, d] = [lo[i], lo[i + 1], up[i + 1], up[i]]; for (const e of [-1, 1]) k.quad('steel', [a[0], a[1] - .15, z + e * .32], [b[0], b[1] - .15, z + e * .32], [c[0], c[1] + .15, z + e * .32], [d[0], d[1] + .15, z + e * .32], [0, 0, e]); }
      // Hangers down to the deck edge.
      const h = near ? 21 : 9; for (let i = 0; i < h; i++) { const x = -27 + 54 * i / (h - 1), y = arch(x) - 1.3; if (y > deckY(x) + .8) k.block('steel', [x, (y + deckY(x) - .4) / 2, z], [near ? .16 : .24, y - deckY(x) + .4, near ? .2 : .24], { skip: 'bt' }); }
      // Side half-arches: deep plate girders springing from the same feet to the banks.
      for (const e of [-1, 1]) { const M = near ? 12 : 7; bar(z, [...Array(M + 1)].map((_, i) => { const t = i / M; return [e * (37.5 + 24.5 * t), FOOT + .3 + (DECK - .9 - FOOT) * (1 - (1 - t) ** 2) * .97]; }), .6, near ? 1.15 : 1.2); for (let i = 1; i < (near ? 7 : 3); i++) { const t = i / (near ? 8 : 5), x = e * (37.5 + 24.5 * t), y = FOOT + .3 + (DECK - .9 - FOOT) * (1 - (1 - t) ** 2) * .97; k.block('steel', [x, (y + deckY(x) - .5) / 2, z], [.2, deckY(x) - .5 - y, .26], { skip: 'bt' }); } }
      if (near) for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const t = Math.PI * i / 8, x = e * 43.2, y = 4; k.limb('steel', [x + .35 * Math.cos(t), y + .35 * Math.sin(t), z], [x + 1.35 * Math.cos(t), y + 1.35 * Math.sin(t), z], .05, .05, 3); }
    }
    // Bracing over the walkway between the arches.
    const b = near ? 11 : 5; for (let i = 0; i < b; i++) { const x = -19 + 38 * i / (b - 1), y = arch(x) + .1; k.block('steel', [x, y, 0], [.3, .3, 2 * R], { skip: 'ns' }); if (near) { k.block('steel', [x, y - 1.35, 0], [.22, .22, 2 * R], { skip: 'ns' }); if (i + 1 < b) { const q = x + 3.8, v = arch(q) + .1; for (const s of [-1, 1]) k.limb('steel', [x, y, s * R], [q, v, -s * R], .08, .08, 3); } } }
    // Low trussed ties between the feet.
    for (const x of FEET) { k.block('steel', [x * .985, 1.2, 0], [.35, .5, 2 * R], { skip: 'ns' }); if (near) for (const s of [-1, 1]) k.limb('steel', [x * .985, 1.2, s * R], [x * .93, 5, -s * R], .13, .13, 4); }
    // Cambered timber deck with steel edge beams and close railings.
    const D = near ? 24 : 10, p = [...Array(D + 1)].map((_, i) => { const x = ENDS[0] + 124 * i / D; return [x, deckY(x)]; });
    for (let i = 0; i < D; i++) { const [a, c] = [p[i], p[i + 1]]; k.quad('wood', [a[0], a[1], -HALF], [c[0], c[1], -HALF], [c[0], c[1], HALF], [a[0], a[1], HALF], [0, 1, 0]); k.quad('steel', [a[0], a[1] - .5, -HALF], [c[0], c[1] - .5, -HALF], [c[0], c[1] - .5, HALF], [a[0], a[1] - .5, HALF], [0, -1, 0]); }
    for (const s of [-1, 1]) { bar(s * (HALF + .12), p.map(([x, y]) => [x, y - .22]), .24, .62); bar(s * (HALF - .1), p.map(([x, y]) => [x, y + 1.15]), .1, .12, 'rail'); if (near) bar(s * (HALF - .1), p.map(([x, y]) => [x, y + .16]), .07, .07, 'rail'); const n = near ? 190 : 32; for (let i = 0; i <= n; i++) { const x = ENDS[0] + 124 * i / n, post = i % 8 === 0; k.block('rail', [x, deckY(x) + .57, s * (HALF - .1)], [post || !near ? .1 : .035, 1.14, post || !near ? .1 : .035], { skip: near && !post ? 'btew' : 'bt' }); } }
    if (near) for (let i = 0; i < 30; i++) { const x = -60 + i * 4.14; k.block('steel', [x, deckY(x) - .68, 0], [.25, .4, 2 * HALF + (Math.abs(x) < 28 ? 1 : 0)], { skip: 't' }); }
    // Bank towers with a tiled band and a lamp, and the steps behind them.
    for (const e of [-1, 1]) k.within({ x: e * 62, r: e * Math.PI / 2 }, () => {
      const y = deckY(62); k.block('stone', [0, (WATER - .35 + y) / 2, -1.5], [11, y - WATER + .35, 3], { skip: 'b' });
      for (const s of [-1, 1]) { k.block('stone', [s * 4.8, y + 1.1, -.9], [1.5, 2.2, 1.6], { skip: 'b' }); k.block('cap', [s * 4.8, y + 2.35, -.9], [1.8, .32, 1.9], { skip: '' }); if (near) { k.block('tile', [s * 4.8, 3.6, .1], [1.3, 1.5, .4], { skip: 's' }); k.lathe('rail', s * 4.8, -.9, [[.16, y + 2.5], [.07, y + 2.9], [.06, y + 5.6]], 6); } else k.block('rail', [s * 4.8, y + 4.1, -.9], [.14, 3.2, .14], { skip: 'bt' }); k.lathe('lamp', s * 4.8, -.9, [[.08, y + 5.5], [.3, y + 5.75], [.3, y + 6.05], [0, y + 6.3]], near ? 8 : 5); }
      k.steps('stone', 0, 7, -3, y, 20, .31, {}); for (const s of [-1, 1]) { const q = [[0, -3], [0, -9.2], [.9, -9.2], [y + .9, -3]]; k.poly('stone', q.map(([h, z]) => [s * 3.85, h, z]), [s, 0, 0]); k.poly('stone', q.map(([h, z]) => [s * 3.5, h, z]), [-s, 0, 0]); k.quad('cap', [s * 3.5, .9, -9.2], [s * 3.85, .9, -9.2], [s * 3.85, y + .9, -3], [s * 3.5, y + .9, -3], [0, 1, -.5]); k.quad('stone', [s * 3.5, 0, -9.2], [s * 3.85, 0, -9.2], [s * 3.85, .9, -9.2], [s * 3.5, .9, -9.2], [0, 0, -1]); }
    });
  });
  return k.finish();
}

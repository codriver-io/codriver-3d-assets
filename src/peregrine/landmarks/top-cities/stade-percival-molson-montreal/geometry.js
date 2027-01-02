// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Percival-Molson: a bowl cut into the mountain on one side, a two-tier steel stand on the other.
import { masonry, outward, beam, rib, vec } from './stade-percival-molson-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Plan lines in the set-out frame (X across the field to the east, Z along it to the south); same count front and back.
const WEST = { front: [[-51.5, 51], [-53.2, 40], [-53.2, 5], [-53.2, -45], [-53.4, -58], [-52.4, -70], [-49.5, -80], [-45, -86.5], [-42.6, -88.6]], back: [[-92, 52], [-92, 40], [-92, 5], [-92, -45], [-91, -62], [-86.5, -80], [-77, -97], [-66, -110], [-58, -115.5]] };
const LOWER = { front: [[28.5, -56], [28.5, 42], [25.5, 55], [20, 66]], back: [[39, -56], [39, 42], [35, 58], [28.5, 70.5]] };
const UPPER = { front: [[37.5, -56], [37.5, 42], [34, 57.5], [27.5, 70]], back: [[58.3, -56], [58.3, 42], [51, 60], [42, 76]] };
const NORTH = { front: [[-41.6, -88.3], [-34.7, -84.5], [-22.7, -88.9], [-10.1, -90.6], [3.7, -88.6], [8.9, -87.2]], back: [[-43.5, -91.5], [-38.7, -93.4], [-24.5, -97.2], [-10.1, -99.4], [5.8, -96.7], [11.6, -95]] };
const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
/** Rounded field-side ring: straight sides with half-circle ends. */
const oval = (hw, z0, z1, cx, n) => { const out = []; for (const [z, a] of [[z0, Math.PI], [z1, 0]]) for (let i = 0; i <= n; i++) { const t = a + (i / n) * Math.PI; out.push([cx + hw * Math.cos(t), z + hw * Math.sin(t)]); } return outward(out); };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { void: 'steel', stone: 'concrete', red: 'track' } }), { near } = k;
  /** Stepped seating between two plan lines: a bench face on every riser, a concrete tread behind it. */
  const tiers = ({ front, back }, y0, y1, rows, red) => { for (let s = 1; s < front.length; s++) { const f = [(back[s][0] - front[s][0]), 0, back[s][1] - front[s][1]], h = f.map((v) => -v); for (let j = 0; j < rows; j++) { const a = mix(front[s - 1], back[s - 1], j / rows), c = mix(front[s], back[s], j / rows), a2 = mix(front[s - 1], back[s - 1], (j + 1) / rows), c2 = mix(front[s], back[s], (j + 1) / rows), lo = y0 + (y1 - y0) * j / rows, hi = y0 + (y1 - y0) * (j + 1) / rows, mat = red?.(s, j / rows) ? 'red' : 'bench'; k.quad(mat, [a[0], lo, a[1]], [c[0], lo, c[1]], [c[0], hi, c[1]], [a[0], hi, a[1]], h); k.quad(mat === 'red' ? 'red' : 'stand', [a[0], hi, a[1]], [c[0], hi, c[1]], [c2[0], hi, c2[1]], [a2[0], hi, a2[1]], [0, 1, 0]); } } };
  /** Upright wall along a plan line, facing away from (dir -1) or towards (1) the field side `ref` line. */
  const upright = (mat, line, other, y0, y1) => { for (let s = 1; s < line.length; s++) { const [a, c] = [line[s - 1], line[s]], m = mix(a, c, .5), o = mix(other[s - 1], other[s], .5); k.quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]], [m[0] - o[0], 0, m[1] - o[1]]); } };
  /** Closed end of a stand: the triangle under its slope. */
  const cheek = (mat, f, b, foot0, foot1, y0, y1, hint) => k.poly(mat, [[f[0], foot0, f[1]], [b[0], foot1, b[1]], [b[0], y1, b[1]], [f[0], y0, f[1]]], hint);
  const rail = (line, y, mat = 'steel', h = 1.1) => { rib(k, mat, line.map(([x, z]) => [x, y + h, z]), near ? .1 : .3, near ? .1 : .3); if (near) { rib(k, mat, line.map(([x, z]) => [x, y + h * .5, z]), .06, .06); for (let s = 1; s < line.length; s++) { const L = Math.hypot(line[s][0] - line[s - 1][0], line[s][1] - line[s - 1][1]), n = Math.max(1, Math.round(L / 4)); for (let i = 0; i < n; i++) { const p = mix(line[s - 1], line[s], i / n); k.block(mat, [p[0], y + h / 2, p[1]], [.09, h, .09], { skip: 'bt' }); } } } };
  const mast = (x, z, foot, top) => { k.lathe('steel', x, z, [[.42, foot], [.2, top]], near ? 8 : 4); for (const [y, w] of [[top, 3.4], [top - 1.5, 3.4], [top - 3, 2.6]]) k.block('steel', [x, y, z], [.5, near ? .75 : .9, w], { skip: '' }); };

  k.within({ r: 9.7 * Math.PI / 180 }, () => {
    const seg = near ? 18 : 8;
    // ---- Field: running track, apron, turf and its white lines.
    k.flat('track', oval(37.2, -49.7, 35, -11, seg), .1, true, [[...oval(33.6, -46, 28.5, -11, seg)].reverse()]);
    k.flat('turf', oval(33.6, -46, 28.5, -11, seg), .1);
    if (near) { const line = (x, z, w, d) => k.flat('line', [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], .22);
      for (let i = 0; i <= 22; i++) line(-10.65, -57.9 + i * 4.568, 63.8, i % 22 ? .16 : .3); for (const x of [-42.8, 21.5]) line(x, -7.65, 1.2, 102.4); for (const x of [-17, -4.3]) for (let i = 1; i < 22; i++) line(x, -57.9 + i * 4.568 + 1.2, .4, .5);
      for (const f of [.28, .52, .76]) { const r = 33.6 + 3.6 * f, ring = oval(r + .06, -46 - 3.7 * f, 28.5 + 6.5 * f, -11, seg), inner = oval(r - .06, -46 - 3.7 * f, 28.5 + 6.5 * f, -11, seg); k.flat('line', ring, .22, true, [[...inner].reverse()]); } }
    for (const z of [-58, 42.7]) { const y = 3.05, t = near ? .16 : .4; k.block('post', [-10.65, y / 2, z], [t, y, t], { skip: 'bt' }); k.block('post', [-10.65, y, z], [5.64, t, t], { skip: '' }); for (const s of [-1, 1]) k.block('post', [-10.65 + s * 2.82, y + 4.6, z], [t, 9.2, t], { skip: '' }); }

    // ---- West stand: one long slope of benches on the hill, turning round the north end. Its back is a tall wall on the flat map.
    const top = 22, F = WEST.front, B = WEST.back;
    upright('white', F, B, 0, 1.2); tiers(WEST, 1.2, top, near ? 27 : 13, (s, t) => s === 2 && t > .76);
    const deck = B.map((p, i) => { const f = F[i], L = Math.hypot(p[0] - f[0], p[1] - f[1]); return [p[0] + (p[0] - f[0]) / L * 5.6, p[1] + (p[1] - f[1]) / L * 5.6]; });
    for (let s = 1; s < B.length; s++) { k.quad('stand', [B[s - 1][0], top, B[s - 1][1]], [B[s][0], top, B[s][1]], [deck[s][0], top, deck[s][1]], [deck[s - 1][0], top, deck[s - 1][1]], [0, 1, 0]); }
    // Press and control boxes along the top walkway, behind a white screen.
    for (let s = 2; s < 4; s++) { const a = mix(B[s - 1], deck[s - 1], .45), c = mix(B[s], deck[s], .45), L = Math.abs(a[1] - c[1]) * .82; k.block('white', [a[0] - .9, top + 1.35, (a[1] + c[1]) / 2], [2.9, 2.7, L]); k.quad('void', [a[0] + .67, top + .95, (a[1] + c[1]) / 2 - L * .47], [a[0] + .67, top + .95, (a[1] + c[1]) / 2 + L * .47], [a[0] + .67, top + 2.15, (a[1] + c[1]) / 2 + L * .47], [a[0] + .67, top + 2.15, (a[1] + c[1]) / 2 - L * .47], [1, 0, 0]); }
    upright('concrete', deck, B, 0, 8.4); upright('void', deck.map((p, i) => mix(p, B[i], .22)), B, 8.4, top - 1.2); upright('steel', deck, B, top - 1.2, top); for (let s = 1; s < B.length; s++) { const a = deck[s - 1], c = deck[s], a2 = mix(a, B[s - 1], .22), c2 = mix(c, B[s], .22); k.quad('concrete', [a[0], 8.4, a[1]], [c[0], 8.4, c[1]], [c2[0], 8.4, c2[1]], [a2[0], 8.4, a2[1]], [0, 1, 0]); k.quad('steel', [a[0], top - 1.2, a[1]], [c[0], top - 1.2, c[1]], [c2[0], top - 1.2, c2[1]], [a2[0], top - 1.2, a2[1]], [0, -1, 0]); const n = Math.max(1, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / (near ? 7 : 16))); for (let i = 0; i < n; i++) { const p = mix(mix(a, c, (i + .5) / n), mix(a2, c2, (i + .5) / n), .25); k.block('steel', [p[0], (top + 7.2) / 2, p[1]], [near ? .5 : .9, top - 9.6, near ? .5 : .9], { skip: 'bt' }); } }
    for (const [i, hint] of [[0, [0, 0, 1]], [F.length - 1, [1, 0, -1]]]) { cheek('concrete', F[i], B[i], 0, 0, 1.2, top, hint); const d = deck[i]; k.quad('concrete', [B[i][0], 0, B[i][1]], [d[0], 0, d[1]], [d[0], top, d[1]], [B[i][0], top, B[i][1]], hint); rail([[F[i][0], F[i][1]], [B[i][0], B[i][1]]].map((p) => p), 0, 'steel', 0); beam(k, 'concrete', [F[i][0], 1.5, F[i][1]], [B[i][0], top + .5, B[i][1]], .5, .9, { ends: true }); }
    rail(deck, top);
    // Aisles climb between the blocks of benches.
    for (const z of near ? [31, 18, 5.6, -7, -19.4, -32, -44.4, -57] : [18, -7, -32, -57]) { const f = (z > 40 ? -52 : -53.2), y = 1.2 + .5; beam(k, 'stand', [f - .5, y, z], [-91.6, top + .35, z], near ? 1.2 : 1.6, near ? .5 : .9); }
    if (near) for (const s of [5, 6, 7]) beam(k, 'stand', [F[s][0], 1.7, F[s][1]], [B[s][0], top + .35, B[s][1]], 1.2, .5);
    // Low bleachers behind the north goal.
    upright('white', NORTH.front, NORTH.back, 0, .9); tiers(NORTH, .9, 3.8, near ? 7 : 3); upright('concrete', NORTH.back, NORTH.front, 0, 3.8); { const i = NORTH.front.length - 1; cheek('concrete', NORTH.front[i], NORTH.back[i], 0, 0, .9, 3.8, [1, 0, .2]); } rail(NORTH.back, 3.8);

    // ---- East side: a low concrete tier, and over it the steel upper deck of 2010 on raking beams.
    upright('white', LOWER.front, LOWER.back, 0, 1.3); tiers(LOWER, 1.3, 5.8, near ? 9 : 5); upright('concrete', LOWER.back, LOWER.front, 0, 5.8); cheek('concrete', LOWER.front[0], LOWER.back[0], 0, 0, 1.3, 5.8, [0, 0, -1]); cheek('concrete', LOWER.front[3], LOWER.back[3], 0, 0, 1.3, 5.8, [0, 0, 1]);
    const yf = 9.8, yb = 23; tiers(UPPER, yf, yb, near ? 20 : 10); const Uf = UPPER.front, Ub = UPPER.back;
    for (let s = 1; s < Uf.length; s++) k.quad('steel', [Uf[s - 1][0], yf - 1.3, Uf[s - 1][1]], [Uf[s][0], yf - 1.3, Uf[s][1]], [Ub[s][0], yb - 1.6, Ub[s][1]], [Ub[s - 1][0], yb - 1.6, Ub[s - 1][1]], [.5, -1, 0]);
    upright('white', Uf, Ub, yf - 1.3, yf); upright('white', Ub, Uf, yb - 1.6, yb + 1.1); { const inn = Ub.map((p, i) => mix(p, Uf[i], .012)); upright('white', inn, Ub, yb, yb + 1.1); for (let s = 1; s < Ub.length; s++) k.quad('white', [Ub[s - 1][0], yb + 1.1, Ub[s - 1][1]], [Ub[s][0], yb + 1.1, Ub[s][1]], [inn[s][0], yb + 1.1, inn[s][1]], [inn[s - 1][0], yb + 1.1, inn[s - 1][1]], [0, 1, 0]); }
    for (const [i, h] of [[0, [0, 0, -1]], [3, [.3, 0, 1]]]) { k.quad('white', [Uf[i][0], yf - 1.3, Uf[i][1]], [Ub[i][0], yb - 1.6, Ub[i][1]], [Ub[i][0], yb + 1.1, Ub[i][1]], [Uf[i][0], yf + .9, Uf[i][1]], h); }
    for (let i = 0, n = near ? 12 : 6; i < n; i++) { const z = -53 + i * 94 / (n - 1), w = near ? .55 : .9; beam(k, 'steel', [37.6, yf - 1.6, z], [58, yb - 1.95, z], w, .8); k.block('steel', [40.6, (yf - .2) / 2, z], [w, yf - .2, w], { skip: 'bt' }); k.block('steel', [56, (yb - 3.2) / 2, z], [w, yb - 3.2, w], { skip: 'bt' }); if (near) { beam(k, 'steel', [56, 5, z], [47, 14.2, z], .3); if (i) k.block('steel', [56, 9, z - 4.27], [.3, .4, 8.5], { skip: 'ns' }); } }
    for (const [p, y] of [[mix(Uf[2], Ub[2], .15), 10], [mix(Uf[2], Ub[2], .88), 19.4], [mix(Uf[3], Ub[3], .15), 10], [mix(Uf[3], Ub[3], .88), 19.4]]) k.block('steel', [p[0], y / 2, p[1]], [near ? .55 : .9, y, near ? .55 : .9], { skip: 'bt' });
    if (near) for (const z of [-40, -22, -4, 14, 32]) { beam(k, 'stand', [37.7, yf + .45, z], [58, yb + .3, z], 1.2, .5); beam(k, 'stand', [28.6, 1.7, z], [38.9, 6.1, z], 1.2, .5); }
    // Concourse strip under the upper deck and the stair at its north end.
    k.block('concrete', [48.6, 2.3, -6.5], [12.6, 4.6, 88]); beam(k, 'steel', [36.5, 1.2, -59], [55.6, 14.6, -59], 2.2, .4, { ends: true }); k.block('steel', [55.6, 7.2, -59], [.4, 14.4, 2], { skip: 'b' }); k.block('steel', [57, 14.7, -57.6], [3, .3, 5], { skip: '' });
    for (const z of [-46, -14, 18, 46]) mast(z > 40 ? 58 : 59, z, 0, 37); for (const [x, z] of [[-98.2, 38], [-98.2, 0], [-98, -40]]) mast(x, z, 0, 36);
    // North-west gate: two rock-faced piers under a plain arched beam.
    const g = [(deck[7][0] + deck[8][0]) / 2, (deck[7][1] + deck[8][1]) / 2], q = Math.atan2(deck[8][1] - deck[7][1], deck[8][0] - deck[7][0]);
    k.within({ x: g[0], z: g[1], r: q }, () => { for (const x of [-4.2, 4.2]) { k.block('stone', [x, 2.6, -2.2], [1.9, 5.2, 1.9]); k.block('concrete', [x, 5.32, -2.2], [2.2, .24, 2.2], { skip: '' }); } rib(k, 'steel', Array.from({ length: near ? 9 : 4 }, (_, i, l) => { const t = i / ((near ? 9 : 4) - 1) * 2 - 1; return [t * 3.3, 6.4 - 1.1 * t * t, -2.2]; }), .3, .8); });
  });
  return k.finish();
}
export { vec };

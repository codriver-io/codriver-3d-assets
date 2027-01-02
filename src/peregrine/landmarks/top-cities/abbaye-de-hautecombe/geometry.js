// Abbaye d'Hautecombe: the slate-roofed abbey round its cloister, the church with its carved white front, the bell
// tower with a green onion, and the octagonal "phare" beside the chapel of Saint-André above the lake.
import { masonry, rect, circle, offset } from './abbaye-de-hautecombe-parts.js';
import { PALETTES, SPEC } from './config.js';

const TURN = -30 * Math.PI / 180, Y = (h) => h + 5.2; // h: surveyed height; the yard behind the abbey lies at -5.2
const N = 0, E = Math.PI / 2, S = Math.PI, W = -Math.PI / 2; // turns that bring a local -Z face to that side

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { shut: 'wall', wood: 'glass' } }), { near } = k;
  /** Wall whose openings carry their coordinate `p` along the wall's main axis. Shutters stand beside those that have them. */
  const face = (mat, a, c, y0, y1, list = [], opt) => {
    const ax = Math.abs(c[0] - a[0]) >= Math.abs(c[1] - a[1]) ? 0 : 1, L = Math.hypot(c[0] - a[0], c[1] - a[1]), o = list.map((w) => ({ ...w, u: Math.abs(w.p - a[ax]) }));
    k.wall(mat, a, c, y0, y1, o, opt);
    if (near) k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { for (const w of o) if (w.shut) for (const s of [-1, 1]) k.block('shut', [w.u + s * (w.w * .75 + .04), (w.y0 + w.y1) / 2 - .05, -.11], [w.w / 2, w.y1 - w.y0 - .1, .22], { skip: 'sbt' }); });
  };
  const row = (n, a, b, y0, y1, w, o = {}) => Array.from({ length: n }, (_, i) => ({ p: a + (i + .5) * (b - a) / n, w, y0, y1, depth: .32, bar: .06, mull: 1, ...o }));
  const upper = (n, a, b, o) => row(n, a, b, 5.8, 8.4, 1.25, { arch: .25, shut: 1, ...o }), lower = (n, a, b, o) => row(n, a, b, .5, 2.9, 1.3, { arch: .3, ...o });
  const slope = (mat, pts, hint) => k.poly(mat, pts.map(([u, h, w]) => [u, Y(h), w]), hint);
  /** Cornice under an eave: from a to c with the outside on the left, `by` metres deep. */
  const eave = (a, c, y, by = near ? .5 : .54) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => k.block('stone', [L / 2, y - .2, -by / 2], [L + by * 1.6, .4, by], { skip: near ? 's' : 'st' })); };
  /** Flat-topped slate dormer at the foot of a roof; r turns its window to the open side. */
  const dormer = (u, w, r, y = 11, deep = 1.9, wide = 1.5) => k.within({ x: u, z: w, r }, () => { k.block('slate', [0, y + .6, deep / 2], [wide, 1.2, deep], { skip: near ? 'sbt' : 'sb' }); if (near) k.block('slate', [0, y + 1.28, deep / 2 - .2], [wide + .5, .16, deep + .6], { skip: 's' }); k.quad('glass', [-wide * .36, y + .2, near ? -.21 : -.54], [wide * .36, y + .2, near ? -.21 : -.54], [wide * .36, y + 1.05, near ? -.21 : -.54], [-wide * .36, y + 1.05, near ? -.21 : -.54], [0, 0, -1]); });
  const chimney = (u, w, y0, y1, a = 1.1, b = .8) => { k.block('wall', [u, (y0 + y1) / 2, w], [a, y1 - y0, b], { skip: near ? 'bt' : 'b' }); if (near) k.block('stone', [u, y1 + .12, w], [a + .3, .24, b + .3], { skip: '' }); };
  /** Round window or carved disc, facing local -Z, `by` proud of the wall. */
  const disc = (mat, x, y, z, r, by, rim) => { const n = near ? 12 : 8, at = (R, i, d) => [x + R * Math.cos((i / n) * 2 * Math.PI), y + R * Math.sin((i / n) * 2 * Math.PI), z - d]; if (rim && near) for (let i = 0; i < n; i++) { const h = [Math.cos(((i + .5) / n) * 2 * Math.PI), Math.sin(((i + .5) / n) * 2 * Math.PI), 0]; k.quad(rim, at(r, i, by * 2), at(r, i + 1, by * 2), at(r * 1.3, i + 1, by * 2), at(r * 1.3, i, by * 2), [0, 0, -1]); k.quad(rim, at(r * 1.3, i, 0), at(r * 1.3, i + 1, 0), at(r * 1.3, i + 1, by * 2), at(r * 1.3, i, by * 2), h); k.quad(rim, at(r, i, 0), at(r, i + 1, 0), at(r, i + 1, by * 2), at(r, i, by * 2), h.map((v) => -v)); } k.poly(mat, Array.from({ length: n }, (_, i) => at(r, i, by)), [0, 0, -1]); };
  const pinnacle = (x, z, y, a, h) => { k.block('stone', [x, y + h * .14, z], [a, h * .28, a]); k.spire('stone', rect(a * 1.25, a * 1.25, x, z), y + h * .28, y + h); if (near) { k.flat('stone', rect(a * 1.25, a * 1.25, x, z), y + h * .28, false); k.block('stone', [x, y + h * .95, z], [a * .55, a * .3, a * .55], { skip: '' }); } };
  /** Steep moulded gablet over a pointed arch, in the wall's own frame (x along, -z out). */
  const gablet = (x, w, y, h, by, t = .34) => { for (const s of [-1, 1]) { const o = [x + s * (w / 2 + t), y], p = [x, y + h], i = [x + s * w / 2, y], q = [x, y + h - t * 1.7], f = (v, d) => [v[0], v[1], -d]; k.quad('stone', f(o, by), f(p, by), f(q, by), f(i, by), [0, 0, -1]); k.quad('stone', f(o, 0), f(p, 0), f(p, by), f(o, by), [s, .6, 0]); k.quad('stone', f(i, 0), f(q, 0), f(q, by), f(i, by), [-s, -.6, 0]); } };

  /** Moulded hood that follows a pointed arch (same curve as the kit's opening) and ends in a finial. */
  const hood = (x, w, top, rise, by, t = .34, tip = 1) => {
    const n = near ? 5 : 3, spring = top - rise, at = (g, i, s) => { const q = i / n; return [x + s * (w / 2 + g) * (1 - q * q * .15 - q * .85), spring + (rise + g * 1.7) * Math.sin(q * 1.445) / Math.sin(1.445)]; }, f = (v, d) => [v[0], v[1], -d];
    for (const s of [-1, 1]) { for (let i = 0; i < n; i++) { const a = at(.04, i, s), c = at(.04, i + 1, s), d = at(t, i + 1, s), e = at(t, i, s); k.quad('stone', f(a, by), f(c, by), f(d, by), f(e, by), [0, 0, -1]); k.quad('stone', f(e, 0), f(d, 0), f(d, by), f(e, by), [s, .6, 0]); k.quad('stone', f(a, 0), f(c, 0), f(c, by), f(a, by), [-s, -.6, 0]); } const a = at(.04, 0, s), e = at(t, 0, s); k.quad('stone', f(a, 0), f(e, 0), f(e, by), f(a, by), [0, -1, 0]); }
    if (near) k.block('stone', [x, top + t * 1.7 + tip / 2 - .1, -by / 2], [t * .8, tip, by], { skip: 's' });
  };

  k.within({ r: TURN }, () => {
    // Church: nave and choir under one ridge, polygonal apse, transept block to the north.
    const R = 14, nw = { arch: true, depth: .5, mull: 2, bar: .05 };
    slope('slate', [[28.6, 4.9, -50], [81, 4.9, -50], [81, R, -40.4], [22, R, -40.4], [24, 9, -45.7]], [0, 1, -1]);
    slope('slate', [[28.5, R, -40.4], [81, R, -40.4], [81, 10.2, -37], [31, 10.2, -37]], [0, 1, 1]); slope('slate', [[31, 10.2, -37], [67.6, 10.2, -37], [67.6, 5.2, -27.2], [36, 5.2, -27.2]], [0, 1, 1]);
    slope('slate', [[67.6, 10.2, -37], [81, 10.2, -37], [81, 5.7, -33.2], [67.6, 5.7, -33.2]], [0, 1, 1]);
    face('wall', [28.4, -49.5], [61.4, -49.5], 0, Y(5.3), [31.5, 36.3, 41.1, 45.4, 58.8].map((p) => ({ p, w: 1.7, y0: 4.4, y1: 8.8, ...nw }))); eave([28.6, -49.5], [60.9, -49.5], Y(5));
    const apse = [[82.6, -47.1], [85.3, -47.1], [89.4, -43.6], [89.4, -37.2], [85.3, -33.7], [77, -33.7]], lip = [[81, -47.6], [85.5, -47.6], [89.9, -43.8], [89.9, -37], [85.5, -33.2], [81, -33.2]];
    for (let i = 0; i < 5; i++) { const a = apse[i], c = apse[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('wall', a, c, 0, Y(5.9), i && i < 5 ? [{ u: i === 4 ? 3 : L / 2, w: i === 2 ? 2.8 : 1.9, y0: 3, y1: 8.8, arch: i === 2 ? 1.9 : 1.4, pointed: true, depth: .5, mull: i === 2 ? 2 : 1, bar: .06 }] : []); const p = lip[i], q = lip[i + 1]; slope('slate', [[p[0], 5.6, p[1]], [q[0], 5.6, q[1]], [81, R, -40.4]], [(p[0] + q[0]) / 2 - 80, 5, (p[1] + q[1]) / 2 + 40.4]); if (i) eave(a, c, Y(5.7), near ? .45 : .54); }
    slope('slate', [[60.9, 5.3, -56.6], [72, 13.4, -48.8], [72, 13.4, -41], [60.9, 5.3, -41]], [-1, 1, 0]); slope('slate', [[83.1, 5.3, -56.6], [72, 13.4, -48.8], [72, 13.4, -41], [83.1, 5.3, -41]], [1, 1, 0]); slope('slate', [[60.9, 5.3, -56.6], [83.1, 5.3, -56.6], [72, 13.4, -48.8]], [0, 1, -1]);
    const big = (p, w = 3) => ({ p, w, y0: 3, y1: 9, arch: w * .66, pointed: true, depth: .5, mull: w > 2 ? 3 : 1, bar: .07 });
    face('wall', [61.4, -56.1], [82.6, -56.1], 0, Y(5.5), [big(65, 1.8), big(72), big(79, 1.8)]); face('wall', [82.6, -56.1], [82.6, -47.1], 0, Y(5.5), [big(-51.6)]); face('wall', [61.4, -49.5], [61.4, -56.1], 0, Y(5.5), [big(-52.8, 1.8)]);
    eave([61.4, -56.1], [82.6, -56.1], Y(5.4)); eave([82.6, -56.1], [82.6, -47.1], Y(5.4)); eave([61.4, -49.5], [61.4, -56.1], Y(5.4));
    // Low polygonal chapel against the north wall.
    k.walls('stone', [[47, -49.5], [47, -55], [49.2, -57], [54.6, -57], [56.8, -55], [56.8, -49.5]], 0, Y(2.7), (i, L) => (L > 3 && L < 6 ? [{ u: L / 2, w: 1.3, y0: 3, y1: 6, arch: .8, pointed: true, depth: .4 }] : [])); k.flat('slate', [[47, -49.5], [47, -55], [49.2, -57], [54.6, -57], [56.8, -55], [56.8, -49.5]].reverse(), Y(2.7));
    k.lathe('stone', 51.9, -52.9, [[3, Y(2.7)], [3, Y(3.7)]], 8, { facet: true, crisp: true, from: Math.PI / 8 }); k.lathe('slate', 51.9, -52.9, [[3.3, Y(3.6)], [0, Y(5.9)]], 8, { facet: true, from: Math.PI / 8 });

    // West range, with the outer rooms of the church front carried on its ridge.
    slope('slate', [[20.2, 5.3, 15.3], [28.5, R, 8], [28.5, R, -38], [20.2, 5.3, -38]], [-1, 1, 0]); slope('slate', [[28.5, R, -40.4], [28.5, R, 8], [33, 9.8, 11.4], [33, 9.8, -40]], [1, 1, 0]); slope('slate', [[33, 9.8, -37.6], [33, 9.8, 11.4], [36.9, 5.3, 15.3], [36.9, 7.4, -9], [41, 5.2, -9], [41, 5.2, -27]], [1, 1, 0]);
    slope('slate', [[20.2, 5.3, 15.3], [36.9, 5.3, 15.3], [33, 9.8, 11.4], [28.5, R, 8]], [0, 1, 1]);
    face('wall', [20.7, 14.8], [20.7, -31.3], 0, Y(5.7), [...upper(14, 14, -30.5), ...lower(14, 14, -30.5, { y0: 1.4, y1: 3.6 }).map((o, i) => (i % 5 === 2 ? { ...o, y0: 0, glass: 'wood', mull: 0 } : o))]); if (near) k.block('stone', [20.58, 4.9, -8.2], [.24, .26, 45], { skip: 'ens' });
    face('wall', [36.4, 14.8], [20.7, 14.8], 0, Y(5.7), [...upper(4, 21.4, 35.7), ...lower(4, 21.4, 35.7)]); face('wall', [36.4, 5.5], [36.4, 14.8], 0, Y(5.7), [...upper(3, 6, 14.4), ...lower(3, 6, 14.4)]);
    eave([20.7, 14.8], [20.7, -31.2], Y(5.4)); eave([36.4, 14.8], [20.7, 14.8], Y(5.4)); eave([36.4, 6], [36.4, 14.8], Y(5.4));
    for (let i = 0; i < 9; i++) dormer(21.1, 11 - i * 4.7, W); for (const p of [24.6, 32.4]) dormer(p, 14.4, S);
    for (const w of [6.8, -3.4, -14, -24]) chimney(28.5, w, 18, 20.9);

    // Garden range and its pavilion over the lake.
    slope('slate', [[28.5, R, -1.9], [95.3, R, -1.9], [87, 5.3, 6], [36.4, 5.3, 6]], [0, 1, 1]); slope('slate', [[33, R, -1.9], [95.3, R, -1.9], [103.7, 5.3, -9.8], [36, 5.3, -9.8]], [0, 1, -1]);
    slope('slate', [[87, 5.3, 6], [95.3, R, -1.9], [95.3, R, 6.6], [87, 5.3, 15.3]], [-1, 1, 0]); slope('slate', [[103.7, 5.3, -9.8], [95.3, R, -1.9], [95.3, R, 6.6], [103.7, 5.3, 15.3]], [1, 1, 0]); slope('slate', [[87, 5.3, 15.3], [103.7, 5.3, 15.3], [95.3, R, 6.6]], [0, 1, 1]);
    const bank = (n, a, b) => [...upper(n, a, b), ...lower(n, a, b)];
    face('wall', [87.5, 5.5], [36.4, 5.5], 0, Y(5.7), bank(15, 37.6, 86.6)); face('wall', [87.5, 14.8], [87.5, 5.5], 0, Y(5.7), bank(3, 6, 14.2)); face('wall', [103.2, 14.8], [87.5, 14.8], 0, Y(5.7), bank(5, 88.5, 102.2)); face('wall', [103.2, -9.3], [103.2, 14.8], 0, Y(5.7), bank(7, -6.6, 14)); face('wall', [76.8, -9.3], [103.2, -9.3], 0, Y(5.7), bank(5, 77.6, 94.6));
    for (const [a, c] of [[[87.5, 5.5], [36.4, 5.5]], [[87.5, 14.8], [87.5, 6]], [[103.2, 14.8], [87.5, 14.8]], [[103.2, -9.3], [103.2, 14.8]], [[76.8, -9.3], [95, -9.3]]]) { eave(a, c, Y(5.4)); if (near) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { k.block('stone', [L / 2, 4.3, -.11], [L, .3, .22], { skip: 'sew' }); for (const u of [.45, L - .45]) k.block('stone', [u, 5, -.13], [.8, 10, .26], { skip: 'sbt' }); }); } }
    for (let i = 0; i < 14; i++) dormer(39.5 + i * 3.4, 5.1, S); for (let i = 0; i < 5; i++) dormer(102.8, -5.6 + i * 4.1, E); for (const p of [91.8, 98.8]) dormer(p, 14.4, S); dormer(87.9, 10.6, W); for (const p of [80.5, 84.5, 88.5]) dormer(p, -8.9, N);
    for (const u of [40, 48.5, 57, 65.5, 74]) chimney(u, -1.9, 18, 20.7, .8, 1.2); chimney(95.3, 2.2, 18, 20.9); chimney(90.8, 1.5, 14, 18.6); chimney(100, 7, 14, 17.6); chimney(100, -4.6, 13, 17.2);

    // East range under brown tiles, and the arcades of the cloister.
    slope('tile', [[58, 5.1, -30], [58, 5.1, -9.5], [67.6, 13.8, -1.9], [67.6, 13.8, -39]], [-1, 1, 0]); slope('tile', [[77.3, 5.1, -34], [77.3, 5.1, -9.5], [67.6, 13.8, -1.9], [67.6, 13.8, -39]], [1, 1, 0]);
    face('wall', [76.8, -33.7], [76.8, -9.3], 0, Y(5.5), [...row(5, -26, -10.4, 6, 8, 1.1), ...row(5, -26, -10.4, 1.2, 3.2, 1.1)]); eave([76.8, -26.4], [76.8, -9.6], Y(5.3));
    const yard = (n, a, b) => [...row(n, a, b, .3, 3.9, 2.1, { arch: true, depth: .6, mull: 0 }), ...row(n, a, b, 6.4, 8.4, 1.1)];
    face('wall', [58.4, -27.7], [40.5, -27.7], 0, Y(5.4), yard(5, 41.5, 57.4)); face('wall', [58.4, -9.3], [58.4, -27.7], 0, Y(5.4), yard(5, -10.3, -26.7)); face('wall', [40.5, -27.7], [40.5, -9.3], 0, Y(5.5), yard(5, -26.7, -10.3)); face('wall', [40.5, -9.3], [58.4, -9.3], 0, Y(5.5), yard(5, 41.5, 57.4));
    if (near) { for (let i = 0; i < 4; i++) { dormer(43.4 + i * 4, -28.6, S, 11.1); dormer(57.4 + 1.4, -12.6 - i * 4, W, 11.1); } }
    for (const w of [-16, -30]) chimney(67.6, w, 17.6, 20.2, .8, 1.1);

    // Bell tower.
    k.within({ x: 74.7, z: -29.2 }, () => {
      const a = 2.7, c = .8, ring = (s) => [[-a - s, -a + c], [-a + c, -a - s], [a - c, -a - s], [a + s, -a + c], [a + s, a - c], [a - c, a + s], [-a + c, a + s], [-a - s, a - c]], arch = (i, L) => (L > 2 ? [{ u: L / 2, w: 1.7, y0: 14.9, y1: 18.4, arch: .75, depth: .7 }] : []);
      k.walls('wall', ring(0), 0, 23.1, arch); k.band('stone', ring(0), 13.2, 13.7, near ? .2 : .5); k.band('stone', ring(0), 22.9, 23.6, .45, { lid: true, under: true });
      for (const r of [N, E, S, W]) k.within({ r }, () => disc('glass', 0, 20.8, -a, .75, near ? .21 : .54, 'stone'));
      const sp = [[3.55, 23.6], [2.5, 24.7], [1.4, 27.2], [.45, 30.6]]; k.lathe('slate', 0, 0, near ? sp : [sp[0], [2, 25.6], sp[3]], 8, { facet: true, from: Math.PI / 8 });
      const bulb = [[.4, 30.6], [.42, 31], [.82, 31.9], [.78, 32.6], [.35, 33.6], [.18, 33.8], [.38, 34.1], [0, 34.45]]; k.lathe('copper', 0, 0, near ? bulb : [bulb[0], bulb[2], bulb[4], bulb[7]], near ? 10 : 6); if (near) { k.block('copper', [0, 34.65, 0], [.12, .9, .12]); k.block('copper', [0, 34.75, 0], [.6, .12, .12], { skip: '' }); } else k.block('copper', [0, 34.7, 0], [.2, .75, .2]);
      if (near) for (let i = 0; i < 8; i++) { const t = (i + .5) * Math.PI / 4, c2 = Math.cos(t), s2 = Math.sin(t); for (let j = 0; j < 3; j++) { const p = [sp[j][0] + .06, sp[j][1]], q = [sp[j + 1][0] + .06, sp[j + 1][1]], f = (v, e) => [v[0] * c2 - e * s2, v[1], v[0] * s2 + e * c2]; k.quad('copper', f([p[0] + .1, p[1] + .05], -.11), f([p[0] + .1, p[1] + .05], .11), f([q[0] + .1, q[1] + .05], .07), f([q[0] + .1, q[1] + .05], -.07), [c2, .4, s2]); } }
    });

    // Chapel of Saint-André, the link to the garden range and the glazed veranda.
    slope('slate', [[95, 5.8, -17.6], [109, 5.8, -17.6], [109, 8.9, -14], [95, 8.9, -14]], [0, 1, -1]); slope('slate', [[95, 5.8, -10.4], [109, 5.8, -10.4], [109, 8.9, -14], [95, 8.9, -14]], [0, 1, 1]);
    slope('slate', [[95.2, 5.3, -10.4], [99.4, 9, -12.4], [99.4, 9, -7], [95.2, 5.3, -9]], [-1, 1, 0]); slope('slate', [[103.8, 5.3, -10.4], [99.4, 9, -12.4], [99.4, 9, -7], [103.8, 5.3, -9]], [1, 1, 0]);
    k.wall('brick', [95.4, -10.8], [95.4, -17.2], 0, Y(5.9), [{ u: 3.2, w: 1.9, y0: 5.6, y1: 10.6, arch: 1.5, pointed: true, depth: .4, mull: 1, bar: .06 }], { top: [[6.4, Y(5.9)], [3.2, Y(8.7)], [0, Y(5.9)]] });
    k.within({ x: 95.4, z: -14, r: W }, () => { for (const s of [-1, 1]) { const by = near ? .35 : .6, f = (x, h, d) => [x, Y(h), -d]; k.quad('stone', f(s * 3.7, 5.2, by), f(0, 8.45, by), f(0, 9.05, by), f(s * 3.7, 5.8, by), [0, 0, -1]); k.quad('stone', f(s * 3.7, 5.8, by), f(0, 9.05, by), f(0, 9.05, -.4), f(s * 3.7, 5.8, -.4), [s, 1, 0]); k.quad('stone', f(s * 3.7, 5.2, by), f(0, 8.45, by), f(0, 8.45, 0), f(s * 3.7, 5.2, 0), [-s, -1, 0]); if (near) for (let i = 1; i < 7; i++) k.block('stone', [s * i * .5, Y(8.3 - i * .44), -.15], [.2, .5, .3], { skip: 'st' }); } pinnacle(0, -.2, Y(9), .28, 1.5); for (const s of [-1, 1]) k.block('stone', [s * 3.15, 5.6, -.1], [.5, 11.2, .2], { skip: 'st' }); });
    face('wall', [95.4, -17.2], [109.6, -17.2], 0, Y(6), row(3, 97, 107, 5.6, 9.6, 1.3, { arch: 1, pointed: true })); face('wall', [109, -10.8], [103.4, -10.8], 0, Y(6)); face('wall', [109, -17.2], [109, -10.8], 0, Y(5.9), [], { top: [[6.4, Y(5.9)], [3.2, Y(8.8)], [0, Y(5.9)]] }); face('wall', [95.6, -9.3], [95.6, -10.8], 0, Y(5.6)); face('wall', [103.4, -10.8], [103.4, -9.3], 0, Y(5.6));
    slope('slate', [[103.2, 4.4, -10.8], [110.9, 4.4, -10.8], [110.9, 3.1, -7.3], [103.2, 3.1, -7.3]], [0, 1, .5]); k.poly('wall', [[110.4, 0, -10.8], [110.4, 0, -7.8], [110.4, Y(3.2), -7.8], [110.4, Y(4.3), -10.8]], [1, 0, 0]);
    face('wall', [110.4, -7.8], [103.2, -7.8], 0, Y(3.3), [...row(6, 103.6, 110, 5.9, 7.9, .86, { side: 'wood', depth: .2 }), { p: 108.4, w: .7, y0: 2.4, y1: 3.7, depth: .3 }]);

    // The phare: an octagon of brick and white stone, corbelled out twice, with a lacework parapet.
    k.within({ x: 112, z: -13.5 }, () => {
      const oct = (r) => circle(r, 8, 0, 0, Math.PI / 8).reverse(), A = 2.62, cor = (r) => circle(r, 8, 0, 0, Math.PI / 8), wid = (r) => 2 * r * Math.sin(Math.PI / 8);
      const each = (fn) => { for (let i = 0; i < 8; i++) k.within({ r: i * Math.PI / 4 }, () => fn(i)); }, flatOf = (r) => -r * Math.cos(Math.PI / 8);
      k.walls('stone', oct(3.2), 0, 1.2); k.loft('stone', cor(3.2), 1.2, cor(3), 1.45); k.loft('brick', cor(3), 1.45, cor(2.75), 4.9); each((i) => { if (i % 2 === 0) { const z = flatOf(2.9) - (near ? .1 : .45); k.poly('glass', [[-.4, 2.2, z], [.4, 2.2, z], [.4, 3.6, z], [0, 3.95, z], [-.4, 3.6, z]], [0, 0, -1]); } });
      k.loft('stone', cor(2.75), 4.9, cor(3.15), 6.2); k.walls('stone', oct(3.15), 6.2, 6.6); k.flat('stone', oct(3.15), 6.6); k.flat('stone', oct(2.75), 4.9, false);
      // Middle stage: tall brick panels with paired lights, framed by white shafts.
      const w = wid(A); k.walls('brick', oct(A), 6.6, 17, (i, L) => [{ u: L / 2, w: .62, y0: 7.2, y1: 9.2, arch: .4, pointed: true, depth: .3 }, { u: L / 2, w: .62, y0: 12.9, y1: 14.9, arch: .4, pointed: true, depth: .3 }].filter((o, j) => near || !j || i >= 0));
      k.band('stone', oct(A), 11.4, 12.5, near ? .2 : .5); k.band('stone', oct(A), 17, 18, near ? .3 : .5, { lid: true, under: true });
      if (near) each(() => { const z = flatOf(A); for (const y of [7.2, 12.9]) { gablet(0, w * .62, y + 2.1, 1.9, .16, .16); disc('glass', 0, y + 2.75, z, .2, .12); k.within({ z }, () => gablet(0, w * .62, y + 2.1, 2.05, .16, .16)); } });
      for (let i = 0; i < 8; i++) { const t = (i + .5) * Math.PI / 4; k.lathe('stone', A * Math.cos(t), A * Math.sin(t), [[near ? .24 : .5, 6.6], [near ? .24 : .5, 17]], near ? 6 : 4); if (near) k.lathe('stone', 2.95 * Math.cos(t), 2.95 * Math.sin(t), [[.16, 20.9], [.16, 24]], 5); }
      // White stage, then the open belvedere.
      k.walls('stone', oct(A), 18, 20.2, (i, L) => [{ u: L / 2, w: .5, y0: 18.4, y1: 19.8, arch: .3, pointed: true, depth: .3 }]);
      k.loft('stone', cor(A), 20.2, cor(3.1), 20.8); k.walls('stone', oct(3.1), 20.8, 21); k.flat('stone', oct(3.1), 21);
      k.walls('stone', oct(2.92), 21, 24, (i, L) => [-.5, .5].map((s) => ({ u: L / 2 + s, w: .66, y0: 21.4, y1: 23.5, arch: .5, pointed: true, depth: .3 })));
      k.band('stone', oct(2.92), 24, 24.5, .28, { under: true }); k.flat('stone', oct(2.92), 24.2);
      const P = wid(3.2); k.walls('stone', oct(3.14), 24.5, 24.9); k.walls('stone', [...oct(2.92)].reverse(), 24.2, 24.9, null, { keep: true }); k.flat('stone', oct(3.14), 24.9, true, [[...oct(2.92)].reverse()]);
      each(() => { const n = near ? 6 : 2; for (let i = 0; i < n; i++) k.block('stone', [-P / 2 + (i + .5) * P / n, 25.2, flatOf(3.14) + .13], [P / n * .5, .6, .22]); });
    });

    front();
  });

  /** The troubadour front of the church and its north porch. */
  function front() {
    const pier = (x, y1, a = .95, top = 3.9) => { k.block('stone', [x, 4.8, -.35], [a, 9.6, .9], { skip: 'sb' }); k.block('stone', [x, (9.6 + y1) / 2, -.2], [a * .75, y1 - 9.6, .6], { skip: 's' }); pinnacle(x, -.1, y1, a * .7, top); if (near) { gablet(x, a * .5, 7.6, 1.6, .98, .2); for (const y of [3.2, 6]) k.block('stone', [x, y, -.95], [a * .75, .3, .4], { skip: 's' }); k.block('stone', [x, 11.4, -.62], [a * .4, 1.8, .3], { skip: 's' }); } };
    const portal = (x, w, y0, y1, o) => ({ u: x, w, y0, y1, arch: w * .72, pointed: true, depth: .7, ...o });
    const steps = (w) => { for (let i = 0; i < 3; i++) k.block('stone', [0, .265 * (i + 1), -1.75 + i * .5], [w, .53 * (i + 1), .5], { skip: 'bs' }); };
    // Side rooms: walls, roofs behind the parapet.
    k.poly('stone', [[19.9, 0, -31.3], [20.7, 0, -31.3], [20.7, Y(5.3), -31.3], [28.4, 19, -31.3], [20.2, 14, -31.3], [19.9, 14, -31.3]], [0, 0, 1]);
    slope('slate', [[20.2, 8.7, -31.2], [28.5, 14, -31.2], [28.5, 14, -41], [20.2, 8.7, -41]], [-1, 1, 0]);
    slope('slate', [[20, 8.6, -49.4], [24.4, 11.8, -46.4], [24.4, 11.8, -40.4], [20, 8.6, -40.4]], [-1, 1, 0]); slope('slate', [[28.6, 8.6, -49.4], [24.4, 11.8, -46.4], [24.4, 11.8, -40.4], [28.6, 8.6, -40.4]], [1, 1, 0]); slope('slate', [[20, 8.6, -49.4], [28.6, 8.6, -49.4], [24.4, 11.8, -46.4]], [0, 1, -1]);
    face('stone', [28.4, -49.5], [28.4, -44.6], 9, 13.8);
    slope('slate', [[20.1, 8.9, -43.6], [27, 8.9, -43.6], [27, 14.1, -40.4], [20.1, 14.1, -40.4]], [0, 1, -.6]); slope('slate', [[20.1, 8.9, -37.2], [27, 8.9, -37.2], [27, 14.1, -40.4], [20.1, 14.1, -40.4]], [0, 1, .6]);
    // West front, seen from outside: x runs from the garden side to the north.
    k.within({ x: 19.9, z: -40.4, r: W }, () => {
      const side = [-6, 6], arcs = [...[-7.6, -6.8, -6, -5.2, -4.4, 4.4, 5.2, 6, 6.8, 7.6], ...[-1.92, -.96, 0, .96, 1.92]];
      k.wall('stone', [-9.1, 0], [9.1, 0], 0, 13.4, [portal(9.1, 3.1, 1.6, 7.6, { glass: 'wood', depth: 1 }), ...side.map((x) => portal(9.1 + x, 2.7, 3.4, 7.9, { mull: 2, bar: .07 })), ...arcs.map((x) => ({ u: 9.1 + x, w: .56, y0: 10.1, y1: 11.9, arch: .4, pointed: true, depth: .5 }))]);
      if (near) { k.quad('glass', [-1.05, 5.9, .55], [1.05, 5.9, .55], [.3, 7.1, .55], [-.3, 7.1, .55], [0, 0, -1]); k.block('stone', [0, 5.6, .5], [3, .3, .5], { skip: 's' }); k.block('stone', [0, 3.6, .75], [.3, 4, .3], { skip: 's' }); }
      for (const x of [-8.6, -3.25, 3.25, 8.6]) pier(x, 13.5, .95, Math.abs(x) < 4 ? 4.4 : 4);
      for (const [a, c] of [[-8.1, -3.7], [-2.8, 2.8], [3.7, 8.1]]) { const m = (a + c) / 2, l = c - a, b = (y, h, d) => k.block('stone', [m, y, -d / 2], [l, h, d], { skip: 'sew' }); b(9.45, .4, near ? .35 : .55); b(13.3, .45, near ? .4 : .55); if (near) { b(12.45, .2, .22); k.block('stone', [m, .8, -.14], [l, 1.6, .28], { skip: 'sewb' }); for (let i = 0; i < 6; i++) disc('stone', a + (i + .5) * l / 6, 12.82, 0, .19, .1); } }
      for (const [x, w] of [[-6, 2.7], [0, 3.1], [6, 2.7]]) { hood(x, w, x ? 7.9 : 7.6, w * .72, near ? .3 : .55, near ? .36 : .5); if (near) for (const s of [-1, 1]) disc('stone', x + s * 1.75, 8.6, 0, .28, .12, 'stone'); }
      if (near) for (const x of arcs) gablet(x, .56, 11.5, .85, .14, .1);
      // Gable with its rose, crockets and cross.
      k.wall('stone', [-3.2, 0], [3.2, 0], 13.4, 13.6, [], { top: [[6.4, 13.6], [3.2, 19.4], [0, 13.6]] });
      for (const s of [-1, 1]) { const by = near ? .3 : .5, f = (x, y, d) => [x, y, -d]; k.quad('stone', f(s * 3.3, 13.6, by), f(0, 19.7, by), f(0, 18.7, by), f(s * 2.75, 13.6, by), [0, 0, -1]); k.quad('stone', f(s * 3.3, 13.6, by), f(0, 19.7, by), f(0, 19.7, -.5), f(s * 3.3, 13.6, -.5), [s, .5, 0]); k.quad('stone', f(s * 2.75, 13.6, by), f(0, 18.7, by), f(0, 18.7, 0), f(s * 2.75, 13.6, 0), [-s, -.5, 0]); if (near) for (let i = 1; i < 9; i++) k.spire('stone', rect(.34, .34, s * 3.35 * (1 - i / 9), .05), 13.6 + 6.1 * i / 9, 14.15 + 6.1 * i / 9); }
      disc('glass', 0, 15.6, 0, near ? .95 : 1.1, near ? .21 : .54, 'stone'); if (near) for (let i = 0; i < 4; i++) { const t = i * Math.PI / 4, c = Math.cos(t), n = Math.sin(t), q = (r, e) => [c * r - n * e, 15.6 + n * r + c * e, -.42]; k.quad('stone', q(-.95, -.05), q(.95, -.05), q(.95, .05), q(-.95, .05), [0, 0, -1]); }
      k.block('stone', [0, 20.1, .05], [.24, 1.4, .24]); k.block('stone', [0, 20.3, .05], [.85, .24, .24], { skip: '' });
      steps(5.2);
    });
    // North porch.
    k.within({ x: 24.15, z: -49.5 }, () => {
      k.wall('stone', [-4.25, 0], [4.25, 0], 0, 13.8, [portal(4.25, 2.8, 1.6, 6.9, { glass: 'wood', depth: 1 }), ...[-1.35, -.45, .45, 1.35].map((x) => ({ u: 4.25 + x, w: .6, y0: 11, y1: 12.6, arch: .3, depth: .4 }))]);
      for (const x of [-3.65, 3.65]) pier(x, 13.5, .9, 2.2); for (const x of [-2.4, 2.4]) { k.block('stone', [x, 5, -.25], [.6, 10, .5], { skip: 'sb' }); pinnacle(x, -.2, 13.8, .4, 1.9); }
      k.block('stone', [0, 10.2, -.2], [6.4, .4, .4], { skip: 's' }); k.block('stone', [0, 13.5, -.25], [6.4, .5, .5], { skip: 's' }); hood(0, 2.8, 6.9, 2.016, near ? .3 : .55, near ? .36 : .5);
      steps(3.8);
      if (near) for (const x of [-1.5, -.5, .5, 1.5]) disc('stone', x, 9.4, 0, .32, .12);
    });
  }
  return k.finish();
}

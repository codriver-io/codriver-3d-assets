import { masonry, rect, bays, circle } from './gare-du-nord-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the front (east), v towards the square; the front stands at v = 18.6.
const FRONT = 18.6, MID = -4.8, W0 = -41.9, W1 = 32.3;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', door: 'glass', skylight: 'glass', steel: 'zinc', clock: 'stone', flag: 'stone', flagblue: 'stone' } }), { near } = k;
  /** South-facing wall between x0 and x1; openings carry x (metres in the frame) instead of u. */
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true, ...opt });
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const figure = (x, y, z, h) => { const at = (r, t) => [r * h, y + t * h]; k.block('trim', [x, y + h * .06, z], [h * .42, h * .12, h * .34]); k.lathe('trim', x, z, near ? [at(.17, .12), at(.145, .34), at(.115, .56), at(.155, .75), at(.05, .84)] : [at(.13, .12), at(.12, .74), at(.045, .84)], near ? 7 : 4); if (near) for (const s of [-1, 1]) k.block('trim', [x + s * h * .145, y + h * .58, z + h * .04], [h * .07, h * .3, h * .08], { r: s * .3, skip: '' }); k.lathe('trim', x, z, [at(.03, .83), at(.062, .91), at(0, 1)], near ? 6 : 4); };
  /** Raking cornice along a gable edge, standing `by` proud of the wall at z. */
  const rake = (x0, y0, x1, y1, z, by, h) => { const e = Math.hypot(x1 - x0, y1 - y0), n = [-(y1 - y0) / e, (x1 - x0) / e], s = n[1] < 0 ? -1 : 1, up = [n[0] * s, n[1] * s, 0], dn = [-up[0], -up[1], 0]; k.quad('trim', [x0, y0 - h, z + by], [x1, y1 - h, z + by], [x1, y1, z + by], [x0, y0, z + by], [0, 0, 1]); k.quad('trim', [x0, y0, z + by], [x1, y1, z + by], [x1, y1, z - .9], [x0, y0, z - .9], up); k.quad('trim', [x0, y0 - h, z + by], [x1, y1 - h, z + by], [x1, y1 - h, z], [x0, y0 - h, z], dn); k.quad('trim', [x0, y0, z - .9], [x1, y1, z - .9], [x1, y1 - h * .7, z - .9], [x0, y0 - h * .7, z - .9], [0, 0, -1]); };
  /** Giant pilaster with base and Ionic capital, on a front at z. */
  const pilaster = (x, z, w, y1, by = 1) => { box('stone', x - w / 2, x + w / 2, z, z + by, 1.6, y1 - 1.5, 'nbt'); box('trim', x - w / 2 - .25, x + w / 2 + .25, z, z + by + .25, 0, 1.6, 'nb'); box('trim', x - w / 2 - .35, x + w / 2 + .35, z, z + by + .35, y1 - 1.5, y1, 'n'); if (near) for (const s of [-1, 0, 1]) box('trim', x + s * w * .3 - .16, x + s * w * .3 + .16, z + by, z + by + .1, 1.6, y1 - 1.5, 'nbt'); };
  /** Glazing bars over an arched window. */
  const bars = (x, w, y0, y1, z, n, rows) => { const r = w / 2, sp = y1 - r; if (!near) { for (const i of w > 10 ? [-2, -1, 0, 1, 2] : [-.75, .75]) { const p = i * (w > 10 ? 3.1 : 1.6), t = sp + Math.sqrt(Math.max(0, r * r - p * p)); k.quad('steel', [x + p - .28, y0, z + .57], [x + p + .28, y0, z + .57], [x + p + .28, t - .1, z + .57], [x + p - .28, t - .1, z + .57], [0, 0, 1]); } k.quad('steel', [x - r + .1, sp - .6, z + .62], [x + r - .1, sp - .6, z + .62], [x + r - .1, sp + .1, z + .62], [x - r + .1, sp + .1, z + .62], [0, 0, 1]); return; } for (let i = 1; i < n; i++) { const p = -r + (i * w) / n, t = sp + Math.sqrt(Math.max(0, r * r - p * p)); box('steel', x + p - .12, x + p + .12, z, z + .18, y0, t - .05, 'nbt'); } for (const y of rows) { const half = y > sp ? Math.sqrt(Math.max(0, r * r - (y - sp) ** 2)) : r; box('steel', x - half, x + half, z, z + .22, y, y + .3, 'nwe'); } };
  const lift = near ? .24 : .55;
  const colonnade = (xs, z, y1) => { for (const x of xs) if (near) k.column('trim', x, z + .55, .48, .1, y1, { seg: 8 }); else box('stone', x - .5, x + .5, z, z + .9, 0, y1, 'nbt'); };
  const gableRoof = (mat, x0, x1, z0, z1, y0, h, peak = (x0 + x1) / 2) => { k.quad(mat, [x0, y0, z0], [peak, y0 + h, z0], [peak, y0 + h, z1], [x0, y0, z1], [-1, 2, 0]); k.quad(mat, [x1, y0, z0], [peak, y0 + h, z0], [peak, y0 + h, z1], [x1, y0, z1], [1, 2, 0]); };

  k.within({ x: 0, z: -30, r: 17.4 * Math.PI / 180 }, () => {
    // ---- Middle gable: one slope from both ends to the peak, three great arched windows over a colonnaded ground floor.
    const y = (x) => 19 + 11 * (1 - Math.abs(x - MID) / 37.1), big = { x: MID, w: 18.8, y0: 9.6, y1: 23.2, arch: true, depth: 1.4, keepDepth: true, steps: near ? 18 : 10 };
    const side = [-29.2, 19.5].map((x) => ({ x, w: 7.4, y0: 9.6, y1: 18.2, arch: true, depth: 1.2, keepDepth: true, steps: near ? 12 : 6 }));
    const doors = (n, x0, x1, w = 2) => Array.from({ length: n }, (_, i) => ({ x: x0 + (i + .5) * (x1 - x0) / n, w, y0: 0, y1: 6.9, glass: 'door', depth: .9, mull: 1, side: 'stone' }));
    const pierX = [-37.4, -20.6, 11, 27.9], small = near ? pierX.map((x) => ({ x, w: 1.7, y0: 10.4, y1: 14.2, arch: true, depth: .5 })) : [];
    const ground = [...doors(7, -14.2, 4.6), ...doors(3, -33, -25.4), ...doors(3, 15.7, 23.3), ...pierX.map((x) => ({ x, w: 1.9, y0: 0, y1: 5.6, glass: 'door', depth: .6 }))];
    south('stone', W0, W1, FRONT, 0, 19, [...ground, big, ...side, ...small], { top: [[W1 - W0, 19], [(W1 - W0) / 2, 30], [0, 19]] });
    colonnade([...Array.from({ length: 8 }, (_, i) => -14.2 + i * 18.8 / 7), ...[-33, -30.47, -27.93, -25.4, 15.7, 18.23, 20.77, 23.3]], FRONT, 7.3);
    for (const [x0, x1] of [[-15, 5.4], [-33.6, -24.8], [15.1, 23.9]]) { box('trim', x0, x1, FRONT, FRONT + 1.5, 7.3, 8.6, near ? 'n' : 'nb'); if (near) box('trim', x0, x1, FRONT, FRONT + 1.05, 8.6, 9.4, 'nb'); }
    for (const o of [big, ...side]) { const L = W1 - W0; k.archivolt('trim', [W1, FRONT], [W0, FRONT], W1 - o.x, o.y1 - o.w / 2, o.w / 2, o === big ? 1.3 : .8, .35, { steps: near ? (o === big ? 18 : 12) : 8 }); for (const s of [-1, 1]) box('trim', o.x + s * (o.w / 2 + .4) - .4, o.x + s * (o.w / 2 + .4) + .4, FRONT, FRONT + .35, 9.6, o.y1 - o.w / 2, 'nbt'); }
    bars(MID, 18.8, 9.6, 23.2, FRONT - 1.4, 9, [12, 15.2, 19]); for (const o of side) bars(o.x, 7.4, 9.6, 18.2, FRONT - 1.2, 4, [12, 14.6]);
    if (!near) k.poly('clock', circle(1.5, 10).map(([a, b]) => [MID + a, 16.6 + b, FRONT - .35]), [0, 0, 1]);
    if (near) { k.poly('clock', circle(1.05, 16).map(([a, b]) => [MID + a, 17 + b, FRONT - 1.05]), [0, 0, 1]); k.poly('steel', circle(1.25, 16).map(([a, b]) => [MID + a, 17 + b, FRONT - 1.16]), [0, 0, 1]); box('void', MID - .06, MID + .06, FRONT - 1, FRONT - .96, 17, 17.8, 'nbt'); box('void', MID, MID + .5, FRONT - 1, FRONT - .96, 16.94, 17.06, 'nbt'); }
    for (let i = 0; i < 6; i++) figure(MID - 7.6 + i * 3.04, 9.5, FRONT - .45, 4.3 + [0, .4, .1, .3, -.1, .35][i]); for (const o of side) for (const s of [-1, 1]) figure(o.x + s * 1.9, 9.5, FRONT - .4, 4);
    rake(W0, y(W0) + .5, MID, y(MID) + .5, FRONT, .8, 1.2); rake(W1, y(W1) + .5, MID, y(MID) + .5, FRONT, .8, 1.2);
    // Four piers: paired giant pilasters, entablature, attic and two statues each.
    for (const [x, half, cap, top] of [[pierX[0], 4.5, 17.4, 22.4], [pierX[1], 4.9, 22.2, 28.3], [pierX[2], 4.9, 22.2, 28.3], [pierX[3], 4.4, 17.4, 22.4]]) {
      const tall = top > 25, by = tall ? 1.5 : 1; for (const s of [-1, 1]) pilaster(x + s * (half - 1.45), FRONT, 2.5, cap, by);
      box('trim', x - half - .2, x + half + .2, FRONT - .02, FRONT + by + .45, cap, cap + .9, 'n'); box('trim', x - half, x + half, FRONT - 3, FRONT + by + .1, cap + .9, top - .6, 'b'); box('trim', x - half - .5, x + half + .5, FRONT - 3.4, FRONT + by + .7, top - .6, top, ''); if (near) box('trim', x - half - .35, x + half + .35, FRONT, FRONT + by + .5, cap + .9, cap + 1.5, 'n');
      if (near) k.poly('trim', circle(.95, 12).map(([a, b]) => [x + a, (tall ? 17.6 : 15.9) + b, FRONT + .12]), [0, 0, 1]);
      for (const s of [-1, 1]) figure(x + s * (half - 1.6), top, FRONT - .2, 4.4);
    }
    // Keystone block, crowning statue and flag.
    box('trim', MID - 1.7, MID + 1.7, FRONT - 1.6, FRONT + .9, 29, 32.2, 'b'); box('trim', MID - 2, MID + 2, FRONT - 1.9, FRONT + 1.2, 32.2, 32.8, ''); figure(MID, 32.8, FRONT - .3, 5.4); k.lathe('steel', MID, FRONT - 1.5, [[near ? .09 : .16, 32.8], [near ? .07 : .12, 41]], near ? 5 : 3); if (near) for (const [i, m] of ['flagblue', 'clock', 'flag'].entries()) for (const e of [-1, 1]) { const P = (s, y) => [MID + s * .8, y - s * .07, FRONT - 1.5 + s * .04 + e * .02]; k.quad(m, P(i, 39.2), P(i + 1, 39.2), P(i + 1, 40.8), P(i, 40.8), [0, 0, e]); }
    gableRoof('zinc', W0, W1, -3, FRONT - .9, 18.9, 11, MID); k.wall('stone', [W0, FRONT], [W0, -3], 11, 18.9); k.wall('stone', [W1, -3], [W1, FRONT], 11, 18.9);

    // ---- Link wings: engaged columns below, arched windows above, balustraded cornice.
    for (const [x0, x1] of [[-63.7, W0], [W1, 54]]) { const n = 7, at = (i) => x0 + (i + .5) * (x1 - x0) / n, mid = x0 < 0 ? x0 : x1;
      south('stone', x0, x1, FRONT, 0, 17.4, Array.from({ length: n }, (_, i) => [{ x: at(i), w: 1.9, y0: 0, y1: 6.6, glass: 'door', depth: .8, mull: 1 }, { x: at(i), w: 1.7, y0: 10.2, y1: 14.6, arch: true, depth: .5, mull: near ? 1 : 0 }]).flat());
      colonnade(Array.from({ length: n + 1 }, (_, i) => x0 + .55 + i * (x1 - x0 - 1.1) / n), FRONT, 7.3); box('trim', x0, x1, FRONT, FRONT + 1.3, 7.3, 8.8, near ? 'n' : 'nb'); if (near) for (let i = 0; i <= n; i++) box('trim', x0 + .55 + i * (x1 - x0 - 1.1) / n - .35, x0 + .55 + i * (x1 - x0 - 1.1) / n + .35, FRONT, FRONT + .3, 8.8, 15.8, 'nbt');
      box('trim', x0, x1, FRONT - .5, FRONT + .8, 15.8, 16.6, 'n'); box('trim', x0, x1, FRONT - .5, FRONT + .35, 17.4, 18.4, 'b'); k.wall('stone', [x0, 7], [x1, 7], 11, 17.4); k.flat('zinc', rect(x1 - x0, FRONT - 7.5, (x0 + x1) / 2, (FRONT - .5 + 7) / 2), 17.4); if (mid === x0 || mid === x1) k.flat('zinc', rect(x1 - x0, 7.2, (x0 + x1) / 2, 3.4), 11.3);
    }

    // ---- Gabled end pavilions with a great arched window; ridge along v.
    const pavilion = (x0, x1, z0, z1, front = true) => { const c = (x0 + x1) / 2, w = x1 - x0, gable = { top: [[w, 20], [w / 2, 24], [0, 20]] }, arch = { x: c, w: 8.6, y0: 9.4, y1: 18, arch: true, depth: 1.1, keepDepth: true, steps: near ? 12 : 6 };
      const g = [arch, ...doors(3, c - 4.4, c + 4.4), ...(near ? [-1, 1].map((s) => ({ x: c + s * (w / 2 - 3.4), w: 1.3, y0: 10.2, y1: 14, arch: true, depth: .4 })) : [])], z = front ? z1 : z0;
      const flank = (L) => [...bays(3, L * .14, L * .86, { w: 1.9, y0: 0, y1: 6.6, glass: 'door', depth: .5 }), ...bays(3, L * .14, L * .86, { w: 1.9, y0: 10.2, y1: 14.6, arch: true, depth: .5 })];
      const turned = (fn) => front ? fn() : k.within({ x: 2 * c, z: 2 * z0, r: Math.PI }, fn), F = front ? z1 : z0;
      turned(() => { south('stone', x0, x1, F, 0, 20, g, gable); for (const s of [-1, 1]) for (const p of [1.4, 5.1]) pilaster(c + s * (w / 2 - p), F, 1.9, 17.2, .8); k.archivolt('trim', [x1, F], [x0, F], x1 - c, 13.7, 4.3, .8, .3, { steps: near ? 12 : 6 }); bars(c, 8.6, 9.4, 18, F - 1.1, 5, [12, 14.6]);
        if (near) colonnade([c - 4.4, c - 1.47, c + 1.47, c + 4.4], F, 7.3); box('trim', c - 5, c + 5, F, F + (near ? 1.3 : .8), 7.3, 9, near ? 'n' : 'nb'); for (const s of [-1, 1]) { figure(c + s * 2.1, 9.3, F - .3, 4); box('trim', s < 0 ? x0 - .2 : c + 4.95 + .4, s < 0 ? c - 5.35 : x1 + .2, F, F + 1.2, 17.2, 18.1, 'n'); }
        rake(x0 - .4, 20.4, c, 24.6, F, .8, 1.1); rake(x1 + .4, 20.4, c, 24.6, F, .8, 1.1); for (const [x, yy] of [[x0 + .8, 20.3], [c, 24.2], [x1 - .8, 20.3]]) { k.block('trim', [x, yy + .6, F - .2], [1.4, 1.4, .8]); k.lathe('trim', x, F - .2, [[.8, yy + 1.3], [.7, yy + 1.9], [0, yy + 2.3]], near ? 8 : 4); } });
      k.wall('stone', [x0, z1], [x0, z0], 0, 20, flank(z1 - z0)); k.wall('stone', [x1, z0], [x1, z1], 0, 20, []);
      const other = front ? z0 : z1; if (front) k.wall('stone', [x0, other], [x1, other], 10, 20, [], { top: [[w, 20], [w / 2, 24], [0, 20]] }); else south('stone', x0, x1, other, 10, 20, [], gable);
      for (const [a, b] of [[x0 - .5, x0], [x1, x1 + .5]]) box('trim', a, b, z0 + (front ? 0 : .9), z1 - (front ? .9 : 0), 19.2, 20.1, ''); gableRoof('zinc', x0 - .3, x1 + .3, z0 + (front ? 0 : .9), z1 - (front ? .9 : 0), 20.1, 4.1); };
    pavilion(-85.3, -63.7, 5.7, 20.4); pavilion(54, 75.8, 5.7, 20.4); pavilion(-85.4, -64.6, -95, -81, false);

    // ---- Rue de Maubeuge range on the west side, glazed between stone piers.
    const range = (x, z0, z1, h, xi) => { const L = z1 - z0, n = Math.round(L / 5.6); k.wall('stone', [x, z1], [x, z0], 0, h - .8, [...bays(n, 0, L, { w: 3.6, y0: .9, y1: 7.6, glass: 'glass', depth: .6, mull: 2 })]); box('trim', x - .5, xi, z0, z1, h - .8, h, near ? 'e' : 'be'); if (near) for (let i = 0; i <= n; i++) box('trim', x - .4, x, z0 + i * L / n - (i ? .7 : 0), z0 + i * L / n + (i < n ? .7 : 0), 0, h - .8, 'ebt'); k.flat('skylight', rect((xi - x) * .45, L * .92, (x + xi) / 2, (z0 + z1) / 2), h + lift); };
    range(-80.1, -81, 5.7, 10.8, -64.2); range(-75.4, -174.4, -95, 10.2, -64.6); k.wall('stone', [-75.4, -174.4], [-64.4, -174.4], 0, 9.4);

    // ---- Train shed: wide nave between two aisles, brown sheeting with glazed strips, open to the tracks.
    const Z0 = -174.4, NE = 19.6, RIDGE = 32, NW = -41, NX = 31, hall = [[-64.4, NW, 11, 15.2], [NX, 71, 11.5, 17]];
    gableRoof('shed', NW - .6, NX + .6, Z0 - .5, -3, NE, RIDGE - NE); const slope = (RIDGE - NE) / 36.6;
    for (const s of [-1, 1]) for (const [d, w] of [[8.5, 5.2], [22, 5.2]]) for (let i = 0; i < (near ? 11 : 1); i++) { const n = near ? 11 : 1, L = (-6 - (Z0 + 3)) / n, a = Z0 + 3 + i * L + .5, b = a + L - 1, q = (e, z) => [-5 + s * e, RIDGE - e * slope + lift, z]; k.quad('skylight', q(d, a), q(d + w, a), q(d + w, b), q(d, b), [s, 3, 0]); }
    box('shed', -6.6, -3.4, Z0, -3, RIDGE - .6, RIDGE + .7, 'b'); k.wall('trim', [W0, -3], [W1, -3], 18.9, 19.6, [], { top: [[W1 - W0, 19.6], [(W1 - W0) / 2, 32], [0, 19.6]] });
    for (const [x0, x1, e, r] of hall) { gableRoof('shed', x0, x1, Z0 - .4, x0 < 0 ? .2 : -2, e, r - e); const c = (x0 + x1) / 2, m = (r - e) / ((x1 - x0) / 2), g = (x1 - x0) * .16; for (const s of [-1, 1]) for (let i = 0; i < (near ? 9 : 1); i++) { const n = near ? 9 : 1, L = 164 / n, a = Z0 + 4 + i * L, b = a + L - 1.2, q = (d, z) => [c + s * d, r - d * m + lift, z]; k.quad('skylight', q(1, a), q(1 + g, a), q(1 + g, b), q(1, b), [s, 3, 0]); }
      const inner = x0 < 0 ? x1 : x0, L = -3 - Z0; if (x0 < 0) k.wall('steel', [inner, -3], [inner, Z0], 10.5, NE, bays(near ? 24 : 12, 0, L, { w: near ? 5.4 : 11, y0: 13, y1: 18.6, depth: .25 })); else k.wall('steel', [inner, Z0], [inner, -3], 10.5, NE, bays(near ? 24 : 12, 0, L, { w: near ? 5.4 : 11, y0: 13, y1: 18.6, depth: .25 })); }
    // Track side: glazed gables over dark train openings.
    const tracks = (x0, x1, e, r, n) => { const w = x1 - x0; k.wall('steel', [x0, Z0], [x1, Z0], 0, e, [...bays(n, 0, w, { w: w / n - 1.4, y0: 0, y1: 7.4, glass: 'void', depth: 2.4, keepDepth: true }), ...bays(n * 2, w * .02, w * .98, { w: w / n / 2 - .9, y0: 8.4, y1: e - .6, depth: .3 }), ...(near ? Array.from({ length: n * 2 }, (_, i) => { const p = w * .02 + (i + .5) * w * .96 / n / 2, hw = w / n / 4 + .1; return { u: p, w: w / n / 2 - .9, y0: e, y1: r - (Math.abs(p - w / 2) + hw) * (r - e) / (w / 2) - .8, depth: .3 }; }).filter((o) => o.y1 - o.y0 > .8) : [])], { top: [[w, e], [w / 2, r], [0, e]] }); };
    tracks(NW, NX, NE, RIDGE, 6); tracks(-64.4, NW, 11, 15.2, 2); tracks(NX, 71, 11.5, 17, 3);

    // ---- East side: suburban halls in glass and steel beside the shed.
    k.wall('stone', [71, Z0], [71, -80], 0, 11.5, bays(near ? 14 : 7, 0, -80 - Z0, { w: near ? 4 : 8, y0: 2, y1: 8.4, depth: .4 }));
    const east = (x0, x1, z0, z1, h) => { const w = x1 - x0, d = z1 - z0; k.wall('steel', [x1, z1], [x0, z1], 0, h, bays(Math.round(w / 3), .3, w - .3, { w: 2.5, y0: .3, y1: h - 1.2, depth: .3 })); k.wall('steel', [x0, z0], [x1, z0], 0, h, bays(Math.round(w / 5), .3, w - .3, { w: 4, y0: .3, y1: h - 1.2, depth: .3 })); k.wall('steel', [x1, z0], [x1, z1], 0, h, bays(Math.round(d / 5), .3, d - .3, { w: 4.2, y0: .3, y1: h - 1.2, depth: .3 })); k.wall('steel', [x0, z1], [x0, z0], 0, h); k.flat('zinc', rect(w, d, (x0 + x1) / 2, (z0 + z1) / 2), h); };
    east(71, 96, -66, 6.6, 10.5); east(96, 122.8, -72.7, 6.6, 10.5);
    for (const [x0, x1, z0, z1, h] of [[80.5, 91.5, -44, 4, 13.2], [103, 119, -70, 4, 12.9]]) { gableRoof('skylight', x0, x1, z0, z1, 11, h - 11); box('steel', x0, x1, z0, z1, 10.5, 11, 'bt'); for (const [z, f] of [[z0, -1], [z1, 1]]) k.poly('skylight', [[x0, 11, z], [x1, 11, z], [(x0 + x1) / 2, h, z]], [0, 0, f]); if (near) for (let i = 0; i <= 12; i++) for (const s of [-1, 1]) { const c = (x0 + x1) / 2, hw = (x1 - x0) / 2, z = z0 + .3 + i * (z1 - z0 - .6) / 12; k.quad('steel', [c, h + .12, z - .15], [c, h + .12, z + .15], [c + s * hw, 11.12, z + .15], [c + s * hw, 11.12, z - .15], [s * .3, 1, 0]); } }
  });
  return k.finish();
}

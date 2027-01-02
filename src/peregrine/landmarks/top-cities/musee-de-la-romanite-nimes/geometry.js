// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays } from './musee-de-la-romanite-nimes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z is the front on the amphitheatre, +X rue de la République, +Z the garden, y = 0 the boulevard.
const X0 = -26.6, X1 = 25.8, Z0 = -25.3, Z1 = 25.3, W = X1 - X0, D = Z1 - Z0, P = 2 * (W + D), V0 = 4.2, V1 = 17.3;
// Long lens-shaped openings of the glass veil: from, to (metres clockwise from the west end of the front), height, half height.
const SLITS = [[W - 12, W + 2.5, 9.6, .8], [W - 40, W - 8, 15.4, .75], [W - 7, W + 3, 15.9, .5], [W - 27, W - 19, 7.9, .3], [W - 38, W - 31, 8.1, .4], [2, 12, 9.4, .6], [W + 14, W + 34, 12.6, .35], [W + 4, W + 20, 15.2, .35],
  [W + D + 20, W + D + 28, 7.4, .5], [W + D + 31, W + D + 36, 7.4, .35], [W + D + 9, W + D + 24, 15.6, .4], [2 * W + D + 12, 2 * W + D + 30, 12.4, .4], [2 * W + D + 28, 2 * W + D + 40, 8, .4]];

/** Point of the outline and its outward direction, s metres round it; corners are rounded. */
function edge(s) {
  s = ((s % P) + P) % P; let i = 0; const L = [W, D, W, D]; while (s >= L[i]) { s -= L[i]; i++; }
  const N = [[0, -1], [1, 0], [0, 1], [-1, 0]], n = N[i], near = Math.min(s, L[i] - s), other = N[(i + (s < L[i] / 2 ? 3 : 1)) % 4], t = Math.max(0, 1 - near / 1.2), q = [n[0] + other[0] * t, n[1] + other[1] * t], l = Math.hypot(...q);
  const p = [[X0 + s, Z0], [X1, Z0 + s], [X1 - s, Z1], [X0, Z1 - s]][i], r = .5 * t * t; return [p[0] - other[0] * r * .7 - n[0] * r * .7, p[1] - other[1] * r * .7 - n[1] * r * .7, q[0] / l, q[1] / l];
}
const swell = (s, v) => .5 * Math.sin(v * 1.2 + 1.3 * Math.sin(s * 2 * Math.PI * 4 / P + .6) + .6 * Math.sin(s * 2 * Math.PI * 9 / P)) * Math.min(1, (V1 + 1 - v) / 2.5);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { veil2: 'veil', veil3: 'veil', iron: 'glass', door: 'glass', bush: 'green', trim: 'stone' } }), { near } = k;
  const at = (s, v, by = 0) => { const [x, z, nx, nz] = edge(s), o = swell(s, v) + by; return [x + nx * o, v, z + nz * o]; };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // The veil: rows of glass tiles that ripple in and out and part along the slits.
    const rows = near ? 18 : 6, step = near ? 1.65 : 4.6, stops = []; for (const [from, len] of [[0, W], [W, D], [W + D, W], [2 * W + D, D]]) { const n = Math.round(len / step); for (let i = 0; i < n; i++) stops.push(from + (i === 0 ? 0 : i * len / n)); } stops.push(P);
    const h = (V1 - V0) / rows, tones = ['veil', 'veil2', 'veil', 'veil3', 'veil2']; const lens = (s, [a, b, , hh]) => { let t = (s - a) / (b - a); if (t < 0 || t > 1) t = (s + P - a) / (b - a); return t > 0 && t < 1 ? hh * Math.sin(Math.PI * t) ** .8 : 0; };
    const snapped = SLITS.map(([a, b, v, hh]) => [a, b, Math.round((v - V0) / h), near ? hh : Math.max(.45, hh)]).filter((l) => near || l[3] > .45 || l[1] - l[0] > 14);
    /** Height of the joint k as seen from the row above (side 1) or below (side -1): the joint opens along a slit. */
    const joint = (s, j, side) => { let v = V0 + j * h; for (const l of snapped) { const o = lens(s, l), d = j - l[2]; if (!o) continue; v += d === 0 ? side * o : Math.sign(d) * o * Math.max(0, 1 - Math.abs(d) / 4); } return v; };
    for (let i = 0; i < stops.length - 1; i++) { const a = stops[i], b = stops[i + 1], [, , nx, nz] = edge((a + b) / 2);
      for (let j = 0; j < rows; j++) k.quad(tones[((near ? (i + j * 2) >> 2 : i) * 7 + j * 3) % 5], at(a, joint(a, j, 1), .07), at(b, joint(b, j, 1), .07), at(b, joint(b, j + 1, -1), -.07), at(a, joint(a, j + 1, -1), -.07), [nx, 0, nz]);
      for (const l of snapped) { const m = Math.max(lens((a + b) / 2, l), lens(a, l), lens(b, l)); if (!m) continue; const v = V0 + l[2] * h; const lo = v - m - 1.3, hi = Math.min(V1 - .1, v + m + 1.3); k.quad('glass', at(a, lo, -1.1), at(b, lo, -1.1), at(b, hi, -1.1), at(a, hi, -1.1), [nx, 0, nz]); }
      k.quad('trim', at(a, V0, .07), at(b, V0, .07), at(b, V0, -2.2), at(a, V0, -2.2), [0, -1, 0]); k.quad('veil3', at(a, V1, -.1), at(b, V1, -.1), at(b, V1 + .9, -.35), at(a, V1 + .9, -.35), [nx, 0, nz]); k.quad('veil3', at(b, V1, -.4), at(a, V1, -.4), at(a, V1 + .9, -.4), at(b, V1 + .9, -.4), [-nx, 0, -nz]); k.quad('trim', at(a, V1 + .9, -.35), at(b, V1 + .9, -.35), at(b, V1 + .9, -.42), at(a, V1 + .9, -.42), [0, 1, 0]); }
    // Ground floor, set back under the veil: glass to the square and the corner, the kept stone wall and the concrete garden side.
    const a = X0 + 1.4, b = X1 - 1.2, c = Z0 + 1.4, d = Z1 - 1.2, bot = 0; const glazed = (p, q, n) => { k.wall('glass', p, q, bot, V0); k.face(p, q, (L) => { for (let i = 0; i <= n; i++) k.slab('iron', i * (L - .14) / n, i * (L - .14) / n + .14, 0, V0, .12, 'tb'); k.slab('iron', 0, L, .05, .3, .14); k.slab('iron', 0, L, 3.1, 3.2, .13); }); };
    glazed([a, c], [b, c], near ? 22 : 8); glazed([b, c], [b, 6], near ? 13 : 5); k.wall('stone', [b, 6], [b, d], bot, V0, bays(6, .6, d - 6 - .4, { w: 1.7, y0: .1, y1: 3.4, arch: .35, depth: .4 }), {}); k.face([b, 6], [b, d], (L) => k.slab('trim', 0, L, 3.75, 4.05, .15));
    k.face([a, c], [b, c], () => { k.slab('iron', 21, 27.4, 0, V0 - .02, .5); k.slab('door', 22, 26.4, .2, 3.2, .7); });
    k.wall('trim', [b, d], [a, d], bot, V0, [{ u: 27, w: 13, y0: bot + .1, y1: 3.4, depth: .9, mull: 6, bar: .1, keepDepth: true }]); if (near) k.face([b, d], [a, d], () => { for (let i = 0; i < 33; i++) { const u = 5 + i * 1.35, len = u > 19.2 && u < 33.6 ? .5 + (i * 7 % 4) * .08 : .8 + (i * 5 % 7) * .12; k.slab('bush', u, u + 1.36, V0 - len, V0 - .02, .22 + (i % 3) * .05); } });
    k.wall('trim', [a, d], [a, c], bot, V0, [6, 18, 30, 42].map((u) => ({ u, w: 7, y0: .3, y1: 3.4, depth: .3, mull: 4, bar: .1 })));
    // Roof: terraces round a hollowed roof garden with an oval of shrubs; an open balcony runs behind the front.
    const R = V1 - .02, E = 9; k.flat('deck', [[a - 1, c - 1], [b + 1, c - 1], [b + 1, -21], [a - 1, -21]], 13.4); k.wall('glass', [a - 1, -21], [b + 1, -21], 13.4, R); { const w = X0 + 1.3, e = X1 - 1.3; k.wall('trim', [e, -24], [w, -24], 13.4, R); k.wall('trim', [w, -24], [w, -21], 13.4, R); k.wall('trim', [e, -21], [e, -24], 13.4, R); k.flat('trim', [[w - .9, -24.9], [e + .9, -24.9], [e + .9, -24], [w - .9, -24]], R); k.flat('trim', [[w - .9, -24], [w, -24], [w, -21], [w - .9, -21]], R); k.flat('trim', [[e, -24], [e + .9, -24], [e + .9, -21], [e, -21]], R); } k.flat('deck', [[a - 1, -21], [b + 1, -21], [b + 1, d + 1], [E, d + 1], [E, -7], [a - 1, -7]], R); k.flat('deck', [[a - 1, 22], [E, 22], [E, d + 1], [a - 1, d + 1]], R);
    const g = [[a - 1, R, -7], [E, R, -7], [E, 14.7, 22], [a - 1, 15.8, 22]]; k.quad('green', ...g, [0, 1, 0]); k.poly('glass', [[E, R, -7], [E, 14.7, 22], [E, R, 22]], [-1, 0, 0]); k.quad('trim', [a - 1, 15.8, 22], [E, 14.7, 22], [E, R, 22], [a - 1, R, 22], [0, 0, -1]); k.poly('trim', [[a - 1, R, -7], [a - 1, 15.8, 22], [a - 1, R, 22]], [1, 0, 0]);
    const n = near ? 20 : 10, oval = (rx, rz) => Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n, x = rx * Math.cos(t), z = rz * Math.sin(t); return [-4 + x * .97 + z * .1, 4.5 + z]; }); k.band('trim', oval(12, 7), 15.6, 17.4, .3); k.prism('bush', oval(11.8, 6.8), 15.6, 17.35);
    if (near) for (const [x, z, r] of [[-10, 4, 1.7], [-6, 6, 2], [-2, 3, 1.8], [2, 5.5, 2], [-7, 1.6, 1.5], [4.6, 3.6, 1.4]]) k.lathe('bush', x, z, [[r, 17], [r * .9, 17.8], [r * .4, 18.3], [0, 18.4]], 7);
    // Annexe along the street: the old stone front is kept, a glass box looks over the garden.
    const s0 = 26.6, s1 = 65.5, wx = 7.6, ex = 28; k.wall('stone', [ex, s0], [ex, s1], 0, 11.8, bays(11, .8, s1 - s0 - .8, {}).flatMap(({ u }) => [{ u, w: 1.6, y0: .1, y1: 3.4, arch: .3, depth: .35 }, { u, w: 1.25, y0: 5.1, y1: 7.4, depth: .3 }, { u, w: 1.25, y0: 8.6, y1: 10.3, depth: .3 }])); k.face([ex, s0], [ex, s1], (L) => { k.slab('trim', 0, L, 4.2, 4.5, .15); k.slab('trim', 0, L, 11.2, 11.8, .45); });
    k.wall('stone', [25.6, s0], [ex, s0], 0, 11.8); k.wall('stone', [ex, s1], [25, s1], 0, 11.8); k.flat('deck', [[25, s0], [ex, s0], [ex, s1], [25, s1]], 11.8); k.wall('glass', [25, s0], [25, s1], 11.8, 14.8);
    k.wall('stone', [25, s1], [wx, s1], bot, 14.8); k.wall('glass', [wx, s1], [wx, s0], bot, 14.8); k.face([wx, s1], [wx, s0], (L) => { k.slab('stone', 0, L, 3.9, 5, 1.6); k.slab('trim', 0, L, 14.5, 14.8, .12); const m = near ? 16 : 6; for (let i = 0; i <= m; i++) k.slab('iron', i * (L - .1) / m, i * (L - .1) / m + .1, 5, 14.5, .08, 'tb'); for (const y of [bot, 8.2, 11.3]) k.slab('iron', 0, L, y, y + .12, .07); for (let i = 1; i < (near ? 9 : 4); i++) k.slab('stone', i * L / (near ? 9 : 4) - .2, i * L / (near ? 9 : 4) + .2, bot, 3.9, .3, 'tb'); });
    // The old wing runs on down the street under a shallow tile roof.
    const s2 = 109.5, bx = 17.4; k.wall('stone', [ex, s1], [ex, s2], 0, 11.8, bays(near ? 12 : 6, .8, s2 - s1 - .8, {}).flatMap(({ u }) => [{ u, w: 1.5, y0: .1, y1: 3.2, depth: .35 }, { u, w: 1.2, y0: 5.1, y1: 7.3, depth: .3 }, { u, w: 1.2, y0: 8.6, y1: 10.2, depth: .3 }])); k.face([ex, s1], [ex, s2], (L) => { k.slab('trim', 0, L, 4.2, 4.5, .15); k.slab('trim', 0, L, 11.45, 11.8, .35); });
    k.poly('stone', [[ex, 0, s2], [bx, 0, s2], [bx, 11.6, s2], [24, 13.1, s2], [ex, 11.8, s2]], [0, 0, 1]); k.wall('stone', [bx, s2], [bx, s1], 0, 11.6, bays(near ? 9 : 5, 1, s2 - s1 - 1, { w: 1.3, y0: 5.1, y1: 7.3, depth: .3 }), {});
    k.quad('tile', [ex + .4, 11.68, s1], [24, 13.1, s1], [24, 13.1, s2 + .1], [ex + .4, 11.68, s2 + .1], [.3, 1, 0]); k.quad('tile', [24, 13.1, s1], [bx - .3, 11.53, s1], [bx - .3, 11.53, s2 + .1], [24, 13.1, s2 + .1], [-.2, 1, 0]); k.poly('stone', [[25, 11.8, s1], [ex, 11.8, s1], [24, 13.1, s1]], [0, 0, -1]);
    k.wall('glass', [wx, s0], [25, s0], 4, 14.8); k.flat('deck', [[wx, s0], [25, s0], [25, s1], [wx, s1]], 14.8); for (const z of [36, 45, 54]) for (const x of [12, 19.5]) k.block('glass', [x, 14.98, z + 3], [5.6, .36, 7.4], { skip: 'b' });
  });
  return k.finish();
}

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './theatre-antique-d-orange-parts.js';
import { PALETTES, SPEC } from './config.js';

// Frame: x along the great wall (east positive), +z towards the hill; the wall faces the town on the -z side. y = 0 is the street.
const X = 52.3, N = -34.6, S = -15.6, IN = 33.2, TOP = 36, CZ = -12, rad = Math.PI / 180;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', marble: 'stone', wood: 'glass', sand: 'seat', dark: 'glass', metal: 'roof' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * rad }, () => {
    // ---- the great wall towards the town: arcade, blind arches, two rows of corbels
    const L = 2 * X, bay = L / 19, doors = [6, 9, 12], hole = (i) => { const u = (i + .5) * bay, end = i < 2 || i > 16; return doors.includes(i) ? { u, w: i === 9 ? 3.6 : 3, y0: 0, y1: i === 9 ? 7 : 6.6, depth: 1.3, glass: 'dark', keepDepth: true } : { u, w: end ? 3.5 : 2.9, y0: 0, y1: end ? 8.2 : 6.3, arch: true, depth: 1.3, glass: 'dark', keepDepth: true }; };
    k.wall('stone', [-X, N], [X, N], 0, TOP, Array.from({ length: 19 }, (_, i) => hole(i)));
    k.face([-X, N], [X, N], () => {
      for (let i = 0; i <= 19; i++) { const u = Math.min(L - .45, Math.max(.45, i * bay)); k.slab('stone', u - .42, u + .42, 0, 9.5, .28); k.slab('trim', u - .55, u + .55, 9.4, 9.9, .42); }
      if (near) for (let i = 0; i < 19; i++) if (!doors.includes(i)) { const o = hole(i); k.archivolt('trim', [0, 0], [L, 0], o.u, o.y1 - o.w / 2, o.w / 2 + .08, .4, .16); }
      for (const [y0, y1, by] of [[10.4, 10.9, .35], [10.9, 11.5, .65], [22.6, 23, .3], [29.2, 29.9, .55], [35.5, 36, .45]]) k.slab('trim', 0, L, y0, y1, by);
      if (near) for (let i = 0; i <= 21; i++) { const u = Math.min(L - .35, Math.max(.35, i * L / 21)); k.slab('stone', u - .3, u + .3, 13.2, 22.6, .34); if (i < 21) k.archivolt('stone', [0, 0], [L, 0], (i + .5) * L / 21, 20.1, 2.15, .3, .34); }
      const n = near ? 43 : 22; for (let i = 0; i < n; i++) { const u = (i + .5) * L / n; for (const y of [26.6, 33.4]) k.slab('trim', u - .33, u + .33, y, y + .75, 1.05); }
    });
    // ---- side blocks: outer fronts with two storeys of arches, sloping tiled roofs, tall inner faces
    for (const s of [-1, 1]) {
      const x = s * X, xi = s * IN, go = (p, q) => (s > 0 ? [p, q] : [q, p]), W = S - N, LOW = 29.4, HI = 33.2, out = go([x, N], [x, S]);
      k.wall('stone', ...out, 0, LOW, [.2, .5, .8].flatMap((f) => [{ u: f * W, w: 3.7, y0: 0, y1: 8, arch: true, depth: 1.3, glass: 'dark', keepDepth: true }, { u: f * W, w: 3.3, y0: 13.2, y1: 20, arch: true, depth: 1.3, glass: 'dark', keepDepth: true }]));
      k.face(...out, (l) => { for (const [y0, y1, by] of [[10.9, 11.5, .6], [22.6, 23, .3], [LOW - .5, LOW, .4]]) k.slab('trim', 0, l, y0, y1, by); if (near) for (const u of [.45, .35 * l, .65 * l, l - .45]) k.slab('stone', u - .42, u + .42, 0, 10.9, .25); });
      // return of the high front wall above the tiles
      k.wall('stone', ...go([x, N], [x, N + 1.8]), LOW, TOP); k.wall('stone', ...go([x, N + 1.8], [xi, N + 1.8]), LOW, TOP);
      // south front: the gable line rises towards the stage
      k.wall('stone', ...(s > 0 ? [[X, S], [IN, S]] : [[-IN, S], [-X, S]]), 0, HI, [{ u: s > 0 ? 6 : 13, w: .9, y0: 21.5, y1: 23.3, depth: .5 }, { u: s > 0 ? 12 : 7, w: .9, y0: 17, y1: 18.6, depth: .5 }], { top: s > 0 ? [[X - IN, HI], [0, LOW]] : [[X - IN, LOW], [0, HI]] });
      k.quad('tile', [x, LOW, N + 1.8], [x, LOW, S], [xi, HI, S], [xi, HI, N + 1.8], [s * .2, 1, 0]);
      k.wall('stone', ...go([xi, S], [xi, N + 4.4]), 0, HI + 1.2, [{ u: 5.2, w: 3.2, y0: 1.4, y1: 6.4, depth: 1, glass: 'dark', keepDepth: true, arch: .5 }, { u: 9.6, w: 2.4, y0: 11, y1: 15, depth: .8, glass: 'dark', keepDepth: true }]);
      k.wall('stone', ...go([xi + s * .9, N + 1.8], [xi + s * .9, S]), LOW, HI + 1.2); k.quad('stone', [xi, HI + 1.2, N + 1.8], [xi, HI + 1.2, S], [xi + s * .9, HI + 1.2, S], [xi + s * .9, HI + 1.2, N + 1.8], [0, 1, 0]); k.wall('stone', ...(s > 0 ? [[xi + .9, S], [xi, S]] : [[xi, S], [xi - .9, S]]), HI - .3, HI + 1.2);
      if (near) for (const z of [S - 3.4, S - 6.6]) for (const [y, h] of [[8.4, 5.4]]) { k.column('marble', xi - s * .7, z, .38, y, y + h); k.block('marble', [xi - s * .7, y - .25, z], [1.5, .5, 1.3]); }
      k.block('marble', [xi - s * .7, 14.2, S - 5], [1.5, .7, 5], {}); k.block('stone', [xi - s * .75, 7.45, S - 5], [1.5, .9, 6.2], {});
    }
    // ---- stage wall seen from the seats, with the great niche; stage floor and glazed roof
    { const z = N + 4.4, W = 2 * IN, c = IN; k.wall('stone', [IN, z], [-IN, z], 1.4, 34.4, [{ u: c, w: 3.6, y0: 1.4, y1: 7.8, depth: 1.4, glass: 'dark', keepDepth: true }, { u: c, w: 4.2, y0: 13.4, y1: 20.4, arch: true, depth: 1.7, glass: 'wood', keepDepth: true }, ...[-19, 19].map((d) => ({ u: c + d, w: 3, y0: 1.4, y1: 6.8, depth: 1.2, glass: 'dark', keepDepth: true })), ...[-12, 12, -26, 26].map((d) => ({ u: c + d, w: 2.2, y0: 11.6, y1: 15, depth: .7, glass: 'dark', keepDepth: true }))]);
      k.face([IN, z], [-IN, z], () => { k.archivolt('trim', [0, 0], [W, 0], c, 18.3, 2.2, .7, .3); k.slab('trim', c - 2.8, c + 2.8, 12.8, 13.4, .7); for (const d of [-7, 7]) k.slab('stone', c + d - 1.6, c + d + 1.6, 1.4, 24, 1.3); for (const d of [-22.6, 22.6, -30.4, 30.4]) k.slab('stone', c + d - 1.2, c + d + 1.2, 1.4, 19, .9); for (const [y0, y1] of [[9.4, 9.9], [24.2, 24.7]]) k.slab('trim', 0, W, y0, y1, .35); });
      k.block('marble', [0, 14, z - .5], [2.2, 1.2, 1.4], { skip: 'b' }); k.figure('marble', 0, 14.6, z - .5, 3.6);
      if (near) for (const x of [6.2, 8.6, -6.2]) { k.block('marble', [x, 2.1, z + 2.4], [1.4, 1.4, 1.4], { skip: 'b' }); k.column('marble', x, z + 2.4, .42, 2.8, 8.6); if (x > 0) k.column('marble', x, z + 2.4, .36, 9.4, 14); } if (near) k.block('marble', [7.4, 9, z + 2.4], [3.8, .8, 1.3]);
      k.flat('wood', [[-IN, z], [IN, z], [IN, S + .2], [24, S + 1], [24, -10.6], [-24, -10.6], [-24, S + 1], [-IN, S + .2]], 1.4); k.wall('wood', [24, -10.6], [-24, -10.6], .1, 1.4); for (const s of [-1, 1]) { k.wall('wood', ...(s > 0 ? [[24, S + 1], [24, -10.6]] : [[-24, -10.6], [-24, S + 1]]), .1, 1.4); k.wall('wood', ...(s > 0 ? [[IN, S + .2], [24, S + 1]] : [[-24, S + 1], [-IN, S + .2]]), .1, 1.4); }
      const a = N + 1.8, b = -13.6, y0 = 34.5, y1 = 35.3; k.quad('roof', [-IN, y0 + .35, a], [IN, y0 + .35, a], [IN, y1 + .35, b], [-IN, y1 + .35, b], [0, 1, 0]); k.quad('roof', [-IN, y0, a], [IN, y0, a], [IN, y1, b], [-IN, y1, b], [0, -1, 0]); k.quad('metal', [-IN, y1, b], [IN, y1, b], [IN, y1 + .35, b], [-IN, y1 + .35, b], [0, 0, 1]); for (const s of [-1, 1]) k.quad('metal', [s * IN, y0, a], [s * IN, y1, b], [s * IN, y1 + .35, b], [s * IN, y0 + .35, a], [s, 0, 0]);
      const n = near ? 13 : 5; for (let i = 0; i < n; i++) { const x = -IN + .5 + i * (W - 1) / (n - 1), t = near ? .14 : .3; for (const q of [-1, 1]) k.quad('metal', [x + q * t, y0, a + 2.6], [x + q * t, y1, b], [x + q * t, y1 - .3, b], [x + q * t, y0 - 1.3, a + 2.6], [q, 0, 0]); k.quad('metal', [x - t, y0 - 1.3, a + 2.6], [x + t, y0 - 1.3, a + 2.6], [x + t, y1 - .3, b], [x - t, y1 - .3, b], [0, -1, 0]); k.quad('metal', [x - t, y0 + .5, a], [x + t, y0 + .5, a], [x + t, y1 + .5, b], [x - t, y1 + .5, b], [0, 1, 0]); if (near) for (const q of [-1, 1]) k.quad('metal', [x + q * t, y0 + .3, a], [x + q * t, y1 + .3, b], [x + q * t, y1 + .5, b], [x + q * t, y0 + .5, a], [q, 0, 0]); }
      k.wall('stone', [IN, N + 1.8], [-IN, N + 1.8], 34.2, TOP); k.quad('trim', [-X, TOP, N], [X, TOP, N], [X, TOP, N + 1.8], [-X, TOP, N + 1.8], [0, 1, 0]); }
    // ---- seats: orchestra, three tiers with their low walls, stairs, outer walls
    const seats = (r0, r1, y0, y1, rows, from, to, seg) => { const p = [], n = near ? rows : 1, dr = (r1 - r0) / n, dy = (y1 - y0) / n; if (near) for (let i = n - 1; i >= 0; i--) p.push([r0 + (i + 1) * dr, y0 + (i + 1) * dy], [r0 + i * dr, y0 + (i + 1) * dy]); else p.push([r1, y1], [r0, y0 + .4]); p.push([r0, y0]); k.lathe('seat', 0, CZ, p, near ? seg : Math.ceil(seg / 2), { from: from * rad, sweep: (to - from) * rad, crisp: true, facet: true }); };
    const step = (r0, r1, y, yLow, from, to, seg, mat = 'stone') => k.lathe(mat, 0, CZ, [[r1, y], [r0, y], [r0, yLow]], near ? seg : Math.ceil(seg / 2), { from: from * rad, sweep: (to - from) * rad, crisp: true, facet: true });
    k.poly('sand', Array.from({ length: near ? 25 : 13 }, (_, i) => { const t = (-4 + 188 * i / (near ? 24 : 12)) * rad; return [17 * Math.cos(t), .1, CZ + 17 * Math.sin(t)]; }), [0, 1, 0]);
    seats(17, 33, .1, 9.8, 20, -4, 184, 36); step(33, 34.6, 10, 9.8, -4, 184, 36, 'stone'); seats(34.6, 41.6, 11.2, 15.4, 9, -4, 184, 36); k.lathe('stone', 0, CZ, [[34.6, 11.2], [34.6, 10]], near ? 36 : 18, { from: -4 * rad, sweep: 188 * rad, crisp: true, facet: true });
    step(41.6, 43.4, 15.6, 15.4, -4, 184, 36); seats(43.4, 49.4, 17.4, 21.6, 7, 52, 157, 22); k.lathe('stone', 0, CZ, [[43.4, 17.4], [43.4, 15.6]], near ? 22 : 11, { from: 52 * rad, sweep: 105 * rad, crisp: true, facet: true }); step(49.4, 51.6, 21.7, 21.6, 52, 157, 22);
    if (near) for (const t of [22, 58, 90, 122, 158]) k.within({ x: 0, z: CZ, r: t * rad }, () => { for (const [r0, r1, y0, y1, n] of [[17, 33, .1, 9.8, 20], [34.6, 41.6, 11.2, 15.4, 9]]) for (let i = 0; i < n; i++) { const dr = (r1 - r0) / n, dy = (y1 - y0) / n; k.block('trim', [r0 + (i - .25) * dr, y0 + (i + .25) * dy, 0], [dr * .5, dy * .5, 1.2], { skip: 'eb' }); } });
    // ends of the seating towards the stage
    const P = [[17, .1], [33, 9.8], [33, 10], [34.6, 10], [34.6, 11.2], [41.6, 15.4], [41.6, 15.6], [43.4, 15.6]];
    for (const t of [-4, 184]) { const c = Math.cos(t * rad), q = Math.sin(t * rad), at = (r, y) => [r * c, y, CZ + r * q]; k.poly('stone', [...P.map(([r, y]) => at(r, y)), at(43.4, 0), at(17, 0)], [0, 0, -1]); }
    for (const [t, d] of [[52, -1], [157, 1]]) { const c = Math.cos(t * rad), q = Math.sin(t * rad), at = (r, y) => [r * c, y, CZ + r * q]; k.poly('stone', [at(43.4, 0), at(43.4, 17.4), at(49.4, 21.6), at(52.9, 21.7), at(52.9, 0)], [-q * d, 0, c * d]); }
    /** Outer wall on a circle, one flat bay at a time; it runs from the east end round the hill to the west. */
    const ring = (r, from, to, n, y0, y1, arches, t = 1.4, inner = y0) => { const at = (a, R) => [R * Math.cos(a * rad), CZ + R * Math.sin(a * rad)], d = (to - from) / n; for (let i = 0; i < n; i++) { const a = from + i * d, b = a + d, p = at(a, r), q = at(b, r), l = Math.hypot(q[0] - p[0], q[1] - p[1]), top = typeof y1 === 'function' ? y1(i) : y1; k.wall('stone', p, q, y0, top, arches ? arches.map((o) => ({ ...o, u: l / 2, arch: true, depth: 1.2, glass: 'dark', keepDepth: true })) : []); const pi = at(a, r - t), qi = at(b, r - t); k.wall('stone', qi, pi, inner, top); k.quad('trim', [p[0], top, p[1]], [q[0], top, q[1]], [qi[0], top, qi[1]], [pi[0], top, pi[1]], [0, 1, 0]); } for (const [a, e] of [[from, 0], [to, 1]]) { const p = at(a, r), q = at(a, r - t), top = typeof y1 === 'function' ? y1(e ? n - 1 : 0) : y1; k.wall('stone', ...(e ? [p, q] : [q, p]), y0, top); } };
    const A = [{ w: 2.6, y0: 0, y1: 5.8 }, { w: 2.4, y0: 8.8, y1: 13.2 }]; ring(48.6, -3, 50, near ? 9 : 5, 0, (i) => 16.6 + [0, .9, .3, 1.1, 0, .7, .2, 1, .4][i], A, 1.4, 15.6); ring(46.4, 159, 183, near ? 5 : 3, 0, (i) => 16.4 + [.6, 0, .9, .3, .8][i], A, 1.4, 15.6);
    k.poly('stone', Array.from({ length: 13 }, (_, i) => { const t = (-4 + 56 * i / 12) * rad; return [47.2 * Math.cos(t), 15.6, CZ + 47.2 * Math.sin(t)]; }).concat(Array.from({ length: 13 }, (_, i) => { const t = (52 - 56 * i / 12) * rad; return [43.4 * Math.cos(t), 15.6, CZ + 43.4 * Math.sin(t)]; })), [0, 1, 0]);
    k.poly('stone', Array.from({ length: 7 }, (_, i) => { const t = (157 + 27 * i / 6) * rad; return [45 * Math.cos(t), 15.6, CZ + 45 * Math.sin(t)]; }).concat(Array.from({ length: 7 }, (_, i) => { const t = (184 - 27 * i / 6) * rad; return [43.4 * Math.cos(t), 15.6, CZ + 43.4 * Math.sin(t)]; })), [0, 1, 0]);
    ring(53, 50, 159, near ? 20 : 10, 0, (i) => 24.4 + (near ? [0, .8, .3, 1.4, .5][i % 5] : .6), null, 1.4, 21.7);
    // ---- the cut hill behind the upper wall: a steep rocky bank
    { const n = near ? 20 : 10; for (let i = 0; i < n; i++) { const a = (58 + 96 * i / n) * rad, b = (58 + 96 * (i + 1) / n) * rad, at = (r, t, y) => [r * Math.cos(t), y, CZ + r * Math.sin(t)], w = (t) => .5 + .5 * Math.sin(t * 9), h = (t) => 23 * Math.min(1, Math.sin((t / rad - 58) / 96 * Math.PI) * 2.6 + .05), m = (r, t) => at(r + w(t) * 1.6, t, h(t) * (.42 + .1 * w(t))); k.quad('rock', at(53, a, h(a)), at(53, b, h(b)), m(57, b), m(57, a), [Math.cos(a), 1, Math.sin(a)]); k.quad('grass', m(57, a), m(57, b), at(63, b, 0), at(63, a, 0), [Math.cos(a), 1, Math.sin(a)]); } }
  });
  return k.finish();
}

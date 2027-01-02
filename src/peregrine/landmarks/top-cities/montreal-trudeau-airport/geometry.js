// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, offset, outward } from './montreal-trudeau-airport-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: metres east (x) and south (z) of 73.7487° W, 45.4578° N, the frame of the survey sheet; the asset origin lies at (-200, 40) in it.
const MAIN = [[-246, -118], [-171, -117.6], [59, -125], [60, -115], [68, -106], [68.8, -89], [62, -82], [64, -12], [18, -8], [-113, -4], [-208, -2], [-246, -2]];
const NORTH = [[-390, -145], [-368, -161], [-335, -146], [-322, -125], [-246, -128], [-246, -52], [-368, -52.6], [-369.3, -98], [-407, -118]];
const WEST = [[-390, -145], [-407, -118], [-454, -142.5], [-590.6, -136.3], [-608, -117], [-626, -96.6], [-680.8, -94.4], [-716.5, -127.6], [-713.7, -165.9], [-483.7, -175.3], [-439.3, -171.3]];
const LINK = [[-343.7, -12], [-262, -12], [-262, 73], [-343, 73], [-338, 44], [-342, 44]];
const CROSS = [[-343, 73], [-262, 73], [-262, 188], [-332, 188], [-345, 186], [-367, 231], [-412.7, 206], [-353, 91]];
const PIER = [[-412.7, 206], [-367, 231], [-394.6, 216.3], [-416.7, 262.5], [-411, 274], [-500, 293.5], [-546, 297], [-561, 262], [-542.6, 268.4], [-461.4, 250.3], [-433.4, 245.8]].filter((_, i) => i !== 1);
const EAST = [[62, -82], [104, -70], [320.4, -78.5], [321.2, -59.3], [232, -57.5], [232, -48.5], [144, -44.2], [144.6, -24], [104.6, -22.5], [104.7, -9.5], [64, -7.7]];
const SATELLITE = [[-58.8, -287.6], [154, -293], [154, -278.5], [102, -272.7], [-58, -266]];
// Boarding bridges, wall to stand, read off the mapped outline.
const FINGERS = [
  [[-168.5, -116], [-168.8, -138]], [[-95, -119], [-95.8, -141]], [[-241, -114], [-241.5, -135]], [[-50, -120], [-41.7, -133], [-43.7, -146]], [[11, -122], [4.5, -135.7], [2.2, -147.6]], [[29, -122], [39, -137], [39.8, -149]],
  [[-634, -168], [-634.5, -189]], [[-697.8, -165], [-698.2, -186.5]], [[-551.8, -171], [-552, -192.5]], [[-487.5, -173], [-488.2, -195]], [[-435.5, -168], [-426.3, -187.4]], [[-380, -149], [-373, -165.6]], [[-558, -139], [-558, -117]], [[-512.4, -141], [-512.2, -117.5]], [[-410.5, -121], [-420.2, -100.7]], [[-600, -123], [-580, -95]],
  [[-342, -8], [-357, -9]], [[-341, -30], [-352, -45], [-364.6, -46]], [[-341, 68], [-352, 56], [-362, 50.5]], [[-352, 90], [-366.5, 92.4], [-378.3, 88.8]], [[-382, 143], [-400.6, 132]], [[-392, 162], [-415.6, 156.2]], [[-403, 187], [-428.5, 180.5]], [[-411, 205], [-430, 214.5], [-443.7, 209.6]],
  [[-457, 251], [-468, 242], [-479, 229.5]], [[-526, 267], [-520, 252], [-524.6, 240]], [[-548, 268], [-564.5, 247]], [[-551, 276], [-566, 281]], [[-434, 277], [-436, 301.4]], [[-501, 291], [-504.5, 315.6]], [[-541, 295], [-545, 320], [-555, 331]],
];

const HALLS = [MAIN, NORTH, WEST, LINK, CROSS, PIER, EAST];
const inside = (ring, x, z) => { let hit = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, az] = ring[j], [bx, bz] = ring[i]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit; } return hit; };
/** Edges of a hall that run into a neighbouring hall: no window there. */
const shared = (ring) => outward(ring).flatMap((a, i, r) => { const c = r[(i + 1) % r.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = [(c[1] - a[1]) / l, (a[0] - c[0]) / l]; return [.15, .5, .85].some((t) => HALLS.some((o) => o !== ring && inside(o, a[0] + (c[0] - a[0]) * t + n[0] * 1.2, a[1] + (c[1] - a[1]) * t + n[1] * 1.2))) ? [i] : []; });

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'dark', bridge: 'metal', concrete: 'metal', spandrel: 'blue' } }), { near } = k, len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);
  const BY = near ? .14 : .3;
  /** Glazed strip along the edges of a ring; `rows` = [y0, y1, storeys, cell width]. */
  const strip = (ring, rows, skip = [], mat = 'glass', o = {}) => outward(ring).forEach((a, i, r) => { const c = r[(i + 1) % r.length], L = len(a, c); if (skip.includes(i) || L < 5) return; for (const [y0, y1, nv, w] of rows) k.grid(mat, a, c, y0, y1, Math.max(1, Math.round(L / (near ? w : w * 3))), near ? nv : 1, { fu: .9, fv: .86, by: BY, u0: .6, u1: L - .6, ...o }); });
  /** Hall or jetty: panelled walls, flat roof behind a low coping. */
  const hall = (ring, h, rows, skip, o = {}) => { const r = outward(ring); k.walls(o.wall || 'metal', r, o.y0 || 0, h, null, { keep: true }); k.band('dark', r, h - .7, h, near ? .36 : .5, { lid: false }); k.flat(o.roof || 'roof', r, h); if (rows) strip(r, rows.map(([a, c, ...m]) => [a, Math.min(c, h - .7), ...m]), skip); };
  /** Four-cornered volume whose top follows its own corner heights. */
  const tilted = (mat, cap, ring, y0, top) => { ring.forEach((a, i) => { const j = (i + 1) % 4, c = ring[j]; k.quad(mat, [a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], top[j], c[1]], [a[0], top[i], a[1]], [c[1] - a[1], 0, a[0] - c[0]]); }); k.poly(cap, ring.map(([x, z], i) => [x, top[i], z]), [0, 1, 0], [[0, 1, 2], [0, 2, 3]]); };
  const box = (x0, z0, x1, z1, y0, y1, mat = 'metal') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0]);

  k.within({ x: 200, z: -40 }, () => {
    // Jetties and halls. Skipped sides abut another hall.
    const lane = [[4.4, 8.4, 1, 5], [9.4, 12.6, 1, 5]], gate = [[4.2, 7.2, 1, 5]];
    hall(MAIN, 11, [[4.6, 9.2, 1, 5]], [...shared(MAIN), ...outward(MAIN).flatMap((p, i, q) => (p[1] > -13 && q[(i + 1) % q.length][1] > -13 ? [i] : []))]);
    hall(NORTH, 14.4, lane, shared(NORTH)); hall(WEST, 14, lane, shared(WEST)); hall(LINK, 15, [[6.5, 13.4, 2, 4]], shared(LINK)); hall(CROSS, 12.5, lane, shared(CROSS)); hall(PIER, 14.8, lane, shared(PIER)); hall(EAST, 10.4, gate, shared(EAST)); hall(SATELLITE, 5.4, [[2, 4.2, 1, 5]]);
    // Raised roofs, plant rooms and light courts read from the survey.
    const plant = [[-80, -106, 38, -84, 15.4], [-60, -84, 4, -58, 14.4], [-160, -56, -142, -26, 16.2], [-150, -98, -116, -84, 13], [-36, -44, -20, -24, 13.4], [12, -56, 24, -34, 16], [100, -54, 134, -28, 14], [156, -74, 194, -56, 16], [-300, 78, -262, 187, 18]];
    for (const [x0, z0, x1, z1, y] of plant) { const base = x0 >= 64 ? 10.3 : x0 < -250 ? 12.4 : 10.9; box(x0, z0, x1, z1, base, y); k.flat('roof', offset(rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), -.5), y + .1); }
    if (near) for (let i = 0; i < 16; i++) { const x = -232 + i * 18.5, z = [-34, -72, -44, -66][i % 4]; if (x > -100 && x < -62) continue; box(x, z, x + 6, z + 4.5, 10.9, 13.1, 'roof'); }

    // International hall: glass box under a dark wedge roof that oversails west and south.
    const foot = [[-343.5, -12.5], [-341.8, -52.4], [-255, -52.4], [-255, -12.5]]; k.walls('metal', foot, 0, 14.3, null); k.flat('roof', outward(foot), 14.3);
    const hallRing = rect(80, 74, -299, -56); k.walls('metal', hallRing, 11, 20.4, null); strip(hallRing, [[14.6, 19.6, near ? 2 : 1, 5]], []);
    k.grid('glass', [-343.7, -14], [-342, -52], 1.5, 13.6, near ? 8 : 3, near ? 3 : 1, { fu: .92, fv: .9, by: BY });
    { const a = [[-350, -98], [-255, -98], [-255, -10], [-350, -10]], t = [22.8, 20.4, 20.4, 22.8]; tilted('dark', 'roof', a, 19.3, t); k.flat('dark', a, 19.35, false); }

    // The 1960 terminal: grey-green spandrels and glass over a dark colonnade, between two concrete end piers.
    const A = [-113, 5.4], B = [18, -.2], L = len(A, B), T = Math.atan2(B[1] - A[1], B[0] - A[0]);
    k.within({ x: A[0], z: A[1], r: T }, () => { // along +X, facing +Z
      const D = 16, F = [0, 0], G = [L, 0], bays = near ? 44 : 15;
      k.wall('metal', G, F, 9.3, 18.6); k.wall('metal', F, [0, -D], 0, 18.6); k.wall('metal', [0, -D], [L, -D], 10.9, 18.6); k.wall('metal', [L, -D], G, 0, 18.6); k.flat('roof', [[0, -D], [L, -D], [L, 0], [0, 0]], 18.5);
      k.wall('dark', [L, -2.2], [0, -2.2], 0, 9.3); k.flat('metal', [[0, -2.2], [L, -2.2], [L, 0], [0, 0]], 9.3, false);
      for (let i = 0; i <= (near ? 22 : 8); i++) k.block('concrete', [2.4 + (L - 4.8) * i / (near ? 22 : 8), 4.65, -.45], near ? [.7, 9.3, .7] : [1.4, 9.3, .8], { skip: 'bt' });
      k.grid('glass', [L, -2.2], [0, -2.2], 6.2, 9.1, near ? 22 : 8, 1, { fu: .8, fv: .9, by: BY });
      for (let s = 0; s < 3; s++) { const y = 9.7 + s * 2.95; k.grid('spandrel', G, F, y, y + 1.15, bays, 1, { fu: .92, fv: 1, by: BY, u0: 3, u1: L - 3 }); k.grid('glass', G, F, y + 1.25, y + 2.75, bays, 1, { fu: .92, fv: 1, by: BY, u0: 3, u1: L - 3 }); }
      for (const x of [.9, L - .9]) k.block('concrete', [x, 9.8, -7], [3.2, 19.6, 16.4]);
      k.block('white', [L / 2, 18.8, -.05], [L, .5, .7], { skip: '' });
    });
    // Concrete penthouse with blue sides and the old control cab at its north end.
    box(-90, -20, -66, -9.5, 10.9, 25.4, 'concrete'); box(-88.6, -63, -67.4, -20, 10.9, 24.4); for (const [a, c] of [[[-67.4, -63], [-67.4, -20]], [[-88.6, -20], [-88.6, -63]]]) for (const y of [15.2, 18.4, 21.4]) k.grid('blue', a, c, y, y + 1.9, near ? 14 : 5, 1, { fu: .9, fv: 1, by: BY });
    k.lathe('white', -78.5, -58, [[7.2, 24.4], [7.2, 27.6], [5.2, 27.7], [4.5, 29.2]], 8, { facet: true, from: Math.PI / 8 }); k.lathe('glass', -78.5, -58, [[4.5, 29.2], [6.1, 33]], 8, { facet: true, from: Math.PI / 8 }); k.lathe('white', -78.5, -58, [[6.1, 33], [6.5, 33.1], [6.4, 34.2], [0, 34.8]], 8, { facet: true, from: Math.PI / 8 });

    // Glazed departures front and the curved canopy hung from white masts.
    hall([[-208, -14], [-113.4, -14], [-113.4, 4.6], [-208, 8]], 17, [[1.2, 5.2, 1, 4], [6.4, 16, near ? 3 : 1, 4]], [0]);
    // taller glass corner beside the control tower
    hall([[-211, -7], [-194, -7], [-194, 9.4], [-211, 9.4]], 20.6, [[1.2, 5.2, 1, 4], [6.4, 19.6, near ? 4 : 1, 4]], [0]);
    const curve = [[-208, 8], [-230.6, 13.8], [-240.7, 21.7], [-248.7, 33], [-253, 50], [-252, 94]], push = curve.map((p, i) => { const a = curve[Math.max(0, i - 1)], c = curve[Math.min(5, i + 1)], l = len(a, c); return [-(c[1] - a[1]) / l, (c[0] - a[0]) / l]; });
    // `push` points into the building; the forecourt lies on its other side.
    const at = (i, by) => [curve[i][0] + push[i][0] * by, curve[i][1] + push[i][1] * by];
    for (let i = 0; i < 5; i++) { const a = curve[i], c = curve[i + 1], ai = at(i, 3.2), ci = at(i + 1, 3.2), cols = Math.max(1, Math.round(len(a, c) / (near ? 8 : 16))), o = at(i, -5), q = at(i + 1, -5), n = push[i].map((v, j) => -(v + push[i + 1][j]));
      // glass set back in the shade of a deep eave, behind a row of white columns
      k.wall('dark', ai, ci, 0, 14.6); k.grid('glass', ai, ci, .8, 12.6, Math.max(1, Math.round(len(ai, ci) / (near ? 4 : 12))), near ? 4 : 1, { fu: .92, fv: .94, by: BY });
      for (let j = 0; j < cols; j++) { const t = j / cols; k.lathe('white', a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t, [[near ? .4 : .6, 0], [near ? .4 : .6, 14.6]], near ? 6 : 4, { facet: true }); }
      // the eave stops against the taller glass corner, with a closed end
      const cut = (p, w) => (i ? p : [-211, p[1] + (w[1] - p[1]) * (-211 - p[0]) / (w[0] - p[0])]), ea = cut(a, c), eo = cut(o, q), ei = cut(ai, ci);
      if (!i) k.poly('white', [[ei[0], 14.6, ei[1]], [ea[0], 15.4, ea[1]], [eo[0], 14.9, eo[1]], [eo[0], 14.4, eo[1]]], [1, 0, 0]);
      k.poly('white', [[ea[0], 15.4, ea[1]], [c[0], 15.4, c[1]], [q[0], 14.9, q[1]], [eo[0], 14.9, eo[1]]], [0, 1, 0]); k.quad('white', [ei[0], 14.6, ei[1]], [ci[0], 14.6, ci[1]], [q[0], 14.4, q[1]], [eo[0], 14.4, eo[1]], [0, -1, 0]); k.quad('white', [eo[0], 14.4, eo[1]], [q[0], 14.4, q[1]], [q[0], 14.9, q[1]], [eo[0], 14.9, eo[1]], [n[0], 0, n[1]]); }
    k.flat('roof', [...curve, [-262, 94], [-262, -14], [-208, -14]], 15.35);
    for (const [i, t] of [[0, .5], [1, .5], [2, .5], [3, .5], [4, .12], [4, .36], [4, .6], [4, .84]]) { const mix = (by) => { const a = at(i, by), c = at(i + 1, by); return [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]; }, m = mix(4), e = mix(-4.4), b = mix(11), w = near ? .45 : .7; k.lathe('white', m[0], m[1], [[w, 15.2], [w * .6, 25.5]], near ? 6 : 4, { facet: true }); k.poly('white', circle(w * .6, near ? 6 : 4, m[0], m[1]).map(([x, z]) => [x, 25.5, z]), [0, 1, 0]);
      if (near) { const c = mix(3.9), a = at(i, -4.4), q = at(i + 1, -4.4), s = Math.min(.45, 3.6 / len(a, q)); for (const d of [-s, 0, s]) { const p = [e[0] + (q[0] - a[0]) * d, e[1] + (q[1] - a[1]) * d]; k.beam('steel', [c[0], 23.4, c[1]], [p[0], 14.7, p[1]], .14); } k.beam('steel', [m[0], 23.4, m[1]], [b[0], 15.2, b[1]], .14); } }

    // Transborder hall and the hotel above it: an L of rooms under gently tipped roofs.
    const arm = [[-262, 95], [-245, 95], [-244.4, 213], [-262, 213]], toe = [[-332, 187], [-262, 187], [-262, 211], [-332, 211]];
    tilted('white', 'roof', arm, 0, [42.4, 42.4, 36.8, 36.8]); tilted('white', 'roof', toe, 0, [42.2, 36.4, 36.2, 42]);
    const rooms = (a, c, y0, o = {}) => k.grid('glass', a, c, y0, 36, Math.round(len(a, c) / (near ? 4 : 12)), Math.round((36 - y0) / (near ? 3.2 : 6.4)), { fu: near ? .62 : .72, fv: near ? .56 : .62, by: BY, u0: 1, ...o });
    rooms([-245, 95], [-244.4, 213], 9.6); rooms([-262, 187], [-262, 95], 19.6); rooms([-262, 211], [-332, 211], 6.4); rooms([-332, 187], [-262, 187], 19.6); rooms([-332, 211], [-332, 187], 9.6); rooms([-262, 95], [-245, 95], 16.4); rooms([-244.4, 213], [-262, 213], 6.4);
    k.grid('glass', [-245, 95], [-244.4, 213], 1, 8.4, near ? 24 : 8, near ? 2 : 1, { fu: .92, fv: .9, by: BY });
    for (const [a, c, y] of [[[-262, 95], [-245, 95], 42.4], [[-332, 187], [-332, 211], 42.1]]) k.beam('dark', [a[0], y, a[1]], [c[0], y, c[1]], .7, .7, { caps: true });

    // Control tower: finned concrete shaft, stepped collar, glass cab leaning outwards.
    k.within({ x: -222, z: -13 }, () => {
      const s = near ? 16 : 8, o = { facet: true, from: Math.PI / s }; k.lathe('concrete', 0, 0, [[4.3, 10.9], [4.3, 43]], s, o);
      for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 + .5 }, () => { k.block('concrete', [0, 27, -4.7], [3.6, 32.2, 1.8], { skip: 'bs' }); if (near) k.block('dark', [0, 27, -5.55], [.7, 31, .35], { skip: 'bs' }); });
      k.lathe('concrete', 0, 0, [[4.3, 40.5], [7.2, 42.4], [7.2, 46.2], [6.4, 46.3], [5.6, 46.4], [5.6, 48.2]], s, o); k.lathe('dark', 0, 0, [[7.32, 43.4], [7.32, 45.2]], s, o); k.lathe('glass', 0, 0, [[5.6, 48.2], [7, 51.8]], s, o); k.lathe('white', 0, 0, [[7, 51.8], [7.5, 51.9], [7.4, 53.2], [2, 53.8], [0, 53.9]], s, o);
      if (near) { k.lathe('steel', 0, 0, [[7.3, 47.3], [7.3, 47.5]], s, o); for (let i = 0; i < 12; i++) k.within({ r: i * Math.PI / 6 }, () => k.block('steel', [7.1, 46.85, 0], [.15, 1.2, .15])); }
      k.lathe('white', 1.5, 0, [[.3, 53.4], [.18, 56.8], [0, 57]], 4);
    });

    // Boarding bridges on a single leg near the aircraft end.
    for (const f of FINGERS) for (let i = 0; i + 1 < f.length; i++) { const a = f[i], c = f[i + 1], last = i + 2 === f.length; k.beam('bridge', [a[0], 5.9, a[1]], [c[0], 5.9, c[1]], 3.4, 3, { caps: true }); if (last) { const m = [a[0] + (c[0] - a[0]) * .8, a[1] + (c[1] - a[1]) * .8]; k.block('dark', [m[0], 2.2, m[1]], [near ? 1.2 : 1.6, 4.5, near ? 1.2 : 1.6], { skip: 'b' }); if (near) k.block('bridge', [c[0], 5.9, c[1]], [4.6, 3.3, 4.6], { skip: '' }); } }
  });
  return k.finish();
}

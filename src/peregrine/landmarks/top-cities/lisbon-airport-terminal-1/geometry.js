// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, circle, outward } from './lisbon-airport-terminal-1-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** Set-out of the terminal: X along the south front (towards the east), +Z towards the forecourt. */
export const FRAME = { x: 0, z: 0, r: -12.1 * deg };

/** Flat-roofed masses in that frame: [u0, u1, v0, v1, height]. Plan from the orthophoto, heights estimated from shadows and photographs. */
export const BLOCKS = [
  [-115, -9, -33, -21, 13.5], [-115, -38, -82, -33, 12.5], [-104, -52, -66, -36, 14], [-38, -2.5, -157, -33, 11], [-2.5, 14, -157, -51.5, 11], [-42, 15, -248, -157, 13.2], [14, 29, -168, -50, 16],
  [15, 26, -274, -168, 12], [26, 45, -200, -174, 10], [-98, -42, -157, -82, 12], [-66, -52, -140, -90, 9], [-128, -115, -200, 50, 10], [-115, -98, -200, -82, 11],
  [-92, -42, -225, -157, 13], [-128, -92, -250, -200, 10], [-92, -42, -250, -225, 10.5], [-142, -128, -350, -42, 9.2], [-190, -142, -253, -211, 9.2],
  [-128, -45, -340, -250, 8], [-45, -26, -396, -250, 11], [-26, 15, -276, -248, 11],
  [-140, -124, -520, -340, 9.2], [-124, -110, -520, -340, 13], [-110, -60, -520, -340, 15.5], [-60, -33, -516, -340, 12.5],
  [-81, -60, -852, -516, 11], [-80, -58, -941, -852, 10], [-60, -21, -855, -845, 5],
  [-184, -140, 2, 66, 10.5], [-168, -128, 9, 66, 10.5], [-131, -106, 38, 106, 8.6],
  [-160, -142, -368, -350, 8], [-160, -142, -317, -299, 8], [-160, -142, -165, -147, 8], [-160, -142, -114, -96, 8], [-160, -142, -63, -45, 8],
];
/** Pointed gate houses along the apron side: [root v0, root v1, tip u, tip v], from a pier wall at `wall`. */
const GATES = [[-81, -887, -849, -117, -863], [-81, -820, -780, -117, -795], [-81, -751, -711, -118, -727], [-81, -683, -643, -118, -659], [-81, -615, -575, -118, -591], [-140, -527, -500, -163, -511], [-140, -479, -452, -163, -463], [-140, -425, -397, -163, -409]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'clad', plant: 'slate', soffit: 'slate', dark: 'window' } }), { near } = k;
  const span = (a, b, pitch) => { const n = Math.max(1, Math.round((b - a) / pitch)); return Array.from({ length: n }, (_, i) => [a + i * (b - a) / n, a + (i + 1) * (b - a) / n]); };
  const ribbon = (u0, u1, y0, y1, pitch = 6) => span(u0, u1, near ? pitch : pitch * 5).map(([p, q]) => ({ u: (p + q) / 2, w: q - p - (near ? .4 : 1.4), y0, y1, depth: .25, side: 'frame', glass: 'window' }));
  const curtain = (u0, u1, y0, y1, rows, pitch) => span(y0, y1, (y1 - y0) / rows).flatMap(([p, q]) => span(u0, u1, near ? pitch : pitch * 3).map(([a, b]) => ({ u: (a + b) / 2, w: b - a - .24, y0: p + .1, y1: q - .1, depth: .18, side: 'frame', glass: 'window' })));
  const beam = (mat, p, q, t) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d), e = d.map((v) => v / l), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], a0 = cr(e, Math.abs(e[1]) > .99 ? [1, 0, 0] : [0, 1, 0]), al = Math.hypot(...a0), a = a0.map((v) => v / al * t / 2), b = cr(e, a), w = (o, s, r) => [0, 1, 2].map((i) => o[i] + a[i] * s + b[i] * r);
    for (const [s0, r0, s1, r1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) k.quad(mat, w(p, s0, r0), w(p, s1, r1), w(q, s1, r1), w(q, s0, r0), [0, 1, 2].map((i) => a[i] * (s0 + s1) + b[i] * (r0 + r1)));
  };
  const roofOf = (h, v) => (h === 11 && v > -160 || h === 9.2 || h === 8 || h === 10 ? 'slate' : 'roof');

  k.within(FRAME, () => {
    const us = [...new Set(BLOCKS.flatMap((b) => [b[0], b[1]]))].sort((a, b) => a - b), vs = [...new Set(BLOCKS.flatMap((b) => [b[2], b[3]]))].sort((a, b) => a - b);
    const hAt = (u, v) => { let h = 0; for (const b of BLOCKS) if (u > b[0] && u < b[1] && v > b[2] && v < b[3]) h = Math.max(h, b[4]); return h; };
    const cell = us.slice(1).map((u, i) => vs.slice(1).map((v, j) => hAt((us[i] + u) / 2, (vs[j] + v) / 2)));
    const G = (i, j) => (i < 0 || j < 0 || i >= us.length - 1 || j >= vs.length - 1 ? 0 : cell[i][j]);
    // Roofs, merged along each row of cells.
    for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < us.length - 1;) { let e = i + 1; while (e < us.length - 1 && cell[e][j] === cell[i][j]) e++; if (cell[i][j]) k.quad(roofOf(cell[i][j], (vs[j] + vs[j + 1]) / 2), [us[i], cell[i][j], vs[j]], [us[e], cell[i][j], vs[j]], [us[e], cell[i][j], vs[j + 1]], [us[i], cell[i][j], vs[j + 1]], [0, 1, 0]); i = e; }

    const step = (a, c, lo, hi) => {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]), south = a[0] > c[0] && a[1] === c[1], east = a[1] < c[1];
      let list = [];
      if (south && a[1] === -21) list = [...curtain(1, L - 1, .6, 5.4, 1, 6), ...curtain(1, L - 1, 6.6, 12.4, near ? 3 : 1, 4)];
      else if (east && a[0] === 29 && L > 60) list = [...curtain(1, L - 1, .6, 5.6, 1, 6), ...curtain(1, L - 1, 7, 15.2, near ? 3 : 1, 4)];
      else if (L > 7 && hi - lo > 6) list = lo === 0 ? [...ribbon(1.2, L - 1.2, 1.2, 3.2), ...(hi > 7.5 ? ribbon(1.2, L - 1.2, 5, Math.min(hi - 1.2, 8)) : [])] : ribbon(1.2, L - 1.2, lo + 1, hi - 1.4);
      k.wall('clad', a, c, lo, hi, list);
    };
    const runs = (n, m, sample, emit) => { for (let i = 0; i <= n; i++) { let from = 0, key = null; for (let j = 0; j <= m; j++) { const s = j < m ? sample(i, j) : null, next = s && s[0] !== s[1] ? s.join() : null; if (next !== key) { if (key) emit(i, from, j, ...key.split(',').map(Number)); from = j; key = next; } } } };
    runs(us.length - 1, vs.length - 1, (i, j) => [G(i - 1, j), G(i, j)], (i, j0, j1, w, e) => { if (w > e) step([us[i], vs[j0]], [us[i], vs[j1]], e, w); else step([us[i], vs[j1]], [us[i], vs[j0]], w, e); });
    runs(vs.length - 1, us.length - 1, (j, i) => [G(i, j - 1), G(i, j)], (j, i0, i1, n, s) => { if (n > s) step([us[i1], vs[j]], [us[i0], vs[j]], s, n); else step([us[i0], vs[j]], [us[i1], vs[j]], n, s); });

    // ---- Gate houses, pointed towards the apron.
    for (const [wall, v0, v1, tu, tv] of GATES) { const r = outward([[wall, v0], [wall, v1], [tu, tv + 3], [tu, tv - 1]]); k.walls('clad', r, 0, 8.4, (i, L) => (L > 20 ? [...ribbon(1.5, L - 1.5, 4.8, 7.2)] : [])); k.flat('slate', r, 8.4); }

    // ---- Roof shapes that show from the air and from the flyover: the glass ridge, the oval drum, light wells and ribs.
    { const [a, b, c, d, y, h] = [-27, 10, -136, -122, 11, 3.2], m = (c + d) / 2, i = 5;
      for (const [p, e] of [[c, -1], [d, 1]]) k.quad('roof', [a, y, p], [b, y, p], [b - i, y + h, m], [a + i, y + h, m], [0, 1, e]);
      for (const [p, q, e] of [[a, a + i, -1], [b, b - i, 1]]) k.poly('roof', [[p, y, c], [p, y, d], [q, y + h, m]], [e, .6, 0]); }
    { const n = near ? 40 : 14, oval = outward(circle(17, n, -93, -287, 0, 33)); k.walls('clad', oval, 8, 10.6); k.flat('roof', oval, 10.6); for (const [u, v] of [[-92, -305], [-99, -300], [-103, -289], [-91, -285], [-100, -278], [-97, -267]]) k.lathe('dark', u, v, [[2.4, 10.6], [2.4, 11.2], [0, 11.4]], near ? 12 : 5); }
    for (const [u, v, w, d, y, h] of [[-97, -53, 7, 6, 14, 1.2], [-97, -38.5, 7, 4, 14, 1.2], [-83, -47, 6, 14, 14, 1.6], [-68, -53, 7, 6, 14, 1.2], [-68, -39, 7, 4, 14, 1.2], [-45, -38, 6, 9, 12.5, 1.4], [-78, -113, 18, 16, 12, 2.6], [-78, -153, 18, 7, 13, 1.4], [-105, -140, 9, 40, 11, 1.4], [-70, -238, 20, 12, 10.5, 1.6], [-150, 34, 8, 40, 10.5, 1.4], [-118, 75, 9, 44, 8.6, 1.2]]) k.block('plant', [u, y + h / 2, v], [w, h, d]);
    if (near) { for (let v = -236; v < -160; v += 14) for (const u of [-32, -8]) k.block('dark', [u, 13.55, v], [7, .7, 2]); for (let v = -160; v < -60; v += 11.5) k.block('plant', [21, 16.3, v], [2.6, .6, 4]); for (const v of [-149, -113, -91, -76]) for (let u = -30; u < 12; u += 8) if (Math.hypot(u + 2.5, v + 51.5) > 24) k.block('frame', [u, 11.3, v], [1.6, .6, 3]); }
    for (const [u, v, r] of [[-89, -500, 2.6], [-74, -498, 2.6], [-89, -483, 2.6], [-94, -461, 2.6], [-89, -440, 2.6], [-79, -430, 2.6], [-94, -421, 2.6], [-80, -397, 2.6], [-90, -370, 2.6], [-73, -370, 2.6], [-71, -352, 2.6], [-101, -347, 2.6]]) k.lathe('dark', u, v, [[r, 15.5], [r, 16.1], [0, 16.4]], near ? 10 : 5);

    // ---- Roof over the south kerb, and the broad one over the departures road, on branching white columns.
    const slab = (u0, u1, v0, v1, y, t, mat = 'roof') => { k.quad(mat, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [0, 1, 0]); k.quad('soffit', [u0, y - t, v0], [u1, y - t, v0], [u1, y - t, v1], [u0, y - t, v1], [0, -1, 0]); k.quad('frame', [u0, y - t, v0], [u1, y - t, v0], [u1, y, v0], [u0, y, v0], [0, 0, -1]); k.quad('frame', [u0, y - t, v1], [u1, y - t, v1], [u1, y, v1], [u0, y, v1], [0, 0, 1]); k.quad('frame', [u0, y - t, v0], [u0, y - t, v1], [u0, y, v1], [u0, y, v0], [-1, 0, 0]); k.quad('frame', [u1, y - t, v0], [u1, y - t, v1], [u1, y, v1], [u1, y, v0], [1, 0, 0]); };
    slab(-115, -9.4, -20.8, -10, 15, 1);
    for (const u of span(-113, -11, near ? 12.6 : 25.2).map(([a]) => a + (near ? 6.3 : 12.6))) { beam('frame', [u, 9.8, -21.1], [u, 14.1, -13], near ? .45 : .7); if (near) beam('frame', [u, 13.6, -21.1], [u, 14.1, -13], .3); }
    slab(29.4, 60, -175, -50.5, 18, 1.1);
    for (const v of [-160, -137, -97, -74]) { k.quad('dark', [43.5, 18.12, v - 4.4], [53, 18.12, v - 4.4], [53, 18.12, v + 4.4], [43.5, 18.12, v + 4.4], [0, 1, 0]); }
    for (const [v] of span(-168, -48, near ? 15 : 30)) for (const u of [33, 57]) {
      k.lathe('frame', u, v, [[.55, 0], [.55, 10.5]], near ? 12 : 5);
      for (const [a, b] of [[-3, -5], [3, -5], [-3, 5], [3, 5]]) beam('frame', [u, 10.4, v], [Math.min(59.4, Math.max(30, u + a)), 17, v + b], near ? .4 : .7);
    }

    // ---- Arrivals rotunda: a tall drum, green glass where it faces the forecourt, clad behind.
    const [CU, CV] = SPEC.rotunda, R = SPEC.radius, H = 27.6, seg = near ? 40 : 20, ring = Array.from({ length: seg }, (_, i) => { const t = i / seg * Math.PI * 2; return [CU + Math.cos(t) * R, CV + Math.sin(t) * R]; });
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % seg], t = (i + .5) / seg * 360, L = Math.hypot(q[0] - p[0], q[1] - p[1]), front = t > 6 && t < 81, list = [];
      // Walls run with the angle: outwards is on the left hand.
      if (front) { for (const [y, z] of span(5.6, H - .5, near ? 1.83 : 5.5)) for (const [a, b] of span(.08, L - .08, near ? L / 2 : L)) list.push({ u: (a + b) / 2, w: b - a - (near ? .1 : .3), y0: y + .06, y1: z - .06, depth: .12, side: 'mullion', glass: 'glass' }); list.push({ u: L / 2, w: L - .3, y0: .1, y1: 3.4, depth: .3, side: 'frame', glass: 'dark' }); k.wall('mullion', p, q, 0, H, list); } else k.wall('clad', p, q, 10.5, H);
    });
    k.flat('slate', outward(ring), H - .9); { ring.forEach((p, i) => { const q = ring[(i + 1) % seg], f = (s) => [CU + (s[0] - CU) * (R - .7) / R, CV + (s[1] - CV) * (R - .7) / R], P = f(p), Q = f(q); k.quad('frame', [p[0], H, p[1]], [q[0], H, q[1]], [Q[0], H, Q[1]], [P[0], H, P[1]], [0, 1, 0]); k.quad('frame', [P[0], H - .9, P[1]], [Q[0], H - .9, Q[1]], [Q[0], H, Q[1]], [P[0], H, P[1]], [CU - p[0], 0, CV - p[1]]); }); }
    // The crossed roof bridges and the clad towers they land on.
    k.block('plant', [CU, H + .35, CV], [2 * R + 4, 1.7, 2.4], { skip: '' }); k.block('plant', [CU, H + .42, CV], [2.4, 1.72, 2 * R + 4], { skip: '' });
    const box = (u0, u1, v0, v1, y0, y1, mat) => {
      const r = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; k.walls(mat, outward(r), y0, y1); k.flat(mat === 'stone' ? 'stone' : 'roof', outward(r), y1);
    };
    box(-7, 2, -79, -68.5, 10.8, 29.2, 'clad'); box(-33.5, -19.5, -55.5, -47.5, 10.8, 29.2, 'clad');
    box(12.5, 18.5, -57.5, -50.2, 15.8, 28.6, 'clad'); box(-8.5, -1.2, -36.5, -30.2, 13.3, 28.6, 'clad');
    box(18.5, 26, -57, -50.6, 15.8, 23.8, 'clad'); box(-8, -1.6, -30.2, -23.6, 13.3, 23.8, 'clad');
    // The two great limestone walls either side of the glass.
    box(15.2, 29.4, -51.6, -47.6, 0, 21, 'stone'); box(-8.8, .6, -34.2, -20.6, 0, 21, 'stone');

    // ---- Low white canopy over the entrance, with its raking posts.
    const canopy = outward([[21, -9], [2, -8.4], [3.2, -28.8], [8, -31.6], [13.2, -36.6], [16.9, -42.4], [18, -45], [21, -45]]);
    k.walls('frame', canopy, 5, 6.5); k.flat('roof', canopy, 6.5); k.flat('soffit', canopy, 5, false);
    for (const [u, v] of [[5, -11], [18.5, -11.5], [5.2, -20], [18.5, -21], [9, -28.5], [18.5, -31], [19.4, -42]]) { beam('frame', [u, 0, v], [u - .7, 5.1, v - .7], .34); if (near) beam('frame', [u, 0, v], [u + .9, 5.1, v + .9], .26); }

    // ---- The red shell of the metro entrance, open towards the terminal.
    // A quarter vault that climbs from its rounded south end, between flat sides, to a mouth just higher than the canopy.
    { const n = near ? 14 : 6, cu = 13.6, z0 = -8, Z = 15.6, X = 6.6, Y = 7.6, st = Array.from({ length: n + 1 }, (_, i) => { const f = Math.sin(i / n * Math.PI / 2); return { z: z0 + f * Z, w: X * Math.max(.02, 1 - f ** 5) ** .42, y: Y * Math.sqrt(Math.max(0, 1 - f * f)), n: [0, Math.sqrt(Math.max(0, 1 - f * f)) / Y, f / Z] }; });
      for (let i = 0; i < n; i++) { const p = st[i], q = st[i + 1]; k.smooth('red', [[cu - p.w, p.y, p.z], [cu + p.w, p.y, p.z], [cu + q.w, q.y, q.z], [cu - q.w, q.y, q.z]], [p.n, p.n, q.n, q.n]); for (const e of [-1, 1]) k.poly('red', i === n - 1 ? [[cu + e * p.w, 0, p.z], [cu + e * q.w, 0, q.z], [cu + e * p.w, p.y, p.z]] : [[cu + e * p.w, 0, p.z], [cu + e * q.w, 0, q.z], [cu + e * q.w, q.y, q.z], [cu + e * p.w, p.y, p.z]], [e, 0, p.w - q.w > .4 ? .6 : 0]); }
      k.wall('red', [cu - X, z0], [cu + X, z0], 0, Y, [{ u: X, w: 2 * X - 1.2, y0: 0, y1: 5.2, depth: 1.6, side: 'red', glass: 'dark', keepDepth: true }]); }
  });
  return k.finish();
}

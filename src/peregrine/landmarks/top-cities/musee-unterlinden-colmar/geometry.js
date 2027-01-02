// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Musée Unterlinden: the 13th century convent round its cloister with its tall chapel, and
// across the canal square the former baths, the small copper-roofed house and the brick
// Ackerhof of 2015. X is east, Z is south; each group is turned to its own street line.
import { masonry, rect, bays } from './musee-unterlinden-colmar-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { joint: 'tile' }, far: { dressing: 'plaster', cream: 'plaster', stone: 'brick', copper: 'tile', wood: 'dark', glazed: 'tile' } }), { near } = k, N = (a, b) => (near ? a : b);
  const deg = Math.PI / 180, H = Math.PI / 2, OX = -12, OZ = -34;
  const goth = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, pointed: true, depth: .45, mull: 1, bar: .14, ...o });
  const lights = (u, w, y0, y1, m = 1) => ({ u, w, y0, y1, depth: .4, mull: m, bar: .12 });
  // One plain wall with sandstone round its openings.
  function side(mat, a, c, y0, y1, list, opt = {}) {
    k.wall(mat, a, c, y0, y1, list, opt); if (!near) return;
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.surround('dressing', a, c, list.filter((o) => !o.pointed), .18, .1);
    for (const o of list) if (o.pointed && o.w > 1) k.archivolt('dressing', a, c, o.u, o.y1 - o.w * .87, o.w / 2, .24, .14, { steps: 8, rise: o.w * .87 });
    if (opt.eave !== false) k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => k.block('dressing', [L / 2, y1 - .15, -.12], [L, .3, .24], { skip: 's' }));
  }

  // ================= convent round the cloister =================
  k.within({ x: -24.8 - OX, z: 1.7 - OZ, r: 14 * deg }, () => {
    const E = 9, R = 15, tile = (p) => k.poly('tile', p, [0, 1, 0]);
    side('plaster', [-25.3, -26.4], [38.7, -26.4], 0, E, [
      ...[3, 7.5, 11.5, 15.5, 39, 43.5, 48, 53, 58].flatMap((u, i) => [lights(u, i % 3 ? 1.1 : 2.2, 5.3, 7.4, i % 3 ? 1 : 2), ...(i % 2 ? [lights(u + .4, .9, 1.4, 2.8)] : [])]),
      ...[20.5, 23.4, 26.8, 30.2, 33.1].map((u, i) => goth(u, i === 2 ? 2.9 : 2.1, i === 2 ? 1 : 0, i === 2 ? 4.7 : 4.2, i % 2 ? { glass: 'wood', mull: 0 } : { mull: i === 2 ? 2 : 1 })), ...[21, 24, 27.5, 31, 34].map((u) => lights(u, 2, 5.5, 7.5, 2))]);
    side('plaster', [-25.3, 20], [-25.3, -26.4], 0, E, bays(9, 1, 45, {}).flatMap((o, i) => [lights(o.u, 1.1, 5.2, 7.2), ...(i % 2 ? [lights(o.u, 1, 1.4, 3)] : [])]));
    side('plaster', [38.7, -26.4], [38.7, -16.5], 0, E, [lights(3, 1.6, 1.2, 3.4), lights(6.8, 1.6, 1.2, 3.4), lights(3, 1.4, 5.4, 7.3), lights(6.8, 1.4, 5.4, 7.3)], { top: [[9.9, E], [5.4, R + .3], [0, E]], eave: false });
    side('plaster', [38.7, -16.5], [29.2, -16.5], 0, E, [lights(3, 1.2, 5.2, 7.2), lights(6.8, 1.2, 5.2, 7.2), goth(4.8, 1.8, 0, 3.9, { glass: 'wood', mull: 0 })]);
    side('plaster', [29.2, -16.5], [29.2, 19.4], 0, E, bays(9, 1, 35, {}).flatMap((o, i) => [lights(o.u, 1.2, 5.3, 7.3), i % 3 === 1 ? goth(o.u, 1.9, 1, 4) : lights(o.u, 1, 1.4, 3)]));
    // Cloister walk: pointed arches on a low wall, a row of windows above.
    const cx = [-11.6, 12.2], cz = [-10.9, 13.5], court = [[[cx[1], cz[0]], [cx[0], cz[0]]], [[cx[0], cz[0]], [cx[0], cz[1]]], [[cx[0], cz[1]], [cx[1], cz[1]]], [[cx[1], cz[1]], [cx[1], cz[0]]]];
    for (const [a, c] of court) { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = N(7, 5); k.wall('stone', a, c, 0, 4.6, bays(n, .5, L - .5, { w: 2.5, y0: .9, y1: 4.1, arch: true, pointed: true, depth: .7, glass: 'dark', mull: 2, bar: .14 })); k.wall('plaster', a, c, 4.6, 8.8, bays(n, .5, L - .5, { w: 1.1, y0: 5.8, y1: 7.5, depth: .3, mull: 1, bar: .1 })); if (near) { for (const o of bays(n, .5, L - .5, {})) k.archivolt('dressing', a, c, o.u, 1.93, 1.25, .24, .12, { steps: 8, rise: 2.17 }); } }
    k.flat('grass', [[cx[0], cz[0]], [cx[1], cz[0]], [cx[1], cz[1]], [cx[0], cz[1]]], .15);
    if (near) { k.block('stone', [.3, .5, 1.3], [1.8, 1, 1.8], {}); k.block('grass', [.3, .2, 1.3], [1.2, .1, 24.2], {}); }
    // Steep tiled roofs: short outer slope, long inner slope down to the cloister.
    const e = .5; tile([[-25.3 - e, E - .3, -26.4 - e], [38.9, E - .3, -26.4 - e], [38.9, R, -21], [-19.8, R, -21]]); tile([[-19.8, R, -21], [23.4, R, -21], [cx[1] - e, 8.6, cz[0] + e], [cx[0] + e, 8.6, cz[0] + e]]);
    tile([[23.4, R, -21], [38.9, R, -21], [38.9, E - .3, -16.5 + e], [29.2 + e, E - .3, -16.5 + e]]); tile([[23.4, R, -21], [29.2 + e, E - .3, -16.5 + e], [29.2 + e, E - .3, 19.6], [23.4, R, 19.6]]); tile([[23.4, R, -21], [cx[1] - e, 8.6, cz[0] + e], [cx[1] - e, 8.6, cz[1] - e], [23.4, R, 19.6]]);
    tile([[-19.8, R, -21], [cx[0] + e, 8.6, cz[0] + e], [cx[0] + e, 8.6, cz[1] - e], [-19.8, R, 19.6]]); tile([[-19.8, R, -21], [-25.3 - e, E - .3, -26.4 - e], [-25.3 - e, E - .3, 19.6], [-19.8, R, 19.6]]); tile([[cx[0] + e, 8.6, cz[1] - e], [cx[1] - e, 8.6, cz[1] - e], [17.4, 11.4, 20.2], [-15.6, 11.4, 20.2]]); tile([[cx[0] + e, 8.6, cz[1] - e], [-15.6, 11.4, 20.2], [-19.8, R, 19.6]]); tile([[cx[1] - e, 8.6, cz[1] - e], [17.4, 11.4, 20.2], [23.4, R, 19.6]]);
    if (near) for (const [a, c] of [[[-19.8, -21], [38.9, -21]], [[-19.8, -21], [-19.8, 19.6]], [[23.4, -21], [23.4, 19.6]]]) k.bar('tile', [a[0], R + .02, a[1]], [c[0], R + .021, c[1]], .34, .22);
    // Small dormers with their own roofs, on the square side and over the cloister.
    const dorm = (x, y, z, r) => k.within({ x, z, r }, () => { k.block('wood', [0, y + .45, .9], [1, .9, 1.8], { skip: 'bs' }); if (near) k.quad('dark', [-.36, y + .15, -.03], [.36, y + .15, -.03], [.36, y + .8, -.03], [-.36, y + .8, -.03], [0, 0, -1]); for (const s of [-1, 1]) k.quad('tile', [s * .75, y + .8, -.25], [0, y + 1.5, -.25], [0, y + 1.5, 2.2], [s * .75, y + .8, 2.2], [s, 1, 0]); k.poly('wood', [[-.5, y + .9, 0], [.5, y + .9, 0], [0, y + 1.38, 0]], [0, 0, -1]); });
    for (const x of [-17, -5, 7, 19, 31]) dorm(x, 11.3, -24.5, 0); for (const x of [-8, 0, 8]) dorm(x, 11, -14.9, Math.PI); for (const z of [-3, 7]) { dorm(18, 11.4, z, -H); dorm(-15, 11, z, H); }

    // West range beside the chapel, then the chapel with its polygonal choir.
    const w = [-29, -5.2], s0 = 19.4, s1 = 30.4; side('plaster', [w[1], s1], [w[0], s1], 0, 11.4, bays(5, 1, 23, {}).flatMap((o, i) => [lights(o.u, 1.3, 6.4, 8.8), i === 2 ? goth(o.u, 2, 0, 4, { glass: 'wood', mull: 0 }) : lights(o.u, 1.1, 1.6, 3.6)])); side('plaster', [w[0], s1], [w[0], s0], 0, 11.4, [lights(3.4, 1.2, 6.4, 8.6), lights(7.6, 1.2, 6.4, 8.6)], { top: [[11, 11.4], [5.5, 18.9], [0, 11.4]], eave: false }); side('plaster', [w[0], s0], [w[1], s0], 0, 11.4, []); k.within({ x: -17, z: (s0 + s1) / 2 }, () => k.roof('tile', 24.4, 12, 11.2, 7.8, {}));
    const ch = [[-5.2, 20], [26.6, 20], [31, 20.9], [33.4, 23.6], [33.4, 27.4], [31, 30.2], [26.6, 31], [-5.2, 31]], T1 = 14.4;
    ch.forEach((p, i) => { const q = ch[(i + 1) % ch.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (i === 7) { k.wall('stone', p, q, 0, T1, [], { top: [[L, T1], [L / 2, 21.9], [0, T1]] }); return; } const list = i === 6 ? bays(6, 1, L - 1, {}).map((o, j) => (j === 5 ? goth(o.u, 2.2, 0, 4.6, { glass: 'wood', mull: 0 }) : goth(o.u, 1.8, 4.6, 12))) : i === 0 ? bays(6, 1, L - 1, {}).map((o) => goth(o.u, 1.5, 11.7, 13.8)) : [goth(L / 2, 1.6, 4, 12.2)]; side('stone', p, q, 0, T1, list); if (i > 0 && i < 7) k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { const b = (u) => { k.block('dressing', [u, 5.8, -.55], [.8, 11.6, 1.1], { skip: 's' }); k.quad('dressing', [u - .4, 11.6, -1.1], [u + .4, 11.6, -1.1], [u + .4, 12.8, 0], [u - .4, 12.8, 0], [0, 1, -1]); }; if (i === 6) for (let j = 1; j < 6; j++) b(j * L / 6); else b(.1); }); });
    const c1 = ch.map(([x, z]) => [x < 0 ? x - .2 : x > 27 ? x + .4 : x, z + (z < 25 ? -.5 : .5)]), a = [-5.4, 21.8, 25.5], b = [27, 21.8, 25.5]; k.poly('glazed', [[c1[0][0], T1, c1[0][1]], [c1[1][0], T1, c1[1][1]], b, a], [0, 1, -1]); k.poly('glazed', [[c1[7][0], T1, c1[7][1]], [c1[6][0], T1, c1[6][1]], b, a], [0, 1, 1]); for (let i = 1; i < 6; i++) k.poly('glazed', [[c1[i][0], T1, c1[i][1]], [c1[i + 1][0], T1, c1[i + 1][1]], b], [1, 1, 0]);
    if (near) { k.bar('tile', a, [27, 21.81, 25.5], .36, .3); } k.lathe('dressing', 27, 25.5, [[.3, 21.7], [.12, 22.6], [.25, 22.9], [.03, 23.8]], N(6, 4)); for (const x of [2, 12, 22]) dorm(x, 17.2, 28.2, Math.PI);
  });

  // ================= the small house on the canal: brick under a tall copper roof =================
  k.within({ x: -OX, z: -OZ }, () => {
    const p = [[7.7, -43.7], [10.9, -41.6], [18.2, -36.2], [14.9, -30.2], [6.8, -33.9], [3.1, -35.4]], o = p.map(([x, z]) => [10.2 + (x - 10.2) * 1.1, -36.9 + (z + 36.9) * 1.1]), A = [8.3, 9.4, -38.7], B = [11.9, 9.4, -36.3], at = (q, y) => [q[0], y, q[1]];
    k.walls('brick', p, 0, 3.6, (i, L) => (L > 7 && L < 9 ? [{ u: L * .5, w: 2.2, y0: .3, y1: 2.7, depth: .35, mull: 0 }] : [])); k.flat('dark', o, 3.3, false); k.walls('copper', o, 3.3, 3.55);
    k.poly('copper', [at(o[0], 3.55), at(o[1], 3.55), at(o[2], 3.55), B, A], [1, 1, -1], [[0, 1, 4], [1, 2, 3], [1, 3, 4]]); k.poly('copper', [at(o[2], 3.55), at(o[3], 3.55), B], [1, 1, 1]); k.poly('copper', [at(o[3], 3.55), at(o[4], 3.55), A, B], [-1, 1, 1], [[0, 1, 3], [1, 2, 3]]); k.poly('copper', [at(o[4], 3.55), at(o[5], 3.55), A], [-1, 1, 1]); k.poly('copper', [at(o[5], 3.55), at(o[0], 3.55), A], [-1, 1, -1]);
    if (near) { const seam = (a, b, c, d, n) => { for (let i = 1; i < n; i++) { const t = i / n, f = (u, v) => u.map((q, j) => q + (v[j] - q) * t), q = f(a, b), r = f(c, d); k.bar('copper', [q[0], q[1] + .06, q[2]], [r[0], r[1] + .06, r[2]], .09, .12); } }; seam(at(o[3], 3.55), at(o[4], 3.55), B, A, 9); seam(at(o[1], 3.55), at(o[2], 3.55), A, B, 9); seam(at(o[2], 3.55), at(o[3], 3.55), B, B, 6); }
    // Garden wall linking it to the brick wing.
    k.within({ x: 19.4, z: -46, r: -73 * deg }, () => k.block('brick', [0, 1.5, 0], [19, 3, .5], {}));
  });

  // ================= former baths: front building, pool hall, link =================
  k.within({ x: 4 - OX, z: -56 - OZ, r: 23.8 * deg }, () => {
    const W = 20.1, D = 13.2, h = 11.6, ring = rect(W, D); k.walls('cream', ring, 0, h, (i, L) => (i % 2 ? bays(3, 1, L - 1, {}) : bays(5, .8, L - .8, {})).flatMap((o) => [{ u: o.u, w: 1.5, y0: 1.4, y1: 4.6, arch: true, depth: .4, mull: 1, bar: .12 }, { u: o.u, w: 1.4, y0: 6.6, y1: 9.8, depth: .4, mull: 1, bar: .12 }]));
    k.band('dressing', ring, 5.4, 5.8, .2, { lid: true }); k.band('dressing', ring, h - .7, h, .5, { under: true, lid: true, solid: true }); if (near) k.band('dressing', ring, 0, .9, .15, { lid: true });
    if (near) for (const [x, z, r] of [[0, -D / 2, 0], [0, D / 2, Math.PI]]) k.within({ x, z, r }, () => { for (const u of [-9.6, -5.9, 5.9, 9.6]) k.pilaster('dressing', u, 0, .8, .9, h - .7, .22, {}); });
    const t = k.mansard('redtile', rect(W + .4, D + .4), h, 16.6, 2.4, null); const xs = t.map((p) => p[0]), zs = t.map((p) => p[1]); k.roof('redtile', Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs), 16.6, 3.5, { hip: 4 }); k.band('dressing', t, 16.4, 16.75, .15, { lid: true });
    // Curved gable in the middle of the square front, with urns.
    k.within({ z: D / 2 + .5, r: Math.PI }, () => { const n = N(12, 6), pt = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return [3.6 * Math.cos(a), h + 1.4 + 3.2 * Math.sin(a)]; }); k.poly('cream', [[3.6, 0, 0], [-3.6, 0, 0], ...[...pt].reverse().map(([x, y]) => [x, y, 0])], [0, 0, -1]); for (const s of [-1, 1]) k.quad('cream', [s * 3.6, 0, 0], [s * 3.6, h + 1.4, 0], [s * 3.6, h + 1.4, .7], [s * 3.6, 0, .7], [s, 0, 0]); for (let i = 0; i < n; i++) { k.quad('cream', [pt[i][0], pt[i][1], 0], [pt[i + 1][0], pt[i + 1][1], 0], [pt[i + 1][0], pt[i + 1][1], 3], [pt[i][0], pt[i][1], 3], [Math.cos(Math.PI * (i + .5) / n), Math.sin(Math.PI * (i + .5) / n), 0]); if (near) k.bar('dressing', [pt[i][0], pt[i][1], -.1], [pt[i + 1][0], pt[i + 1][1], -.1], .4, .5); } k.poly('glass', [[1.7, .2, -.06], [-1.7, .2, -.06], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 - i / 8); return [1.7 * Math.cos(a), 6 + 1.7 * Math.sin(a), -.06]; })], [0, 0, -1]); k.poly('glass', Array.from({ length: N(12, 6) }, (_, i) => { const a = 2 * Math.PI * i / N(12, 6); return [1.3 * Math.cos(a), 11.4 + 1.3 * Math.sin(a), -.06]; }), [0, 0, -1]); if (near) { k.archivolt('dressing', [-3.6, 0], [3.6, 0], 3.6, 6, 1.75, .4, .3, { steps: 10 }); k.block('dressing', [0, 9, -.15], [7.2, .5, .3], { skip: 's' }); } });
    for (const x of [-9.6, -4.4, 4.4, 9.6]) k.lathe('dressing', x, D / 2, [[.5, h], [.35, h + .7], [.6, h + 1.4], [.1, h + 2.3]], N(8, 4)); for (const s of [-1, 1]) k.dormer('dressing', 'redtile', s * 6, -D / 2 - .1, h + .6, 1.6, 2, 2, { rise: .8 });
  });
  k.within({ x: -9.6 - OX, z: -78 - OZ, r: 23.3 * deg }, () => {
    const W = 15.6, D = 24.4; k.walls('cream', rect(W, D), 0, 12, (i, L) => bays(i % 2 ? 6 : 3, 1, L - 1, { w: 2, y0: 6.4, y1: 10.2, arch: true, depth: .4, mull: 2, bar: .12 })); k.band('dressing', rect(W, D), 11.6, 12, .35, { under: true, lid: true, solid: true }); k.within({ r: H }, () => { k.roof('redtile', D, W, 12, 3.3, { gable: 'cream' }); for (const s of [-1, 1]) { const y = (z) => 15.38 - Math.abs(z) * 3.3 / (W / 2); k.quad('glass', [-7, y(.5), s * .5], [7, y(.5), s * .5], [7, y(3), s * 3], [-7, y(3), s * 3], [0, 1, s * .4]); if (near) for (let i = 0; i <= 7; i++) k.bar('zinc', [-7 + i * 2, y(.4) + .06, s * .4], [-7 + i * 2, y(3.1) + .06, s * 3.1], .14, .12); } });
    k.within({ x: W / 2 + 2.6, z: 1 }, () => { k.prism('cream', rect(5.2, 13), 0, 7, { cap: 'zinc' }); k.band('dressing', rect(5.2, 13), 6.7, 7.1, .2, { lid: false }); });
  });
  k.within({ x: -15.6 - OX, z: -63.1 - OZ, r: 23.3 * deg }, () => { k.walls('cream', rect(17, 7.6), 0, 10.6, (i, L) => (L > 10 ? bays(5, .8, L - .8, {}).flatMap((o) => [lights(o.u, 1.3, 1.4, 4), lights(o.u, 1.3, 6, 8.6)]) : [])); k.band('dressing', rect(17, 7.6), 10.2, 10.6, .3, { under: true, lid: true, solid: true }); k.within({}, () => k.roof('zinc', 17, 7.6, 10.6, .7, { hip: 3 })); });

  // ================= Ackerhof: long brick volume, narrow pointed windows, sharp copper roof =================
  k.within({ x: 7.5 - OX, z: -91.95 - OZ, r: 23.3 * deg }, () => {
    const W = 46.4, D = 11.8, h = 14, slit = (u, y0, hgt, w = .85) => ({ u, w, y0, y1: y0 + hgt, arch: true, pointed: true, depth: .5, mull: 0 });
    k.walls('brick', rect(W, D), 0, h, (i, L) => (L > 20 ? (i === 0 ? [slit(5, 6, 4), slit(13, 2, 5), slit(23, 7.5, 3.6), slit(31, 3, 5), slit(41, 7, 4)] : [slit(4, 7.4, 3.6), slit(16, 8, 3.6), slit(22, 1.2, 4.4, 1.3), slit(35, 7.4, 3.6)]) : [slit(L * .55, 6.5, 4.4)]));
    if (near) for (let i = 0; i < 17; i++) { const y = .8 + i * .78, r = rect(W + .06, D + .06); r.forEach((p, j) => { const q = r[(j + 1) % 4]; k.quad('joint', [p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + .07, q[1]], [p[0], y + .07, p[1]], [p[0] + q[0], 0, p[1] + q[1]]); }); }
    k.roof('copper', W + .3, D + .3, h, 6, { hipW: 3.4, hipE: 9 });
    // Lower end bay under its own lean-to roof, falling away from the wing.
    { const x0 = W / 2, x1 = x0 + 6.4, d = D / 2, hi = 9.4, lo = 3.6; k.quad('brick', [x1, 0, -d], [x1, 0, d], [x1, lo, d], [x1, lo, -d], [1, 0, 0]); for (const s of [-1, 1]) k.poly('brick', [[x0, 0, s * d], [x1, 0, s * d], [x1, lo, s * d], [x0, hi, s * d]], [0, 0, s]); k.quad('copper', [x0, hi + .1, -d - .15], [x0, hi + .1, d + .15], [x1 + .2, lo + .1, d + .15], [x1 + .2, lo + .1, -d - .15], [1, 1, 0]); } if (near) for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const x = -19.6 + i * 1.3; k.bar('copper', [x, h + .08, s * (D / 2 + .1)], [x, h + 6.04, 0], .09, .12); }
  });
  return k.finish();
}

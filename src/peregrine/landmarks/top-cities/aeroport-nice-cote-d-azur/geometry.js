// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays, offset } from './aeroport-nice-cote-d-azur-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), TAU = Math.PI * 2;
/** Measured section across the hall, [z, height]: road side, then airside. The glazed crest lies between. */
const NORTH = [[-45, 17], [-39, 18.1], [-33.5, 19], [-28, 20], [-22.5, 21.2], [-17, 22.7], [-11.5, 25.6]];
const SOUTH = [[8.5, 26.1], [12.5, 24], [17, 22.5], [21.5, 21.1], [26, 20], [30.5, 18.8], [34.5, 17.7], [38.5, 16.5], [42.5, 15.4], [46.5, 14.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { slat: 'crest', trim: 'beige', void: 'glass', roof: 'concrete', flat: 'concrete' } }), { near } = k;
  /** Curved flat plate, `w` thick along X, between two outlines in (z, y). */
  const plate = (mat, x, w, out, inn) => { const p = (q, s) => [x + s * w / 2, q[1], q[0]], ring = [...out, ...[...inn].reverse()], cz = ring.reduce((s, q) => s + q[0], 0) / ring.length; for (let i = 1; i < out.length; i++) { for (const s of [-1, 1]) k.quad(mat, p(out[i - 1], s), p(out[i], s), p(inn[i], s), p(inn[i - 1], s), [s, 0, 0]); for (const [l, o] of [[out, inn], [inn, out]]) { const d = [(l[i - 1][0] + l[i][0] - o[i - 1][0] - o[i][0]) / 2, (l[i - 1][1] + l[i][1] - o[i - 1][1] - o[i][1]) / 2]; k.quad(mat, p(l[i - 1], -1), p(l[i - 1], 1), p(l[i], 1), p(l[i], -1), [0, d[1], d[0]]); } } void cz; };
  /** Barrel vault along X with closed ends. */
  const barrel = (mat, x0, x1, z, r, y, h) => { const n = near ? 8 : 5, q = (i) => { const t = Math.PI * i / n; return [z - Math.cos(t) * r, y + Math.sin(t) * h, t]; }; for (let i = 0; i < n; i++) { const a = q(i), b = q(i + 1), nn = (t) => [0, Math.sin(t), -Math.cos(t)]; k.smooth(mat, [[x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]]], [nn(a[2]), nn(a[2]), nn(b[2]), nn(b[2])]); } for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly(mat, Array.from({ length: n + 1 }, (_, i) => [x, q(i)[1], q(i)[0]]), [s, 0, 0]); };

  // X runs along the terminal towards Nice, -Z faces the road, +Z the apron.
  k.within({ r: -8.5 * Math.PI / 180 }, () => {
    const X0 = -69, X1 = 69, L = X1 - X0, FR = Array.from({ length: 8 }, (_, i) => X0 + .5 + i * (L - 1) / 7);
    // ---- The two slatted roofs: each row of slats laps over the one below it.
    for (const [P, s] of [[NORTH, -1], [[...SOUTH].reverse(), 1]]) {
      for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], m = near ? 3 : 1, lap = .5 / (near ? 1.6 : 1); for (let j = 0; j < m; j++) { const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], p = at(j / m), q = at((j + 1) / m); k.quad('roof', [X0, p[1] + lap / 2, p[0]], [X1, p[1] + lap / 2, p[0]], [X1, q[1] - lap / 2, q[0]], [X0, q[1] - lap / 2, q[0]], [0, 1, s * .3]); if (j || i > 1) k.quad('slat', [X0, p[1] - lap / 2, p[0]], [X1, p[1] - lap / 2, p[0]], [X1, p[1] + lap / 2, p[0]], [X0, p[1] + lap / 2, p[0]], [0, 0, s]); } }
      // Ribs over the roof: the main frames, with lighter ones between.
      const up = P.map(([z, y]) => [z, y + .75]), lo = P.map(([z, y]) => [z, y - .5]); for (let i = 0; i <= (near ? 21 : 7); i++) { const main = near ? i % 3 === 0 : true, x = X0 + .5 + i * (L - 1) / (near ? 21 : 7); plate('white', x, main ? .7 : .35, main ? up : P.map(([z, y]) => [z, y + .5]), lo); }
    }
    // Crest: a raised glazed ridge between two gutters.
    k.quad('crest', [X0, 25.3, -11.5], [X1, 25.3, -11.5], [X1, 25.3, -4], [X0, 25.3, -4], [0, 1, 0]); k.quad('crest', [X0, 25.2, 2], [X1, 25.2, 2], [X1, 25.2, 8.5], [X0, 25.2, 8.5], [0, 1, 0]);
    k.quad('glass', [X0, 26.3, -4], [X1, 26.3, -4], [X1, 26.3, 2], [X0, 26.3, 2], [0, 1, 0]); for (const [z, y, s] of [[-4, 25.3, -1], [2, 25.2, 1]]) k.quad('crest', [X0, y, z], [X1, y, z], [X1, 26.3, z], [X0, 26.3, z], [0, 0, s]); k.quad('slat', [X0, 25.2, 8.5], [X1, 25.2, 8.5], [X1, 26.1, 8.5], [X0, 26.1, 8.5], [0, 0, -1]);
    if (near) for (let i = 0; i <= 28; i++) k.block('crest', [X0 + .4 + i * (L - .8) / 28, 26.4, -1], [.4, .5, 6.4], { skip: 'b' });
    k.block('white', [6, 25.6, -8.2], [95, .7, 2.4]);
    // ---- Glazed ends under a deep slate-blue verge.
    const top = [...NORTH.map(([z, y]) => [z, y - .3]), [-4, 25.1], [2, 25.1], ...SOUTH.map(([z, y]) => [z, y - .3])], on = (z) => { const i = Math.max(1, top.findIndex((p) => p[0] >= z)), [a, b] = [top[i - 1], top[i]]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); };
    for (const [x, s] of [[X0, -1], [X1, 1]]) {
      for (let i = 1; i < top.length; i++) { const [a, b] = [top[i - 1], top[i]]; k.quad('glass', [x, 6.5, a[0]], [x, 6.5, b[0]], [x, b[1], b[0]], [x, a[1], a[0]], [s, 0, 0]); }
      k.quad('concrete', [x, 0, -45], [x, 0, 46.5], [x, 6.5, 46.5], [x, 6.5, -45], [s, 0, 0]);
      plate('steel', x + s * .35, .7, top.map(([z, y]) => [z, y + 1]), top.map(([z, y], i) => [z, y - (i === 0 || i === top.length - 1 ? 1.6 : 2.4)]));
      const n = near ? 15 : 7; for (let i = 1; i < n; i++) { const z = -45 + i * 91.5 / n; k.block('white', [x + s * (near ? .16 : .31), (6.5 + on(z) - 2) / 2, z], [near ? .32 : .62, on(z) - 8.5, near ? .3 : .6], { skip: s > 0 ? 'btw' : 'bte' }); }
      for (const y of near ? [6.9, 10.5, 14.5, 18.5] : [6.9, 14]) { const z0 = NORTH.find((p) => p[1] > y + 2)[0], z1 = [...SOUTH].reverse().find((p) => p[1] > y + 2)[0]; k.block('white', [x + s * (near ? .14 : .3), y, (z0 + z1) / 2], [near ? .28 : .6, .4, z1 - z0], { skip: s > 0 ? 'w' : 'e' }); }
    }
    // ---- Road side: glazed storeys behind the frames, a slatted canopy, arms that hook down over the road.
    const glazed = (len, n, y0, y1, g = 'glass') => bays(n, 1, len - 1, { w: (len - 2) / n - (near ? .7 : 1.3), y0, y1, depth: .4, glass: g });
    k.wall('concrete', [X0, -45], [X1, -45], 0, 16.6, [...glazed(L, near ? 28 : 14, 0, 4.6, 'void'), ...glazed(L, near ? 28 : 14, 6.2, 9.4), ...glazed(L, near ? 28 : 14, 10.4, 12.8)]);
    k.block('roof', [0, 13.4, -48.2], [L, .5, 6.4], { skip: 's' });
    const OUT = [[-44.5, 16.6], [-49, 15.2], [-54, 14], [-58, 13], [-61.5, 11.2], [-63.4, 8.6], [-63.2, 6.4], [-61.8, 4.8]], IN = [[-44.5, 14.4], [-49, 13.7], [-54, 12.7], [-57.5, 11.7], [-60, 10.2], [-61.4, 8.4], [-61.6, 6.8], [-61.4, 4.9]];
    for (const x of FR) { plate('steel', x, .8, OUT, IN); k.block('concrete', [x, 6.6, -50.6], [.8, 13.2, .9], { skip: 'bt' }); }
    // White lattice box with louvres, hung in the hooks.
    for (let f = 0; f < 7; f++) { const a = FR[f] + .5, b = FR[f + 1] - .5, m = (a + b) / 2, w = b - a; k.block('white', [m, 5.6, -58.8], [w, .5, 4.2], { skip: '' }); k.block('white', [m, 10.8, -57.6], [w, .4, .4], { skip: '' }); for (let i = 0; i < (near ? 6 : 3); i++) { const t = (i + .5) / (near ? 6 : 3); k.block('white', [m, 6.2 + t * 4.4, -60.9 + .9 * t * t], [w, near ? .42 : .8, .25], { skip: '' }); } if (near) { for (let i = 0; i <= 6; i++) k.block('white', [a + .1 + i * (w - .2) / 6, 8.2, -57.6], [.22, 4.8, .22], { skip: 'bt' }); for (let i = 0; i < 6; i++) { const u = a + .1 + (i + .5) * (w - .2) / 6, d = (w - .2) / 12, s = i % 2 ? 1 : -1; k.quad('white', [u - d * s - .12, 5.9, -57.62], [u - d * s + .12, 5.9, -57.62], [u + d * s + .12, 10.6, -57.62], [u + d * s - .12, 10.6, -57.62], [0, 0, 1]); k.quad('white', [u - d * s - .12, 5.9, -57.62], [u - d * s + .12, 5.9, -57.62], [u + d * s + .12, 10.6, -57.62], [u + d * s - .12, 10.6, -57.62], [0, 0, -1]); } } }

    // ---- Airside: gate rooms, the raised walkway on posts, the same hooked arms.
    k.quad('glass', [X0, 10.6, 46.4], [X1, 10.6, 46.4], [X1, 14.4, 46.4], [X0, 14.4, 46.4], [0, 0, 1]);
    const gate = box(X0, X1, 46.4, 52.4); k.walls('concrete', gate, 0, 10.6, (i, len) => (i === 2 ? [...glazed(len, near ? 28 : 14, 0, 3.8, 'void'), ...glazed(len, near ? 28 : 14, 5.4, 9.6)] : []), { skip: [0] }); k.flat('flat', gate, 10.6);
    const walk = box(-142, 68, 56.8, 61); k.walls('white', walk, 5, 9, (i, len) => (i % 2 === 0 ? bays(Math.round(len / (near ? 5 : 10)), .4, len - .4, { w: near ? 4.2 : 8, y0: 6, y1: 8.4, depth: .25 }) : [])); k.flat('roof', walk, 9); k.flat('white', walk, 5, false);
    for (let i = 0; i < 12; i++) for (const z of near ? [57.4, 60.4] : [58.9]) k.block('concrete', [-140 + i * 18.7, 2.5, z], [.7, 5, .7], { skip: 'bt' });
    for (const x of [-40, 9, 48, 64]) k.block('white', [x, 7, 54.6], [3, 4, 4.4], { skip: 'ns' }); k.block('white', [-113, 6, 50.4], [4, 3.6, 12.8], { skip: 'ns' });
    const AO = [[46, 14.9], [50, 13.9], [54, 12.8], [58, 11.6], [61, 9.8], [62.4, 7.6], [62, 5.4]], AI = [[46, 13.2], [50, 12.6], [54, 11.6], [57.4, 10.4], [60, 9.2], [61.2, 7.4], [61.6, 5.5]]; for (const x of FR) plate('white', x, .7, AO, AI);

    // ---- West halls: flat roofs with rows of barrel rooflights and a vaulted canopy along the road.
    for (const [R, nx, nz] of [[box(-222, -150, -40.6, -4), 14, 7], [box(-150, -104, -40.6, 27.5), 9, 12], [box(-104, -86, -34, 8.5), 3, 8]]) { k.walls('concrete', R, 0, 12.1, (i, len) => { const n = i % 2 ? nz : nx; return [...glazed(len, n, 0, 3.6, 'void'), ...glazed(len, n, 5.6, 10.6)]; }); k.flat('flat', R, 12.1); if (near) k.band('white', R, 11.2, 11.8, .3, { under: true }); }
    for (const [x0, x1, z, n] of [[-215, -153, -26.5, 10], [-139, -107, -26.5, 5], [-139, -107, 0, 5]]) { barrel('glass', x0, x1, z, 4.8, 12.05, 1.5); if (near) for (let i = 0; i <= n; i++) k.block('white', [x0 + i * (x1 - x0) / n, 13.1, z], [.5, 1.3, .5]); }
    barrel('glass', -222, -69.2, -44.6, 3.2, 9.2, 1.6); k.block('white', [-145.6, 9, -47.8], [152.8, .6, .5], { skip: '' }); k.block('white', [-145.6, 9, -41.3], [152.8, .6, .5], { skip: '' }); for (let i = 0; i <= 12; i++) { const x = -221.4 + i * 151.4 / 12; k.block('concrete', [x, 4.4, -47.8], [.6, 8.8, .6], { skip: 'bt' }); if (near) k.block('white', [x, 10.6, -44.6], [.4, .7, 2.4]); }
    k.prism('concrete', box(-86, -69.1, -40, 12), 0, 5.9, { cap: 'flat' }); k.prism('concrete', box(-81.6, -69.1, 12, 45), 0, 9.8, { cap: 'flat' });
    // Office block with upright concrete fins beside the hall.
    const O = box(-104, -88, 21, 37); k.walls('beige', O, 0, 19.6, (i, len) => [3, 7, 11, 15].flatMap((y) => bays(near ? 6 : 4, .8, len - .8, { w: near ? 1.5 : 2.2, y0: y, y1: y + 2.6, depth: .6 }))); k.flat('flat', O, 19.6); k.band('beige', O, 18.6, 19.6, .6, { under: true }); k.prism('concrete', box(-108, -104, 30, 40), 0, 18.8, { cap: 'flat' }); k.prism('concrete', box(-101, -81.7, 37, 44), 0, 6.2, { cap: 'flat' });

    // ---- East lounge: a white fan of a roof falling to the apron.
    const F = [[69, 17], [81, 17], [99, 43.5], [69, 44]], fy = (z) => 14.4 - (z - 26) * .21, G = [[92, 33], [112, 19.5], [117.5, 26], [99, 43]];
    k.wall('concrete', F[0], F[1], 0, 10.4, glazed(12, 3, 5, 9.6)); k.wall('concrete', F[2], F[3], 0, 10.4, [...glazed(30, 7, 0, 3.8, 'void'), ...glazed(30, 7, 5, 9.6)]); k.wall('concrete', F[1], [92, 33.2], 0, 10.4, glazed(19.6, 4, 5, 9.6));
    k.quad('roof', [69, 14.6, 25], [86.4, 14.6, 25], [100, 10.6, 44.4], [69, 10.6, 44.8], [0, 1, .2]); k.quad('roof', [69, 10.8, 17], [81, 10.8, 17], [86.4, 14.6, 25], [69, 14.6, 25], [0, 1, -.4]); k.quad('white', [81, 10.4, 17], [100, 10.3, 44.4], [100, 10.6, 44.4], [86.4, 14.6, 25], [1, 0, -.6]); k.poly('white', [[81, 10.4, 17], [86.4, 14.6, 25], [81, 10.8, 17]], [1, 0, -.6]); k.quad('white', [69, 10.3, 44.8], [100, 10.3, 44.4], [100, 10.6, 44.4], [69, 10.6, 44.8], [0, 0, 1]); void fy;
    k.walls('concrete', G, 0, 10.6, (i, len) => [...glazed(len, near ? 5 : 3, 0, 3.8, 'void'), ...glazed(len, near ? 5 : 3, 5, 9.6)]); k.flat('roof', G, 10.6);
    // Low annex on the road side.
    const A = [[69.2, -42], [70, -42], [90, -58], [109, -31], [103, -27], [102, -30], [89, -20], [89, -17], [87, -14], [69.2, -14]]; k.walls('concrete', A, 0, 7.3, (i, len) => (len > 8 ? glazed(len, Math.round(len / 4), 2.6, 5.8) : []), { skip: [9] }); k.flat('tile', A, 7.3); k.prism('white', [[90, -58.4], [87, -62], [69.2, -49], [69.2, -42.6]], 6.2, 6.9, { bottom: true, cap: 'roof' }); for (const [x, z] of [[86.6, -60.6], [78, -54.4], [70.4, -48.6]]) k.block('white', [x, 3.1, z], [.5, 6.2, .5], { skip: 'bt' });

    // ---- The older airport building: four beige storeys, pink cornices, white window frames.
    const rows = (len, n, list) => list.flatMap((y) => bays(n, 1, len - 1, { w: near ? 1.5 : 2, y0: y, y1: y + 1.9, depth: .35, side: 'white' }));
    k.within({ x: 112.6, z: -6.3, r: -36.3 * Math.PI / 180 }, () => {
      const W = box(-20.5, 19, -6.6, 6.6); k.walls('beige', W, 0, 13.2, (i, len) => rows(len, i % 2 ? 4 : near ? 14 : 10, [1.4, 5.4, 9.4])); k.band('trim', W, 13.2, 13.8, .6, { under: true, lid: true });
      const U = box(-17.5, 18.4, -4.6, 5.6); k.walls('beige', U, 13.8, 17.2, (i, len) => rows(len, i % 2 ? 3 : near ? 12 : 8, [14.4])); k.band('trim', U, 17.2, 17.6, .4, { under: true, lid: true });
      if (near) for (const y of [3.7, 7.7, 11.7]) k.block('trim', [-.75, y, 6.75], [38.6, .3, .5], { skip: 'n' });
    });
    const K = box(69.2, 86, 5, 16); k.walls('beige', K, 0, 17.1, (i, len) => (i % 2 ? [] : rows(len, 6, [1.4, 5.4, 9.4, 13.4])), { skip: [3] }); k.band('trim', K, 16.6, 17.1, .4, { under: true, lid: true });
    // Its former tower: a slab roof on a glazed lookout.
    k.within({ x: 90, z: 10.8, r: -20 * Math.PI / 180 }, () => { const Q = box(-4, 4, -6, 6); k.walls('beige', Q, 0, 19, (i, len) => rows(len, i % 2 ? 4 : 2, [5.4, 9.4, 13.4])); k.band('trim', Q, 18.6, 19, .9, { under: true, lid: true }); const c = offset(Q, -1.2); k.walls('glass', c, 19, 23, null, {}); for (const p of c) k.block('beige', [p[0], 21, p[1]], [near ? .7 : 1.4, 4, near ? .7 : 1.4], { skip: 'bt' }); k.band('beige', c, 23, 24.1, 1.3, { under: true, lid: true }); });

    // ---- Control tower.
    k.within({ x: 137, z: -16.6 }, () => {
      const ring = (r, n = 16) => circle(r, n, 0, 0, Math.PI / n), S = ring(6.2), seg = near ? 32 : 16, FL = 8;
      k.walls('white', S, 0, 27.2, (i, len) => (near ? Array.from({ length: FL }, (_, f) => ({ u: len / 2, w: 1.25, y0: .6 + f * 3.3, y1: 3.6 + f * 3.3, depth: .35, glass: 'cab' })) : [0, 1].map((f) => ({ u: len / 2, w: 1.3, y0: .8 + f * 13.2, y1: 13.4 + f * 13.2, glass: 'cab' }))));
      // Shoulder, upper gallery with ribbon windows, balcony.
      k.band('white', S, 27.2, 27.6, .5, { under: true }); k.loft('white', ring(6.7), 27.6, ring(5.7), 30.1); k.walls('white', ring(5.7), 30.1, 32.4, (i, len) => [{ u: len / 2, w: len - .4, y0: 30.4, y1: 32, depth: .25, glass: 'cab' }]); k.prism('white', ring(7.1, 24), 32.4, 32.8, { bottom: true });
      if (near) { k.lathe('white', 0, 0, [[7, 33.7], [7.1, 33.8], [7, 33.9]], 24); for (const [x, z] of ring(7, 12)) k.block('white', [x, 33.3, z], [.12, 1, .12], { skip: 'bt' }); }
      // Eight columns outside the shaft, tied back floor by floor, leaning in to the gallery.
      for (let i = 0; i < 8; i++) k.within({ r: i * TAU / 8 + .3 }, () => { k.lathe('white', 7.1, 0, [[.48, 0], [.48, 28.2]], near ? 10 : 5); k.block('white', [6.9, 28.5, 0], [1.9, .8, .9], { skip: '' }); for (const s of [-1, 1]) k.quad('white', [7.3, 28.9, s * .35], [6.4, 28.9, s * .35], [5.5, 32.4, s * .35], [6.3, 32.4, s * .35], [0, 0, s]); k.quad('white', [7.3, 28.9, -.35], [7.3, 28.9, .35], [6.3, 32.4, .35], [6.3, 32.4, -.35], [1, .3, 0]); if (near) for (let f = 1; f < 8; f++) k.block('cab', [6.4, f * 3.3 + .4, 0], [.9, .35, .3], { skip: 'ew' }); });
      // Flared cab under a white rim.
      const R0 = ring(5.9), R1 = ring(6.6), R2 = ring(7.3); k.loft('cab', R0, 32.8, R1, 36.1); k.loft('cab', R1, 36.1, R2, 39.3);
      if (near) { for (const [r, y] of [[6.62, 36.1]]) k.band('white', ring(r - .05), y - .1, y + .1, .28); for (let i = 0; i < 16; i++) { const t = (i + .5) * TAU / 16, q = (r, y, s) => [Math.cos(t) * r - Math.sin(t) * s, y, Math.sin(t) * r + Math.cos(t) * s]; k.quad('white', q(6.17, 32.8, -.07), q(6.17, 32.8, .07), q(7.57, 39.3, .07), q(7.57, 39.3, -.07), [Math.cos(t), -.2, Math.sin(t)]); } }
      k.lathe('white', 0, 0, [[7.2, 39.3], [8, 39.45], [8, 39.9], [6.6, 40.1], [0, 40.2]], seg); if (near) { k.block('white', [0, 40.9, 0], [2.6, 1.2, 2], {}); }
    });
  });
  return k.finish();
}

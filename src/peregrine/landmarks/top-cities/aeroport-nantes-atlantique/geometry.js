// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, circle, outward } from './aeroport-nantes-atlantique-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the land-side front (towards north-west), v out of it (north-east). The front stands at v = 0.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { wood: 'concrete', frame: 'glass', plant: 'clad' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  /** South-facing wall (towards +v) between x0 and x1; openings carry x instead of u. */
  const south = (mat, x0, x1, z, y0, y1, list = []) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true });
  /** Plain elevation from a to b (outside on the left) with one or two rows of windows. */
  const elevation = (a, b, h, mat = 'clad') => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), pitch = near ? 5.5 : 11, n = Math.floor(L / pitch), list = [];
    if (n && h >= 4) {
      const w = L / n - 1.3;
      list.push(...bays(n, 0, L, { w, y0: .6, y1: Math.min(3.6, h - 1), depth: .3 }));
      if (h >= 7.5) list.push(...bays(n, 0, L, { w, y0: 5, y1: Math.min(7.2, h - 1), depth: .3 }));
    }
    k.wall(mat, a, b, 0, h, list);
  };

  k.within({ x: 0, z: 0, r: -144 * Math.PI / 180 }, () => {
    // ---- Massing: a height field of rectangles (later ones win), so no face is buried inside the block.
    const R = [ // u0, u1, v0, v1, roof height, roof material (null: covered by a vault)
      [-111.2, 62, -52, -11, 9], [-111.2, 37.6, -11, 0, 8.6], [37.6, 49.5, -11, 4, 8.6], [49.5, 62, -11, 5.7, 8.6],
      [-23.6, 62, -67, -52, 9], [-62.3, -58.2, -67, -52, 8], [-43.3, -39.5, -67, -52, 8], [-84, -80, -67, -52, 8],
      [-81, -19, -52, -31, 10], [-25, 24, -44, -20, 9.6], [-109, -93, -52, -11, 12], [-93, -80, -52, -28, 4.5], [-85, -44, -31, -27, 4.5], [-55, -40, -31, -16, 4.5],
      [30, 53, -56, -10, 12, null], [-124, -111.2, -24, -12, 4],
    ];
    const cuts = (i) => [...new Set(R.flatMap((r) => [r[i], r[i + 1]]))].sort((p, q) => p - q), X = cuts(0), Z = cuts(2);
    const cell = X.slice(1).map((x, i) => Z.slice(1).map((z, j) => { const u = (X[i] + x) / 2, v = (Z[j] + z) / 2; return R.findLast((r) => u > r[0] && u < r[1] && v > r[2] && v < r[3]); }));
    const H = (i, j) => cell[i]?.[j]?.[4] || 0;
    for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1;) {
      const r = cell[i][j]; if (!r || r[5] === null) { j++; continue; }
      let e = j + 1; while (e < Z.length - 1 && H(i, e) === r[4] && cell[i][e][5] !== null) e++;
      k.flat('roof', rect(X[i + 1] - X[i], Z[e] - Z[j], (X[i] + X[i + 1]) / 2, (Z[j] + Z[e]) / 2), r[4]); j = e;
    }
    const front = (z, a, b) => [[0, -111.2, 37.6], [4, 37.6, 49.5], [5.7, 49.5, 62]].some(([v, u0, u1]) => z === v && a >= u0 - .01 && b <= u1 + .01);
    /** Walls along one grid direction: runs of equal step, facing the lower side. */
    const walls = (A, B, height, place) => A.forEach((line, i) => {
      let run = null;
      const flush = () => { if (!run) return; const [lo, hi, dir, from, to] = run; run = null; const [a, b] = place(line, from, to, dir); if (!a) return; if (!lo) elevation(a, b, hi); else k.wall('clad', a, b, lo, hi); };
      for (let j = 0; j < B.length - 1; j++) {
        const p = height(i - 1, j), q = height(i, j), lo = Math.min(p, q), hi = Math.max(p, q), dir = p > q ? 1 : -1;
        if (run && run[0] === lo && run[1] === hi && run[2] === dir) run[4] = B[j + 1]; else { flush(); if (hi > lo) run = [lo, hi, dir, B[j], B[j + 1]]; }
      }
      flush();
    });
    walls(X, Z, H, (x, z0, z1, dir) => (dir > 0 ? [[x, z0], [x, z1]] : [[x, z1], [x, z0]]));
    walls(Z, X, (j, i) => H(i, j), (z, x0, x1, dir) => (dir > 0 && front(z, x0, x1) ? [] : dir > 0 ? [[x1, z], [x0, z]] : [[x0, z], [x1, z]]));

    // ---- East hall: a shallow white vault.
    const vault = [[30, 12], [35, 12.9], [41.5, 13.3], [48, 12.9], [53, 12]];
    for (let i = 0; i < 4; i++) { const [a, p] = vault[i], [b, q] = vault[i + 1]; k.quad('white', [a, p, -56], [b, q, -56], [b, q, -10], [a, p, -10], [0, 1, 0]); }
    for (const [z, f] of [[-56, -1], [-10, 1]]) k.poly('clad', vault.map(([u, y]) => [u, y, z]), [0, 0, f]);

    // ---- Land-side front: glazed bays between concrete piers, louvred sunshades, two entrance panels.
    const N = 18, U0 = -111.2, W = (37.6 - U0) / N, entries = [7, 13];
    const pier = (x, z, h) => { box('concrete', x - .45, x + .45, z - .35, z + 1.5, 0, h, 'b'); if (near) { box('clad', x - .55, x + .55, z - .4, z + 1.6, h, h + .18, 'b'); box('plant', x - .5, x + .5, z + 1.5, z + 1.6, 0, .5, 'bn'); } };
    const shade = (x0, x1, z) => {
      const yb = 8.3, yf = 7.15, zf = z + 1.3, t = .14;
      k.quad('dark', [x0, yb, z], [x1, yb, z], [x1, yf, zf], [x0, yf, zf], [0, 1, 1]);
      k.quad('clad', [x0, yb - t, z], [x1, yb - t, z], [x1, yf - t, zf], [x0, yf - t, zf], [0, -1, -1]);
      k.quad('clad', [x0, yf - t, zf], [x1, yf - t, zf], [x1, yf, zf], [x0, yf, zf], [0, 0, 1]);
      if (near) for (let i = 1; i < 6; i++) { const x = x0 + i * (x1 - x0) / 6; k.quad('plant', [x - .06, yb + .1, z], [x + .06, yb + .1, z], [x + .06, yf + .1, zf], [x - .06, yf + .1, zf], [0, 1, 1]); }
    };
    /** Glazing bars standing in a window recess. */
    const bars = (mat, x0, x1, z, y0, y1, n, rail) => { if (!near) return; for (let i = 0; i <= n; i++) { const x = x0 + .06 + i * (x1 - x0 - .12) / n; box(mat, x - .06, x + .06, z - .42, z - .3, y0, y1, 'nbt'); } box(mat, x0, x1, z - .45, z - .34, rail, rail + .12, 'nwe'); };
    const bay = (x0, x1, z, entry, lit = false) => {
      const c = (x0 + x1) / 2, w = x1 - x0 - 1.5, a = c - w / 2, b = c + w / 2;
      const low = entry ? { x: c, w: w - .6, y0: 0, y1: 3.7, glass: 'glow', depth: near ? 1.4 : .3 } : { x: c, w, y0: .35, y1: 3.8, glass: 'glow', depth: .5 };
      south('clad', x0, x1, z, 0, 8.6, [low, { x: c, w, y0: 4.75, y1: 6.9, glass: lit ? 'glow' : 'glass', depth: .5 }]);
      if (near) { box('concrete', x0 + .45, x1 - .45, z, z + .22, 4.05, 4.55, 'n'); box('concrete', x0 + .45, x1 - .45, z - .3, z + .15, 8.6, 8.85, ''); }
      bars('frame', a, b, z, 4.75, 6.9, 5, 5.45);
      if (entry) {
        if (near) { for (let i = 0; i <= 4; i++) { const x = c - (w - .6) / 2 + .08 + i * (w - .76) / 4; box('dark', x - .08, x + .08, z - 1.36, z - 1.22, 0, 3.7, 'nbt'); } box('dark', c - (w - .6) / 2, c + (w - .6) / 2, z - 1.38, z - 1.25, 2.6, 2.75, 'nwe'); }
        box('clad', x0 + .45, x1 - .45, z + .22, z + 2.4, 3.9, 4.15, 'n');
        // The hanging panel, carried on two brackets per side.
        box('mesh', c - w / 2 + .1, c + w / 2 - .1, z + 1.5, z + 1.75, 4.7, 10.4, '');
        for (const s of [-1, 1]) for (const y of [8.5, 10.1]) box('plant', c + s * (w / 2 - .6) - .1, c + s * (w / 2 - .6) + .1, z + (y > 9 ? .2 : 1.15), z + 1.5, y, y + .18, 's');
        for (const s of [-1, 1]) box('plant', c + s * (w / 2 - .6) - .12, c + s * (w / 2 - .6) + .12, z, z + .24, 8.85, 10.45, 'bn');
      } else { bars('dark', a, b, z, .35, 3.8, 4, 2.85); shade(x0 + .45, x1 - .45, z); }
    };
    for (let i = 0; i < N; i++) bay(U0 + i * W, U0 + (i + 1) * W, 0, entries.includes(i), i % 3 === 1);
    for (let i = 0; i <= N; i++) pier(U0 + i * W, 0, entries.includes(i) || entries.includes(i - 1) ? 10.7 : 9.6);
    bay(37.6, 49.5, 4, false); pier(49.5, 4, 9.6);
    south('clad', 49.5, 62, 5.7, 0, 8.6, [{ x: 55.7, w: 10, y0: 5.4, y1: 7.2, glass: 'glass', depth: .4 }]); if (near) box('concrete', 49.5, 62, 5.4, 5.85, 8.6, 8.85, 'n');
    // The roof behind the front is divided by low walls running back from each pier.
    if (near) for (let i = 1; i < N; i++) box('white', U0 + i * W - .14, U0 + i * W + .14, -10.6, -.35, 8.6, 8.95, 'b');
    // Long white lantern along the back of the front range.
    box('white', -93, 30, -12.8, -10.6, 8.6, 10.1, 'b'); if (near) for (let x = -90; x < 28; x += 4.1) box('glass', x, x + 3, -10.6, -10.35, 9.25, 9.8, 'nb');
    // Planter blocks with timber tops along the kerb.
    if (near) for (let x = -104; x <= 34; x += 6.9) { box('concrete', x, x + 2.2, 5, 6, 0, .7, 'bt'); box('wood', x - .02, x + 2.22, 4.98, 6.02, .7, .85, 'b'); }

    // ---- Roof plant (from the aerial photograph and LiDAR).
    for (const [u, v, w, d, y, h] of [[-100, -30, 9, 14, 12, 1.4], [-101, -46, 6, 5, 12, 1.8], [-68, -44, 12, 6, 10, 1.3], [-48, -40, 6, 9, 10, 1.1], [-30, -36, 8, 4, 10, 1.2], [-72, -18, 9, 6, 9, 1.4], [-20, -30, 7, 7, 9.6, 1.5], [6, -34, 14, 4, 9.6, 1], [16, -54, 10, 8, 9, 1.5], [-8, -59, 8, 5, 9, 1.2], [44, -62, 9, 5, 9, 1.3], [-100, -4, 8, 4, 8.6, 1], [-64, -4, 5, 3, 8.6, .9], [22, -5, 4, 5, 8.6, 1.1], [56, -30, 5, 12, 9, 1.4]])
      if (near || w * d > 40) box('plant', u - w / 2, u + w / 2, v - d / 2, v + d / 2, y, y + h);
    if (near) for (const [u, v, L, y] of [[-56, -46, 30, 10], [-6, -24, 24, 9.6], [-92, -20, 8, 9]]) box('clad', u - L / 2, u + L / 2, v - .5, v + .5, y, y + .6);
    k.spire('glass', rect(7, 7, -27, -18), 9, 11.4);
    k.lathe('clad', 34, -46, [[2.1, 12], [2.1, 15.6], [1.5, 16], [0, 16]], near ? 14 : 8);

    // ---- Low link and service strip at the north-west end, with its row of round extracts.
    const strip = [[62, -42.5], [66, -42.5], [74, -39], [80, -7], [73.7, 5.7], [73.7, 14], [49.5, 14], [49.5, 5.7], [62, 5.7]];
    k.flat('white', outward(strip), 5);
    for (const [a, b] of [[[62, -42.5], [66, -42.5]], [[66, -42.5], [74, -39]], [[80, -7], [73.7, 5.7]], [[73.7, 5.7], [73.7, 14]], [[49.5, 14], [49.5, 5.7]]]) elevation(a, b, 5);
    for (let i = 0; i < 9; i++) k.lathe('plant', 66.5, -35 + i * 3.9, [[1.2, 5], [1.2, 5.8], [.7, 5.8], [.7, 5.55], [0, 5.55]], near ? 12 : 5);

    // ---- North-western boarding building (aerial and LiDAR; not in the mapped outlines).
    const oct = outward([[74, -39], [88, -52], [108, -55], [120, -48], [124.5, -14.5], [80, -7]]);
    oct.forEach((a, i) => elevation(a, oct[(i + 1) % oct.length], 10));
    k.flat('white', oct, 10); k.band('clad', oct, 9.4, 10.35, .25, { lid: true });
    for (const [u0, u1, v0, v1] of [[84, 110, -40.6, -39.2], [90, 91.4, -39.2, -18], [110, 111.4, -46, -22], [101, 110, -30, -28.6]]) box('plant', u0, u1, v0, v1, 10, 10.9);

    // ---- Forward hall beside the forecourt: low gabled white roof, bays towards the road.
    const A = [40.6, 14], B = [74.8, 14.2], Cn = [84.6, 80.6], D = [51.5, 85.6], lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const M0 = lerp(A, B, .5), M1 = lerp(D, Cn, .5), at = ([u, v], y) => [u, y, v], eave = 6, top = 7.4;
    k.quad('white', at(A, eave), at(M0, top), at(M1, top), at(D, eave), [-1, 3, 0]); k.quad('white', at(B, eave), at(M0, top), at(M1, top), at(Cn, eave), [1, 3, 0]);
    k.poly('clad', [at(A, eave), at(B, eave), at(M0, top)], [0, 0, -1]); k.poly('clad', [at(D, eave), at(Cn, eave), at(M1, top)], [0, 0, 1]);
    const hall = (a, b, pitch) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / (near ? pitch : pitch * 2)), w = L / n - 1.1;
      k.wall('clad', a, b, 0, eave, bays(n, 0, L, { w, y0: .4, y1: 3.6, glass: 'glow', depth: .45, mull: near ? 3 : 0 }));
      k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
        for (let i = 0; i <= n; i++) box('concrete', i * L / n - .3, i * L / n + .3, -.55, 0, 0, eave, 'bs');
        box('concrete', 0, L, -.3, 0, eave - .35, eave + .2, 's');
        if (near) for (let i = 0; i < n; i++) box('dark', i * L / n + .55, (i + 1) * L / n - .55, -.25, 0, 4.4, 5.1, 's');
      });
    };
    hall(D, A, 6); hall(B, Cn, 6); hall(Cn, D, 6); k.wall('clad', A, B, 0, eave);
    // Skylights along the ridge.
    for (let i = 0; i < 9; i++) { const [u, v] = lerp(M0, M1, .1 + i * .095), y = top + .02; box(near ? 'glass' : 'plant', u - 1.3, u + 1.3, v - .7, v + .7, y - .2, y + (near ? .3 : .5)); }
    // Entrance canopy on the road side.
    k.within({ x: A[0], z: A[1], r: Math.atan2(D[1] - A[1], D[0] - A[0]) }, () => { box('white', 20, 48, .55, 3.4, 3.9, 4.2, ''); for (let x = 21; x <= 47; x += 6.5) k.column('plant', x, 3.1, .13, 0, 3.9, { seg: near ? 8 : 4 }); });

    // ---- Coach-station canopy across the forecourt road: flat white roof with a square opening on slim columns.
    const hole = [[-39, 33.5], [-35, 33.5], [-35, 37.5], [-39, 37.5]], slab = rect(49, 18.3, -30.6, 36.8);
    k.flat('white', slab, 5.6, true, [hole]); k.flat('clad', slab, 5, false, [hole]);
    k.walls('white', slab, 5, 5.6); k.walls('clad', [...outward(hole)].reverse(), 5, 5.6);
    for (const u of [-52.5, -43.5, -31, -22, -9]) for (const v of [30.5, 43]) k.column('plant', u, v, .2, 0, 5, { seg: near ? 8 : 4 });
    box('glass', -29, -16, 34, 40, 0, 3.1);

    // ---- Apron: glazed boarding gallery on columns, its connectors, and short closed jet bridges.
    const P0 = -118.7, P1 = 63.6, VN = -72.7, VS = -67, band = (L) => { const n = Math.floor(L / (near ? 3.4 : 10)); return bays(n, .2, L - .2, { w: L / n - .7, y0: 5, y1: 7.3, depth: .25 }); };
    k.wall('clad', [P0, VN], [P1, VN], 3.8, 8.4, band(P1 - P0)); k.wall('clad', [-23.6, VS], [P0, VS], 3.8, 8.4, band(-23.6 - P0));
    k.wall('clad', [P0, VS], [P0, VN], 3.8, 8.4); k.wall('clad', [P1, VN], [P1, VS], 3.8, 8.4);
    k.flat('roof', rect(P1 - P0, VS - VN, (P0 + P1) / 2, (VN + VS) / 2), 8.4); k.flat('clad', rect(P1 - P0, VS - VN, (P0 + P1) / 2, (VN + VS) / 2), 3.8, false);
    for (let u = P0 + 1.5; u < P1; u += near ? 9 : 18) for (const v of [VN + .6, VS - .6]) box('concrete', u - .25, u + .25, v - .25, v + .25, 0, 3.8, 'bt');
    for (const u of [-116, 27]) { box('clad', u - 2.7, u + 2.7, -78.7, VN, 0, 9.2); box('glass', u - 2.2, u + 2.2, -78.95, -78.7, 5.2, 7.4, 'sb'); }
    const jet = (a, b) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
        box('white', 0, L - 3, -1.4, 1.4, 4, 6.7, ''); box('clad', L - 3, L + .6, -2.1, 2.1, 3.8, 7, '');
        if (near) for (const s of [-1, 1]) box('dark', 1, L - 4, s * 1.4, s * 1.52, 4.9, 5.9, s > 0 ? 'n' : 's');
        for (const z of [-.9, .9]) box('plant', L - 2.2, L - 1.7, z - .25, z + .25, 0, 3.8, 'bt');
      });
    };
    jet([-117, -78], [-129, -90]); jet([-113.5, -78.4], [-108, -96]); jet([-42, -72.7], [-42, -93]); jet([25, -78], [7, -94]); jet([29, -78.4], [43, -94]);
  });
  return k.finish();
}

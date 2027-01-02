// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grande Bibliothèque: striped green glass cladding, window bands, an open entrance corner and a metal upper storey.
import { masonry, outward, offset, frame } from './grande-bibliotheque-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

export const ROOF = 21.3;
/** Outer line at roof level, X along rue Berri towards the south-east, +Z towards the lane. */
export const RING = [[-74.8, -24.2], [-38.8, -28.7], [-2.8, -28.7], [60.5, -24.7], [60.5, 7], [83.4, 10.8], [83.1, 20.4], [-70.2, 20.5], [-74.6, 7.2], [-74.7, -14.7]];
const UPPER = [[-52, 17], [-52.5, -2], [-48, -6.5], [-20, -9.5], [8, -11.5], [30, -9.5], [47, -6], [48.5, 8], [44, 17]];
const PORCH = { x: 47.5, z: -11, top: 11.3 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { column: 'white', base: 'joint', metal: 'white' } }), { near } = k;
  /** Clad wall: green sheet, proud slat courses, dark joints; openings as in wall(). */
  const clad = (a, c, y0, y1, list = []) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L;
    if (!near) { // far: broad bands of the two greens in one plane, cut round the openings
      const rows = Math.max(2, Math.round((y1 - y0) / 2.13)), cuts = [...new Set([...Array.from({ length: rows + 1 }, (_, i) => y0 + (y1 - y0) * i / rows), ...list.flatMap((o) => [o.y0, o.y1])])].sort((p, q) => p - q), at = (u, y) => [a[0] + ux * u, y, a[1] + uz * u], pitch = (y1 - y0) / rows;
      for (let i = 1; i < cuts.length; i++) { const [lo, hi] = [cuts[i - 1], cuts[i]], mid = (lo + hi) / 2, mat = Math.floor((mid - y0) / pitch) % 2 ? 'slat' : 'panel'; if (hi - lo < .02) continue; let u = 0; const put = (m, p, q) => { if (q - p > .02) k.quad(m, at(p, lo), at(q, lo), at(q, hi), at(p, hi), [uz, 0, -ux]); };
        for (const o of list.filter((v) => v.y0 < mid && v.y1 > mid).sort((p, q) => p.u - q.u)) { put(mat, u, o.u - o.w / 2); put('glass', o.u - o.w / 2, o.u + o.w / 2); u = o.u + o.w / 2; } put(mat, u, L); }
      return;
    }
    k.wall('panel', a, c, y0, y1, list, { depth: .35, side: 'joint' });
    k.courses('slat', a, c, y0, y1, list, { pitch: 1.42, h: .86, by: .1, rim: .06, from: .2 });
    const n = Math.max(1, Math.round(L / 4.6)); for (let i = 1; i < n; i++) { const u = i * L / n; let y = y0; const cut = list.filter((o) => Math.abs(o.u - u) < o.w / 2 + .1).sort((p, q) => p.y0 - q.y0); for (const [lo, hi] of [...cut.map((o) => [o.y0, o.y1]), [y1, y1]]) { if (lo - y > .3) k.block('joint', [a[0] + ux * u + uz * .08, (y + lo) / 2, a[1] + uz * u - ux * .08], [.16, lo - y, .16], { r: Math.atan2(uz, ux), skip: 'sb' }); y = hi; } }
  };
  const band = (u0, u1, y0, y1) => ({ u: (u0 + u1) / 2, w: u1 - u0, y0, y1, mull: near ? Math.round((u1 - u0) / 2.3) - 1 : 0, bar: .07 });
  /** White metal parapet over a strip of glass, on the older-park side of the building. */
  const crown = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); frame(k, { glass: 'glass', pier: 'white' }, a, c, 17.5, 19.4, { n: Math.max(1, Math.round(L / 2.3)), m: 1, pw: .14, bh: .14, by: .12, share: .9, ends: [0, 0], far: 'strips', fm: 1 }); k.wall('white', a, c, 19.4, ROOF); };
  const mix = (a, c, t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];

  k.within({ x: 0, z: 18, r: 34.2 * Math.PI / 180 }, () => {
    const [W0, N0, N1, C, E1, E2, S0, S1, W2, W1] = RING;
    // ---- Rue Berri, long half: a window band all along, a glazed ground floor under an overhang of 1.2 m.
    const L = Math.hypot(C[0] - N1[0], C[1] - N1[1]), t0 = 9 / L, g = [mix(N1, C, t0), mix(N1, C, (L - 13) / L)], back = ([x, z]) => [x - .08, z + 1.2];
    clad(N1, C, 9.3, ROOF, [band(1.5, L - 1, 12.6, 14.4)]); clad(N1, g[0], 0, 9.3);
    frame(k, { glass: 'glass', pier: 'metal' }, back(g[0]), back(g[1]), 0, 9.3, { n: 16, m: 4, pw: .16, bh: .14, by: .14, share: .8, ends: [0, 0], far: 'strips', fm: 2 });
    k.quad('metal', [g[0][0], 9.3, g[0][1]], [C[0], 9.3, C[1]], [C[0], 9.3, C[1] + 1.25], [g[0][0], 9.3, g[0][1] + 1.25], [0, -1, 0]); k.quad('panel', [g[0][0], 0, g[0][1]], [g[0][0], 0, g[0][1] + 1.2], [g[0][0], 9.3, g[0][1] + 1.2], [g[0][0], 9.3, g[0][1]], [1, 0, 0]);
    // ---- Entrance corner: soffit, glass back wall, clad side wall and one tall round column.
    const { x: px, z: pz, top } = PORCH, front = C[1] + 1.2; k.quad('metal', [px, top, front], [C[0], top, front], [C[0], top, pz], [px, top, pz], [0, -1, 0]); k.quad('panel', [px, 9.3, front], [C[0], 9.3, front], [C[0], top, front], [px, top, front], [0, 0, 1]);
    frame(k, { glass: 'glass', pier: 'metal' }, [px, back(g[1])[1]], [px, pz], 0, top, { n: 5, m: 5, pw: .16, bh: .14, by: .14, share: .8, ends: [0, 0], far: 'strips', fm: 2 });
    clad([px, pz], [C[0], pz], 0, top); k.lathe('column', C[0] - 3, C[1] + 3.6, [[.62, 0], [.62, top]], near ? 14 : 6);
    k.block('white', [C[0] + .12, 15.4, C[1] - .1], [.3, 12.2, .45], { skip: '' });
    if (near) { k.block('metal', [C[0] - 1.6, 1.7, C[1] + 6.8], [3.6, 3.4, 3], { skip: 'b' }); k.quad('glass', [C[0] + .42, .2, C[1] + 5.6], [C[0] + .42, .2, C[1] + 8], [C[0] + .42, 3, C[1] + 8], [C[0] + .42, 3, C[1] + 5.6], [1, 0, 0]); }
    // ---- Court on the south-east: the overhanging head, a stepped window, then the short wing.
    clad(C, E1, top, ROOF); clad([C[0], pz], E1, 0, top, [band(1.5, 6, 8, 10), band(6.6, 15.5, 6.9, 9)]);
    const LE = Math.hypot(E2[0] - E1[0], E2[1] - E1[1]); clad(E1, E2, 0, ROOF, [band(.6, LE - 5.5, 16.9, 18.8), band(.6, LE - .8, 8, 10)]); clad(E2, S0, 0, ROOF);
    // ---- Lane side: base, plain cladding and two long window bands.
    clad(S0, S1, 0, ROOF, [band(6, 60, 8, 9.6), band(70, 140, 13, 14.6)]);
    // ---- North-west half: glass strip and white crown on top; a second, narrow entrance; dark glass at the foot on the park side.
    const LN = N1[0] - N0[0]; clad(N0, N1, 0, 17.5, [{ u: 5, w: 4, y0: 0, y1: 14, depth: 1.6, keepDepth: true }]); clad(W0, N0, 0, 17.5); crown(N0, N1); crown(W0, N0);
    for (const [a, c] of [[W1, W0], [W2, W1], [S1, W2]]) { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); crown(a, c); clad(a, c, 2.6, 17.5, [band(.05, l - .05, 4.6, 6.6)]); k.wall('glass', [a[0] + 1, a[1]], [c[0] + 1, c[1]], 0, 2.6); k.quad('metal', [a[0], 2.6, a[1]], [c[0], 2.6, c[1]], [c[0] + 1.05, 2.6, c[1]], [a[0] + 1.05, 2.6, a[1]], [0, -1, 0]); }
    k.quad('base', [W0[0], 0, W0[1] + .01], [W0[0] + 1.05, 0, W0[1] + .01], [W0[0] + 1.05, 2.6, W0[1] + .01], [W0[0], 2.6, W0[1] + .01], [0, 0, 1]);
    // ---- Roof with its parapet, and the metal upper storey.
    const ring = outward(RING), inner = offset(ring, -.6), up = outward(UPPER);
    k.flat('metal', ring, ROOF, true, [[...inner].reverse()]); k.walls('metal', [...inner].reverse(), ROOF - .5, ROOF, null, { keep: true }); k.flat('roof', inner, ROOF - .5, true, [[...up].reverse()]);
    k.walls('metal', up, ROOF - .5, SPEC.height - .2); k.band('white', up, SPEC.height - .6, SPEC.height, .2, { lid: true });
    if (near) for (const [x, z, w, d, h] of [[-46, 4, 8, 7, .9], [10, -2, 3, 2, .8], [25, 5, 4, 3, .7]]) k.block('base', [x, SPEC.height + h / 2 - .45, z], [w, h, d]);
  });
  return k.finish();
}

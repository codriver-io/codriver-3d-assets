// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect } from './stade-michel-d-ornano-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { apron: 'concrete' }, far: { apron: 'concrete', band: 'concrete', line: 'light', steel: 'blue', step: 'concrete', dark: 'roof' } }), { near } = k, q = classic(k, { trim: 'concrete' });
  k.within({ r: -28 * DEG }, () => {
    // Pitch and markings.
    const PX = 6.8, PZ = 4.5; k.flat('apron', rect(83, 117, PX, PZ), .06); k.flat('grass', rect(75, 112, PX, PZ), .2);
    if (near) { const line = (x, z, w, d) => k.flat('line', rect(w, d, PX + x, PZ + z), .32); for (const s of [-1, 1]) { line(s * 34, 0, .3, 105); line(0, s * 52.5, 68, .3); line(0, s * 36, 40.3, .3); for (const d of [-1, 1]) line(d * 20.15, s * 44.25, .3, 16.5); k.block('line', [PX, 2.5, PZ + s * 53], [7.4, .15, .15], { skip: '' }); for (const d of [-1, 1]) k.block('line', [PX + d * 3.65, 1.25, PZ + s * 53], [.15, 2.4, .15], { skip: 'b' }); } line(0, 0, 68, .3); for (let i = 0; i < 20; i++) { const t = i * 18 * DEG, c = 18 * DEG, p = (r, a) => [PX + r * Math.cos(a), .32, PZ + r * Math.sin(a)]; k.quad('line', p(9, t), p(9, t + c), p(9.3, t + c), p(9.3, t), [0, 1, 0]); } }
    // One continuous ring of stands and roof: four gently bowed sides meeting at mitred corners.
    const O = [[-53, -74], [6.5, -78], [67.5, -74.5], [72, 3.5], [67.5, 80.5], [6.5, 84], [-53, 80.5], [-62, 3.5]], I = [[-34, -53.5], [6.5, -53.5], [47.5, -53.5], [47.5, 4], [47.5, 62], [6.5, 62], [-34, 62], [-34, 4]], n = 8;
    const at = (i, t) => [mix(I[i % n][0], O[i % n][0], t), mix(I[i % n][1], O[i % n][1], t)], up = (v, y) => [v[0], y, v[1]], roofY = (t) => 22.3 - 6.9 * t;
    for (let i = 0; i < n; i++) {
      const e = i + 1, nx = O[e % n][1] - O[i][1], nz = O[i][0] - O[e % n][0], l = Math.hypot(nx, nz), N = [nx / l, 0, nz / l];
      const strip = (mat, t0, y0, t1, y1, h) => k.quad(mat, up(at(i, t0), y0), up(at(e, t0), y0), up(at(e, t1), y1), up(at(i, t1), y1), h), rise = [-N[0], .8, -N[2]], face = [-N[0], 0, -N[2]];
      strip('dark', .04, 0, .041, 1.5, face); const rows = near ? 5 : 2;
      const tier = (t0, y0, t1, y1) => { for (let s = 0; s < rows; s++) { const f = (v) => mix(t0, t1, v / rows), y = (v) => mix(y0, y1, v / rows); strip(s % 2 && near ? 'seat2' : 'seat', f(s), y(s), f(s + .84), y(s + .84), rise); strip('concrete', f(s + .84), y(s + .84), f(s + 1), y(s + 1), rise); } };
      tier(.041, 1.5, .36, 6); strip('dark', .36, 6, .361, 8, face); tier(.361, 8, .9, 14.9); strip('dark', .9, 14.9, .901, 16.3, face);
      // Dark roof with a pale fascia over the stands, dark underside and rows of long rooflights.
      for (let s = 0; s < 6; s++) strip('roof', s * .17, roofY(s * .17), (s + 1) * .17, roofY((s + 1) * .17), [N[0] * .3, 1, N[2] * .3]); strip('dark', 0, 21.2, 1.0, roofY(1) - .9, [0, -1, 0]); strip('light', 0, 21.2, .0005, 22.3, face); strip('light', 1.02, roofY(1.02) - 1, 1.0205, roofY(1.02), N);
      const len = Math.hypot(O[e % n][0] - O[i][0], O[e % n][1] - O[i][1]), m = Math.max(2, Math.round((len - 9) / (near ? 7.4 : 14.8)));
      for (let j = 0; j < m; j++) { const c = (j + .5) / m, w = (near ? 1.5 : 3) / len, p = (u, t) => { const a = at(i, t), b = at(e, t); return [mix(a[0], b[0], u), roofY(t) + .45, mix(a[1], b[1], u)]; }; const u0 = c - w, u1 = c + w; if (c * len < 7 && i % 2 === 0 || (1 - c) * len < 7 && i % 2 === 1) continue; k.quad('light', p(u0, .3), p(u1, .3), p(u1, .8), p(u0, .8), [0, 1, 0]); if (near) for (const [a, b, s] of [[u0, u0, -1], [u1, u1, 1]]) { const A = p(a, .3), B = p(b, .8); k.quad('light', A, B, [B[0], B[1] - .45, B[2]], [A[0], A[1] - .45, A[2]], [(O[e % n][0] - O[i][0]) * s, 0, (O[e % n][1] - O[i][1]) * s]); } }
      // Outer wall: a concrete band with long windows over a recessed grey storey and a dark blue base.
      q.along(O[i], O[e % n], (L) => {
        const b = Math.max(2, Math.round(L / 12)), P = L / b; k.wall('band', [0, 0], [L, 0], 9.2, 14.5, Array.from({ length: b }, (_, j) => ({ u: (j + .5) * P, w: P - 4.4, y0: 11.6, y1: 13, glass: 'glass', depth: .3 }))); k.quad('concrete', [0, 9.2, 0], [L, 9.2, 0], [L, 9.2, 2.6], [0, 9.2, 2.6], [0, -1, 0]);
        k.wall('panel', [0, 2.6], [L, 2.6], 3.6, 9.2, Array.from({ length: b }, (_, j) => ({ u: (j + .5) * P + 1.8, w: 3.6, y0: 4.2, y1: 8.6, glass: 'blue', depth: .2 }))); k.wall('blue', [0, 2.6], [L, 2.6], 0, 3.6); if (near) for (let j = 0; j < b; j++) k.block('glass', [(j + .5) * P - 2.6, 5.4, 2.5], [2.6, 1, .2], { skip: 's' });
        // Pale fins carrying blue steel ties up to the roof.
        for (let j = 0; j < b; j++) { const u = (j + (i % 2 ? .02 : .98)) * P; if (u < 5 || u > L - 5) continue; k.block('concrete', [u, 8.8, -.6], [1.1, 17.6, 2.4], { skip: 'b' }); if (near) { q.beam('steel', [u, 17.2, -1.4], [u + 3.4, 13.4, -4.2], .34, .34, { ends: true }); q.beam('steel', [u + 3.4, 13.4, -4.2], [u + 1.4, 1.2, -1.2], .34, .34, { ends: true }); q.beam('steel', [u + 3.4, 13.4, -4.2], [u + .3, 12.8, -.2], .3, .3); q.beam('steel', [u, 17.2, 0], [u, 18.4, 8], .34, .34, { ends: true }); } }
      });
    }
    // Square stair towers at the corners and along the sides, with open stairs beside them.
    const tower = (x, z, r, s, wing) => k.within({ x, z, r }, () => { k.block('concrete', [0, 9.3, 0], [s, 18.6, s], { skip: 'b' }); if (near) { k.block('light', [0, 18.75, 0], [s + .3, .3, s + .3], { skip: 'b' }); k.block('dark', [0, 11, -s / 2 - .02], [.3, 9, .12], { skip: 's' }); k.block('panel', [0, 9.2, -s / 2 - .01], [s, .12, .1], { skip: 's' }); } if (wing) for (const d of [-1, 1]) { const u = d * (s / 2 + 1.6); if (near) for (let i = 0; i < 8; i++) k.block('step', [u, .3 + i * .5, 3.4 - s / 2 - 4.4 + i * .8], [2.8, .6 + i * 1, .82], { skip: 'sb' }); else k.block('step', [u, 1.6, 1.4 - s / 2], [2.8, 3.2, 5], { skip: 'sb' }); q.beam('concrete', [d * (s / 2 + 3.1), .9, -s / 2 - 1.4], [d * (s / 2 + 3.1), 5, -s / 2 + 5], .3, 1.2, { ends: true }); } });
    for (const [x, z, r] of [[-52.5, -73.5, -45], [66.5, -73.8, 45], [66.5, 80, 135], [-52, 80.8, -135]]) tower(x, z, r * DEG, 7, false);
    for (const z of [-39.4, -15.2, 22.4, 47]) tower(73.8, z, 90 * DEG, 6.4, true); for (const x of [-18.2, 32]) tower(x, -80.4, 0, 6.4, true); for (const x of [-17.4, 33.6]) tower(x, 87, Math.PI, 6.4, true); for (const z of [-60, 58.5]) tower(-59.6, z, -90 * DEG, 6, true);
    // Reception buildings against the western stand.
    const low = (P, h, mat = 'concrete') => { k.walls(mat, P, 0, h + .7, near ? (i, L) => (L > 6 ? Array.from({ length: Math.floor(L / 6) }, (_, j) => ({ u: (j + .5) * L / Math.floor(L / 6), w: 4, y0: h - 2.6, y1: h - 1, glass: 'glass', depth: .2 })) : []) : null, { keep: true }); k.flat('panel', P, h); };
    low([[-77, -55.5], [-77, -59.5], [-60, -59.5], [-59, -30], [-72, -26.5], [-84.5, -47], [-82.5, -51]], 8.2); low([[-73, 2.2], [-66, -12], [-60.5, -12], [-60.5, 11], [-68.6, 15.7], [-73, 7.5]], 11.8); low([[-73, 23.7], [-60, 23.7], [-58, 40], [-61.3, 36.2], [-66.2, 36.2]], 11.4);
  });
  return k.finish();
}

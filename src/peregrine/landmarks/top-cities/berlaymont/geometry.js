// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, offset, outward } from './berlaymont-parts.js';
import { SPEC, PALETTES } from './config.js';

// The four long curved fronts, each walked with the outside on the left hand, from one wing end to the next.
const FRONTS = [
  [[-105.5, 33], [-43.5, 10.8], [-37.5, 7.8], [-32.4, 3.6], [-29.3, -1.6], [-28, -7.4], [-28.5, -13.5], [-39, -59.3]],
  [[-16.5, -66.2], [0, -25.6], [4.8, -26], [9.6, -25], [13.8, -22.8], [17, -20], [53.3, -43.3]],
  [[66.5, -24.5], [36.9, -.2], [30.6, 5.2], [26.6, 9.8], [24.4, 15], [23.9, 20.4], [25.2, 26], [28, 31.4], [52, 69.8]],
  [[33, 84], [9.8, 54.4], [3.7, 47.2], [-2.6, 41.8], [-9.3, 38], [-16, 35.8], [-23, 35.1], [-30, 36], [-37.4, 38], [-98.8, 56]],
];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { lit: 'glass', frame: 'louvre', slab: 'louvre', solar: 'slate', drum: 'louvre', soffit: 'slate' } }), { near } = k;
  const { soffit: Y0, roof: Y1, floors, louvres } = SPEC, UP = [0, 1, 0], DOWN = [0, -1, 0], END = 47.2;
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  /** Corners rounded once more in the near model. */
  const soften = (l) => { if (!near) return l; const o = [l[0]]; for (let i = 1; i < l.length - 1; i++) { const a = Math.min(.25, 2 / len(l[i - 1], l[i])), b = Math.min(.25, 2 / len(l[i], l[i + 1])); o.push(mix(l[i], l[i - 1], a), mix(l[i], l[i + 1], b)); } return [...o, l.at(-1)]; };
  const runs = FRONTS.map(soften), plan = runs.flat();
  // Offsets of the whole plan keep every layer parallel; `span` finds a front inside an offset plan.
  const at = (d) => offset(plan, d), start = runs.map((_, i) => runs.slice(0, i).reduce((s, r) => s + r.length, 0));
  const normal = (a, b) => [b[1] - a[1], 0, a[0] - b[0]];
  const strip = (mat, a, b, ya, yb, i, j) => k.quad(mat, [a[i][0], ya, a[i][1]], [a[j][0], ya, a[j][1]], [b[j][0], yb, b[j][1]], [b[i][0], yb, b[i][1]], [...normal(a[i], a[j])].map((v, q) => (q === 1 ? .01 : v)));
  const deck = (mat, a, b, y, i, j, h) => k.quad(mat, [a[i][0], y, a[i][1]], [a[j][0], y, a[j][1]], [b[j][0], y, b[j][1]], [b[i][0], y, b[i][1]], h);

  const O = at(0), G = at(-1.1), T = at(-.28), U = at(-.36), S = at(-5), fh = (Y1 - Y0 - 1) / floors;
  runs.forEach((run, f) => {
    const s = start[f], e = s + run.length - 1;
    for (let i = s; i < e; i++) {
      const j = i + 1, long = len(O[i], O[j]);
      // Glass skin: floor slabs and window bands in one plane; some rooms are lit.
      for (let n = 0; n < floors; n++) {
        const y = Y0 + .5 + n * fh; strip('slab', G, G, y, y + .95, i, j);
        const parts = near ? Math.max(1, Math.round(long / 5)) : 1; for (let p = 0; p < parts; p++) { const a = mix(G[i], G[j], p / parts), b = mix(G[i], G[j], (p + 1) / parts); k.quad((i * 7 + n * 5 + p * 3 + n * p) % 5 < 2 ? 'lit' : 'glass', [a[0], y + .95, a[1]], [b[0], y + .95, b[1]], [b[0], y + fh, b[1]], [a[0], y + fh, a[1]], normal(a, b)); }
      }
      // Louvres: tilted blades on the outer plane.
      const rows = near ? louvres : floors, pitch = (Y1 - Y0 - 1) / rows, h = near ? .5 : 1.5;
      for (let n = 0; n < rows; n++) { const y = Y0 + .85 + n * pitch; strip('louvre', O, T, y, y + h, i, j); if (near) deck('louvre', O, U, y, i, j, DOWN); }
      strip('frame', O, O, Y0 - .2, Y0 + .5, i, j); deck('frame', O, G, Y0 + .5, i, j, UP); strip('frame', O, O, Y1 - .1, Y1 + .5, i, j); deck('frame', O, G, Y1 + .5, i, j, UP); deck('soffit', O, G, Y1 - .1, i, j, DOWN);
      strip('slab', G, G, Y1 - .5, Y1 - .1, i, j);
      // Recessed ground floor.
      const wall = f === 3 && S[i][0] > -45 && S[i][0] < 8 && !(S[j][0] > -14 && S[i][0] < -4) ? 'cream' : f === 1 ? 'slate' : 'glass'; strip(wall, S, S, 0, Y0 - .2, i, j);
    }
    // White posts of the louvre screen, standing over the roof edge.
    let total = 0; for (let i = s; i < e; i++) total += len(O[i], O[i + 1]); const m = Math.round(total / (near ? 3.6 : 11));
    for (let q = 0; q <= m; q++) { let d = Math.min(total - .12, Math.max(.12, total * q / m)), i = s; while (i < e - 1 && d > len(O[i], O[i + 1])) { d -= len(O[i], O[i + 1]); i++; } const p = mix(O[i], O[i + 1], d / len(O[i], O[i + 1])), r = Math.atan2(O[i + 1][1] - O[i][1], O[i + 1][0] - O[i][0]), end = q === 0 || q === m; k.within({ x: p[0], z: p[1], r }, () => { const top = end ? 54.6 : 52, w = near ? (end ? .34 : .16) : .4; k.block('frame', [0, (Y0 + top) / 2 - .1, -.12], [w, top - Y0 + .2, near ? .3 : .35], { skip: '' }); }); }
  });

  // --- Wing ends: terracotta strips either side of a dark glazed strip, and the open white ladder at the corners.
  runs.forEach((run, f) => {
    const a = O[start[f] + run.length - 1], b = O[start[(f + 1) % 4]], L = len(a, b), mid = mix(a, b, .5), r = Math.atan2(b[1] - a[1], b[0] - a[0]);
    k.within({ x: mid[0], z: mid[1], r }, () => { // outside is -Z
      const X = L / 2, c = X * .4, z = 1.0, E = X - .55, g = z + .75, box = (m, x0, x1, y0, y1, d, h) => k.quad(m, [x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d], h || [0, 0, -1]);
      const rows = near ? 22 : 11, dy = (END - Y0) / rows;
      for (const s of [-1, 1]) {
        box('slate', s * c, s * E, Y0 - .2, END, z);
        for (let n = 0; n < rows; n++) { const y = Y0 + n * dy + .08, y2 = Y0 + (n + 1) * dy - .08, cols = near ? 5 : 1; for (let q = 0; q < cols; q++) { const w = (E - c) / cols, x0 = c + q * w + (q ? .05 : 0), x1 = c + (q + 1) * w - (q < cols - 1 ? .05 : 0); box('terra', s * x0, s * x1, y, y2, z - .5); if (near) { k.quad('terra', [s * x0, y2, z - .5], [s * x1, y2, z - .5], [s * x1, y2, z], [s * x0, y2, z], UP); k.quad('terra', [s * x0, y, z - .5], [s * x1, y, z - .5], [s * x1, y, z], [s * x0, y, z], DOWN); } } }
        k.quad('terra', [s * E, Y0, z - .5], [s * E, END, z - .5], [s * E, END, z + .4], [s * E, Y0, z + .4], [s, 0, 0]); k.quad('terra', [s * c, Y0, z - .5], [s * c, END, z - .5], [s * c, END, g], [s * c, Y0, g], [-s, 0, 0]);
        if (near) for (let n = 0; n <= floors; n++) { const y = Y0 + .5 + n * fh; k.block('frame', [s * (X - .5), y, .5], [.9, .14, 1.3], { skip: '' }); }
        for (const h of [52.4, 53.6]) k.block('frame', [s * (X - .12), h, (54.6 - h) * 1.3], [.16, .16, (54.6 - h) * 2.6], { skip: '' });
        { const x = s * (X - .12), w = near ? .1 : .16; for (const [ya, za, yb, zb, t] of [[54.4, .05, 57.4, .05, .34], [56.9, .05, 51.2, 6.4, .2], [54.6, .05, 51.2, 3.4, .14]]) { const up = za === zb, q = up ? [[ya, za - t / 2], [yb, za - .04], [yb, za + .04], [ya, za + t]] : [[ya, za], [yb, zb], [yb, zb + t * 1.6], [ya, za + t * 1.6]]; for (const e of [-1, 1]) k.poly('frame', q.map(([y, d]) => [x + e * w, y, d]), [e, 0, 0]); if (near || !up) k.quad('frame', [x - w, q[3][0], q[3][1]], [x + w, q[3][0], q[3][1]], [x + w, q[2][0], q[2][1]], [x - w, q[2][0], q[2][1]], [0, .6, .6]); k.quad('frame', [x - w, q[0][0], q[0][1]], [x + w, q[0][0], q[0][1]], [x + w, q[1][0], q[1][1]], [x - w, q[1][0], q[1][1]], [0, -.1, -1]); } } // the screen runs on past the roof as a pointed, braced fin
      }
      for (let n = 0; n < floors - 1; n++) { const y = Y0 + n * (END - Y0) / (floors - 1), dY = (END - Y0) / (floors - 1); box('slate', -c, c, y, y + 1.1, g); box('solar', -c, c, y + 1.1, y + dY, g); if (near) for (const h of [.55, 2.1]) k.block('slate', [0, y + h, g - .06], [2 * c, .07, .12], { skip: 'sew' }); }
      for (const x of near ? [-.62, -.31, 0, .31, .62] : [-.5, .5]) k.block('slate', [x * c, (Y0 + END) / 2, g - .2], [near ? .22 : .5, END - Y0, .4], { skip: 'sbt' });
      // Terrace storey set back above, under the thin roof edge.
      box('frame', -E, E, END, END + .5, z - .5); k.quad('frame', [-E, END + .5, z - .5], [E, END + .5, z - .5], [E, END + .5, 3], [-E, END + .5, 3], UP);
      box('glass', -E, E, END + .5, Y1 - .4, 3); box('frame', -E, E, Y1 - .4, Y1 + .1, .7); k.quad('soffit', [-E, Y1 - .4, .7], [E, Y1 - .4, .7], [E, Y1 - .4, 3], [-E, Y1 - .4, 3], DOWN);
      for (const s of [-1, 1]) { k.quad('frame', [s * E, END, z - .5], [s * E, END, 3.2], [s * E, END + .5, 3.2], [s * E, END + .5, z - .5], [s, 0, 0]); }
      k.quad('slate', [-c, END, z - .5], [c, END, z - .5], [c, END, g], [-c, END, g], DOWN);
      if (near) for (let i = 1; i < 10; i++) k.block('frame', [-E + i * 2 * E / 10, (END + Y1) / 2, 2.78], [.16, Y1 - END - .9, .44], { skip: 'sbt' });


    });
    const p = S[start[f] + run.length - 1], q = S[start[(f + 1) % 4]]; k.quad('slate', [p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], Y0 - .2, q[1]], [p[0], Y0 - .2, p[1]], normal(p, q));
  });
  k.flat('soffit', outward(at(-.02)), Y0 - .2, false); k.flat('roof', outward(at(-.9)), Y1 + .1);

  // --- Upper roof storey along the wings and over the core, plant, solar field.
  const upper = outward([[-28.5, -57.5], [-24, -59], [-9.5, -20.5], [1, -23.4], [9, -23], [15, -18.8], [20, -11], [55.5, -33.5], [59.5, -29], [27, -4.5], [17.5, 5], [14, 13], [13.5, 21], [17, 33.5], [29, 51], [31, 57], [23, 57], [6, 35], [-3.5, 29], [-12.5, 26], [-20, 25.3], [-30.5, 26], [-96.5, 44.3], [-98, 40.3], [-32.5, 17], [-23, 10.5], [-18, 2.5], [-16.3, -6], [-17.5, -14]]);
  k.walls('slab', upper, Y1 + .1, 54); k.band('frame', upper, 54, 54.6, .5, { under: true, solid: true, lid: true });
  const size = near ? 3.1 : 6.4; for (let x = -16; x < 15; x += size + .5) for (let z = -10; z < 23; z += size + .5) if (Math.hypot(x + size / 2, z + size / 2 - 6) < 14) k.block('solar', [x + size / 2, 54.95, z + size / 2], [size, .7, size]);
  for (let i = 0; i < (near ? 7 : 3); i++) { const t = near ? i / 7 : i / 3; k.block('slate', [-68 + t * 32, 55, 34.2 - t * 11.4], [near ? 3.4 : 8, .8, 3], { r: -.29 }); } for (const [x, z, r] of [[-20.5, -44, 1.25], [-16.5, -32, 1.25], [36, -17.6, -.6], [22, 47, .95]]) k.block('slate', [x, 55, z], [7, .8, 2.6], { r });

  // --- Elliptical council room on the Schuman end.
  k.within({ x: 36, z: 66.6, r: Math.atan2(.8, .6) }, () => {
    const n = near ? 32 : 14, ell = (s) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI; return [13 * s * Math.cos(t), 9.7 * s * Math.sin(t)]; }), ring = (m, s0, y0, s1, y1) => { const a = ell(s0), b = ell(s1); a.forEach((p, i) => { const q = a[(i + 1) % n], c = b[(i + 1) % n], d = b[i]; k.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], [p[0] + q[0], .1, p[1] + q[1]]); }); };
ring('slate', .74, Y1, .79, 51.7); // dark slot, then the bowl of seamed metal panels
    ring('drum', .97, 54.4, 1, 55); ring('roof', 1, 55, .92, 55.35); k.flat('roof', outward(ell(.92)), 55.35);
    { const a = ell(.79), b = ell(.97), every = near ? 8 : 4; a.forEach((p, i) => { const q = a[(i + 1) % n], c = b[(i + 1) % n], d = b[i], h = [p[0] + q[0], -.2, p[1] + q[1]], at2 = (t) => [mix(p, d, t), mix(q, c, t), 51.7 + 2.7 * t], band = (m, t0, t1) => { const [e, f, y0] = at2(t0), [g, o, y1] = at2(t1); k.quad(m, [e[0], y0, e[1]], [f[0], y0, f[1]], [o[0], y1, o[1]], [g[0], y1, g[1]], h); }; if (i % every < every / 4) { band('drum', 0, .2); band('lit', .2, .85); band('drum', .85, 1); } else band('drum', 0, 1); if (near) { const u = p[0] + (q[0] - p[0]) * .012, w = p[1] + (q[1] - p[1]) * .012, U2 = d[0] + (c[0] - d[0]) * .012, W2 = d[1] + (c[1] - d[1]) * .012, o = 1.006; k.quad('slab', [p[0] * o, 51.7, p[1] * o], [(p[0] + (u - p[0]) * 5) * o, 51.7, (p[1] + (w - p[1]) * 5) * o], [(d[0] + (U2 - d[0]) * 5) * o, 54.4, (d[1] + (W2 - d[1]) * 5) * o], [d[0] * o, 54.4, d[1] * o], h); } }); }
    k.block('slate', [-1, 55.6, 0], [8, .5, 4]);
  });

  // --- North conference block with its oval hall, and the low west terrace.
  const pod = outward([[-13, -65.6], [35.1, -50.9], [34.3, -48.4], [49.5, -43.4], [20, -22.2], [14, -20.5], [4, -23], [-1, -25.5]]); k.prism('slab', pod, 0, 11.6, { top: false }); k.band('frame', pod, 11.6, 12.3, .3, { lid: true, under: true, solid: true });
  if (near) for (const [a, c] of [[pod.find((p) => p[0] === -13), pod.find((p) => p[0] === 35.1)]]) k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => { const L = len(a, c); for (let n = 0; n < 3; n++) for (let i = 0; i < 12; i++) k.quad(i % 3 ? 'glass' : 'lit', [1 + i * (L - 2) / 12 + .3, 1.4 + n * 3.4, -.3], [1 + (i + 1) * (L - 2) / 12 - .3, 1.4 + n * 3.4, -.3], [1 + (i + 1) * (L - 2) / 12 - .3, 3.8 + n * 3.4, -.3], [1 + i * (L - 2) / 12 + .3, 3.8 + n * 3.4, -.3], [0, 0, -1]); });
  k.within({ x: 14, z: -41.5, r: .12 }, () => { const n = near ? 28 : 12, e = (a, b) => outward(Array.from({ length: n }, (_, i) => [a * Math.cos(i / n * 2 * Math.PI), b * Math.sin(i / n * 2 * Math.PI)])); k.walls('slab', e(17.4, 12.6), 12.3, 14.4); k.flat('roof', e(17.4, 12.6), 14.4, true, [e(14, 9.4).reverse()]); k.flat('slate', e(14, 9.4), 13.7); k.walls('frame', e(14, 9.4), 13.7, 14.4, null, { keep: true }); });
  k.prism('slab', outward([[-51, 11.8], [-52.7, 9.8], [-43.2, 6.3], [-35.3, -17.5], [-41.5, -19.7], [-35.6, -38.5], [-33, -30], [-26, -8], [-34, 6]]), 0, 2.6, { cap: 'roof' });

  // --- Entrance canopy in the south curve, and the row of plain flagpoles before it.
  { const i0 = start[3], C = at(3.2); for (let i = i0; i < i0 + runs[3].length - 1; i++) { const m = mix(O[i], O[i + 1], .5); if (m[0] < -22 || m[0] > 12 || len(O[i], O[i + 1]) > 12) continue; const j = i + 1; strip('frame', C, C, 4.5, 5, i, j); deck('frame', C, S, 5, i, j, UP); deck('soffit', C, S, 4.5, i, j, DOWN); if (near) k.lathe('frame', mix(C[i], O[i], .25)[0], mix(C[i], O[i], .25)[1], [[.13, 0], [.13, 4.5]], 8); } }
  if (near) for (let i = 0; i < 16; i++) { const t = i / 15, x = -88 + t * 52, z = 61.5 - t * 15.2; k.lathe('frame', x, z, [[.09, 0], [.06, 9], [0, 9.1]], 5); }
  return k.finish();
}

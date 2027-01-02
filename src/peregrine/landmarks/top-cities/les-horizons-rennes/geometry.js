// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, offset, circle } from './les-horizons-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Outline of the two joined lobes at roof level, traced clockwise from the northern tip.
const LINE = [[-10.5, -32.8], [-7, -32.6], [-4, -31.2], [-1.5, -29.4], [.7, -27.5], [2.7, -25.8], [4.3, -23.9], [5.7, -21.8], [6.5, -19.5], [7, -17], [6.8, -14.4], [6.2, -11.6], [5, -8.6], [3.8, -6], [3.2, -3], [3.6, -.6], [5.5, .6], [9, 2.2], [11.8, 3.7], [14.4, 5.2], [16.3, 7.2], [17.7, 9.6], [18.7, 12], [19.2, 14.7], [19.4, 17], [19.3, 19.5], [18.9, 22], [18, 24.7], [16.8, 27.6], [15, 30.4], [12.4, 32.2], [9.3, 32.2], [6.1, 30.6], [3.5, 29.2], [1.4, 27.5], [0, 25.4], [-1.2, 23.2], [-2.1, 21], [-2.8, 19], [-3.2, 17], [-3.3, 14.8], [-3.3, 12.3], [-3.2, 9], [-2.7, 5.6], [-2, 2.6], [-2.7, .2], [-4.6, -1.5], [-7, -2.8], [-9.6, -4.4], [-11.6, -6.2], [-13.2, -8.4], [-14.5, -10.4], [-15.4, -12.7], [-16.1, -15], [-16.7, -17], [-17.1, -19.5], [-17.1, -22], [-16.6, -25], [-15.4, -28.1], [-13.4, -31.2]];
const F = 2.62, Y0 = 4.4, N = 32, TOP = Y0 + N * F;
const resample = (P, n) => { const S = [0]; P.forEach((p, i) => { const c = P[(i + 1) % P.length]; S.push(S[i] + Math.hypot(c[0] - p[0], c[1] - p[1])); }); const T = S.at(-1); return Array.from({ length: n }, (_, j) => { const s = j * T / n; let i = 0; while (S[i + 1] < s) i++; const f = (s - S[i]) / (S[i + 1] - S[i]), a = P[i], b = P[(i + 1) % P.length]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }); };
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { frame: 'panel' } }), { near } = k, q = classic(k, { trim: 'panel' });
  const n = near ? 50 : 50, J = resample(outward(LINE), n), out = J.map((p, i) => { const a = J[(i + n - 1) % n], c = J[(i + 1) % n], d = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[1] - a[1]) / d, -(c[0] - a[0]) / d]; });
  // outward() winds the ring so that its outside lies on the left hand of each edge.
  const cx = J.reduce((s, p) => s + p[0], 0) / n; if (out[J.findIndex((p) => p[0] === Math.max(...J.map((v) => v[0])))][0] < 0) out.forEach((v) => { v[0] = -v[0]; v[1] = -v[1]; });
  const push = (i, d) => [J[i % n][0] + out[i % n][0] * d, J[i % n][1] + out[i % n][1] * d];
  const front = Array.from({ length: n }, (_, i) => { const a = push(i, 0), c = push(i + 1, 0), b = .45, m = [(a[0] + c[0]) / 2 + (out[i][0] + out[(i + 1) % n][0]) / 2 * b, (a[1] + c[1]) / 2 + (out[i][1] + out[(i + 1) % n][1]) / 2 * b]; return [a, m]; }).flat(), ring = near ? front : J, m = ring.length;
  // One dark recessed glass skin, wrapped by a scalloped white parapet on every floor.
  const skin = J.map((_, i) => push(i, -.75)); k.walls('glass', skin, 0, TOP, null, { keep: true });
  const fl = near ? N : N / 2, h = N * F / fl, solid = near ? 1.12 : 2.3;
  for (let f = 0; f <= fl; f++) {
    const y0 = Y0 + f * h - .5, y1 = y0 + (f === fl ? 1.5 : solid);
    k.walls('panel', ring, y0, y1, null, { keep: true });
    for (let i = 0; i < n; i++) { const s = near ? 2 : 1, a = ring[i * s], c = ring[(i * s + s) % m], p = skin[i], r = skin[(i + 1) % n], mid = near ? ring[i * 2 + 1] : null; for (const [y, d] of near ? [[y0, -1], [y1, 1]] : [[y1, 1]]) { if (f === fl && d > 0) continue; k.poly('panel', (mid ? [p, a, mid, c, r] : [p, a, c, r]).map(([x, z]) => [x, y, z]), [0, d, 0]); } }
  }
  // Vertical ribs between the bays, with the rounded window corners of the precast panels.
  for (let i = 0; i < n; i++) {
    if (!near && i % 2) continue; const w = near ? .34 : .7, a = push(i, .02), t = [-out[i][1], out[i][0]], L = (d, e) => [J[i][0] + out[i][0] * e + t[0] * d, J[i][1] + out[i][1] * e + t[1] * d];
    for (const [p, r] of [[L(-w, -.05), L(w, -.05)], [L(w, -.05), L(w, -.75)], [L(-w, -.75), L(-w, -.05)]]) { const nx = p === undefined ? 0 : (p[0] + r[0]) / 2 - L(0, -.4)[0], nz = (p[1] + r[1]) / 2 - L(0, -.4)[1]; k.quad('panel', [p[0], 0, p[1]], [r[0], 0, r[1]], [r[0], TOP, r[1]], [p[0], TOP, p[1]], [nx, 0, nz]); }
    if (near) for (let f = 0; f < N; f++) { const y0 = Y0 + f * F + .62, y1 = Y0 + (f + 1) * F - .5; for (const s of [-1, 1]) for (const [y, d] of [[y0, .5], [y1, -.5]]) { const A = L(s * w, -.12), B = L(s * (w + .5), -.12); k.poly('panel', [[A[0], y, A[1]], [B[0], y, B[1]], [A[0], y + d, A[1]]], [out[i][0], 0, out[i][1]]); } }
  }
  k.flat('roof', outward(J.map((_, i) => push(i, -.1))), TOP + .3); if (near) k.walls('panel', J.map((_, i) => push(i, -.35)).reverse(), TOP + .3, TOP + 1, null, { keep: true }); for (let i = 0; i < n; i++) { const a = push(i, 0), c = push(i + 1, 0), p = push(i, -.35), r = push(i + 1, -.35); k.poly('panel', [p, a, ...(near ? [ring[i * 2 + 1]] : []), c, r].map(([x, z]) => [x, TOP + 1, z]), [0, 1, 0]); }
  // Lift and plant drums on the two lobes, and the slab that shelters the entrance.
  for (const [x, z, a, b, y] of [[-5.6, -18, 4.6, 6.6, 92.4], [7.6, 16, 4.6, 6.4, 95.6]]) { const E = outward(circle(1, near ? 20 : 10).map(([u, v]) => [x + u * a - v * 1.1, z + v * b + u * .4])); k.walls('drum', E, TOP + .3, y, null, { keep: true }); k.band('drum', E, y - .5, y, .3, { lid: true, under: true }); k.flat('drum', E, y); if (near) k.band('frame', E, TOP + 1.6, TOP + 2.4, .12, { lid: true, under: true }); }
  k.block('panel', [7, TOP + .9, -1.2], [1.2, 1.2, 8], { r: -.32 }); k.block('panel', [-7.4, 3.6, 2.6], [8, .5, 8], { r: -.35, skip: '' }); for (const [x, z] of [[-11, .8], [-8.6, 6.8]]) k.block('panel', [x, 1.7, z], [.6, 3.4, .6], { skip: 'bt' });
  return k.finish();
}

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect } from './stade-de-la-beaujoire-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
// Plan and levels of the roof measured every ten degrees, clockwise from the east.
const OUT_R = [85.5, 85.5, 86.5, 89, 93, 96, 98, 98, 97, 96.5, 96.5, 98, 99, 99, 96, 92, 89, 86.5, 86, 86.5, 89, 92, 94.5, 97, 100, 100, 98.5, 97.5, 98, 98, 98, 97, 95, 92, 88.5, 86];
const IN_R = [42.5, 43, 44, 46, 51, 58, 70, 79.5, 80, 79, 79, 79.5, 79.5, 68.5, 58.5, 50.5, 46.5, 44.5, 42.5, 42.5, 43.5, 46, 50.5, 57, 68, 79.5, 80, 79, 79, 80, 80, 71, 59.5, 51.5, 46.5, 44];
const IN_Y = [24.2, 24.3, 24, 22.6, 20.9, 19.3, 17.6, 16, 15.2, 14.8, 15.4, 17.4, 20.9, 25.4, 29.4, 31.8, 33, 33.8, 34.2, 34.2, 34, 33.4, 32, 29.6, 25.6, 20.4, 17.2, 15.9, 15, 14.8, 15.4, 17, 19.2, 21, 22.4, 23.6];
const OUT_Y = [19.5, 19.4, 18.6, 17, 15, 13, 11.7, 11.4, 11.8, 12.2, 12.2, 12.6, 15.6, 20.4, 26, 30.4, 33.6, 36, 36.8, 36.6, 35.6, 33.8, 30.6, 25.6, 19.4, 14.2, 12.4, 12.2, 11.2, 10.9, 10.7, 11.4, 12.8, 15, 17.4, 19];
/** Smooth reading of a closed table. */
const read = (T, t) => { const n = T.length, f = ((t % 360) + 360) % 360 / 10, i = Math.floor(f), u = f - i, [a, b, c, d] = [-1, 0, 1, 2].map((k) => T[(i + k + n) % n]); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3); };
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { steel: 'dark' }, far: { fin: 'concrete', steel: 'glass', dark: 'glass', ground: 'concrete', line: 'grass', panel: 'concrete' } }), { near } = k, q = classic(k, { trim: 'concrete' });
  // The end roofs are set in from the long ones with a step at each joint: [angle, long side first or last, edge of the end roof].
  const ENDS = [[49, 130, [[49, 91], [53.4, 91.6], [61.6, 96.7], [74, 97.5], [90, 96], [115, 98], [122, 97], [130, 92.5]]], [242, 320, [[242, 92.5], [248, 97], [257, 97], [276, 95], [289, 96.7], [297, 98.4], [304, 98.6], [310, 95.5], [320, 88]]]];
  const edge = (t) => { for (const [a, b, P] of ENDS) if (t >= a && t <= b) { const j = Math.max(1, P.findIndex(([q]) => q >= t)), [p, u] = P[j - 1], [v, w] = P[j]; return mix(u, w, (t - p) / (v - p)); } return null; };
  const STEP = ENDS.flatMap(([a, b]) => [a, b]), grid = Array.from({ length: (near ? 72 : 36) + 1 }, (_, i) => (i * 360) / (near ? 72 : 36)).filter((t) => STEP.every((s) => Math.abs(s - t) > (near ? 1.5 : 3)));
  const T = [...grid.map((t) => [t, edge(t)]), ...STEP.flatMap((t, i) => (i % 2 ? [[t, edge(t)], [t, null]] : [[t, null], [t, edge(t)]]))].sort((a, b) => a[0] - b[0]), n = T.length - 1, p = (r, y, t) => [2 + r * Math.cos(t * DEG), y, r * Math.sin(t * DEG)], hint = (t, y, d) => [d * Math.cos(t * DEG), y, d * Math.sin(t * DEG)];
  // Pitch.
  k.within({ x: 2.4, z: 1, r: 3.6 * DEG }, () => {
    k.flat('ground', rect(94, 164), .1); k.flat('grass', rect(73, 112), .25);
    if (near) { const line = (x, z, w, d) => k.flat('line', rect(w, d, x, z), .31); for (const s of [-1, 1]) { line(s * 34, 0, .3, 105); line(0, s * 52.5, 68, .3); line(0, s * 36, 40.3, .3); for (const d of [-1, 1]) line(d * 20.15, s * 44.25, .3, 16.5); k.block('line', [s ? -3.66 : 0, 1.4, s * 53], [.15, 2.44, .15], { skip: 'b' }); k.block('line', [3.66, 1.4, s * 53], [.15, 2.44, .15], { skip: 'b' }); k.block('line', [0, 2.65, s * 53], [7.4, .15, .15], { skip: '' }); } line(0, 0, 68, .3); for (let i = 0; i < 20; i++) { const a = i * 18 * DEG, b = a + 18 * DEG, c = (r, v) => [r * Math.cos(v), .31, r * Math.sin(v)]; k.quad('line', c(9, a), c(9, b), c(9.3, b), c(9.3, a), [0, 1, 0]); } }
  });
  const S = T.map(([t, cut]) => { const R0 = read(OUT_R, t), R = cut ?? R0, r = read(IN_R, t), yi = read(IN_Y, t), yo = yi + (read(OUT_Y, t) - yi) * (R - r) / (R0 - r); return { t, R, r, yi, yo, a: Math.min(r - 3.5, 77), b: R0 - 8.5, end: cut !== null, top: yo - 4.6 }; });
  const blade = (t, Q) => k.within({ x: 2, r: t * DEG }, () => { const w = near ? .45 : .7; for (const s of [-1, 1]) k.poly('fin', Q.map(([a, h]) => [a, h, s * w]), [0, 0, s]); for (let j = 1; j < Q.length - 1; j++) { const [a, c] = [Q[j], Q[j + 1]]; k.quad('fin', [a[0], a[1], -w], [a[0], a[1], w], [c[0], c[1], w], [c[0], c[1], -w], [c[1] - a[1], a[0] - c[0], 0]); } });
  // Behind the lower end roofs they stand clear of it, tall concrete walls seen against the sky.
  for (const t of [61, 69, 77, 86, 95, 104, 113, 121, 250, 258, 266, 274, 282, 290, 298, 306]) { const R = edge(t), b = read(OUT_R, t) - 8.5, y = read(OUT_Y, t); blade(t, [[b + 1.9, 0], [R + 9, 0], [R + 11, y * .5], [R + 9.4, y + .8], [R + 2.6, y + 1.8], [b + 1.9, y - 2]]); }
  for (let i = 0; i < n; i++) {
    const A = S[i], B = S[i + 1], m = (A.t + B.t) / 2, strip = (mat, f, g, h) => { const [a0, y0] = f(A), [b0, z0] = f(B), [a1, y1] = g(A), [b1, z1] = g(B); k.quad(mat, p(a0, y0, A.t), p(b0, z0, B.t), p(b1, z1, B.t), p(a1, y1, A.t), h); };
    if (B.t - A.t < .001) { const [v, w] = A.R > B.R ? [A, B] : [B, A]; k.quad('white', p(w.R, w.yo - 1.9, A.t), p(v.R, v.yo - 1.9, A.t), p(v.R, v.yo, A.t), p(w.R, w.yo, A.t), hint(A.t + (A.R > B.R ? 90 : -90), 0, 1)); continue; }
    // Lower tier in green, a dark gallery, upper tier in yellow; broad steps stand for the rows.
    const mid = (s) => mix(s.a, s.b, .46), low = (s) => Math.min(8, s.top * .55), up = hint(m, 1.4, -1), inn = hint(m, .05, -1), out = hint(m, 0, 1), steps = near ? 4 : 2;
    strip('dark', (s) => [s.a, .1], (s) => [s.a + .01, 1.6], inn);
    for (let j = 0; j < steps; j++) { const L = (f) => (s) => [mix(s.a, mid(s), f), mix(1.6, low(s), f)], U = (f) => (s) => [mix(mid(s) + .8, s.b, f), mix(low(s) + 2.4, s.top, f)], f0 = j / steps, f1 = (j + .86) / steps, f2 = (j + 1) / steps; strip(j % 2 ? 'seatb' : 'seat', L(f0), L(f1), up); strip('concrete', L(f1), L(f2), up); strip('seatb', U(f0), U(f1), up); strip('concrete', U(f1), U(f2), up); }
    strip('dark', (s) => [mid(s), low(s)], (s) => [mid(s) + .01, low(s) + 2.4], inn); strip('concrete', (s) => [mid(s) + .01, low(s) + 2.4], (s) => [mid(s) + .8, low(s) + 2.4], [0, 1, 0]);
    // Roof: metal above, dark lattice below, green rim round the pitch and a white rim outside.
    const nn = (s) => { const d = s.R - s.r, g = (s.yo - s.yi) / d; return [-g * Math.cos(s.t * DEG), 1, -g * Math.sin(s.t * DEG)]; };
    k.smooth('roof', [p(A.r, A.yi, A.t), p(B.r, B.yi, B.t), p(B.R, B.yo, B.t), p(A.R, A.yo, A.t)], [nn(A), nn(B), nn(B), nn(A)]);
    strip('rim', (s) => [s.r, s.yi - 1.7], (s) => [s.r, s.yi], inn); strip(A.end && B.end ? 'fin' : 'white', (s) => [s.R, s.yo - 1.9], (s) => [s.R, s.yo], out);
    strip('steel', (s) => [s.r, s.yi - 1.7], (s) => [s.b + 2, mix(s.yi, s.yo, .85) - 2.6], [0, -1, 0]); strip('steel', (s) => [s.b + 2, mix(s.yi, s.yo, .85) - 2.6], (s) => [s.R, s.yo - 1.9], [0, -1, 0]);
    // Recessed back wall with a glazed storey, terrace behind the last row.
    strip('concrete', (s) => [s.b, s.top], (s) => [s.b + 2, s.top], [0, 1, 0]); strip('panel', (s) => [s.b + 2, 0], (s) => [s.b + 2, s.top], out); strip('glass', (s) => [s.b + (near ? 2.25 : 2.7), Math.min(3.4, s.top - 4)], (s) => [s.b + (near ? 2.25 : 2.7), Math.min(6.2, s.top - 1.2)], out);
    // Raking concrete blades carry the roof all the way round.
    // On the long sides they stop at the edge of the roof.
    if (!(A.end && B.end) && Math.round(A.t / 5) % 2 === 0) blade(A.t, [[A.b + 1.9, 0], [A.b + 4.6, 0], [A.b + 5, (A.yo - 1.9) * .45], [A.R + .35, A.yo - 1.9], [A.b + 1.9, A.yo - 1.9]]);
  }
  // Four floodlit gantries are part of the rim; the two entrance stairs of the west side stand clear of it.
  for (const [z, r] of [[-46, 24], [-19, 0], [1, 0], [33, -14]]) k.within({ x: -88 + Math.abs(z) * .09, z, r: r * DEG }, () => { k.block('white', [0, 2.6, 0], [10, 5.2, 11], { cap: 'white' }); k.block('glass', [-5.1, 1.7, 0], [.2, 2.6, 8], { skip: 'eb' }); });
  return k.finish();
}

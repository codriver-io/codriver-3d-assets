// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './aerogare-du-bourget-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the 233 m bar: X runs south-west along it, -Z faces the forecourt.
export const FRAME = { x: 0, z: 0, r: 120.25 * Math.PI / 180 };
const box = (x0, x1, f0, f1) => rect(x1 - x0, f0 - f1, (x0 + x1) / 2, -(f0 + f1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rail: 'frame', gold: 'olive', statue: 'concrete', stone: 'stucco', skylight: 'glass' } }), { near } = k;
  const X = 116.5, H = 12.2, CAN = 3.2, B0 = 3.9, B1 = 9.7, C0 = -9, C1 = 33;
  /** Upper storey of the front: louvred glazing in threes between concrete claustra, one opening per run. */
  function front(x0, x1, f, phase = 0) {
    const L = x1 - x0, unit = 20.4, n = Math.round(L / unit), w = L / n, open = [], a = [x0, -f], c = [x1, -f];
    for (let i = 0; i < n; i++) { open.push({ u: (i + .4) * w, w: w * .76, y0: B0, y1: B1, depth: .4, glass: 'glass' }); open.push({ u: (i + .9) * w, w: w * .17, y0: B0, y1: B1, depth: .7, glass: 'dark' }); }
    const low = []; for (let i = 0; i < n; i++) { low.push({ u: (i + .3) * w, w: 5.2, y0: .5, y1: 2.6, depth: .3, glass: 'dark' }); low.push({ u: (i + .72) * w, w: 1.6, y0: 0, y1: 2.5, depth: .3, glass: 'dark' }); }
    k.wall('stucco', a, c, CAN, H, open); k.wall('stucco', a, c, 0, CAN, near ? low : []);
    for (let i = 0; i < n; i++) {
      const g0 = x0 + (i + .02) * w, g1 = x0 + (i + .78) * w, h0 = x0 + (i + .815) * w, h1 = x0 + (i + .985) * w, z = -f + .28, bar = (m, xa, xb, ya, yb, zz = z) => k.quad(m, [xa, ya, zz], [xb, ya, zz], [xb, yb, zz], [xa, yb, zz], [0, 0, -1]);
      for (let j = 1; j < 3; j++) { const u = g0 + (g1 - g0) * j / 3; bar('frame', u - .22, u + .22, B0, B1, near ? z - .1 : -f - .11); }
      if (near) { for (let j = 0; j < 9; j++) if (j % 3) { const u = g0 + (g1 - g0) * j / 9; bar('frame', u - .07, u + .07, B0, B1); } for (let j = 1; j < 8; j++) { const y = B0 + (B1 - B0) * j / 8; bar('frame', g0, g1, y - .07, y + .07, z + .01); } }
      const cols = near ? 5 : 2, rows = near ? 8 : 3; for (let j = 0; j < cols; j++) { const u = h0 + (h1 - h0) * (j + .5) / cols, t = near ? .17 : .4; bar('concrete', u - t, u + t, B0, B1, near ? -f + .2 : -f - .11); } for (let j = 1; j < rows; j++) { const y = B0 + (B1 - B0) * j / rows; bar('concrete', h0, h1, y - .13, y + .13, near ? -f + .21 : -f - .12); }
    }
  }
  k.within(FRAME, () => {
    // The long bar: a gently crowned white roof over the glazed front, stepping down to the apron.
    const roofs = (x0, x1) => { k.quad('roof', [x0, H, -16], [x1, H, -16], [x1, 13.2, -3.5], [x0, 13.2, -3.5], [0, 1, 0]); k.quad('roof', [x0, 13.2, -3.5], [x1, 13.2, -3.5], [x1, H, 2], [x0, H, 2], [0, 1, 0]); };
    for (const [x0, x1] of [[-X, C0], [C1, X]]) {
      front(x0, x1, 16); roofs(x0, x1);
      if (near) k.block('stucco', [(x0 + x1) / 2, H + .12, -15.9], [x1 - x0, .5, .5], { skip: 'b' });
      k.quad('terrace', [x0, 10.9, 2], [x1, 10.9, 2], [x1, 10.4, 8.6], [x0, 10.4, 8.6], [0, 1, 0]); k.wall('stucco', [x1, 2], [x0, 2], 10.9, H);
      const strip = (z, y0, y1, a, c, pitch, h) => { const L = x1 - x0, n = Math.round(L / pitch); k.wall('stucco', [x1, z], [x0, z], y0, y1, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n * h, y0: a, y1: c, depth: .3, glass: 'dark', mull: near ? 2 : 0 }))); };
      strip(8.6, 7.2, 10.4, 8, 9.7, near ? 5 : 12, .8); k.quad('terrace', [x0, 7.2, 8.6], [x1, 7.2, 8.6], [x1, 7.2, 12], [x0, 7.2, 12], [0, 1, 0]); strip(12, 4, 7.2, 4.6, 6.6, near ? 5 : 12, .8);
      k.flat('concrete', box(x0, x1, 18.6, 16.02), CAN + .35); k.quad('concrete', [x0, CAN, -18.6], [x1, CAN, -18.6], [x1, CAN + .35, -18.6], [x0, CAN + .35, -18.6], [0, 0, -1]); if (near) k.flat('concrete', box(x0, x1, 18.6, 16.02), CAN, false);
    }
    for (const s of [-1, 1]) { // gable ends, following the stepped section
      const a = [s * X, -16], c = [s * X, 12], pts = [[16, H], [3.5, 13.2], [-2, H], [-2, 10.9], [-8.6, 10.4], [-8.6, 7.2], [-12, 7.2]], from = s > 0 ? a : c, to = s > 0 ? c : a, top = pts.map(([f, y]) => [s > 0 ? 16 - f : f + 12, y]);
      k.wall('stucco', from, to, -.6, H, [], { top: s > 0 ? top.reverse() : top });
      k.quad('concrete', [s * X, CAN, -18.6], [s * X, CAN, -16], [s * X, CAN + .35, -16], [s * X, CAN + .35, -18.6], [s, 0, 0]);
    }
    // Apron annexes: long flat roofs used as viewing terraces.
    const annex = (x0, x1, f1) => { const r = box(x0, x1, -12, f1); k.flat('terrace', r, 4.1); const n = Math.round((x1 - x0) / (near ? 6 : 14)); k.wall('stucco', [x1, -f1], [x0, -f1], -.6, 4.5, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * (x1 - x0) / n, w: (x1 - x0) / n * .76, y0: .3, y1: 2.9, depth: .3, glass: 'dark', mull: near ? 2 : 0 }))); k.wall('stucco', [x1, 12], [x1, -f1], -.6, 4.5); k.wall('stucco', [x0, -f1], [x0, 12], -.6, 4.5); if (near) { k.quad('rail', [x0, 5.4, -f1 - .1], [x1, 5.4, -f1 - .1], [x1, 5.52, -f1 - .1], [x0, 5.52, -f1 - .1], [0, 0, 1]); for (let x = x0 + 4; x < x1; x += 8) k.block('rail', [x, 4.8, -f1 - .15], [.1, 1.3, .1]); for (let x = x0 + 5; x < x1 - 3; x += 7) k.block('rail', [x, 4.4, 16], [3.4, .6, 1.6]); } };
    annex(-96, 0, -38); annex(36, X, -43); k.prism('stucco', box(91, 112, -20, -34), 4.1, 5.6, { cap: 'terrace' });
    // Central pavilion: two bowed glazed fronts either side of the stone pylon.
    const bow = (x) => 16.1 + 2.6 * (1 - ((x - 12) / 21) ** 2), n = near ? 12 : 6, arc = Array.from({ length: n + 1 }, (_, i) => { const x = C0 + (C1 - C0) * i / n; return [x, -bow(x)]; });
    const TOP = 12.9;
    for (let i = 0; i < n; i++) {
      const p = arc[i], q = arc[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), mid = (p[0] + q[0]) / 2, nx = (q[1] - p[1]) / L, nz = -(q[0] - p[0]) / L; if (Math.abs(mid - 12) < 2) continue;
      const face = (m, u0, u1, y0, y1, d = 0) => { const at = (u, y) => [p[0] + (q[0] - p[0]) * u + nx * d, y, p[1] + (q[1] - p[1]) * u + nz * d]; k.quad(m, at(u0, y0), at(u1, y0), at(u1, y1), at(u0, y1), [nx, 0, nz]); };
      const door = Math.abs(mid - 12) < 11; k.wall('stucco', p, q, 0, CAN, door ? [{ u: L / 2, w: L * .94, y0: .1, y1: 2.8, depth: .3, glass: 'dark', mull: near ? 3 : 0 }] : []);
      face('stucco', 0, 1, CAN, B0 - .2); face('glass', 0, 1, B0 - .2, B1 + .1); face('stucco', 0, 1, B1 + .1, TOP + .4);
      if (near) { for (let j = 1; j < 9; j++) { const y = B0 - .2 + 6 * j / 9; face('frame', 0, 1, y - .07, y + .07, .12); } face('frame', .47, .53, B0 - .2, B1 + .1, .13); } face('frame', 0, near ? .07 : .06, B0 - .2, B1 + .1, .14);
    }
    const out = arc.map(([x, z]) => [x, z - 2.4]); for (let i = 0; i < n; i++) { const p = arc[i], q = arc[i + 1], a = out[i], c = out[i + 1]; k.quad('concrete', [p[0], CAN + .35, p[1]], [q[0], CAN + .35, q[1]], [c[0], CAN + .35, c[1]], [a[0], CAN + .35, a[1]], [0, 1, 0]); k.quad('concrete', [a[0], CAN, a[1]], [c[0], CAN, c[1]], [c[0], CAN + .35, c[1]], [a[0], CAN + .35, a[1]], [0, 0, -1]); if (near) k.quad('concrete', [p[0], CAN, p[1]], [q[0], CAN, q[1]], [c[0], CAN, c[1]], [a[0], CAN, a[1]], [0, -1, 0]); }
    k.flat('terrace', [...arc, [C1, 5], [C0, 5]], TOP);
    k.wall('stucco', [C1, -16.1], [C1, 5], 10.4, TOP); k.wall('stucco', [C0, 5], [C0, -16.1], 10.4, TOP); k.wall('stucco', [C1, 5], [C0, 5], 10.6, TOP);
    const mid = box(C0, C1, -5, -12.5); k.flat('terrace', mid, 10.6); k.wall('stucco', [C1, 12.5], [C0, 12.5], 0, 10.6, Array.from({ length: near ? 9 : 4 }, (_, i) => ({ u: (i + .5) * 42 / (near ? 9 : 4), w: near ? 3.6 : 8, y0: 7.6, y1: 9.8, depth: .3, glass: 'dark', mull: near ? 2 : 0 }))); k.wall('stucco', [C1, 5], [C1, 12.5], 4, 10.6); k.wall('stucco', [C0, 12.5], [C0, 5], 4, 10.6);
    k.wall('stucco', [0, 12], [0, 12.5], 0, 4.5); // annex return
    // Glazed roof of the "hall of the eight columns", lit from above.
    const gx0 = 4, gx1 = 24; k.prism('concrete', box(gx0, gx1, 13, -8), TOP, 13.7, { top: false }); k.flat('skylight', box(gx0, gx1, 13, -8), 13.7);
    if (near) { for (let i = 0; i <= 8; i++) k.block('frame', [gx0 + (gx1 - gx0) * i / 8, 13.85, -2.5], [.35, .3, 21]); for (let i = 0; i <= 7; i++) k.block('frame', [14, 13.8, -13 + 21 * i / 7], [20, .22, .3]); } else for (let i = 0; i <= 4; i++) k.block('frame', [gx0 + 20 * i / 4, 13.85, -2.5], [.6, .3, 21]);
    k.lathe('skylight', 13.5, 12.6, [[6.2, 10.9], [5.6, 12.1], [3.4, 13], [0, 13.4]], near ? 20 : 8); k.lathe('stucco', 13.5, 12.6, [[6.4, 4], [6.4, 10.9], [6.2, 10.9]], near ? 20 : 8);
    // Stone pylon with its three stacked figures and flagpoles.
    const pyl = [[8.6, -17.4], [9, -21.2], [10.4, -22.5], [13.6, -22.5], [15, -21.2], [15.4, -17.4], [15.4, -13], [8.6, -13]];
    k.prism('stone', pyl, 0, 15.2, { cap: 'stone' }); k.prism('stone', box(6.6, 17.4, 19.6, 13), 0, 14.2, { cap: 'terrace' });
    if (near) k.within({ z: -22.5 }, () => { for (const y of [3.4, 7.8, 12.2]) { k.block('statue', [12, y, -.2], [1.5, 3.4, .4], { skip: 's' }); k.boss('statue', 12, y + 1.15, -.38, .5, .55, .55, .2); k.boss('statue', 12, y - .1, -.38, .85, 1, .5, .9); k.boss('statue', 12, y - 1.2, -.38, .65, .6, .4, .4); } for (const x of [11, 13]) k.block('statue', [x, 7.6, -.1], [.16, 14.6, .2], { skip: 's' }); });
    if (!near) for (const y of [3.4, 7.8, 12.2]) k.block('statue', [12, y, -22.8], [1.9, 3.4, .7], { skip: 's' });
    for (const x of [10, 12, 14]) k.lathe('rail', x, -16, [[.12, 15.2], [.06, 24], [0, 24.1]], near ? 5 : 3);
    // Apron side: rounded terraces stepping up to the faceted control cab.
    const U = (r, f0 = -12.5, x = 13) => { const m = near ? 12 : 6, F = 23; return [[x - r, -f0], ...Array.from({ length: m + 1 }, (_, i) => { const t = Math.PI - i / m * Math.PI; return [x + r * Math.cos(t), F + r * Math.sin(t)]; }), [x + r, -f0]].reverse(); };
    const tier = (r, y0, y1, a, c) => { const ring = U(r), S = k.walls('stucco', ring, y0, y1, (i, L) => (L > 1 ? [{ u: L / 2, w: L * .86, y0: a, y1: c, depth: .3, glass: 'dark', mull: near && L < 6 ? 1 : 0 }] : []), {}); k.flat('terrace', S, y1 - (near ? .5 : 0)); if (near) k.walls('stucco', [...S].reverse(), y1 - .5, y1, null, { keep: true }); if (near) { k.band('stone', S, y1 - .15, y1 + .05, .15); k.walls('rail', S, y1 + .95, y1 + 1.07, null, {}); } };
    tier(14, -.6, 4.4, .5, 3); tier(9.6, 3.9, 8, 4.9, 6.9); tier(6.4, 7.5, 12, 8.5, 10.6);
    const seg = near ? 12 : 8, o = { from: Math.PI / seg, crisp: true, facet: true }, cab = (m, p) => k.lathe(m, 13, 23.4, p, seg, o);
    cab('olive', [[4.1, 11.5], [4.3, 13]]); cab('dark', [[4.3, 13], [4.45, 14.4]]); cab('olive', [[4.45, 14.4], [4.5, 15], [5.9, 15.1], [5.9, 15.35], [3.9, 15.4]]); cab('dark', [[3.9, 15.4], [4.7, 18.6]]); cab('gold', [[4.7, 18.6], [5.1, 18.7], [5.1, 19.1], [0, 19.9]]);
    if (near) { for (let i = 0; i < seg; i++) { const t = Math.PI / seg + i / seg * Math.PI * 2, at = (r, y) => [13 + r * Math.cos(t), y, 23.4 + r * Math.sin(t)]; k.bar('olive', at(3.95, 15.4), at(4.75, 18.6), .28); k.bar('olive', at(4.32, 13), at(4.48, 14.4), .5, .2); k.bar('rail', at(5.8, 15.3), at(5.8, 16.4), .07); } cab('rail', [[5.8, 16.3], [5.8, 16.45]]); cab('rail', [[5.8, 15.85], [5.8, 15.93]]); }
    k.prism('olive', box(11, 15.6, -18.2, -20.4), 11.5, 20.2, { cap: 'gold' }); // stair head behind the cab
    // The museum halls behind the terminal share its outline on the map: plain sheds at their measured heights.
    const G0 = 116.7, G1 = 142, G2 = 236, G3 = 341, FB = -3, FF = 46.5;
    k.flat('terrace', box(G0, G1, 28.9, 2), 3.5); k.wall('stucco', [G0, -28.9], [G1, -28.9], 0, 3.5, [{ u: 12.6, w: 21, y0: .4, y1: 2.8, depth: .3, glass: 'dark', mull: near ? 6 : 0 }]); k.wall('stucco', [G0, -2], [G0, -28.9], 0, 3.5); k.wall('stucco', [G1, -2], [G0, -2], 0, 3.5);
    const mf = (FB + FF) / 2, hall = FF - FB, long = (a, c, y1) => { const L = Math.abs(c[0] - a[0]), n = Math.round(L / (near ? 9 : 24)); return Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n * .8, y0: y1 - 4, y1: y1 - 1, depth: .3, glass: 'dark', mull: near ? 2 : 0 })); };
    for (const [a, c] of [[[G1, -FF], [G2, -FF]], [[G2, -FB], [G1, -FB]]]) k.wall('concrete', a, c, 0, 15.8, long(a, c, 14.6));
    for (const [a, c] of [[[G1, -FB], [G1, -FF]], [[G2, -FF], [G2, -FB]]]) k.wall('concrete', a, c, 0, 15.8, [], { top: [[hall, 15.8], [hall / 2, 16.7], [0, 15.8]] });
    k.quad('terrace', [G1, 15.8, -FF], [G2, 15.8, -FF], [G2, 16.7, -mf], [G1, 16.7, -mf], [0, 1, 0]); k.quad('terrace', [G1, 16.7, -mf], [G2, 16.7, -mf], [G2, 15.8, -FB], [G1, 15.8, -FB], [0, 1, 0]);
    const rows = near ? 14 : 5, slope = (f) => 15.8 + .9 * (1 - Math.abs(f - mf) / (hall / 2)); // rows of roof lights
    for (let i = 0; i < rows; i++) for (const s of [-1, 1]) { const x = G1 + (i + .5) * (G2 - G1) / rows, w = near ? 1.1 : 3, f0 = mf + s * 3, f1 = mf + s * 20, up = near ? .15 : .55; k.quad('roof', [x - w, slope(f1) + up, -f1], [x + w, slope(f1) + up, -f1], [x + w, slope(f0) + up, -f0], [x - w, slope(f0) + up, -f0], [0, 1, 0]); }
    const vault = [[G2, 14.5], [244, 12.6], [249, 10.4], [256, 13], [265, 14.7], [273, 12.6], [281, 9.8], [297, 8.8], [304, 11.3], [312, 13.7], [320, 14.7], [328, 12.7], [336, 9], [G3, 5.6]], L2 = G3 - G2;
    const W2 = (rev) => ({ top: rev ? vault.map(([x, y]) => [G3 - x, y]) : [...vault].reverse().map(([x, y]) => [x - G2, y]) }), low = (n) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L2 / n, w: L2 / n * .7, y0: 1, y1: 4.6, depth: .3, glass: 'dark', mull: near ? 2 : 0 }));
    k.wall('concrete', [G2, -FF], [G3, -FF], 0, 5.6, low(near ? 12 : 5), W2(false)); k.wall('concrete', [G3, -FB], [G2, -FB], 0, 5.6, low(near ? 12 : 5), W2(true)); k.wall('concrete', [G3, -FF], [G3, -FB], 0, 5.6);
    for (let i = 1; i < vault.length; i++) { const [p, y] = vault[i - 1], [q, w] = vault[i], up = Math.hypot(q - p, w - y); k.quad(i < 3 ? 'roof' : 'terrace', [p, y, -FF], [q, w, -FF], [q, w, -FB], [p, y, -FB], [-(w - y) / up, (q - p) / up, 0]); }
  });
  return k.finish();
}

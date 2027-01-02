// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the middle of the stadium across, the net line lies near z = 7. -Z is the side where the roof is parked.
// y = 0 is the ground outside; the clay, two metres lower in life, is kept just above it so the map cannot cover it.
export const HALF = 53, NORTH = -50, SOUTH = 57, RIM = 24.3, ROOF = [-52, -14];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { board: 'green' }, far: { line: 'white', board: 'green', shade: 'glass', post: 'white', floor: 'concrete' } }), { near } = k, c = near ? 6 : 3;
  const arc = (x, z, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [x + r * Math.cos(t), z + r * Math.sin(t)]; }), H = Math.PI / 2;
  /** Rounded rectangle, and a horseshoe open to the south: same walk for every size, so rings pair up. */
  const bowl = (hx, z0, z1, r) => [...arc(hx - r, z1 - r, r, H, 0, c), ...arc(hx - r, z0 + r, r, 0, -H, c), ...arc(-hx + r, z0 + r, r, -H, -2 * H, c), ...arc(-hx + r, z1 - r, r, 2 * H, H, c)];
  const shoe = (hx, z0, r) => [[hx, 46], ...arc(hx - r, z0 + r, r, 0, -H, c), ...arc(-hx + r, z0 + r, r, -H, -2 * H, c), [-hx, 46]];
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const strip = (mat, A, ya, B, yb, hint, closed) => { for (let i = 0; i < A.length - (closed ? 0 : 1); i++) { const j = (i + 1) % A.length, m = mix(A[i], A[j], .5), h = hint || [-m[0], 0, 5 - m[1]]; k.quad(mat, [A[i][0], ya, A[i][1]], [A[j][0], ya, A[j][1]], [B[j][0], yb, B[j][1]], [B[i][0], yb, B[i][1]], h); } };
  /** Rows of seats rising from ring A to ring B; one slope far away. */
  const seats = (mat, A, B, y0, y1, n, closed) => { if (!near) { strip(mat, A, y0, B, y1, [0, 1, 0], closed); return; } for (let s = 0; s < n; s++) { const p = A.map((q, i) => mix(q, B[i], s / n)), q = A.map((r, i) => mix(r, B[i], (s + 1) / n)), a = y0 + (y1 - y0) * s / n, b = y0 + (y1 - y0) * (s + 1) / n; strip(mat, p, a, p, b, null, closed); strip(mat, p, b, q, b, [0, 1, 0], closed); } };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Clay court with its lines, net and dark green surround boards.
    const court = bowl(11, -15, 29, .5), low = bowl(33, -32, 45.9, 18); k.flat('clay', court, .12);
    if (near) { const L = (x, z, w, d) => k.flat('line', rect(w, d, x, z), .33); for (const s of [-1, 1]) { L(s * 5.49, 7, .14, 23.8); L(s * 4.12, 7, .12, 23.8); L(0, 7 + s * 11.9, 11, .16); L(0, 7 + s * 6.4, 8.2, .12); } L(0, 7, .12, 12.8); k.block('green', [0, .75, 7], [12.8, 1, .06]); k.block('line', [0, 1.28, 7], [12.8, .1, .1], { skip: '' }); for (const z of [-3.5, 17.5]) k.block('white', [-9.6, 1, z], [1.2, 1.8, 1.4]); }
    strip('board', court, .12, court, 1.2, null, true);
    // Lower bowl all round, its cross aisle, and the glazed lodges behind it.
    seats('seat', court, low, 1.2, 6.5, 14, true); const lodge = shoe(38, -37, 16), brow = shoe(36, -35, 14), back = shoe(49.4, -48, 4);
    k.flat('floor', [...lodge].reverse(), 6.5, true, [low]); strip('glass', lodge, 6.5, lodge, 12.2, null); if (near) { const m = lodge.map((p, i) => mix(p, brow[i], .35)); strip('white', m, 9, m, 9.7, null); strip('white', m, 9.7, lodge, 9.7, [0, 1, 0]); strip('white', m, 9, lodge, 9, [0, -1, 0]); }
    // Upper tier on three sides, over a white parapet.
    strip('white', brow, 12.2, lodge, 12.2, [0, -1, 0]); strip('white', brow, 12.2, brow, 14.6, null); seats('grey', brow, back, 14, 22.6, 15); strip('concrete', back, 22.6, back, RIM, null);
    k.flat('white', [[HALF, 46], [HALF, NORTH], [-HALF, NORTH], [-HALF, 46], ...[...back].reverse()], RIM);
    if (near) { // stairs between the blocks of seats, and dark doorways half way up
      const stair = (p, q, y0, y1, w) => { const d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), n = [-d[1] / l * w / 2, d[0] / l * w / 2]; k.quad('floor', [p[0] + n[0], y0 + .72, p[1] + n[1]], [p[0] - n[0], y0 + .72, p[1] - n[1]], [q[0] - n[0], y1 + .2, q[1] - n[1]], [q[0] + n[0], y1 + .2, q[1] + n[1]], [0, 1, 0]); };
      for (const s of [-1, 1]) { for (const z of [-10, -2, 6, 14, 22]) stair([s * 11, z], [s * 33, z], 1.2, 6.5, 1.1); for (const z of [-10, 0, 10, 20, 30, 40]) stair([s * 36, z], [s * 49.4, z], 14, 22.6, 1.1); for (const x of [4, 11]) { stair([s * x * .8, 29], [s * x, 45.9], 1.2, 6.5, 1.1); stair([s * x * .8, -15], [s * x, -32], 1.2, 6.5, 1.1); stair([s * x, -35], [s * x, -48], 14, 22.6, 1.1); } for (const z of [-6, 7, 20]) { k.block('door', [s * 24.4, 4.3, z], [2.6, 1.3, 2], { skip: 'b' }); k.block('door', [s * 40.4, 16.9, z], [2.4, 1.6, 2], { skip: 'b' }); } }
    }
    // South stand: a dark glazed front towards the court, terraces on its roof.
    k.wall('glass', [-HALF + 3.6, 46], [HALF - 3.6, 46], 6.5, 23.2, []); k.wall('white', [-HALF, 46], [HALF, 46], 23.2, RIM + .9, []);
    if (near) for (const y of [10.4, 14.6, 18.8]) k.block('white', [0, y, 45.7], [2 * HALF - 8, .7, .6], { skip: 's' }); if (near) for (const x of [-26, 26]) k.block('shade', [x, 20.9, 45.5], [13, 3.4, .8], { skip: 's' });
    k.flat('floor', rect(2 * HALF, SOUTH - 46, 0, (SOUTH + 46) / 2), RIM); k.wall('white', [HALF, 46.5], [-HALF, 46.5], RIM, RIM + .9, []); k.quad('white', [-HALF, RIM + .9, 46], [HALF, RIM + .9, 46], [HALF, RIM + .9, 46.5], [-HALF, RIM + .9, 46.5], [0, 1, 0]);
    for (const x of [-46, -14, 9, 44]) k.block('concrete', [x, RIM + 1.1, 52.4], [Math.abs(x) > 40 ? 8 : 5, 2.2, 5]);
    // Outer fronts: white frames filled with open screens, over a glazed ground floor.
    k.within({ z: (NORTH + SOUTH) / 2 }, () => k.sides(2 * HALF, SOUTH - NORTH, (s, L) => {
      const n = 15, e = 2, rows = [[.4, 4.6], [6, 11.2], [12.2, 17.4], [18.4, 23]], w = (L - 2 * e) / n - .7;
      k.facade('white', L, 0, RIM, near ? n : 5, near ? rows.map(([y0, y1], i) => ({ w, y0, y1, depth: .6, glass: i ? 'shade' : 'glass' })) : rows.map(([y0, y1], i) => ({ w: (L - 4) / 5 - .8, y0, y1, glass: i ? 'shade' : 'glass' })), { edge: e });
      if (near) for (let i = 0; i < n; i++) for (const [y0, y1] of rows.slice(1)) { if ((i * 5 + y0) % 4 < 1) continue; const x = -L / 2 + e + (i + .5) * (L - 2 * e) / n, t = .16, h = y1 - y0; for (const [a, b] of [[-1, 0], [0, 1]]) for (const g of [1, -1]) { const p = x + a * w / 2, q = x + b * w / 2, u = g > 0 ? y0 : y1, v = g > 0 ? y1 : y0, z = g > 0 ? .1 : .32; k.quad('white', [p, u - t * g, z], [p, u + t * g * (u === y0 ? 3 : -3) * (g > 0 ? 1 : -1), z], [q, v + t * g, z], [q, v - t * 3 * g, z], [0, 0, -1]); } k.quad('white', [x - .12, y0, .5], [x + .12, y0, .5], [x + .12, y0 + h, .5], [x - .12, y0 + h, .5], [0, 0, -1]); }
      if (near) k.course('white', 0, L + .8, RIM - .5, RIM - .02, .4);
    }));
    // The folding roof, parked: eleven winged beams side by side on posts along both rims.
    const [z0, z1] = ROOF, n = near ? 11 : 1, W = HALF + 1, d = (z1 - z0) / n, yb = 26.6, yt = near ? 29.2 : 29.7;
    k.quad('soffit', [-W + 5, yb, z0 + 3], [W - 5, yb, z0 + 3], [W - 5, yb, z1 - 2], [-W + 5, yb, z1 - 2], [0, -1, 0]);
    const o = [[-W, z0], [W, z0], [W, z1], [-W, z1]], i = [[-W + 5, z0 + 3], [W - 5, z0 + 3], [W - 5, z1 - 2], [-W + 5, z1 - 2]]; for (let s = 0; s < 4; s++) { const t = (s + 1) % 4; k.quad('soffit', [o[s][0], 28.7, o[s][1]], [o[t][0], 28.7, o[t][1]], [i[t][0], yb, i[t][1]], [i[s][0], yb, i[s][1]], [0, -1, 0]); const m = mix(o[s], o[t], .5); k.quad('white', [o[s][0], 28.7, o[s][1]], [o[t][0], 28.7, o[t][1]], [o[t][0], yt, o[t][1]], [o[s][0], yt, o[s][1]], [m[0], 0, m[1] + 33]); }
    if (near) for (let j = 0; j < n; j++) { const a = z0 + j * d, P = [[a, yt], [a + .25, yt], [a + d * .3, yt + .55], [a + d * .7, yt + .55], [a + d - .25, yt], [a + d, yt]]; for (let q = 0; q < 5; q++) k.quad(q === 2 ? 'fabric' : 'white', [-W, P[q][1], P[q][0]], [W, P[q][1], P[q][0]], [W, P[q + 1][1], P[q + 1][0]], [-W, P[q + 1][1], P[q + 1][0]], [0, 1, q < 2 ? -.4 : q > 2 ? .4 : 0]); for (const s of [-1, 1]) k.poly('white', P.slice(1, 5).map(([z, y]) => [s * W, y, z]), [s, 0, 0]); } else k.quad('white', [-W, yt, z0], [W, yt, z0], [W, yt, z1], [-W, yt, z1], [0, 1, 0]);
    for (const s of [-1, 1]) { k.block('post', [s * 51.4, RIM + .45, 1], [1, .9, 100], { skip: 'b' }); for (let j = 0; j < (near ? 6 : 3); j++) { const z = -48 + j * (near ? 6.4 : 15); k.limb('post', [s * 51.2, RIM + .8, z], [s * 47.5, yb + .3, z + 1.2], .42, .42, near ? 8 : 4); if (near) k.limb('post', [s * 51.2, RIM + .8, z], [s * 47.5, yb + .3, z - 2], .3, .3, 6); } }
    for (let j = 0; j < (near ? 8 : 4); j++) { const x = -42 + j * 84 / (near ? 7 : 3); k.limb('post', [x, RIM - .1, -49.2], [x, yb + .1, -47.4], .4, .4, near ? 8 : 4); }
    // Outside stairs and the glazed lift tower at one corner.
    if (near) k.within({ x: -HALF, z: -38, r: -H }, () => { k.block('glass', [9, 11, -3], [4.4, 22, 4.4]); k.block('white', [9, 22.15, -3], [4.8, .3, 4.8], { skip: '' }); for (let f = 0; f < 4; f++) { const y = f * 5.4, a = f % 2 ? 5 : -7, b = f % 2 ? -7 : 5, z = -2.2 - (f % 2) * 2.4; k.quad('white', [a, y + .1, z - 1.1], [b, y + 5.4, z - 1.1], [b, y + 5.4, z + 1.1], [a, y + .1, z + 1.1], [0, 1, 0]); k.quad('white', [a, y - .3, z - 1.1], [b, y + 5, z - 1.1], [b, y + 5, z + 1.1], [a, y - .3, z + 1.1], [0, -1, 0]); for (const e of [-1.1, 1.1]) k.quad('white', [a, y - .3, z + e], [b, y + 5, z + e], [b, y + 6.4, z + e], [a, y + 1.1, z + e], [0, 0, e]); k.block('white', [b + Math.sign(b) * 1.3, y + 5.2, -3.4], [2.6, .4, 4.8], { skip: '' }); } for (const x of [-9, 6.6]) for (const z of [-1.4, -5.4]) k.block('post', [x, 10.6, z], [.35, 21.2, .35], { skip: 'bt' }); });
  });
  return k.finish();
}

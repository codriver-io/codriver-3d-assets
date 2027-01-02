// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic } from './cathedrale-de-la-resurrection-evry-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', joint: 'brick' } }), { near } = k, q = classic(k, { wall: 'brick', trim: 'brick' });
  // The cylinder is cut by a plane falling towards +Z (south-east); -Z is the high side with the bell frame.
  k.within({ x: 17.4, z: 28.2, r: -39 * DEG }, () => {
    const R = 19.2, r = 15.2, n = near ? 64 : 32, top = (z) => 25.5 - .39 * z, deck = (z) => top(z) - 1.3, plate = (z) => 20 - .4 * z;
    const at = (rad, i) => { const t = (i / n) * Math.PI * 2 - Math.PI / 2; return [rad * Math.cos(t), rad * Math.sin(t)]; }, turn = (i) => { let d = ((i + .5) / n) * 360; if (d > 180) d -= 360; return d; };
    // Brick wall in facets; -Z is 0 degrees, positive towards +X, where the photographs show five rows of slits.
    const ROWS = [[4.6, 18, 66], [7.8, 18, 74], [11, 34, 78], [14.2, 34, 78], [18, 40, 62]];
    for (let i = 0; i < n; i++) {
      const a = at(R, i), b = at(R, i + 1), L = q.span(a, b), d = turn(i), A = Math.abs(d), ya = top(a[1]), yb = top(b[1]), list = [];
      if (d > 0) for (const [y, from, to] of ROWS) if (d > from && d < to) list.push({ u: L / 2, w: near ? .75 : 1.5, y0: y, y1: y + 1.7, depth: .35, keepDepth: false });
      if (d < 0) for (const y of [7.8, 11, 14.2, 18]) if (A > 20 && A < 44) list.push({ u: L / 2, w: near ? .75 : 1.5, y0: y, y1: y + 1.7, depth: .35 });
      if (d > 118 || d < -118) for (const y of [4.6, 7.8]) if (y + 3.5 < Math.min(ya, yb) && i % 2 === 0) list.push({ u: L / 2, w: near ? .75 : 1.5, y0: y, y1: y + 1.7, depth: .35 });
      const loggia = d > 10 && d < 30; if (loggia) for (const y of [13, 16.6, 20.2]) list.push({ u: L / 2, w: L - .06, y0: y, y1: y + 1.75, depth: 1.2, glass: 'void', side: 'joint' });
      k.wall('brick', a, b, 0, 0, list, { top: [[L, yb], [0, ya]] });
      if (near) q.along(a, b, () => { for (let y = 2.4; y < Math.min(ya, yb) - 4.6; y += 1.6) { if (list.some((o) => y + .3 > o.y0 && y < o.y1) || (A < 17 && y < 7)) continue; k.quad('joint', [0, y, -.1], [L, y, -.1], [L, y + .3, -.1], [0, y + .3, -.1], [0, 0, -1]); } });
      // Pale sloping groove below the parapet on both flanks.
      if (A > 14 && A < 128) { const w = 1.5 * Math.min(1, (128 - A) / 40, (A - 6) / 14), o = near ? .12 : .5, e = (p) => [p[0] * (1 + o / R), p[1] * (1 + o / R)], c = e(a), f = e(b); k.quad('concrete', [c[0], ya - 3.9 - w / 2, c[1]], [f[0], yb - 3.9 - w / 2, f[1]], [f[0], yb - 3.9 + w / 2, f[1]], [c[0], ya - 3.9 + w / 2, c[1]], [a[0] + b[0], 0, a[1] + b[1]]); }
      // Parapet, planted terrace and the wall down to the inner roof.
      const e = at(R - .5, i), f = at(R - .5, i + 1), g = at(r, i), h = at(r, i + 1), p = (s, y) => [s[0], y, s[1]], inward = [-a[0] - b[0], 0, -a[1] - b[1]];
      k.quad('concrete', p(a, ya), p(b, yb), p(f, top(f[1])), p(e, top(e[1])), [0, 1, 0]); k.quad('brick', p(e, deck(e[1])), p(f, deck(f[1])), p(f, top(f[1])), p(e, top(e[1])), inward);
      k.quad('concrete', p(e, deck(e[1])), p(f, deck(f[1])), p(h, deck(h[1])), p(g, deck(g[1])), [0, 1, 0]); k.quad('brick', p(g, plate(g[1]) - .3), p(h, plate(h[1]) - .3), p(h, deck(h[1])), p(g, deck(g[1])), inward);
    }
    // Inner roof: a metal triangle pointing down the slope between two glazed segments, a flat head behind its base.
    const V = [[13.35, -7.3], [-13.35, -7.3], [0, 15.2]], seg = (a, b) => { const A = Math.atan2(a[1], a[0]); let B = Math.atan2(b[1], b[0]); while (B <= A) B += Math.PI * 2; const m = near ? 14 : 7; return Array.from({ length: m + 1 }, (_, i) => { const t = A + (B - A) * i / m; return [r * Math.cos(t), r * Math.sin(t)]; }); }, lay = (mat, pts, up = 0) => k.poly(mat, pts.map(([x, z]) => [x, plate(z) + up, z]), [0, 1, .4]);
    lay('zinc', V, .35); lay('glass', seg(V[0], V[2])); lay('glass', seg(V[2], V[1])); k.poly('concrete', seg(V[1], V[0]).map(([x, z]) => [x, plate(-7.3), z]), [0, 1, 0]);
    if (near) { for (const [a, b] of [[V[0], V[2]], [V[2], V[1]]]) for (let i = 1; i < 12; i++) { const c = [a[0] + (b[0] - a[0]) * i / 12, a[1] + (b[1] - a[1]) * i / 12], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(...m), v = [m[0] / l, m[1] / l], bq = c[0] * v[0] + c[1] * v[1], s = -bq + Math.sqrt(bq * bq - c[0] ** 2 - c[1] ** 2 + r * r) - .2; if (s > .6) q.beam('trimwhite', [c[0], plate(c[1]) + .2, c[1]], [c[0] + v[0] * s, plate(c[1] + v[1] * s) + .2, c[1] + v[1] * s], .2, .2); } for (let i = 1; i < 9; i++) { const z = -7.3 + i * 2.5, x = 13.35 * (15.2 - z) / 22.5; k.quad('joint', [-x + .4, plate(z) + .47, z], [x - .4, plate(z) + .47, z], [x - .4, plate(z + .18) + .47, z + .18], [-x + .4, plate(z + .18) + .47, z + .18], [0, 1, .4]); } }
    // Ring of lime trees on the terrace.
    for (let i = 0; i < 24; i++) { const t = ((i + .5) / 24) * Math.PI * 2, x = 17 * Math.cos(t), z = 17 * Math.sin(t), y = deck(z), s = 1 + .1 * Math.sin(i * 2.3); if (near) k.block('bark', [x, y + .6, z], [.22, 1.3, .22], { skip: 'bt' }); k.lathe('leaf', x, z, near ? [[.3, y + .9], [1.25 * s, y + 1.7], [1.45 * s, y + 2.6], [.95 * s, y + 3.6], [0, y + 4.1]] : [[.2, y + .3], [1.4 * s, y + 2.2], [0, y + 4.1]], near ? 7 : 4); }

    // Shaft under the bell frame, tapering to a point above the great arch.
    { const S = [[3.2, -18.4], [3.2, -21.6], [-3.2, -21.6], [-3.2, -18.4]], y0 = 10.6, y1 = 26.4; k.wall('brick', S[2], S[1], y0, y1); k.wall('brick', S[1], S[0], y0, y1, [13, 16.6, 20.2].map((y) => ({ u: 1.7, w: .9, y0: y, y1: y + 1.5 }))); k.wall('brick', S[3], S[2], y0, y1, [13, 16.6, 20.2].map((y) => ({ u: 1.5, w: .9, y0: y, y1: y + 1.5 }))); k.flat('concrete', [S[2], S[1], S[0], S[3]], y1);
      const tip = [0, 8, -19]; for (const [a, b, h] of [[S[2], S[1], [0, -.6, -1]], [S[1], S[0], [1, -.8, 0]], [S[3], S[2], [-1, -.8, 0]]]) k.poly('brick', [[a[0], y0, a[1]], [b[0], y0, b[1]], tip], h); if (near) for (let y = 11.8; y < 26; y += 1.6) k.quad('joint', [-3.2, y, -21.7], [3.2, y, -21.7], [3.2, y + .25, -21.7], [-3.2, y + .25, -21.7], [0, 0, -1]); }
    // Round notch behind the bells, black steel frame, bells and cross.
    k.poly('void', Array.from({ length: near ? 20 : 10 }, (_, i, a) => { const t = (i / (near ? 20 : 10)) * Math.PI * 2; return [3.6 * Math.cos(t), 27.6 + 3.6 * Math.sin(t), -19.42]; }), [0, 0, -1]);
    const X = 1.9, F = -22.4, B = -19.3, bar = (a, b, w = .28) => q.beam('steel', a, b, w, w); for (const x of [-X, X]) for (const z of [F, B]) k.block('steel', [x, 30.6, z], [.32, 8.6, .32]); for (const y of near ? [27.6, 29.4, 31.2, 33, 34.8] : [28, 31.4, 34.8]) { for (const z of [F, B]) bar([-X, y, z], [X, y, z]); for (const x of [-X, X]) bar([x, y, F], [x, y, B]); }
    if (near) { bar([-X, 27.6, F], [X, 31.2, F], .18); bar([X, 31.2, F], [-X, 34.8, F], .18); for (const [x, y] of [[-.8, 28.2], [.8, 28.2], [0, 30]]) k.lathe('bronze', x, -20.9, [[.55, y], [.36, y + .5], [.3, y + .8], [0, y + .95]], 8); }
    k.block('steel', [0, 37, B], [.26, 6, .26]); k.block('steel', [0, 38.6, B], [1.7, .26, .26], { skip: '' });
    // Great half-round doorway with its glass fan, up a flight of steps.
    k.wall('brick', [-6, -19.6], [6, -19.6], 0, 7.4, [{ u: 6, w: 9, y0: .9, y1: 5.4, arch: 4.4, depth: 1.1, side: 'joint', keepDepth: true, steps: near ? 16 : 8 }], { top: [[12, 4], [10, 6.4], [6, 7.6], [2, 6.4], [0, 4]] });
    for (const s of [-1, 1]) k.quad('brick', [s * 6, 0, -19.6], [s * 6, 0, -18], [s * 6, 4, -18], [s * 6, 4, -19.6], [s, 0, 0]); { const T = [[-6, 4], [-4, 6.4], [0, 7.6], [4, 6.4], [6, 4]]; for (let i = 0; i < 4; i++) k.quad('brick', [T[i][0], T[i][1], -19.6], [T[i + 1][0], T[i + 1][1], -19.6], [T[i + 1][0], T[i + 1][1], -18], [T[i][0], T[i][1], -18], [T[i][1] - T[i + 1][1], T[i + 1][0] - T[i][0], 0]); }
    for (const s of [-1, 1]) q.beam('concrete', [0, .9, -18.75], [s * 2.9, 3.9, -18.75], .5, .4); if (near) for (let i = 1; i < 8; i++) { const x = -4.4 + i * 1.1; k.quad('trimwhite', [x - .05, .9, -18.66], [x + .05, .9, -18.66], [x + .05, .9 + Math.sqrt(Math.max(.1, 19.4 - x * x)) * .96, -18.66], [x - .05, .9 + Math.sqrt(Math.max(.1, 19.4 - x * x)) * .96, -18.66], [0, 0, -1]); }
    k.within({ z: -19.6 }, () => q.steps(0, 0, 11, .9, 3, near ? 5 : 2, 'concrete', .3));
  });
  // Side porch on the town-hall square, with a low flight of steps either side.
  k.within({ x: -1.4, z: 31.5, r: -82 * DEG }, () => { k.block('brick', [0, 2, -2.6], [4.8, 4, 6]); k.quad(near ? 'void' : 'glass', [-1.5, 0, -5.75], [1.5, 0, -5.75], [1.5, 2.8, -5.75], [-1.5, 2.8, -5.75], [0, 0, -1]); });
  return k.finish();
}

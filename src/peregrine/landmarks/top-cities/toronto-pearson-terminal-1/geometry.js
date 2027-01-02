// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward } from './toronto-pearson-terminal-1-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** The hall is a slice of a ring: everything in it is set out by angle and by metres behind the curb-side eave. */
const [CX, CZ] = SPEC.centre, R0 = SPEC.front, A0 = 44.4, A1 = 139.2;
export const at = (a, r) => [CX + Math.cos(a * deg) * (R0 + r), CZ + Math.sin(a * deg) * (R0 + r)];
/** Section of the hall roof: [metres behind the eave, height], measured on the surface model. */
export const SECTION = [[0, 27.1], [4, 27.7], [10, 28.9], [16, 30.8], [22, 32.5], [28, 33.7], [34, 34.2], [40, 34.4], [46, 34.2], [52, 33.5], [58, 32.3], [64, 30.6], [70, 28.2], [76, 25.9], [82, 23.9]];
const B = 20.4;
/** Piers and concourse behind the hall; the outside is on the left hand. The last edge closes along the back of the hall. */
const BODY = [[186, 62], [189, 92], [173, 96], [145, 108], [126, 118], [102, 136], [73, 164], [67, 171], [66, 235], [63, 354], [59, 466], [59, 473], [75, 467], [97, 450], [130, 481], [139, 489], [154, 505], [114, 535], [71, 551], [40, 554], [3, 549], [-9, 545], [-57, 519], [-85, 515], [-78, 498], [-53, 476], [-18, 447], [-2, 462], [20, 472], [24, 256], [26, 169], [1, 140], [-31, 113], [-80, 87], [-131, 73], [-190, 71], [-203, 83], [-250, 128], [-300, 189], [-358, 243], [-399, 206], [-366, 163], [-298, 116], [-252, 73], [-218, 41], [-216, -16], [-219, -43], [-232, -57], [-205, -77], [-153, -21]];
const WING = [[-232, -57], [-331, -162], [-321, -172], [-264, -120], [-254, -130], [-205, -77]];
const EAST = [[188, 94], [214, 92], [214, 104], [217, 119], [260, 164], [277, 168], [299, 147], [327, 171], [432, 263], [397, 296], [292, 189], [285, 176], [255, 169], [211, 121], [208, 102], [189, 104]];
/** Fixed boarding corridors, from the pier wall to their outer end. */
const GATES = [[20, 348, -2, 350], [23, 280, -11, 280], [24, 254, -12, 254], [25, 197, 3, 197], [19, 424, -40, 424], [67, 190, 91, 190], [66, 236, 90, 236], [65, 268, 94, 268], [63, 353, 91, 353], [61, 415, 106, 415], [-33, 113, -46, 136], [-81, 88, -90, 110], [-133, 74, -136, 98], [-194, 75, -188, 100], [126, 119, 139, 146], [175, 97, 186, 118], [-238, 118, -231, 146], [-254, 133, -248, 164], [-297, 187, -283, 208], [-359, 241, -357, 270], [-373, 230, -380, 274], [-394, 209, -418, 218], [-394, 201, -421, 186], [-365, 163, -389, 147], [-334, 141, -355, 110], [-297, 115, -319, 92], [-252, 73, -285, 52], [-217, -18, -247, -14], [-261, -88, -275, -69], [-302, -131, -322, -114]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { deck: 'roof' }, far: { deck: 'roof', panel: 'concrete', frame: 'concrete', low: 'plant' } }), { near } = k;
  const span = (a, b, pitch) => { const n = Math.max(1, Math.round((b - a) / pitch)); return Array.from({ length: n }, (_, i) => [a + i * (b - a) / n, a + (i + 1) * (b - a) / n]); };
  const ribbon = (L, y0, y1, pitch, gap = .35) => (L < 5 ? [] : span(.6, L - .6, near ? pitch : pitch * 4).map(([p, q]) => ({ u: (p + q) / 2, w: q - p - (near ? gap : 1.2), y0, y1, depth: .3, side: 'panel' })));
  const len = (a, c) => Math.hypot(c[0] - a[0], c[1] - a[1]);

  // ---- Hall roof: one shallow wave over the whole ring slice, its last bay before the back wall in glass.
  const sec = near ? SECTION : SECTION.filter((_, i) => i % 2 === 0), angles = span(A0, A1, near ? 2.15 : 4.3), P = (a, r, y) => { const [x, z] = at(a, r); return [x, y, z]; };
  const slope = sec.map((p, i) => { const q = sec[Math.max(0, i - 1)], s = sec[Math.min(sec.length - 1, i + 1)], dr = s[0] - q[0], dy = s[1] - q[1], l = Math.hypot(dr, dy); return [-dy / l, dr / l]; });
  for (const [a, b] of angles) for (let i = 0; i < sec.length - 1; i++) {
    const [r, y] = sec[i], [s, z] = sec[i + 1], n = (t, j) => [Math.cos(t * deg) * slope[j][0], slope[j][1], Math.sin(t * deg) * slope[j][0]];
    k.smooth(r >= 70 && near || r >= 64 && !near ? 'sky' : 'roof', [P(a, r, y), P(b, r, y), P(b, s, z), P(a, s, z)], [n(a, i), n(b, i), n(b, i + 1), n(a, i + 1)]);
  }
  // Roof edge along the curb, and its soffit back to the glass.
  for (const [a, b] of angles) {
    k.quad('frame', P(a, 0, 26.2), P(b, 0, 26.2), P(b, 0, 27.1), P(a, 0, 27.1), [-Math.cos(a * deg), 0, -Math.sin(a * deg)]);
    k.quad('frame', P(a, 0, 26.2), P(b, 0, 26.2), P(b, 3, 26.2), P(a, 3, 26.2), [0, -1, 0]);
    // Curb-side glass: a dark arrivals level, the road-deck band and the tall departures wall.
    const f = at(b, 3), g = at(a, 3), L = len(f, g), list = [];
    for (const [p, q] of span(.1, L - .1, near ? L / 2 : L)) list.push({ u: (p + q) / 2, w: q - p - .4, y0: .8, y1: 5.4, depth: .3, side: 'low', glass: 'sky' }, { u: (p + q) / 2, w: q - p - .4, y0: 6.6, y1: 11, depth: .3, side: 'low', glass: 'sky' });
    for (const [p, q] of span(.1, L - .1, near ? L / 3 : L)) for (const [y, z] of span(13.2, 25.8, near ? 3.2 : 12.6)) list.push({ u: (p + q) / 2, w: q - p - (near ? .2 : .6), y0: y + .1, y1: z - .1, depth: .2, side: 'frame' });
    k.wall('panel', f, g, 0, 26.2, list);
    // Back wall above the concourse roof.
    k.wall('panel', at(a, 81.2), at(b, 81.2), B - .2, 24.1, []);
  }
  for (const [a, b] of near ? angles : []) k.quad('frame', P(a, 82, 23.9), P(b, 82, 23.9), P(b, 81.1, 23.4), P(a, 81.1, 23.4), [Math.cos(a * deg), -.6, Math.sin(a * deg)]);

  // ---- Radial roof lights: eleven raised glass strips fanned across the roof.
  for (let i = -5; i <= 5; i++) {
    const a = 91.6 + i * 8.55, w = near ? 1 : 1.3, ribs = SECTION.filter(([r]) => r >= 28 && r <= 70 && (near || r % 12 === 4)), c = Math.cos(a * deg), s = Math.sin(a * deg), q = (r, y, side, up) => { const [x, z] = at(a, r); return [x - s * w * side, y + up, z + c * w * side]; }, up = (j) => (j === 0 || j === ribs.length - 1 ? .22 : .5); // the ends sink into the roof
    for (let j = 0; j < ribs.length - 1; j++) {
      const [r, y] = ribs[j], [t, z] = ribs[j + 1], f = up(j), h = up(j + 1);
      k.quad('sky', q(r, y, -1, f), q(r, y, 1, f), q(t, z, 1, h), q(t, z, -1, h), [0, 1, 0]);
      for (const e of [-1, 1]) k.quad('low', q(r, y, e, -.3), q(t, z, e, -.3), q(t, z, e, h), q(r, y, e, f), [-s * e, 0, c * e]);
    }
    for (const [[r, y], e] of [[ribs[0], -1], [ribs.at(-1), 1]]) k.quad('low', q(r, y, -1, -.4), q(r, y, 1, -.4), q(r, y, 1, .22), q(r, y, -1, .22), [c * e, 0, s * e]);
  }
  // Tall white props, leaning slightly inwards, that carry the eave.
  const beam = (mat, p, q, t) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d), e = d.map((v) => v / l), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], a0 = cr(e, Math.abs(e[1]) > .99 ? [1, 0, 0] : [0, 1, 0]), al = Math.hypot(...a0), a = a0.map((v) => v / al * t / 2), b = cr(e, a), w = (o, s, r) => [0, 1, 2].map((i) => o[i] + a[i] * s + b[i] * r);
    for (const [s0, r0, s1, r1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) k.quad(mat, w(p, s0, r0), w(p, s1, r1), w(q, s1, r1), w(q, s0, r0), [0, 1, 2].map((i) => a[i] * (s0 + s1) + b[i] * (r0 + r1)));
  };
  for (let i = -11; i <= 10; i++) { const a = 91.6 + (i + .5) * 4.275; if (a < A0 + 1 || a > A1 - 1 || (!near && i % 2)) continue; beam('frame', P(a, -5.6, 0), P(a, 1, 26.4), near ? .7 : 1); }

  // ---- Arched end walls: a solid foot, then glass right up under the curve, with its frame standing proud.
  { const lid = (r) => { const i = Math.max(1, SECTION.findIndex((p) => p[0] >= r)), [r0, y0] = SECTION[i - 1], [r1, y1] = SECTION[i]; return y0 + (y1 - y0) * (r - r0) / (r1 - r0) - .05; }, foot = 12.4, w = near ? .3 : .6;
    for (const [a, west] of [[A1, true], [A0, false]]) {
      const p = at(a, 0), q = at(a, 82), top = SECTION.map(([r]) => [west ? 82 - r : r, lid(r)]), e = west ? .1 : -.1, pt = (r, y) => { const [x, z] = at(a, r); return [x - Math.sin(a * deg) * e, y, z + Math.cos(a * deg) * e]; };
      k.wall('frame', west ? q : p, west ? p : q, 0, foot); k.wall('glass', west ? q : p, west ? p : q, foot, 27, [], { top: west ? top : top.reverse() });
      for (const [u] of [...span(3, 79, near ? 5.4 : 13.4), [79]]) beam('frame', pt(u, foot), pt(u, lid(u) - .2), w);
      for (let y = foot + .2; y < 33; y += near ? 4.4 : 8.8) { const rs = Array.from({ length: 165 }, (_, j) => j / 2).filter((r) => lid(r) > y + .5); if (rs.at(-1) - rs[0] > 6) beam('frame', pt(rs[0], y), pt(rs.at(-1), y), w); }
      for (let j = 0; j < sec.length - 1; j++) beam('frame', pt(sec[j][0], sec[j][1] - .4), pt(sec[j + 1][0], sec[j + 1][1] - .4), near ? .5 : .7);
    } }

  // ---- Concourse and piers.
  const back = span(A0, A1, near ? 4.3 : 8.6), arc = [...back.map(([a]) => at(a, 80.8)), at(A1, 80.8)];
  k.flat('deck', [...BODY, ...arc.slice().reverse()], B, true);
  const storeys = (L) => [...ribbon(L, 1.2, 4.2, 9, 3), ...ribbon(L, 7, 11, 7.5), ...ribbon(L, 13.4, 18.4, 7.5)];
  BODY.forEach((p, i) => { const q = BODY[i + 1]; if (q && !(p[0] === -232)) k.wall('panel', p, q, 0, B, storeys(len(p, q))); });
  k.wall('panel', [-232, -57], [-205, -77], 12.4, B); k.wall('panel', arc[0], BODY[0], 0, B, storeys(len(arc[0], BODY[0])));
  WING.forEach((p, i) => { const q = WING[i + 1]; if (q) k.wall('panel', p, q, 0, 12.4, [...ribbon(len(p, q), 1.2, 4.2, 9, 3), ...ribbon(len(p, q), 6.8, 11, 7.5)]); }); k.flat('deck', WING, 12.4);
  EAST.forEach((p, i) => { const q = EAST[(i + 1) % EAST.length]; if (i < EAST.length - 1) k.wall('panel', p, q, 0, 7.6, len(p, q) > 12 ? ribbon(len(p, q), 3.4, 6.4, 7.5) : []); }); k.flat('deck', EAST, 7.6);
  // Raised metal roof along the middle of each pier.
  const strip = (pts, w) => { const n = pts.length, dir = pts.slice(1).map((p, i) => { const l = len(pts[i], p); return [(p[0] - pts[i][0]) / l, (p[1] - pts[i][1]) / l]; }); const side = (s) => pts.map((p, i) => { const a = dir[Math.max(0, i - 1)], b = dir[Math.min(n - 2, i)], m = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(...m), t = s * w / 2 / ((m[0] * -a[1] + m[1] * a[0]) / l); return [p[0] + m[0] / l * t, p[1] + m[1] / l * t]; }); return [side(1), side(-1)]; };
  for (const [pts, w, h] of [[[[45.5, 180], [44, 300], [40.5, 458]], 24, 1.5], [[[-212, 58], [-280, 122], [-370, 208]], 26, 1.7], [[[-206, 56], [-160, 58], [-110, 66], [-66, 81], [-26, 105], [8, 133], [30, 160]], 15, 1.2], [[[62, 160], [84, 138], [112, 116], [146, 98], [176, 87]], 15, 1.2], [[[-201, -46], [-198, -10], [-203, 40]], 15, 1.2], [[[-60, 500], [-14, 494], [40, 500], [92, 498], [138, 506]], 30, 1.8]]) {
    const [l, r] = strip(pts, w), mid = pts;
    for (let i = 0; i < pts.length - 1; i++) for (const [e, f] of [[l, 1], [r, -1]]) {
      const d = [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]], o = [-d[1] * f, d[0] * f], m = [e[i], e[i + 1]];
      k.quad('roof', [m[0][0], B + .7, m[0][1]], [m[1][0], B + .7, m[1][1]], [mid[i + 1][0], B + h, mid[i + 1][1]], [mid[i][0], B + h, mid[i][1]], [o[0] * .02, 9, o[1] * .02]);
      k.quad('low', [m[0][0], B, m[0][1]], [m[1][0], B, m[1][1]], [m[1][0], B + .7, m[1][1]], [m[0][0], B + .7, m[0][1]], [o[0], 0, o[1]]);
    }
    for (const [i, j] of [[0, 1], [pts.length - 1, pts.length - 2]]) k.poly('low', [[l[i][0], B, l[i][1]], [r[i][0], B, r[i][1]], [r[i][0], B + .7, r[i][1]], [mid[i][0], B + h, mid[i][1]], [l[i][0], B + .7, l[i][1]]], [pts[i][0] - pts[j][0], 0, pts[i][1] - pts[j][1]]);
  }
  // Boarding corridors on a single leg.
  for (const [x, z, X, Z] of GATES) { const L = Math.hypot(X - x, Z - z), r = Math.atan2(Z - z, X - x); k.within({ x, z, r }, () => { k.block('frame', [L / 2 - .2, 7.4, 0], [L + .4, 3.2, 3.2], { skip: 'w' }); k.block('low', [L - 2, 2.9, 0], [2.4, 5.8, 2.6], { skip: 'bt' }); }); }
  { const [x, z, X, Z] = [-326, -167, -362, -218], L = Math.hypot(X - x, Z - z); k.within({ x, z, r: Math.atan2(Z - z, X - x) }, () => k.block('frame', [L / 2, 5.2, 0], [L, 10.4, 5])); }

  // ---- Service blocks on the roofs west of the hall and round the foot of the tower.
  const solid = (mat, ring, y0, y1, list) => { const r = outward(ring); k.walls(mat, r, y0, y1, list); k.flat('deck', r, y1); };
  solid('panel', [[-189, -20], [-168, -20], [-153, -8], [-129, 14], [-131, 42], [-150, 42], [-174, 30], [-187, 8]], B, 26.3, (i, L) => (L > 14 ? ribbon(L, 22.4, 24.8, 6) : []));
  k.within({ x: -152, z: 8, r: 43 * deg }, () => k.block('low', [0, 27.3, 0], [30, 2, 14]));
  solid('panel', [[2, 92], [28, 84], [68, 84], [87, 98], [82, 112], [66, 124], [48, 128], [28, 124], [12, 112]], B, 26.6, (i, L) => (L > 14 ? ribbon(L, 22.4, 24.8, 6) : []));
  for (const [x, z, w, d, h, r] of [[-95, 47, 12, 9, 3.2, 38], [-30, 74, 14, 9, 3.2, 17], [122, 73, 13, 9, 3.2, -20], [77, 82.6, 12, 6, 6, 0], [-240, 60, 11, 8, 2.8, 45], [-60, 482, 14, 10, 2.6, 0], [140, 492, 14, 10, 2.6, 0]]) k.within({ x, z, r: r * deg }, () => k.block('plant', [0, B + h / 2, 0], [w, h, d]));
  for (const [x, z, y] of [[-190.5, 42, B], [42.5, 144, B]]) k.lathe('sky', x, z, [[6.4, y], [6.4, y + 1.2], [0, y + 2.6]], near ? 20 : 8);

  // ---- Apron control tower: round shaft, a two-storey drum, a neck and the flared cab.
  const seg = near ? 32 : 12, T = [47.6, 105.6], tower = (mat, prof) => k.lathe(mat, ...T, prof, seg);
  tower('concrete', [[8.6, 26.6], [8.6, 29.4], [5.1, 29.4]]); tower('concrete', [[5.1, 29.4], [5.1, 46.6]]);
  tower('concrete', [[5.1, 46.6], [9.2, 47.4]]); tower('concrete', [[9.2, 47.4], [9.2, 50.6]]); tower('dark', [[8.9, 50.6], [8.9, 51.3]]); tower('concrete', [[8.9, 51.3], [9.2, 51.3]]); tower('concrete', [[9.2, 51.3], [9.2, 53.2]]);
  tower('dark', [[8.85, 53.2], [8.85, 55.3]]); tower('concrete', [[8.85, 55.3], [9.3, 55.3]]); tower('concrete', [[9.3, 55.3], [9.3, 57.5]]); tower('concrete', [[9.3, 57.5], [6.5, 57.6]]); tower('concrete', [[9.2, 50.6], [8.9, 50.6]]); tower('concrete', [[9.2, 53.2], [8.85, 53.2]]);
  tower('concrete', [[6.5, 57.6], [6.5, 62.9]]); tower('frame', [[6.5, 62.9], [7, 62.9]]); tower('frame', [[7, 62.9], [7, 63.4]]); tower('dark', [[7, 63.4], [9, 68]]); tower('frame', [[9, 68], [9.4, 68]]); tower('frame', [[9.4, 68], [9.4, 69.1]]); tower('deck', [[9.4, 69.1], [0, 69.4]]);
  if (near) for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); beam('frame', [T[0] + c * 7.1, 63.3, T[1] + s * 7.1], [T[0] + c * 9.12, 68.05, T[1] + s * 9.12], .22); }
  k.lathe('low', T[0], T[1], [[.9, 69.2], [.9, 70], [0, 70]], near ? 10 : 5);
  return k.finish();
}

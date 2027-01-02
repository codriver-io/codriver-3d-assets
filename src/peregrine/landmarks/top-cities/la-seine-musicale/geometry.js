// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import * as THREE from 'three';
import { masonry, bays } from './la-seine-musicale-parts.js';
import { SPEC, PALETTES } from './config.js';

const RAD = Math.PI / 180;
// Concert hall "egg": an ellipse in plan, [scale, height] from the deck up.
const EGG = { x: -47, z: -43.3, a: 33, b: 22.8, r: 60 * RAD }, SHELL = [[.79, 6.4], [.89, 8.8], [.965, 12.2], [1, 16], [.988, 20], [.95, 24.5], [.885, 28], [.76, 31], [.57, 33.5], [.38, 34.6]];
// Solar sail on its rail: [radius, height] along its axis, and the half width of the sail there.
const SAIL = { at: 74 * RAD, line: [[37.6, 8.6], [39.6, 13.5], [40.2, 19], [39, 25.5], [35.4, 32], [29.4, 37.8], [22.6, 41.8], [18.6, 43.4]] };
const HILL = { c: [13, 36], ring: [[-16, 37], [-18, 31], [-18, 26], [-17, 20], [-14, 13], [-10, 8], [-5, 4], [.6, .7], [9, -3], [14, -4.6], [22, -5.4], [28, -4.5], [34, -1.4], [39, 2.8], [44, 10.7], [46.3, 17.7], [46.4, 28.7], [45.9, 34], [43.7, 43.8], [39, 55.3], [33.5, 63], [25, 72], [18.6, 75.3], [12.8, 73.8], [0, 58]], rows: [[1, 18.2], [.94, 18.5], [.78, 21.8], [.55, 24.2], [.3, 25.1]] };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { path: 'deck', rail: 'steel', tree: 'grass', timber: 'gold', screen: 'glass', roof: 'deck' } }), { near } = k;
  const sub = (a, b) => a.map((v, i) => v - b[i]), cr = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  /** Draped ground: a polygon with heights and holes, softly shaded. */
  function ground(mat, ring, holes = []) { const all = [...ring, ...holes.flat()], V = (p) => new THREE.Vector2(p[0], p[1]), tris = THREE.ShapeUtils.triangulateShape(ring.map(V), holes.map((h) => h.map(V))), at = all.map((p) => [p[0], p[2], p[1]]), N = at.map(() => [0, 0, 0]); for (const t of tris) { let m = cr(sub(at[t[1]], at[t[0]]), sub(at[t[2]], at[t[0]])); if (m[1] < 0) m = m.map((v) => -v); for (const i of t) N[i] = N[i].map((v, q) => v + m[q]); } for (const t of tris) k.smooth(mat, t.map((i) => at[i]), t.map((i) => N[i])); }
  // The island podium, walked with the outside on the left: [x, z, height of the wall there].
  const NE = [[-101.6, -134.2, 1.1], [-71, -95.5, 1.1], [-71, -95.5, 6.3], [-57.4, -79.4, 6.3], [-46.7, -71.4, 6.3], [-16.4, -48.6, 6.5], [-3, -38.4, 13.4], [15, -24.7, 17], [50, 1.6, 18.2], [122.1, 56.6, 18.2]];
  const PRONG = [[122.1, 56.6, 18.2], [115.7, 66.1, 18.2], [86.7, 45.1, 18.2], [79.3, 55.1, 18.2]], WING = [[30, 94, 18.2], [61.8, 122.6, 18.2], [54, 133.9, 18.2]];
  const SW = [[54, 133.9, 18.2], [22.6, 96.5, 18.2], [-16.1, 44.5, 18.2], [-22.2, 35.1, 17.6], [-37, 13, 13.6], [-48.8, -4.4, 6.5], [-71.9, -41.1, 6.3], [-93.5, -77.2, 6.3], [-93.5, -77.2, 1.1], [-124.4, -136, 1.1]];
  const wall = (path, open, foot = -2.9) => { for (let i = 0; i + 1 < path.length; i++) { const p = path[i], q = path[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .1) continue; k.wall('white', p, q, foot, Math.max(p[2], q[2]) + .6, open ? open(i, L, Math.min(p[2], q[2])) : [], { top: [[L, q[2] + .6], [0, p[2] + .6]], side: 'white' }); } };
  const strips = (i, L, top) => { const list = [], step = near ? 11 : 22; for (let r = 0, y = 1.4; y + 2.2 < top - 1; y += 4.6, r++) for (let u = 5 + ((r * 5 + i * 3) % 4), n = r + i; u < L - 6; u += step, n++) { const w = near ? [3.2, 6.6, 1.5, 4.6][n % 4] : 7; if (u + w / 2 < L - 1.5) list.push({ u, w, y0: y, y1: y + 2, depth: .4, glass: 'glass' }); } return list; };
  wall(NE, strips); wall(SW, strips); wall(PRONG, (i, L) => (i === 1 ? bays(near ? 6 : 3, 2, L - 2, { w: near ? 5 : 10, y0: .2, y1: 5.4, depth: .6, glass: 'glass' }) : [])); wall(WING, (i, L) => (i === 1 ? [{ u: L / 2, w: L - 3, y0: .2, y1: 5, depth: .5, glass: 'glass' }] : bays(near ? 4 : 2, 3, L - 3, { w: 5, y0: 13.4, y1: 15.8, depth: .4, glass: 'glass' })));
  // Down-river tip: low terrace with a broad flight of steps to the point.
  const tip = [[-124.4, -136], [-101.6, -134.2], [-71, -95.5], [-93.5, -77.2]]; k.flat('deck', tip, 1.1);
  { const n = near ? 8 : 3, a = [[-124.4, -136], [-101.6, -134.2]], b = [[-132.5, -150.8], [-119.5, -156.1]], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, y = 1.1 - i * 1.6 / n, y1 = 1.1 - (i + 1) * 1.6 / n, p = mix(a[0], b[0], t0), q = mix(a[1], b[1], t0), r = mix(a[1], b[1], t1), s = mix(a[0], b[0], t1); if (i) k.flat('deck', [p, q, r, s], y); else k.flat('deck', [p, q, r, s], y - .001); k.quad('white', [s[0], y1, s[1]], [r[0], y1, r[1]], [r[0], y, r[1]], [s[0], y, s[1]], [-.6, 0, -.8]); k.wall('white', q, r, -2.9, y); k.wall('white', s, p, -2.9, y); } k.wall('white', b[0], b[1], -2.9, -.5); }
  k.wall('white', [-93.5, -77.2], [-71, -95.5], 1.1, 6.9, near ? bays(5, 2, 27, { w: 3.6, y0: 1.3, y1: 4.4, depth: .4, glass: 'glass' }) : []);
  const arc = [[-48.8, -4.4], [-35.2, -1.5], [-25.2, -3.5], [-18.3, -6.6], [-12, -14.9], [-9.6, -26.5], [-10.8, -36.9], [-16.4, -48.6]], arc2 = [[-37, 13, 13.6], [-25, 10, 14], [-14, 5.5, 14.6], [-7, -.8, 15], [-1.4, -9.5, 14.8], [.6, -22, 14.4], [.2, -31, 13.8], [-3, -38.4, 13.4]];
  k.flat('deck', [[-93.5, -77.2], [-71, -95.5], [-57.4, -79.4], [-46.7, -71.4], [-16.4, -48.6], ...[...arc].reverse().slice(1), [-71.9, -41.1]], 6.3);
  for (let i = 0; i + 1 < arc.length; i++) { const f = (p) => [p[0], 6.5, p[1]], g = (p) => [p[0], p[2], p[1]]; k.quad('grass', f(arc[i]), f(arc[i + 1]), g(arc2[i + 1]), g(arc2[i]), [0, 1, 0]); }
  // Roof garden round the wooded mound; the footpath rings it.
  const lift = (p) => [p[0], p[1], 18.2], R = HILL.ring, row = ([s, y]) => R.map((p) => [HILL.c[0] + (p[0] - HILL.c[0]) * s, y, HILL.c[1] + (p[1] - HILL.c[1]) * s]);
  ground('grass', [...arc2, [15, -24.7, 17], [50, 1.6, 18.2], [122.1, 56.6, 18.2], [115.7, 66.1, 18.2], [86.7, 45.1, 18.2], [81.5, 58.5, 18.2], [57.5, 38, 18.2], [28, 75, 18.2], [41, 80.5, 18.2], [30, 94, 18.2], [61.8, 122.6, 18.2], [54, 133.9, 18.2], [22.6, 96.5, 18.2], [-16.1, 44.5, 18.2], [-22.2, 35.1, 17.6]], [R.map(lift)]);
  const rows = HILL.rows.map(row), top = [HILL.c[0], 25.2, HILL.c[1]], n = R.length;
  for (let j = 0; j < rows.length; j++) for (let i = 0; i < n; i++) { const a = rows[j][i], b = rows[j][(i + 1) % n], nn = (p) => { const d = [p[0] - HILL.c[0], p[2] - HILL.c[1]], l = Math.hypot(...d) || 1, t = [.15, .4, .45, .25, .08][j]; return [d[0] / l * t, 1, d[1] / l * t]; }; if (j === rows.length - 1) k.smooth('grass', [a, b, top], [nn(a), nn(b), [0, 1, 0]]); else { const c = rows[j + 1][(i + 1) % n], d = rows[j + 1][i]; k.smooth(j ? 'grass' : 'path', [a, b, c, d], [nn(a), nn(b), nn(c), nn(d)]); } }
  for (let i = 0; i < 30; i += near ? 1 : 3) { const t = i * 2.39996, s = .62 + .3 * ((i * 7) % 5) / 5, q = HILL.ring[(i * 11) % n], onHill = i % 3, x = onHill ? HILL.c[0] + (q[0] - HILL.c[0]) * s : 58 + (i / 3 | 0) * 5.6, z = onHill ? HILL.c[1] + (q[1] - HILL.c[1]) * s : 18 + (i / 3 | 0) * 3.4 + Math.sin(t) * 3, y = onHill ? 25.4 - 7.4 * s * s : 18, r = 1.5 + (i % 4) * .35; if (!onHill && x > 104 || onHill && (x - HILL.c[0]) * (EGG.x - HILL.c[0]) + (z - HILL.c[1]) * (EGG.z - HILL.c[1]) > 0) continue; k.lathe('tree', x, z, [[r * .5, y], [r, y + r * 1.1], [r * .7, y + r * 2.1], [0, y + r * 2.7]], 6); }
  // Terraced stair between the big hall and the south-west wing.
  const stair = [[[41, 80.5], [53, 93], [44, 104.6], [30, 94], 12.6, 12.6], [[53, 93], [60.5, 96.4], [50.5, 110.8], [44, 104.6], 9.6, 9.6], [[60.5, 96.4], [73.1, 106.2], [61.8, 122.6], [50.5, 110.8], 5.4, 5.4]];
  stair.forEach(([a, b, c, d, y], i) => { k.flat('deck', [a, b, c, d], y); const lo = i < 2 ? stair[i + 1][4] : -2.9; if (near && i < 2) { const m = 6; for (let s = 0; s < m; s++) { const h = (y - lo) / m, P = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], n1 = stair[i + 1], p0 = P(b, n1[1], s * .1), q0 = P(c, n1[2], s * .1), p1 = P(b, n1[1], (s + 1) * .1), q1 = P(c, n1[2], (s + 1) * .1), yy = y - (s + 1) * h; k.quad('white', [p0[0], yy, p0[1]], [q0[0], yy, q0[1]], [q0[0], yy + h, q0[1]], [p0[0], yy + h, p0[1]], [1, 0, .4]); if (s < m - 1) k.flat('deck', [p0, p1, q1, q0], yy); } } else k.quad('white', [b[0], lo, b[1]], [c[0], lo, c[1]], [c[0], y, c[1]], [b[0], y, b[1]], [1, 0, .4]); });
  k.wall('white', [53, 93], [73.1, 106.2], -2.9, 6.4); k.quad('white', [30, 12.6, 94], [41, 12.6, 80.5], [41, 18.2, 80.5], [30, 18.2, 94], [1, 0, 1]);
  // Big hall: a box with a sunken roof terrace, and the giant screen over the esplanade doors.
  const C = [[28, 75], [57.5, 38], [81.5, 58.5], [53, 93]], P = (u, v) => [C[0][0] + (C[1][0] - C[0][0]) * u + (C[3][0] - C[0][0]) * v, C[0][1] + (C[1][1] - C[0][1]) * u + (C[3][1] - C[0][1]) * v];
  k.wall('white', C[0], C[1], 17.6, 21); k.wall('white', C[1], C[2], 17.6, 21); k.wall('white', C[3], C[0], 5, 21);
  { const L = Math.hypot(C[3][0] - C[2][0], C[3][1] - C[2][1]); k.wall('white', C[2], C[3], -2.9, 21, [{ u: L / 2, w: L - 3, y0: .15, y1: 6.2, depth: .8, glass: 'glass', mull: near ? 11 : 0, bar: .12 }]); k.within({ x: (C[2][0] + C[3][0]) / 2, z: (C[2][1] + C[3][1]) / 2, r: Math.atan2(C[3][1] - C[2][1], C[3][0] - C[2][0]) }, () => { k.block('steel', [0, 13.9, -.45], [38, 12.6, .9], { skip: 's' }); k.quad('screen', [-18.4, 8.2, -1.02], [18.4, 8.2, -1.02], [18.4, 19.6, -1.02], [-18.4, 19.6, -1.02], [0, 0, -1]); }); }
  for (const [u0, u1, y, m] of [[0, .26, 21, 'grass'], [.26, .78, 18.9, 'path'], [.78, 1, 21, 'grass']]) k.flat(m, [P(u0, 0), P(u1, 0), P(u1, 1), P(u0, 1)], y);
  for (const [u, s] of [[.26, 1], [.78, -1]]) { const a = P(u, 0), b = P(u, 1), d = [C[1][0] - C[0][0], 0, C[1][1] - C[0][1]].map((v) => v * s); k.quad('white', [a[0], 18.9, a[1]], [b[0], 18.9, b[1]], [b[0], 21, b[1]], [a[0], 21, a[1]], d); }
  for (const v of [0, 1]) { const a = P(.26, v), b = P(.78, v), d = [C[3][0] - C[0][0], 0, C[3][1] - C[0][1]].map((q) => (v ? -q : q)); k.quad('white', [a[0], 18.9, a[1]], [b[0], 18.9, b[1]], [b[0], 21, b[1]], [a[0], 21, a[1]], d); }

  // The egg: glass over a timber lattice, gold low down where the wood shows, blue where the sky does.
  k.within(EGG, () => {
    const seg = near ? 40 : 20, pt = (s, t, y, d = 0) => { const c = Math.cos(t), q = Math.sin(t); return [(EGG.a * s + d) * c, y, (EGG.b * s + d) * q]; };
    const nr = (i, t) => { const a = SHELL[Math.max(0, i - 1)], b = SHELL[Math.min(SHELL.length - 1, i + 1)], ds = (b[0] - a[0]) * 27, dy = b[1] - a[1]; return [dy * Math.cos(t) / EGG.a * 27, -ds, dy * Math.sin(t) / EGG.b * 27]; };
    for (let i = 0; i + 1 < SHELL.length; i++) for (let j = 0; j < seg; j++) { const t0 = j / seg * 2 * Math.PI, t1 = (j + 1) / seg * 2 * Math.PI, [s0, y0] = SHELL[i], [s1, y1] = SHELL[i + 1]; k.smooth(i < 3 ? 'gold' : i < 5 ? 'glass' : 'sky', [pt(s0, t0, y0), pt(s0, t1, y0), pt(s1, t1, y1), pt(s1, t0, y1)], [nr(i, t0), nr(i, t1), nr(i + 1, t1), nr(i + 1, t0)]); }
    // Lattice: two families of diagonals and level rings, thin strips just off the glass.
    const m = near ? 30 : 12, w = near ? .2 : .42, off = near ? .14 : .3, levels = SHELL.length - 1, twist = 2 * Math.PI / m;
    for (const dir of [1, -1]) for (let j = 0; j < m; j++) for (let i = 0; i < levels; i++) { const [s0, y0] = SHELL[i], [s1, y1] = SHELL[i + 1], t0 = (j + dir * i / 2) * twist, t1 = (j + dir * (i + 1) / 2) * twist, dt = (s, x) => x / (27 * s); k.smooth(i < 4 ? 'timber' : 'steel', [pt(s0, t0 - dt(s0, w), y0, off), pt(s0, t0 + dt(s0, w), y0, off), pt(s1, t1 + dt(s1, w), y1, off), pt(s1, t1 - dt(s1, w), y1, off)], [nr(i, t0), nr(i, t0), nr(i + 1, t1), nr(i + 1, t1)]); }
    if (near) for (let i = 1; i < levels; i++) { const [s, y] = SHELL[i]; for (let j = 0; j < seg; j++) { const t0 = j / seg * 2 * Math.PI, t1 = (j + 1) / seg * 2 * Math.PI, N0 = nr(i, t0), N1 = nr(i, t1); k.smooth(i < 4 ? 'timber' : 'steel', [pt(s, t0, y - .15, .16), pt(s, t1, y - .15, .16), pt(s, t1, y + .15, .16), pt(s, t0, y + .15, .16)], [N0, N1, N1, N0]); } }
    // Open crown with the hall's roof plant set down inside it.
    const crown = Array.from({ length: 16 }, (_, j) => { const p = pt(.38, j / 16 * 2 * Math.PI, 0); return [p[0], p[2]]; }); k.flat('roof', crown, 32.8); k.walls('roof', [...crown].reverse(), 32.8, 34.6, null, { keep: true }); if (near) for (const [x, z, a, b] of [[-5, -3, 7, 4], [4, 2, 6, 5], [-3, 4, 5, 2.6]]) k.block('deck', [x, 33.5, z], [a, 1.4, b]);
    // Glass skirt and the rail the sail travels on.
    const flat = (s, d) => Array.from({ length: near ? 36 : 18 }, (_, j) => { const p = pt(s, j / (near ? 36 : 18) * 2 * Math.PI, 0, d); return [p[0], p[2]]; });
    if (near) { const a = flat(.79, 4.2), b = flat(.79, 3.4); k.flat('rail', a, 6.42, true, [[...b].reverse()]); }
  });
  // Solar sail: rows of cells on a curved steel frame, open at the back.
  const at = (u, v, d = 0) => { const n1 = SAIL.line.length - 1, q = Math.min(n1 - 1e-6, v * n1), i = q | 0, f = q - i, a = SAIL.line[i], b = SAIL.line[i + 1], dr = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dr, dy), r = a[0] + dr * f + dy / l * d, y = a[1] + dy * f - dr / l * d, half = (17.5 * (1 - v) + .8) * (1 + .5 * v * (1 - v)), t = SAIL.at + (2 * u - 1) * half / Math.max(18, a[0] + dr * f); return [EGG.x + r * Math.cos(t), y, EGG.z + r * Math.sin(t)]; };
  const normal = (u, v) => { const e = .01, a = at(Math.min(1, u + e), v), b = at(Math.max(0, u - e), v), c = at(u, Math.min(.999, v + e)), d = at(u, Math.max(0, v - e)); const m = cr(sub(a, b), sub(c, d)), o = [at(u, v)[0] - EGG.x, 0, at(u, v)[2] - EGG.z]; return m[0] * o[0] + m[2] * o[2] + m[1] * .5 < 0 ? m.map((q) => -q) : m; };
  const lines = near ? 24 : 7;
  for (let j = 0; j < lines; j++) { const v0 = (j + .06) / lines, v1 = (j + .94) / lines, cols = Math.max(1, Math.round((near ? 11 : 5) * (1 - j / lines) + .4)); for (let i = 0; i < cols; i++) { const g = near ? .05 : .03, u0 = (i + g) / cols, u1 = (i + 1 - g) / cols, c = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; k.smooth('cell', c.map((p) => at(...p)), c.map((p) => normal(...p))); k.quad('steel', ...c.map((p) => at(p[0], p[1], -.35)), normal((u0 + u1) / 2, (v0 + v1) / 2).map((q) => -q)); } }
  const beads = near ? 12 : 6, chord = (u, d, r, m = 'steel') => k.tube(m, Array.from({ length: beads + 1 }, (_, i) => at(u, i / beads * .995, d)), r, near ? 5 : 3);
  chord(0, 0, .45, 'white'); chord(1, 0, .45, 'white'); chord(.12, -3.6, .24); chord(.88, -3.6, .24); if (near) { chord(.5, -.7, .18); for (let i = 0; i < beads; i++) { const v = i / beads, w2 = (i + 1) / beads * .995; for (const [a, b] of [[0, .12], [1, .88]]) { k.bar('steel', at(a, v, -.5), at(b, w2, -3.6), .22); k.bar('steel', at(b, v, -3.6), at(a, v, -.5), .22); } if (i % 2 === 0) k.bar('steel', at(.12, v, -3.6), at(.88, v, -3.6), .24); } }
  for (const u of [.02, .5, .98]) { const p = at(u, 0, -1); k.bar('white', [p[0], 6.3, p[2]], [p[0], 9, p[2]], 1.1, 1.1); if (near) k.block('white', [p[0], 6.9, p[2]], [3.4, 1.2, 3.4]); }
  return k.finish();
}

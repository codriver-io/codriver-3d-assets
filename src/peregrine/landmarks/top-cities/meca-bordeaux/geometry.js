// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// MÉCA, Bordeaux: a loop of pale concrete panels over an open "urban room". Two legs
// stand on a raised plinth reached by ramps from both sides; the art floors span
// between them. Local frame: +X along the quay to the south-east, -Z the river,
// turned 31 degrees. Corners follow the mapped parts and the surveyed heights.
import { masonry } from './meca-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'panel', soffit: 'panel', frame: 'glass' } }), { near } = k;
  // Outer corners [x, z, roof height]; the terrace floor lies behind the low north-west part.
  const A = [-40.3, -17.4, 26.4], P = [-18.7, -18.7, 28.6], B = [57.5, -23.1, 36.4], C = [54.2, 14.4, 32.4], Q = [-21.3, 26.96, 28.2], D = [-43.8, 30.7, 26.2];
  const FLOOR = 5.2, lerp = (p, q, t) => p + (q - p) * t, on = (p, q, x) => { const t = (x - p[0]) / (q[0] - p[0]); return [x, lerp(p[1], q[1], t), lerp(p[2], q[2], t)]; };
  // The opening: narrower at the floor, wider under the bridge, and shifted from one face to the other.
  const river = { a: [-10.4, FLOOR], b: [23.6, FLOOR], c: [29.5, 20.6], d: [-15.5, 18.2] }, town = { a: [-12.6, FLOOR], b: [20.8, FLOOR], c: [25.4, 18.4], d: [-18.5, 17.4] };
  const riverAt = (x, y, o = 0) => [x, y, on(A, B, x)[1] - o], townAt = (x, y, o = 0) => [x, y, on(D, C, x)[1] + o];

  k.within({ r: 31 * Math.PI / 180 }, () => {
    // Long faces in convex pieces round the opening.
    for (const [at, o, x0, x1, tops, hint] of [[riverAt, river, A[0], B[0], [[A[0], A[2]], [P[0], P[2]], [B[0], B[2]]], [0, 0, -1]], [townAt, town, D[0], C[0], [[D[0], D[2]], [Q[0], Q[2]], [C[0], C[2]]], [0, 0, 1]]]) {
      const face = (pts) => k.poly('panel', pts.map(([x, y]) => at(x, y)), hint), y = o.d[1];
      face([[x0, 0], [o.a[0], 0], o.a, o.d, [x0, y]]);
      face([[o.b[0], 0], [x1, 0], [x1, o.c[1]], o.c, o.b]);
      face([[x0, y], o.d, o.c, [x1, o.c[1]], [x1, tops[2][1]], tops[1], tops[0]]);
      // Glazed foyer under the urban room on the town side; closed behind the river steps.
      k.poly(at === townAt ? 'glow' : 'panel', [[o.a[0], 0], [o.b[0], 0], o.b, o.a].map(([x, h]) => at(x, h)), hint);
    }
    const end = (p, q, hint) => k.poly('panel', [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], q[2], q[1]], [p[0], p[2], p[1]]], hint);
    end(D, A, [-1, 0, 0]); end(B, C, [1, 0, 0]);
    // Reveals and soffit of the opening, and the floor of the urban room.
    const pair = (p, q, mat, hint) => k.poly(mat, [riverAt(...p[0]), riverAt(...p[1]), townAt(...q[1]), townAt(...q[0])], hint);
    pair([river.d, river.a], [town.d, town.a], 'panel', [1, 0, 0]); pair([river.b, river.c], [town.b, town.c], 'panel', [-1, 0, 0]);
    pair([river.c, river.d], [town.c, town.d], 'soffit', [0, -1, 0]); pair([river.a, river.b], [town.a, town.b], 'paving', [0, 1, 0]);

    // Roof: two metal planes that meet on the diagonal, falling to the south-west.
    const pt = (v, dy = -.5) => [v[0], v[2] + dy, v[1]];
    k.poly('roof', [pt(P), pt(B), pt(Q)], [0, 1, 0]); k.poly('roof', [pt(Q), pt(B), pt(C)], [0, 1, 0]);
    // Terrace, sunk behind its parapets.
    const T = 24.9; k.flat('paving', [[A[0], A[1]], [P[0], P[1]], [Q[0], Q[1]], [D[0], D[1]]], T);
    k.poly('panel', [[P[0], T, P[1]], [Q[0], T, Q[1]], pt(Q, 0), pt(P, 0)], [-1, 0, 0]);
    const rim = [A, P, B, C, Q, D];
    rim.forEach((p, i) => { const q = rim[(i + 1) % rim.length]; k.bar('panel', [p[0], p[2] - .1, p[1]], [q[0], q[2] - .1, q[1]], near ? .55 : .7, .75, true); });
    // The back of the parapet where it stands above the terrace.
    for (const [p, q, h] of [[D, A, [1, 0, 0]], [A, P, [0, 0, 1]], [Q, D, [0, 0, -1]]]) { const s = .28, o = [h[0] * s, h[2] * s]; k.poly('panel', [[p[0] + o[0], T, p[1] + o[1]], [q[0] + o[0], T, q[1] + o[1]], [q[0] + o[0], q[2], q[1] + o[1]], [p[0] + o[0], p[2], p[1] + o[1]]], h); }
    const roofY = (x, z) => { const plane = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return a[2] - (n[0] * (x - a[0]) + n[1] * (z - a[1])) / n[2]; }; const left = (B[0] - Q[0]) * (z - Q[1]) - (B[1] - Q[1]) * (x - Q[0]) < 0; return (left ? plane(P, B, Q) : plane(Q, B, C)) - .5; };
    for (const [x, z] of [[-8, -9], [4, -12], [6, 2], [18, -9], [20, 4], [30, -14], [34, 1], [44, -14], [44, 5], [10, 11]]) k.within({ x, y: roofY(x, z), z }, () => { k.block('frame', [0, .25, 0], [1.9, .8, 3.4]); k.block('glass', [0, .72, 0], [1.6, .16, 3], { skip: 'b' }); });
    if (near) for (let i = 1; i < 26; i++) { const t = i / 26, a = [lerp(P[0], B[0], t), lerp(P[1], B[1], t)], c = [lerp(Q[0], C[0], t), lerp(Q[1], C[1], t)], n = 4; for (let j = 0; j < n; j++) { const e = (s) => { const x = lerp(a[0], c[0], s), z = lerp(a[1], c[1], s); return [x, roofY(x, z) + .11, z]; }; k.bar('frame', e(j / n + .004), e((j + 1) / n), .1, .16); } }

    // Panel courses and the scattered ribbon windows of the two legs.
    const inside = (o, x, y, m) => { const t = (y - FLOOR) / (o.d[1] - FLOOR), top = lerp(o.d[1], o.c[1], (x - o.d[0]) / (o.c[0] - o.d[0])); return y < top + m && x > lerp(o.a[0], o.d[0], Math.max(0, t)) - m && x < lerp(o.b[0], o.c[0], Math.max(0, t)) + m; };
    const roofLine = (p, m, q, x) => (x < m[0] ? on(p, m, x) : on(m, q, x))[2];
    for (const [at, o, x0, x1, line, hint, seed] of [[riverAt, river, A[0], B[0], (x) => roofLine(A, P, B, x), [0, 0, -1], 1], [townAt, town, D[0], C[0], (x) => roofLine(D, Q, C, x), [0, 0, 1], 4]]) {
      if (near) for (let y = 1.35; y < 36; y += 1.35) { let from = null; const flush = (x) => { if (from !== null && x - from > 1.5) k.quad('joint', at(from, y - .05, .1), at(x, y - .05, .1), at(x, y + .05, .1), at(from, y + .05, .1), hint); from = null; }; for (let x = x0 + .4; x <= x1 - .3; x += .5) { const ok = y < line(x) - .8 && !inside(o, x, y, .3) && !(y < FLOOR + .1 && x > o.a[0] - .4 && x < o.b[0] + .4); if (ok && from === null) from = x; if (!ok) flush(x - .5); } flush(x1 - .3); }
      const rowStep = near ? 1.35 : 2.7, colStep = near ? 4.4 : 8.8;
      for (let r = 0, y = 7.4; y < 33; y += rowStep, r++) for (let c = 0, x = x0 + 2.6 + (r % 2) * colStep / 2; x < x1 - 3; x += colStep, c++) {
        const w = [2.6, 2.9, 1.5, 2.6, 1][(c * 2 + r + seed) % 5] * (near ? 1 : 1.5), leg = x < o.a[0] - 3 || x > o.b[0] + 5;
        if ((!leg && (c + r * 3 + seed) % 4 !== 0) || (c * 7 + r * 5 + seed) % 6 === 0 || y + 1.3 > line(x) - 1.4 || [x - w / 2, x + w / 2].some((q) => inside(o, q, y, 1.3) || inside(o, q, y + 1, 1.3))) continue;
        k.quad('glass', at(x - w / 2, y, .14), at(x + w / 2, y, .14), at(x + w / 2, y + (near ? .82 : 1.3), .14), at(x - w / 2, y + (near ? .82 : 1.3), .14), hint);
      }
    }
    for (const [p, q, d, hint, n] of [[D, A, -1, [-1, 0, 0], 9], [B, C, 1, [1, 0, 0], 7]]) {
      const at = (t, y, o) => [lerp(p[0], q[0], t) + d * o, y, lerp(p[1], q[1], t)];
      if (near) for (let y = 1.35; y < Math.min(p[2], q[2]) - 1; y += 1.35) k.quad('joint', at(.01, y - .05, .1), at(.99, y - .05, .1), at(.99, y + .05, .1), at(.01, y + .05, .1), hint);
      for (let r = 0, y = 4.7; y < 22; y += near ? 1.35 : 2.7, r++) for (let c = 0; c < n; c++) { if ((c * 5 + r * 3) % 4 === 0) continue; const t = (c + .5 + (r % 2) * .3) / (n + .5), w = (near ? 1.3 : 1.8) / 40; k.quad('glass', at(t - w, y, .14), at(t + w, y, .14), at(t + w, y + (near ? .82 : 1.3), .14), at(t - w, y + (near ? .82 : 1.3), .14), hint); }
    }

    // Plinth, ramps and stairs: planes that rise from the quay and from the street to the urban room.
    const slab = (ring, h, edge) => { k.poly('paving', ring.map(([x, z]) => [x, h(x), z]), [0, 1, 0]); ring.forEach(([x, z], i) => { const [u, v] = ring[(i + 1) % ring.length]; if (edge.includes(i)) k.quad('panel', [x, 0, z], [u, 0, v], [u, h(u), v], [x, h(x), z], [v - z, 0, x - u]); }); };
    const up = (x) => Math.max(.06, FLOOR * (x + 68) / 72.8), down = (x) => Math.max(.06, FLOOR - 5 * (x - 17.4) / 67);
    slab([[-69.4, -28.8], [-67.6, -40.4], [5.6, -31], [4.8, riverAt(4.8, 0)[2]], [-40.3, -17.4]], (x) => Math.min(FLOOR, up(x)), [0, 1, 2, 4]);
    slab([[17.4, 35.7], [17.6, townAt(17.6, 0)[2]], [54.2, 14.4], [85.6, 25], [83.5, 40.6]], down, [2, 3, 4]);
    slab([[-7.2, 33.9], [-12.6, townAt(-12.6, 0)[2]], [17.6, townAt(17.6, 0)[2]], [17.8, 28], [-2.6, 26.7]], () => FLOOR, [0, 3, 4]);
    // River stair from the quay to the middle of the room, and the seating steps on the ramp.
    k.within({ x: 14.6, z: riverAt(14.6, 0)[2] }, () => k.stairs('paving', 0, 0, 17.6, 0, FLOOR, 26, .34));
    if (near) for (let i = 0; i < 22; i++) { const x = -60 + i * 2.6, z = -40.4 + (x + 67.6) * 9.4 / 73.2; k.block('joint', [x, up(x) + .05, z + 4.2], [.12, .12, 7.4], { skip: 'b' }); }
    if (near) for (let i = 0; i < 24; i++) { const x = 20 + i * 2.6; k.block('joint', [x, down(x) + .05, townAt(x, 0)[2] + 11 + i * .4], [.12, .12, 15], { skip: 'b' }); }
    // Columns and glazing bars of the foyer front.
    for (let x = 6.5; x < 23; x += near ? 2.7 : 8) k.bar('frame', townAt(x, 0, .2), townAt(x, FLOOR - .1, .2), near ? .16 : .5, near ? .16 : .4);
  });
  return k.finish();
}

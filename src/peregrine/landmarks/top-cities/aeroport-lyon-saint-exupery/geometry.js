// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './aeroport-lyon-saint-exupery-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out: every terminal is an arc or a ring round its own centre, read off the mapped outlines, the orthophoto
// and the LiDAR surface. Angles are degrees, 0 east and 90 south. y = 0 is the forecourt.
const DISC = [-67.5, 232], FAN = [-70.1, 239.3], SOUTH = [-9, -3.3], NORTH = [74, -318];
const pol = ([x, z], r, a) => [x + r * Math.cos(a * Math.PI / 180), z + r * Math.sin(a * Math.PI / 180)];
/** The two quilted roofs: pitch of the pyramids and the measured height at each node [radius, y on the pyramid axis, y between]. */
const QUILT = {
  south: { c: SOUTH, a: -27.3, p: 6.26, n: 16, e0: [94.5, 9.3, 8.7], low0: [98, 8.4], pk1: [108.7, 13.9], low1: [118, 9.05], pk2: [126.7, 14.6], low2: [137.7, 8.35], e1: [141.5, 9.3, 8.6] },
  north: { c: NORTH, a: 12.7, p: 6.2, n: 8, e0: [94.7, 9.3, 8.7], low0: [98.5, 8.3], pk1: [109.8, 13.7], low1: [119, 9.2], pk2: [128, 14.4], low2: [139, 8.45], e1: [142, 9.4, 8.7] },
};
const HOLES = [[9.5, 69], [96, 164.6], [188.5, 246.3], [274, 341.5]];
const lerp = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), mid = (a, b) => lerp(a, b, .5);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { seam: 'quilt', lit: 'glass', void: 'glass', sky: 'glass', equip: 'concrete' } }), { near } = k;
  const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const at = ([x, z], y) => [x, y, z], UP = [0, 1, 0], DOWN = [0, -1, 0];
  /** Square bar w wide and h high from p to q; `skip` drops ends (e). */
  function bar(mat, p, q, w, h, skip = '') {
    const d = unit(sub(q, p)), side = unit(Math.hypot(d[0], d[2]) < .05 ? [1, 0, 0] : [-d[2], 0, d[0]]), c = cross(d, side), up = c.map((v) => v * (c[1] < 0 ? -1 : 1));
    const P = (o, a, b) => o.map((v, i) => v + side[i] * a * w / 2 + up[i] * b * h / 2), face = (a, b, e, f, hint) => k.quad(mat, P(p, a, b), P(p, e, f), P(q, e, f), P(q, a, b), hint);
    face(-1, 1, 1, 1, up); face(-1, -1, 1, -1, up.map((v) => -v)); face(1, -1, 1, 1, side); face(-1, -1, -1, 1, side.map((v) => -v));
    if (skip !== 'e') for (const [o, s] of [[p, -1], [q, 1]]) k.quad(mat, P(o, -1, -1), P(o, 1, -1), P(o, 1, 1), P(o, -1, 1), d.map((v) => v * s));
  }
  /** Turned strip round a centre: profile [[r, y], …] from the foot up on the outside; a falling profile faces inward. */
  const turn = (mat, c, profile, a0, a1, n) => k.lathe(mat, c[0], c[1], profile, n, { from: a0 * Math.PI / 180, sweep: (a1 - a0) * Math.PI / 180, crisp: true });
  /** Post standing against a wall on an arc, `s` = 1 outside, -1 inside. */
  const post = (mat, c, r, a, y0, y1, w, d, s, skip = '') => { const p = pol(c, r + s * d / 2, a); k.block(mat, [p[0], (y0 + y1) / 2, p[1]], [d, y1 - y0, w], { r: a * Math.PI / 180, skip: 'bt' + (s > 0 ? 'w' : 'e') + skip }); };
  /** One storey of glass on an arc, some bays lit. */
  function glazed(c, r, y0, y1, a0, a1, n, s, seed) {
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, m = (a + b) / 2, p = pol(c, r, a), q = pol(c, r, b), t = [s * Math.cos(m * Math.PI / 180), 0, s * Math.sin(m * Math.PI / 180)]; k.quad((i * 7 + seed) % 5 < 2 ? 'lit' : 'glass', at(p, y0), at(q, y0), at(q, y1), at(p, y1), t); }
  }
  /** Straight-sided building: courses stacked in one plane and slim posts in front. */
  function stack(ring, layers, { skip = [], posts, cap, top = true } = {}) {
    for (const [mat, y0, y1] of layers) k.walls(mat, ring, y0, y1, null, { keep: true, skip });
    const y = layers.at(-1)[2]; if (top) k.flat(cap || layers.at(-1)[0], ring, y);
    if (posts) ring.forEach((p, i) => { if (skip.includes(i)) return; const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / (posts.pitch * (near ? 1 : 2))), r = Math.atan2(q[1] - p[1], q[0] - p[0]); if (n < (near ? 2 : 1)) return; k.within({ x: p[0], z: p[1], r }, () => { for (let j = 0; j < n; j++) k.block(posts.mat, [(j + .5) * L / n, (posts.y0 + posts.y1) / 2, near ? -.25 : -.5], [near ? posts.w : posts.w * 1.8, posts.y1 - posts.y0, near ? .5 : 1], { skip: 'bts' }); }); });
  }
  const cw = (ring) => { let a = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a > 0 ? ring : [...ring].reverse(); };

  terminal1(); crescentSouth(); centre(); crescentNorth(); northBlock();
  return k.finish();

  // --- quilted roof: warped lozenges between high and low nodes, each smooth, meeting in creases -------------------
  function quilt(Q, m0, m1) {
    const N = near ? 4 : 2, node = ([r, y, y2], i) => at(pol(Q.c, r, Q.a + i * Q.p), y2 !== undefined && i % 1 ? y2 : y);
    const edge = (a, b, s) => (t) => { const p = lerp(a, b, t); return [p[0], p[1] - s * 4 * t * (1 - t), p[2]]; };
    /** Lozenge on corners a b c d; `sag` for sides ab, dc, ad, bc. */
    function patch(a, b, c, d, sag, tie) {
      const c0 = edge(a, b, sag[0]), c1 = edge(d, c, sag[1]), d0 = edge(a, d, sag[2]), d1 = edge(b, c, sag[3]), g = [];
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = i / N, v = j / N, A = lerp(c0(u), c1(u), v), B = lerp(d0(v), d1(v), u), C = lerp(lerp(a, b, u), lerp(d, c, u), v); g.push(A.map((x, q) => x + B[q] - C[q])); }
      const id = (i, j) => j * (N + 1) + i, n = g.map(() => [0, 0, 0]);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = [id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)]; let f = cross(sub(g[q[2]], g[q[0]]), sub(g[q[3]], g[q[1]])); if (f[1] < 0) f = f.map((v) => -v); for (const v of q) n[v] = n[v].map((x, w) => x + f[w]); }
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = [id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)]; k.smooth('quilt', q.map((v) => g[v]), q.map((v) => n[v])); }
    }
    /** Batten along a crease. */
    function crease(p, q) { if (!near) return; const f = edge(p, q, .5), d = unit([q[0] - p[0], 0, q[2] - p[2]]), w = .2; for (let i = 0; i < 3; i++) { const a = f(.03 + .94 * i / 3), b = f(.03 + .94 * (i + 1) / 3), o = (v, s) => [v[0] - d[2] * w * s, v[1] + .22, v[2] + d[0] * w * s]; k.quad('seam', o(a, -1), o(a, 1), o(b, 1), o(b, -1), UP); } }
    for (let i = 0; i < Q.n; i++) {
      const l = i - .5, r = i + .5, P1 = node(Q.pk1, i), P2 = node(Q.pk2, i), L0 = node(Q.low0, l), R0 = node(Q.low0, r), L1 = node(Q.low1, l), R1 = node(Q.low1, r), L2 = node(Q.low2, l), R2 = node(Q.low2, r);
      patch(P1, R1, P2, L1, [.5, .5, .5, .5]);
      for (const [p, q] of [[P1, L0], [P1, R0], [P1, L1], [P1, R1], [P2, L1], [P2, R1], [P2, L2], [P2, R2]]) crease(p, q);
      for (const [P, A, B, E] of [[P1, L0, R0, Q.e0], [P2, L2, R2, Q.e1]]) { const m = node(E, i); patch(P, B, m, A, [.5, 0, .5, 0]); k.poly('quilt', [A, m, node(E, l)], UP); k.poly('quilt', [B, m, node(E, r)], UP); }
      if (i < Q.n - 1) { patch(R0, node(Q.pk1, i + 1), R1, P1, [.5, .5, .5, .5]); patch(R1, node(Q.pk2, i + 1), R2, P2, [.5, .5, .5, .5]); }
    }
    // Half lozenges at the two ends.
    for (const [i, h] of [[0, -.5], [Q.n - 1, Q.n - .5]]) for (const [pk, a, b] of [[Q.pk1, Q.low0, Q.low1], [Q.pk2, Q.low1, Q.low2]]) patch(node(pk, i), node(b, h), node([pk[0], 10.5], h), node(a, h), [.5, -.5, .5, -.5]);
    const line = (h) => [node(Q.e0, h), node(Q.low0, h), node([Q.pk1[0], 10.5], h), node(Q.low1, h), node([Q.pk2[0], 10.6], h), node(Q.low2, h), node(Q.e1, h)];
    // Eaves: a rippled fascia, the soffit behind it and the closing face at the ends.
    for (let i = 0; i < Q.n; i++) for (const [E, s] of [[Q.e0, -1], [Q.e1, 1]]) for (const h of [i - .5, i]) { const p = node(E, h), q = node(E, h + .5), t = pol([0, 0], s, Q.a + (h + .25) * Q.p); k.quad('band', p, q, [q[0], 8.1, q[2]], [p[0], 8.1, p[2]], [t[0], 0, t[1]]); }
    const A0 = Q.a - Q.p / 2, A1 = Q.a + (Q.n - .5) * Q.p;
    for (const [a, h, s, foot] of [[A0, -.5, -1, m0], [A1, Q.n - .5, 1, m1]]) { if (foot === null) continue; const L = line(h), t = (a + 90 * s) * Math.PI / 180, n = [Math.cos(t), 0, Math.sin(t)]; for (let i = 0; i < 6; i++) k.quad('band', L[i], L[i + 1], [L[i + 1][0], foot, L[i + 1][2]], [L[i][0], foot, L[i][2]], n); }
    return [A0, A1];
  }
  /** Two storeys of glass under an eave on an arc, on the forecourt side (s = -1) or the apron side (1). */
  function facade(c, r, a0, a1, bays, s, top, seed) {
    const n = near ? bays : Math.round(bays / 2), slab = r + s * 1.1, T = (mat, prof) => turn(mat, c, s > 0 ? prof : [...prof].reverse(), a0, a1, n);
    glazed(c, r, 0, 3.7, a0, a1, n, s, seed); T('concrete', [[r, 3.7], [slab, 3.7], [slab, 4.9], [r, 4.9]]); glazed(c, r, 4.9, top - .7, a0, a1, n, s, seed + 3); T('concrete', [[r, top - .7], [r, top]]);
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; post('concrete', c, r, a, 0, 3.7, near ? .5 : .9, near ? .6 : .9, s); post('steel', c, r, a, 4.9, top - .7, near ? .22 : .5, near ? .35 : .7, s); if (near && i < n) post('steel', c, r, a + (a1 - a0) / n / 2, 4.9, top - .7, .14, .25, s); }
  }

  // --- Terminal 1: the disc, the fan before it and the low links -----------------------------------------------------
  function terminal1() {
    const Y = 16.7, U = 15.9, R = 88.7, W0 = 234.1, W1 = 280.2, big = near ? 84 : 42, small = near ? 12 : 6, ring = near ? 2 : 1;
    const seg = (a, b) => Math.max(2, Math.round((b - a) / (near ? 4 : 9)));
    // Roof: outer ring, the four arms between the sunk gardens, and the hub.
    turn('roof', DISC, [[R, Y], [51, Y]], W1, W0 + 360, big); turn('roof', DISC, [[R, Y], [51, Y]], W0, W1, small);
    HOLES.forEach(([a, b], i) => {
      const next = HOLES[(i + 1) % 4][0] + (i === 3 ? 360 : 0); turn('roof', DISC, [[51, Y], [23, Y]], b, next, seg(b, next));
      // Garden: glazed all round, planted strips between pale ribs, a pale curved path and a dark service slot.
      const n = seg(a, b), f = 12.9; turn('glass', DISC, [[51, Y], [51, f]], a, b, n); turn('glass', DISC, [[23, f], [23, Y]], a, b, n);
      for (const [t, s] of [[a, 1], [b, -1]]) { const p = pol(DISC, 23, t), q = pol(DISC, 51, t), h = pol([0, 0], 1, t + 90 * s); k.quad('glass', at(p, f), at(q, f), at(q, Y), at(p, Y), [h[0], 0, h[1]]); }
      const slot = i % 2 ? [a, a + 5] : [b - 5, b], g = i % 2 ? [a + 5, b] : [a, b - 5]; turn('void', DISC, [[51, f], [23, f]], ...slot, 1);
      const m = near ? 6 : 3, w = (g[1] - g[0]) / m, rib = near ? .9 : 0; for (let j = 0; j < m; j++) { turn('plant', DISC, [[51, f], [23, f]], g[0] + j * w, g[0] + (j + 1) * w - rib, near ? 2 : 1); if (rib) turn('band', DISC, [[51, f], [23, f]], g[0] + (j + 1) * w - rib, g[0] + (j + 1) * w, 1); }
      turn('band', DISC, [[44.6, f], [44.6, f + .6], [43.4, f + .6], [43.4, f]], g[0] + .3, g[1] - .3, n);
      if (near) for (let j = 0; j < 4; j++) { const p = pol(DISC, 27 + j * 6.4, (slot[0] + slot[1]) / 2); k.block('equip', [p[0], f + 1, p[1]], [4.4, 2, 1.7], { r: (slot[0] + slot[1]) / 2 * Math.PI / 180 }); }
    });
    turn('roof', DISC, [[23, Y], [14, 16.85], [7, 17.15], [3.6, 17.45]], 0, 360, near ? 36 : 18); turn('sky', DISC, [[3.6, 17.45], [2.6, 17.75], [0, 17.95]], 0, 360, near ? 12 : 6);
    // Edge: thin plate with an upstand, soffit, and a rail near.
    turn('roof', DISC, [[R, U], [R, Y + .35], [R - .5, Y + .35], [R - .5, Y]], W1, W0 + 360, big); turn('soffit', DISC, [[82, U], [R, U]], W1, W0 + 360, big);
    // Fan roof: arc, two straight sides, closed on the disc.
    const RF = 154.7, F0 = 237.3, F1 = 280, arc = Array.from({ length: small + 1 }, (_, i) => pol(FAN, RF, F0 + (F1 - F0) * i / small)), back = Array.from({ length: small + 1 }, (_, i) => pol(DISC, R, W1 + (W0 - W1) * i / small)), fan = [...arc, ...back];
    k.flat('roof', fan, Y); k.flat('soffit', fan, U, false); turn('roof', FAN, [[RF, U], [RF, Y + .35], [RF - .5, Y + .35], [RF - .5, Y]], F0, F1, small);
    for (const [p, q, h] of [[arc[0], back.at(-1), -1], [arc.at(-1), back[0], 1]]) k.quad('roof', at(p, U), at(q, U), at(q, Y), at(p, Y), [h, 0, .2 * -h]);
    // Blue rooflight on the line where fan and disc meet.
    const S0 = 237.5, S1 = 272.5, m = 7; for (let i = 0; i < m; i++) { const a = S0 + (S1 - S0) * i / m, b = S0 + (S1 - S0) * (i + 1) / m - (near ? .35 : 0); turn('sky', DISC, [[102, Y], [102, 17.55], [92, 17.85], [92, Y]], a, b, near ? 2 : 1); for (const [t, s] of [[a, -1], [b, 1]]) if (near || (i === 0 && s < 0) || (i === m - 1 && s > 0)) { const p = pol(DISC, 92, t), q = pol(DISC, 102, t), h = pol([0, 0], 1, t + 90 * s); k.quad('sky', at(p, Y), at(q, Y), at(q, 17.55), at(p, 17.85), [h[0], 0, h[1]]); } }
    if (near) { // roof seams, small rooflights, edge rail
      const line = (c, r0, r1, a, h = .24) => { const p = pol(c, r0, a), q = pol(c, r1, a), t = pol([0, 0], .16, a + 90), o = (v, s) => [v[0] + t[0] * s, Y + h, v[1] + t[1] * s]; k.quad('soffit', o(p, -1), o(p, 1), o(q, 1), o(q, -1), UP); };
      for (let a = 5; a < 360; a += 10) if (a < W0 || a > W1) line(DISC, 52, 87.6, a); for (let a = 241; a < 279; a += 4.6) line(FAN, a < 274 ? 112 : 97, 153.6, a);
      for (let i = 0; i < 24; i++) for (const [r, o] of [[62, 0], [75, 7.5]]) { const a = i * 15 + 2 + o; const p = pol(DISC, r, a); k.block('band', [p[0], Y + .35, p[1]], [1.1, .7, 1.1]); }
      for (const [c, r, a, b, n] of [[DISC, R - .25, W1, W0 + 360, 84], [FAN, RF - .25, F0, F1, 14]]) { turn('steel', c, [[r - .06, Y + 1], [r + .06, Y + 1], [r + .06, Y + 1.14], [r - .06, Y + 1.14], [r - .06, Y + 1]], a, b, n); for (let i = 0; i <= n; i++) { const p = pol(c, r, a + (b - a) * i / n); k.block('steel', [p[0], Y + .67, p[1]], [.1, .68, .1], { skip: 'bt' }); } }
    }
    // Leaning glass over a set-back ground floor, inside a ring of V struts.
    const shell = (c, r, a0, a1, bays, lean) => {
      const n = near ? bays : Math.round(bays / 2), out = r + 2.6, top = out + lean;
      glazed(c, r, 0, 5.4, a0, a1, n, 1, 1); turn('band', c, [[r, 5.4], [out, 5.4], [out, 6.3]], a0, a1, n);
      for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, h = pol([0, 0], 1, (a + b) / 2); k.quad((i * 3) % 7 < 2 ? 'lit' : 'glass', at(pol(c, out, a), 6.3), at(pol(c, out, b), 6.3), at(pol(c, top, b), U), at(pol(c, top, a), U), [h[0], -.4, h[1]]); }
      for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, w = near ? .2 : .5; bar('steel', at(pol(c, out + (near ? .12 : .32), a), 6.3), at(pol(c, top + (near ? .12 : .32), a), U), w, near ? .4 : .64, 'e'); post('steel', c, r, a, 0, 5.4, near ? .3 : .7, near ? .4 : .7, 1); }
      for (const f of near ? [.33, .66] : [.5]) { const q = out + lean * f, y = 6.3 + (U - 6.3) * f, h = near ? .12 : .25, o = near ? .3 : .6; turn('steel', c, [[q, y - h], [q + o, y - h], [q + o, y + h], [q, y + h]], a0, a1, n); }
      return [r, out, top];
    };
    const struts = (c, foot, head, list, half) => { for (const a of list) for (const s of [-1, 1]) bar('steel', at(pol(c, foot, a + s * .25), 0), at(pol(c, head, a + s * half), U - .02), near ? .42 : .75, near ? .5 : .75, 'e'); };
    shell(DISC, 79.4, 281.5, 592.5, 100, 4.2);
    const walk = [18, 50, 63, 105, 140.5, 319, 344]; struts(DISC, 85.2, 87.9, Array.from({ length: 34 }, (_, i) => 286 + i * 9.1).filter((a) => a < 590 && walk.every((w) => Math.abs((a - w + 540) % 360 - 180) > 3.2)), 2.7);
    const f0 = 239.4, f1 = 277.9, [r0, r1, r2] = shell(FAN, 138.4, f0, f1, 24, 6); struts(FAN, 147.6, 153.8, Array.from({ length: 8 }, (_, i) => 241.3 + i * 4.95), 2.2);
    for (const [a, s, foot] of [[f0, -1, 86], [f1, 1, 86]]) { // side walls of the fan, in the plane of the last bay
      const P = (r, y) => at(pol(FAN, r, a), y), h = pol([0, 0], 1, a + 90 * s), n = [h[0], 0, h[1]], z = near ? 9 : 5;
      for (let i = 0; i < z; i++) { const p = foot + (r0 - foot) * i / z, q = foot + (r0 - foot) * (i + 1) / z; k.quad(i % 4 === 1 ? 'lit' : 'glass', P(p, 0), P(q, 0), P(q, 5.4), P(p, 5.4), n); k.quad(i % 4 === 2 ? 'lit' : 'glass', P(p, 6.3), P(q, 6.3), P(q, U), P(p, U), n); const w = pol(FAN, p + .4, a); k.block('steel', [w[0] + n[0] * (near ? .2 : .32), U / 2, w[1] + n[2] * (near ? .2 : .32)], [near ? .3 : .7, U, near ? .4 : .64], { r: a * Math.PI / 180, skip: 'bt' }); }
      k.quad('band', P(foot, 5.4), P(r0, 5.4), P(r0, 6.3), P(foot, 6.3), n); k.quad('band', P(r0, 5.4), P(r1, 5.4), P(r1, 6.3), P(r0, 6.3), n); k.poly('glass', [P(r0, 6.3), P(r1, 6.3), P(r2, U), P(r0, U)], n);
    }
    // Low link behind the crescent, and the glazed corner that ties the quilted hall to it.
    const hall = cw([[-46.8, 86.2], [-30, 89.6], [-17.3, 91], [-4, 90.8], [8.6, 89.5], [17.4, 130], [18.4, 135.4], [10.9, 136.2], [-7.9, 137.2], [-29.3, 136.1], [-53, 132.2]]);
    stack(hall, [['glass', 0, 3.8], ['concrete', 3.8, 4.8], ['glass', 4.8, 8.8], ['band', 8.8, 10.05]], { cap: 'roof', posts: { mat: 'steel', pitch: 4.2, y0: 0, y1: 8.8, w: .3 }, skip: hall.map((p, i) => i).filter((i) => hall[i][0] < -46 && hall[(i + 1) % hall.length][0] < -46) });
    if (near) k.quad('band', [-51, 10.3, 123.6], [16, 10.3, 125.4], [16.1, 10.3, 126.1], [-51.1, 10.3, 124.3], UP);
    const p2 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), low = cw([[8.9, 91], [23.8, 85.3], [40.1, 129.4], [41.5, 135.4], [44.3, 143.4], [-3.4, 184.4], [-8, 178.2], [24.4, 150.5], [20.6, 134.8], [17.6, 130.4]]);
    stack(low, [['glass', 0, 3.8], ['concrete', 3.8, 4.8], ['glass', 4.8, 7.8], ['band', 7.8, 8.85]], { cap: 'roof', posts: { mat: 'steel', pitch: 4.2, y0: 0, y1: 7.8, w: .3 }, skip: low.map((p, i) => i).filter((i) => { const q = low[(i + 1) % low.length]; return Math.abs(p2(low[i], q) - 47) < 1; }) });
    // Fixed walkways out to the stands.
    pier([[14, 203], [48, 193.4]], 6.6, 9.8); pier([[8, 256], [20.6, 260]], 9, 10.2); pier([[-16, 294], [-4.6, 324]], 6.6, 10.4); pier([[-33, 302], [-14.8, 361]], 6.6, 10.05); pier([[-87.5, 306], [-96, 341]], 6.6, 10.1); pier([[-128, 279.5], [-166.8, 314.4]], 6.6, 10.2);
    const pod = Array.from({ length: 12 }, (_, i) => { const a = i * 30; const c = pol([0, 0], 1, a); return [32 + c[0] * 12.4 * (Math.abs(c[0]) > .9 ? 1 : 1.12), 264.7 + c[1] * 7.6]; });
    k.within({}, () => stack(cw(pod), [['glass', 0, 5.4], ['band', 5.4, 6.2], ['glass', 6.2, 8.9], ['band', 8.9, 9.95]], { cap: 'roof', posts: { mat: 'steel', pitch: 3, y0: 0, y1: 8.9, w: .3 } }));
  }
  /** Raised walkway from p to q, w wide, on paired posts, roof at y. */
  function pier([p, q], w, y) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]);
    k.within({ x: p[0], z: p[1], r }, () => {
      const R = cw([[0, -w / 2], [L, -w / 2], [L, w / 2], [0, w / 2]]), y0 = y - 4.1; for (const [mat, a, b] of [['steel', y0, y0 + .7], ['glass', y0 + .7, y - .9], ['steel', y - .9, y]]) k.walls(mat, R, a, b, null, { keep: true, skip: [3] }); k.flat('roof', R, y); k.flat('steel', R, y0, false);
      const n = Math.max(1, Math.round(L / 14)); for (let i = 0; i < n; i++) for (const s of [-1, 1]) k.block('steel', [L * (i + 1) / n - 1.4, y0 / 2, s * (w / 2 - .6)], [near ? .6 : .9, y0, near ? .6 : .9], { skip: 'bt' });
      if (near) { const m = Math.round(L / 3.4); for (let i = 1; i < m; i++) for (const s of [-1, 1]) k.block('steel', [L * i / m, y - 2.15, s * (w / 2 + .14)], [.18, 2.5, .28], { skip: s > 0 ? 'btn' : 'bts' }); }
    });
  }

  // --- the older crescent, south arm: quilted all through, a white shed roof at its north end ------------------------
  function crescentSouth() {
    const Q = QUILT.south, [a0, a1] = quilt(Q, 8.1, 8.6); eaves(Q, a0, a1, 97, 139);
    facade(SOUTH, 97, a0, a1, 32, -1, 8.1, 2); facade(SOUTH, 139, a0, a1, 40, 1, 8.1, 4);
    for (const p of [[[131.3, 13.7], [137.4, 16.9], [134.8, 30.2], [128, 30.9]], [[110.5, 71.7], [114.7, 77.1], [106.7, 88.2], [100.2, 86]], [[67.1, 115.7], [68.7, 122.3], [56.8, 128.7], [52, 124.1]], [[125.5, -47.7], [132.4, -47.4], [135.9, -34.3], [129.9, -30.6]]]) stub(p, SOUTH, 8);
    // Shed: w across from the forecourt, s along to the quilt. It rises from the saw-tooth to the apron side.
    const O = [44.7, -103.1], D = [.497, .868], N = [.868, -.497], P = (w, s, y) => [O[0] + N[0] * w + D[0] * s, y, O[1] + N[1] * w + D[1] * s], prof = [[0, 8.3], [3, 8.6], [7, 9.6], [12, 10.5], [17, 11.1], [21, 11.5], [26, 12.1], [32.8, 11.7]];
    const e0 = pol(SOUTH, Q.e0[0], a0 + .4), e1 = pol(SOUTH, Q.e1[0], a0 + .4), W = ([x, z]) => [(x - O[0]) * N[0] + (z - O[1]) * N[1], (x - O[0]) * D[0] + (z - O[1]) * D[1]], q0 = W(e0), q1 = W(e1), end = (w) => q0[1] + (q1[1] - q0[1]) * (w - q0[0]) / (q1[0] - q0[0]), start = (w) => (w < 17 ? -8 : 12.5);
    for (let i = 0; i < prof.length - 1; i++) { const [w, y] = prof[i], [v, u] = prof[i + 1], s = start((w + v) / 2); k.quad('quilt', P(w, s, y), P(v, s, u), P(v, end(v), u), P(w, end(w), y), UP); const n = [D[0], 0, D[1]]; k.quad('band', P(w, end(w), y), P(v, end(v), u), P(v, end(v), 8.1), P(w, end(w), 8.1), n); }
    const V = 32.8, A = 45.2; // apron side, with the narrower bay beside the quilt
    k.quad('quilt', P(V, 45, 10.4), P(A, 45, 10.4), P(A, end(A), 10.4), P(V, end(V), 10.4), UP); k.quad('band', P(V, 45, 10.4), P(V, end(V), 10.4), P(V, end(V), 11.7), P(V, 45, 11.7), [N[0], 0, N[1]]); k.quad('band', P(V, end(V), 8.1), P(A, end(A), 8.1), P(A, end(A), 10.4), P(V, end(V), 10.4), [D[0], 0, D[1]]);
    const side = (p, q, layers, hint, w = 0) => { for (const [mat, y0, y1] of layers) k.quad(mat, [p[0], y0, p[2]], [q[0], y0, q[2]], [q[0], y1, q[2]], [p[0], y1, p[2]], hint); if (!w) return; const L = Math.hypot(q[0] - p[0], q[2] - p[2]), n = Math.round(L / (near ? 4 : 8)); for (let i = 1; i < n; i++) { const c = lerp(p, q, i / n); k.block('steel', [c[0] + hint[0] * (near ? .2 : .45), 4, c[2] + hint[2] * (near ? .2 : .45)], [near ? .3 : .7, 8, near ? .4 : .9], { r: Math.atan2(q[2] - p[2], q[0] - p[0]), skip: 'bt' }); } };
    const H = (y) => [['glass', 0, 3.7], ['concrete', 3.7, 4.9], ['lit', 4.9, 7.4], ['band', 7.4, y]];
    side(P(0, -8, 0), P(0, end(0), 0), H(8.3), N.map((v) => -v).flatMap((v, i) => (i ? [0, v] : [v])), 1); side(P(V, 12.5, 0), P(V, 45, 0), H(11.7), [N[0], 0, N[1]], 1); side(P(V, 45, 0), P(A, 45, 0), H(10.4), [-D[0], 0, -D[1]], 1); side(P(A, 45, 0), P(A, end(A), 0), H(10.4), [N[0], 0, N[1]], 1);
    side(P(0, -8, 0), P(17, -8, 0), H(8.3), [-D[0], 0, -D[1]], 1); k.poly('band', [P(0, -8, 8.3), P(17, -8, 8.3), P(17, -8, 11.1), P(12, -8, 10.5), P(7, -8, 9.6), P(3, -8, 8.6)], [-D[0], 0, -D[1]], [[0, 1, 5], [1, 4, 5], [1, 3, 4], [1, 2, 3]]);
    // Saw-tooth glazing cut into the low edge.
    if (near) for (let i = 0; i < 6; i++) { const s = -1 + i * 9.4; k.poly('void', [P(.4, s, 8.72), P(.4, s + 6.4, 8.72), P(6.6, s + 1, 9.86), P(3, s + .4, 8.98)], UP, [[0, 1, 3], [1, 2, 3]]); }
  }
  /** Flat soffit under both eaves of a quilt. */
  function eaves(Q, a0, a1, rin, rout) { const n = near ? Q.n : Q.n / 2; turn('soffit', Q.c, [[Q.e0[0], 8.1], [rin, 8.1]], a0, a1, n); turn('soffit', Q.c, [[rout, 8.1], [Q.e1[0], 8.1]], a0, a1, n); }
  function stub(p, c, y) { // boarding-bridge root: starts at the wall under the eave
    const [a, b, d, e] = p, back = (q) => { const m = [c[0] - q[0], c[1] - q[1]], l = Math.hypot(...m), t = 2.2 / l; return [q[0] + m[0] * t, q[1] + m[1] * t]; }, R = cw([back(a), b, d, back(e)]);
    for (const [mat, y0, y1] of [['glass', 0, 3.6], ['concrete', 3.6, 4.5], ['glass', 4.5, 7], ['band', 7, y - .06]]) k.walls(mat, R, y0, y1, null, { keep: true }); k.flat('band', R, y - .06);
  }

  // --- the square block between the two arms --------------------------------------------------------------------------
  function centre() {
    k.within({ x: 78.2, z: -147.9, r: Math.atan2(64.5, 38) }, () => {
      const S = 37.4, B = 34.9, T = 26.8, sq = (h) => cw([[-h, -h], [h, -h], [h, h], [-h, h]]), nb = near ? 14 : 7;
      const rows = (n, L, y0, y1, w, lit) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w, y0, y1, depth: .42, glass: (i * 5 + lit) % 7 < 3 ? 'lit' : 'glass', mull: near ? 1 : 0 }));
      k.walls('concrete', sq(B), 0, 13.5, (i, L) => [[.6, 3.9], [5.4, 8.4], [9.9, 12.6]].flatMap(([a, b], f) => rows(nb, L, a, b, L / nb - 1.1, i + f * 2)));
      k.walls('concrete', sq(S), 13.5, 14.7); k.flat('concrete', sq(S), 13.5, false, [[...sq(B)].reverse()]); k.flat('concrete', sq(S), 14.7, true, [[...sq(T)].reverse()]);
      k.walls('concrete', sq(T), 14.7, 22.3, (i, L) => [[15.7, 18], [18.9, 21.2]].flatMap(([a, b], f) => rows(near ? 20 : 9, L, a, b, L / (near ? 20 : 9) - .7, i * 3 + f))); k.flat('roof', sq(T), 22.3, true, [[...sq(13.4)].reverse()]);
      // Kerbs, the raised core and its dark light well.
      const kerb = (h, w, y, t) => { k.walls('concrete', sq(h), y, y + t, null, { keep: true }); k.walls('concrete', [...sq(h - w)].reverse(), y, y + t, null, { keep: true }); k.flat('concrete', sq(h), y + t, true, [[...sq(h - w)].reverse()]); };
      if (near) { kerb(S - .3, .5, 14.7, .5); kerb(T - .3, .5, 22.3, .6); kerb(20.5, .4, 22.3, .5); }
      k.walls('concrete', sq(13.4), 22.3, 23.8); k.flat('equip', sq(13.4), 23.8, true, [[...sq(4.6)].reverse()]); k.walls('void', [...sq(4.6)].reverse(), 20.5, 23.8, null, { keep: true }); k.flat('void', sq(4.6), 20.5);
      for (const v of [-1.7, 1.7]) { k.block('equip', [v, 23.2, 0], [near ? .4 : .8, .5, 9.2], { skip: 'ns' }); if (near) k.block('equip', [0, 23.21, v], [9.2, .46, .4], { skip: 'ew' }); }
      for (const [x, z, w, h, d] of near ? [[-17, -9, 3, 1.7, 9], [-17, 6, 3, 1.3, 7], [17.2, -3, 3.4, 1.9, 12], [17, 10, 3, 1.4, 5], [-6, -17.4, 8, 1.6, 3], [6, -17, 7, 2.4, 3.6], [4, 17.2, 13, 1.5, 3.2], [-10, 17, 6, 2.6, 3.4]] : [[17.2, 1, 4, 1.9, 18], [0, -17.2, 20, 1.8, 4], [-3, 17.2, 20, 1.8, 4]]) k.block('equip', [x, 22.3 + h / 2, z], [w, h, d]);
      k.block('equip', [8.5, 24.75, -8.5], [4.4, 1.9, 4.4]);
    });
  }

  // --- the north arm: quilted hall, ribbed hall with its spine, and the broad pale roof on the apron side ------------
  function crescentNorth() {
    const Q = QUILT.north, [a0, a1] = quilt(Q, null, 8.1), b0 = -28, nb = near ? 12 : 6; eaves(Q, a0, a1, 97, 140.5);
    facade(NORTH, 97, a0, a1, 16, -1, 8.1, 1); facade(NORTH, 97.4, b0, a0, 12, -1, 8.1, 3);
    // Ribbed hall. Section measured on the LiDAR; five dimples each side of the spine.
    turn('band', NORTH, [[95, 9.3], [95, 8.1]], b0, a0 + .3, nb); turn('soffit', NORTH, [[95, 8.1], [97.4, 8.1]], b0, a0, nb);
    const sect = [[95, 9.3], [101.2, 9.3], [103, 10.1], [106, 11.75], [109.6, 12.6]], over = [[127, 12.6], [130, 12.5], [133, 11.8], [135, 10.8], [137, 10.3], [142, 10.72]], ribs = (p) => k.lathe('quilt', NORTH[0], NORTH[1], [...p].reverse(), nb, { from: b0 * Math.PI / 180, sweep: (a0 + .3 - b0) * Math.PI / 180 });
    ribs(sect); ribs(over);
    const n = 6, w = (a0 + .3 - b0) / n, G = (r, a, y) => at(pol(NORTH, r, a), y);
    for (let i = 0; i < n; i++) { const a = b0 + i * w, b = a + w, m = a + w / 2; for (const [o, d] of [[109.6, 115.6], [127, 121.6]]) { const c = 118.6, D = G(d, m, 11.65); for (const t of [[G(o, a, 12.6), G(o, b, 12.6), D], [G(o, a, 12.6), G(c, a, 12.75), D], [G(o, b, 12.6), G(c, b, 12.75), D], [G(c, a, 12.75), G(c, b, 12.75), D]]) k.poly('quilt', t, UP); } }
    turn('glass', NORTH, [[119.3, 12.4], [119.3, 13.4]], b0 + 4, b0 + 28, near ? 8 : 4); turn('glass', NORTH, [[117.9, 13.4], [117.9, 12.4]], b0 + 4, b0 + 28, near ? 8 : 4); turn('roof', NORTH, [[119.3, 13.4], [117.9, 13.4]], b0 + 4, b0 + 28, near ? 8 : 4);
    for (const t of [b0 + 4, b0 + 28]) { const s = t < 0 && t < b0 + 10 ? -1 : 1, h = pol([0, 0], 1, t + 90 * s); k.quad('roof', G(117.9, t, 12.4), G(119.3, t, 12.4), G(119.3, t, 13.4), G(117.9, t, 13.4), [h[0], 0, h[1]]); }
    if (near) for (let i = 0; i < 4; i++) { const p = pol(NORTH, 118.6, b0 + 7 + i * 6); k.block('equip', [p[0], 14.05, p[1]], [2.2, 1.3, 3.2], { r: (b0 + 7 + i * 6) * Math.PI / 180, skip: '' }); }
    // End walls of the ribbed hall, over the north block and over the quilt.
    const all = [...sect, [118.6, 12.75], ...over]; for (const [t, s, foot] of [[b0, -1, 4.7], [a0 + .3, 1, 8.1]]) { const h = pol([0, 0], 1, t + 90 * s); for (let i = 0; i < all.length - 1; i++) k.quad(foot < 6 ? 'concrete' : 'band', G(all[i][0], t, all[i][1]), G(all[i + 1][0], t, all[i + 1][1]), G(all[i + 1][0], t, foot), G(all[i][0], t, foot), [h[0], 0, h[1]]); }
    // Pale outer roof, rising to the apron, on two glazed storeys.
    const E = 60.4, no = near ? 32 : 16; turn('band', NORTH, [[161.6, 11.9], [161.6, 12.85], [142, 10.72]], b0, E, no); turn('band', NORTH, [[142, 10.72], [142, 8.1]], a0 + .3, E, near ? 20 : 10); turn('soffit', NORTH, [[158, 11.9], [161.6, 11.9]], b0, E, no);
    facade(NORTH, 158, b0, E, 52, 1, 11.9, 2);
    for (const [t, s, r] of [[b0, -1, 142], [E, 1, 139]]) { const h = pol([0, 0], 1, t + 90 * s), n2 = [h[0], 0, h[1]]; k.poly('band', [G(r, t, 8.1), G(158, t, 8.1), G(158, t, 11.9), G(161.6, t, 11.9), G(161.6, t, 12.85), G(142, t, 10.72), G(r, t, 10.72)], n2, r === 142 ? [[0, 1, 2], [0, 2, 5], [2, 3, 4], [2, 4, 5]] : [[0, 1, 2], [0, 2, 5], [2, 3, 4], [2, 4, 5], [0, 5, 6]]); k.quad('glass', G(r, t, 0), G(158, t, 0), G(158, t, 8.1), G(r, t, 8.1), n2); }
    if (near) for (let i = 0; i < 14; i++) { const p = pol(NORTH, 151, b0 + 3.4 + i * 6.2); k.block('equip', [p[0], 12, p[1]], [1.4, 1.1, 1.4], { r: (b0 + 3.4 + i * 6.2) * Math.PI / 180 }); }
    stub([[233.1, -314.5], [246.7, -314.7], [246.7, -324.4], [234.1, -324.8]], [74, -318], 8);
    // White vaulted link to the square block.
    const A0 = [85.9, -216.2], A1 = [101.1, -187.1], B0 = pol(NORTH, 95, a1 - .2), B1 = pol(NORTH, 126.5, a1 - .2), L = [[0, 9.9], [.13, 11], [.32, 11.7], [.5, 12], [.68, 11.7], [.86, 10.8], [1, 9.7]], pt = (f, g, y) => at(lerp(lerp(A0, A1, f), lerp(B0, B1, f), g), y), dir = unit([B0[0] - A0[0], 0, B0[1] - A0[1]]), out = [dir[2], 0, -dir[0]];
    for (let i = 0; i < 6; i++) { const [f, y] = L[i], [g, u] = L[i + 1]; k.quad('quilt', pt(f, 0, y), pt(g, 0, u), pt(g, 1, u), pt(f, 1, y), UP); for (const [e, s] of [[0, -1], [1, 1]]) k.quad('band', pt(f, e, y), pt(g, e, u), pt(g, e, e ? 8.6 : 0), pt(f, e, e ? 8.6 : 0), dir.map((v) => v * s)); }
    for (const [f, y, s] of [[0, 9.9, 1], [1, 9.7, -1]]) { const p = pt(f, 0, 0), q = pt(f, 1, 0), h = out.map((v) => v * s); for (const [mat, a, b] of [['glass', 0, 3.7], ['concrete', 3.7, 4.9], ['lit', 4.9, 8.2], ['band', 8.2, y]]) k.quad(mat, [p[0], a, p[2]], [q[0], a, q[2]], [q[0], b, q[2]], [p[0], b, p[2]], h); const m = near ? 10 : 5; for (let i = 1; i < m; i++) { const c = lerp(p, q, i / m); k.block('steel', [c[0] + h[0] * (near ? .2 : .45), 4.1, c[2] + h[2] * (near ? .2 : .45)], [near ? .3 : .7, 8.2, near ? .4 : .9], { r: Math.atan2(dir[2], dir[0]), skip: 'bt' }); } }
  }

  // --- north block and the two long low piers behind it ---------------------------------------------------------------
  function northBlock() {
    const L = [['glass', 0, 3.6], ['concrete', 3.6, 4.7]], outer = cw([[133, -380.5], [117.6, -402.8], [150.9, -426.9], [148.4, -431.3], [167.2, -443.3], [174.8, -431.9], [205.6, -391.3], [193.5, -386], [167, -422], [153, -423.5], [130, -401.5], [140, -386]]);
    const court = cw([[140, -386], [130, -401.5], [153, -423.5], [167, -422], [193.5, -386], [204, -389.4], pol(NORTH, 142, -28), pol(NORTH, 95, -28), [149.9, -359], [133, -380.5]]);
    stack(outer, [['glass', 0, 3.6], ['concrete', 3.6, 4.7], ['lit', 4.7, 6.9], ['band', 6.9, 8.2]], { posts: { mat: 'steel', pitch: 4.6, y0: 0, y1: 6.9, w: .35 } });
    k.flat('roof', court, 4.75); { const p = pol(NORTH, 95, -28), q = [149.9, -359], r = [133, -380.5]; for (const [a, b] of [[p, q], [q, r]]) for (const [mat, y0, y1] of [...L.slice(0, 1), ['concrete', 3.6, 4.75]]) k.quad(mat, at(a, y0), at(b, y0), at(b, y1), at(a, y1), [-1, 0, b === q ? .2 : .6]); }
    if (near) for (let i = 0; i < 10; i++) k.block('band', [136 + i * 2.75, 5.1, -401.5 - i * 1.9], [1.7, .7, 1.7], { r: -.6 });
    const spur = cw([[174.8, -431.9], [186.3, -488.9], [188.6, -488.4], [196.2, -524], [203.5, -520], [210.5, -519.4], [242.2, -527.6], [309.6, -545.5], [362.5, -559.5], [358.8, -572.6], [285.1, -553.3], [207.5, -533], [195.2, -534.8], [190.3, -541.8], [193.7, -567.6], [173.6, -571.8], [170.9, -559.3], [129.6, -573.6], [67.4, -595], [24.2, -609.9], [20, -597.7], [80.5, -575.3], [142.4, -552.9], [168.3, -543.7], [158.9, -494.9], [177.2, -491.2], [167.2, -443.3]]);
    const shared = spur.findIndex((p, i) => { const q = spur[(i + 1) % spur.length]; return p[1] > -445 && q[1] > -445; });
    stack(spur, [['void', 0, 3.6], ['concrete', 3.6, 4.6], ['glass', 4.6, 7], ['band', 7, 8.2]], { skip: [shared], posts: { mat: 'steel', pitch: 5.2, y0: 0, y1: 7, w: .35 } });
  }
}

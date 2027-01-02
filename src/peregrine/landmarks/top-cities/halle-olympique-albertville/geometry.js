// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, offset, outward } from './halle-olympique-albertville-parts.js';
import { SPEC, PALETTES } from './config.js';

// The hall stands on a square grid turned 9.6 degrees. Frame: origin at the crossing of the two high roofs,
// u (x) towards the east leg, w (z) towards the south leg. The whole hall is the same after half a turn.
const H = 21, R = 52, OCT = [[0, -R], [H, -R], [R, -H], [R, 0], [0, R], [-H, R], [-R, H], [-R, 0]];
const max = (u, w) => Math.max(Math.abs(u), Math.abs(w)), sum = (u, w) => Math.abs(u) + Math.abs(w);
// Roof levels fitted to the height survey: high squares, arms, corner cells, middle squares, side cells.
const high = (u, w) => 25 - .065 * max(u, w), arm = (u, w) => 21.35 - .065 * max(u, w), corner = (u, w) => 19.8 - .0615 * sum(u, w), mid = (u, w) => 21.2 - .055 * sum(u, w), side = (u, w) => 18.6 - .062 * sum(u, w);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { skirt: 'panel', sheet: 'panel', foot: 'panel' } }), { near } = k;
  // Facade work in the frame of one wall: x runs along it, -Z is outside.
  const edge = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const slab = (mat, x0, x1, y0, y1, by, skip = 's') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0, y1 - y0, by], { skip });
  const pilaster = (mat, x, w, y0, y1, by = .16) => { slab(mat, x - w / 2, x + w / 2, y0, y1, by, 'sbt'); if (near) { slab(mat, x - w / 2 - .09, x + w / 2 + .09, y0, y0 + .4, by + .1); slab(mat, x - w / 2 - .11, x + w / 2 + .11, y1 - .55, y1, by + .13); } };
  /** Window hood: a cornice, with a triangular or a segmental pediment on it. */
  const hood = (mat, x, w, y, kind = 'flat', by = .34) => {
    slab(mat, x - w / 2, x + w / 2, y, y + .2, by); if (kind === 'flat') return; const h = w * .2, n = kind === 'seg' ? 5 : 2, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 2 * t - 1; return [x + s * w / 2, y + .2 + (kind === 'seg' ? h * (1 - s * s) : h * (1 - Math.abs(s)))]; });
    k.poly(mat, P.map(([u, v]) => [u, v, -by]), [0, 0, -1]); P.slice(1).forEach((q, i) => { const p = P[i]; k.quad(mat, [p[0], p[1], -by], [q[0], q[1], -by], [q[0], q[1], 0], [p[0], p[1], 0], [0, 1, 0]); });
  };
  /** Balustrade along x at depth z. */
  const rail = (mat, x0, x1, y, h = 1, z = 0, step = .5) => {
    const c = (x0 + x1) / 2, L = x1 - x0; k.block(mat, [c, y + h - .1, z], [L, .2, .34], { skip: '' }); k.block(mat, [c, y + .1, z], [L, .2, .3]);
    if (near) { const n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) k.block(mat, [x0 + L * (i + .5) / n, y + h / 2, z], [step * .38, h - .4, .18], { skip: 'bt' }); } else for (const s of [-1, 1]) k.quad(mat, [x0, y + .2, z + s * .08], [x1, y + .2, z + s * .08], [x1, y + h - .2, z + s * .08], [x0, y + h - .2, z + s * .08], [0, 0, s]);
  };
  /** Stone dormer facing -Z: front at z, foot at y, running back into the slope by d. */
  const dormer = (mat, roofMat, x, y, z, w, h, d, kind = 'tri') => {
    k.within({ x, z }, () => { k.block(mat, [0, y + h / 2, d / 2], [w, h, d], { skip: 'bst' }); const g = w * .52, t = y + .35, H = h - .7; k.poly('glass', kind === 'round' ? circle(Math.min(g, H) / 2, near ? 10 : 6, 0, y + h * .5).map(([a, b]) => [a, b, -.04]) : [[-g / 2, t, -.04], [g / 2, t, -.04], [g / 2, t + H, -.04], [-g / 2, t + H, -.04]], [0, 0, -1]);
      k.within({ y: 0 }, () => hood(mat, 0, w + .3, y + h - .02, kind === 'round' ? 'seg' : kind, .2)); const p = w * .22 + .2; for (const s of [-1, 1]) k.quad(roofMat, [s * (w / 2 + .1), y + h, 0], [0, y + h + p, 0], [0, y + h + p, d * 1.5], [s * (w / 2 + .1), y + h, d], [s, 1, 0]); });
  };
  const V = (f, [u, w], up = 0) => [u, f(u, w) + up, w];
  const cell = (f, pts, mat = 'roof') => k.poly(mat, pts.map((p) => V(f, p)), [0, 1, 0]);
  /** Upright sheeting where a high roof meets a lower one along a→b; n points to the low side. */
  const step = (hi, lo, a, b, n) => k.quad('rib', V(lo, a, -.15), V(lo, b, -.15), V(hi, b), V(hi, a), n);
  /** Square tube between two points. */
  const tube = (p, q, w = near ? .42 : .75) => { const d = q.map((v, i) => v - p[i]), l = Math.hypot(...d), t = d.map((v) => v / l), s = Math.abs(t[1]) > .95 ? [1, 0, 0] : [t[2], 0, -t[0]].map((v) => v / Math.hypot(t[0], t[2])), n = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], h = w / 2, at = (o, a, b) => o.map((v, i) => v + s[i] * a * h + n[i] * b * h); for (const [a, b, c, e, m] of near ? [[-1, 1, 1, 1, n], [1, 1, 1, -1, s], [1, -1, -1, -1, n.map((v) => -v)], [-1, -1, -1, 1, s.map((v) => -v)]] : [[-1, .6, 1, .6, n], [1, .6, 0, -.9, s.map((v, i) => 1.5 * v - n[i])], [0, -.9, -1, .6, s.map((v, i) => -1.5 * v - n[i])]]) k.quad('frame', at(p, a, b), at(p, c, e), at(q, c, e), at(q, a, b), m); };
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  /** Lattice strut from p to q with a second chord that stands `off` away and closes in towards p. */
  const strut = (p, q, off, n = 4) => { const at = (t) => lerp(p, q, t), up = (t) => at(t).map((v, i) => v + off[i] * (.35 + .65 * t)), c = near ? n : 2; tube(p, q); tube(up(0), up(1)); for (let i = 0; i < c; i++) { if (near) tube(at((i + 1) / c), up((i + 1) / c), .26); tube(i % 2 ? up(i / c) : at(i / c), i % 2 ? at((i + 1) / c) : up((i + 1) / c), near ? .26 : .55); } tube(p, up(0), near ? .3 : .6); if (!near) tube(q, up(1), .6); };
  /** Upright truss from a to b: top chord at height T, bottom chord just over the roof f, zigzag web. */
  const truss = (a, b, n, T, f, top = T) => { const c = near ? n : Math.max(2, Math.round(n / 2)), up = (t) => { const p = lerp(a, b, t); return [p[0], T + (top - T) * t, p[1]]; }, lo = (t) => { const p = lerp(a, b, t); return [p[0], f(p[0], p[1]) + .45, p[1]]; }; tube(up(0), up(1)); tube(lo(0), lo(1)); for (let i = 0; i < c; i++) { if (near) tube(lo(i / c), up(i / c), .3); tube(up(i / c), lo((i + .5) / c), near ? .3 : .6); tube(lo((i + .5) / c), up((i + 1) / c), near ? .3 : .6); } };
  k.within({ x: -20.3, z: -9.2, r: 9.6 * Math.PI / 180 }, () => {
    const half = (turn) => k.within({ r: turn }, () => {
      // ---- Roofs: one high square with a diagonal ridge, two arms, a corner, a middle square and the side cells.
      cell(high, [[0, 0], [H, 0], [H, -H]]); cell(high, [[0, 0], [0, -H], [H, -H]]); cell(arm, [[H, 0], [R, 0], [R, -H], [H, -H]]); cell(arm, [[0, -H], [0, -R], [H, -R], [H, -H]]); cell(corner, [[H, -H], [R, -H], [H, -R]]);
      cell(mid, [[0, 0], [H, 0], [H, H], [0, H]]); cell(side, [[H, 0], [R, 0], [R - H, H], [H, H]]); cell(side, [[0, H], [R - H, H], [0, R]]);
      const o = [0, 0], e = [H, 0], n = [0, -H], c = [H, -H], E = [R, 0], N = [0, -R], S = [0, 0, 1], W = [-1, 0, 0]; step(high, mid, o, e, S); step(arm, side, e, E, S); step(high, (u, w) => mid(u, w), o, n, W); step(arm, side, n, N, W); step(high, arm, e, c, [1, 0, 0]); step(high, arm, n, c, [0, 0, -1]); step(arm, corner, c, [R, -H], [0, 0, -1]); step(arm, corner, c, [H, -R], [1, 0, 0]); step(mid, side, e, [H, H], [1, 0, 0]); step(mid, side, [0, H], [H, H], S);
      // ---- Outer walls of ribbed white sheet above a sloping skirt.
      for (const [a, b, f] of [[N, [H, -R], arm], [[H, -R], [R, -H], corner], [[R, -H], E, arm], [E, [0, R], side]]) { edge(a, b, (L) => { const p = f(...a) + .25, q = f(...b) + .25; k.wall('panel', [0, 0], [L, 0], 8.3, 14, [], { top: [[L, q], [0, p]] }); if (near) for (let i = 1; i < Math.round(L / 2.4); i++) { const x = i * L / Math.round(L / 2.4); slab('rib', x - .14, x + .14, 8.4, p + (q - p) * x / L - .35, .14, 's'); } slab('rib', 0, L, 8.1, 8.4, .3, 's'); }); }
      // ---- Main trusses: along the rim, and the great diagonal frame through the middle of the arms.
      const T = 21.4; truss(N, [H, -R], 4, T, arm); truss([H, -R], [R, -H], 8, T, corner); truss([R, -H], E, 4, T, arm); truss(E, [0, R], 14, T, side); const m = H / 2, s = 41; truss([s, -m], [H + m, -H], 3, 22.1, arm); truss([H + m, -H], [H, -H - m], 2, 22.1, corner); truss([H, -H - m], [m, -s], 3, 22.1, arm); truss([s, -m], [s - m, 0], 3, 22.1, arm); truss([s - m, 0], [0, s - m], 8, 22.1, (u, w) => (sum(u, w) < 2 * H ? Math.max(side(u, w), u < H && w < H ? mid(u, w) : 0) : side(u, w))); truss([0, s - m], [-m, s], 3, 22.1, arm);
      const X = [s, 22.1, -m]; for (const q of [[R, -H], [R, 0], [H + m, 0], [R, -m]]) tube(X, [q[0], T, q[1]]); const Y = [m, 22.1, -s]; for (const q of [[H, -R], [0, -R], [0, -H - m], [m, -R]]) tube(Y, [q[0], T, q[1]]);
      // ---- Lighter chords of the square grid with a post on the roof at every crossing.
      const inside = (u, w) => (u * w < 0 ? sum(u, w) <= R + H && max(u, w) <= R : sum(u, w) <= R), blocked = (u, w) => u * w < 0 && max(u, w) < H; const at = (u, w) => (u * w < 0 ? (max(u, w) <= H ? high : Math.min(Math.abs(u), Math.abs(w)) <= H ? arm : corner) : (max(u, w) <= H ? mid : side))(u, w); for (const g of near ? [m, H, H + m, s] : [H]) { for (const [a, b] of [[[g, -Math.min(R, R + H - g)], [g, 0]], [[g, 0], [g, R - g]], [[0, g], [R - g, g]], [[0, -g], [Math.min(R, R + H - g), -g]]]) { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / m)); for (let i = 0; i < n; i++) { const p = lerp(a, b, i / n), q = lerp(a, b, (i + 1) / n), c = lerp(p, q, .5); if (!inside(...c) || blocked(...c) || Math.hypot(q[0] - p[0], q[1] - p[1]) < 1) continue; tube([p[0], 21.6, p[1]], [q[0], 21.6, q[1]], near ? .28 : .6); if (near && at(...c) < 21.1) tube([c[0], at(...c), c[1]], [c[0], 21.6, c[1]], .2); } } }
      // ---- Two corner legs: space-frame brackets that fold down from an arm to a single ball foot.
      const leg = () => { const B = [76, 1, -m], F = [76, 5.6, -m], A = [[R, T, 0], [R, 22, -m], [R, T, -H]], M = [[63, 14, -3], [64.5, 15.6, -m], [63, 14, -H + 3]], L = [[R + .6, 11, -1], [R + .6, 11, -H + 1]], G = [61, 8, -m]; for (let i = 0; i < 3; i++) { tube(A[i], M[i], .5); tube(M[i], F, .5); } const web = [[M[0], M[1]], [M[1], M[2]], [L[0], F], [L[1], F], [L[0], M[0]], [L[1], M[2]], [A[0], L[0]], [A[2], L[1]]]; if (near) web.push([A[0], M[1]], [A[2], M[1]], [A[1], M[0]], [A[1], M[2]], [L[0], G], [L[1], G], [G, F], [G, M[0]], [G, M[1]], [G, M[2]], [M[0], M[2]], [L[0], L[1]], [lerp(M[0], F, .5), lerp(M[1], F, .5)], [lerp(M[1], F, .5), lerp(M[2], F, .5)], [lerp(M[0], F, .5), lerp(M[2], F, .5)]); for (const [p, q] of web) tube(p, q, near ? .34 : .75); tube(F, B, near ? .8 : 1); k.lathe('foot', F[0], F[2], [[2.1, -.3], [1.9, .35], [1, 1.1], [.5, 1.3]], near ? 14 : 6); };
      leg(); k.within({ r: -Math.PI / 2, x: 0, z: 0 }, () => k.within({ z: H }, leg));
      // ---- Pair of slighter legs on the long side.
      const K = [29.5, 16.3, 31.5], P = [31, 20.8, 21], Q = [21, 20.8, 31], G1 = [40, 14.5, 21], G2 = [19, 14.5, 41.5], F1 = [40, 1, 31.5], F2 = [29.5, 1, 41.5]; strut(F1, K, [1.6, 1.4, -1.6]); strut(F2, K, [-1.6, 1.4, 1.6]); strut(F1, G1, [2.4, .6, 0], 5); strut(F2, G2, [0, .6, 2.4], 5); for (const [p, q] of [[G1, P], [G2, Q], [K, P], [K, Q], [G1, K], [G2, K], [G1, [42, T, 10]], [G2, [10, T, 42]]]) tube(p, q); for (const f of [F1, F2]) k.lathe('foot', f[0], f[2], [[1.7, -.3], [1.5, .35], [.8, 1.1], [.4, 1.3]], near ? 12 : 6);
      if (near) for (const [x, z] of [[6, -14], [30, -7], [7, -34], [31, -31], [14, 8], [24, 8], [8, 30]]) { const y = at(x, z); k.block('rib', [x, y + .35, z], [1.3, .9, 1.3], { skip: 'b' }); }
    });
    half(0); half(Math.PI);
    // ---- Skirt: sheet on most sides, a band of dark glass on the entrance side in the north-west.
    const foot = offset(OCT, 4.4); OCT.forEach((a, i) => { const b = OCT[(i + 1) % 8], c = foot[i], d = foot[(i + 1) % 8], n = [b[1] - a[1], 2, a[0] - b[0]];
      if (near) { const w = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4), l = Math.hypot(...n), o = n.map((h) => h / l * .15), pt = (f, t) => { const p = lerp(c, d, f), q = lerp(a, b, f); return [p[0] + (q[0] - p[0]) * t + o[0], 8.3 * t + o[1], p[1] + (q[1] - p[1]) * t + o[2]]; }; if (i !== 7) for (let j = 1; j < w; j++) k.quad('rib', pt((j - .05) / w, .02), pt((j + .05) / w, .02), pt((j + .05) / w, .98), pt((j - .05) / w, .98), n); }
      if (i !== 7) { k.quad('skirt', [c[0], 0, c[1]], [d[0], 0, d[1]], [b[0], 8.3, b[1]], [a[0], 8.3, a[1]], n); return; } const g = (p, q, y) => { const t = y / 8.3; return [p[0] + (q[0] - p[0]) * t, y, p[1] + (q[1] - p[1]) * t]; }; if (!near) for (let j = 0; j < 9; j++) for (const [m, f0, f1] of [['glass', j / 9, (j + .84) / 9], ['skirt', (j + .84) / 9, (j + 1) / 9]]) { const p = lerp(c, d, f0), q = lerp(a, b, f0), w = lerp(c, d, f1), v = lerp(a, b, f1); k.quad(m, g(p, q, 2.4), g(w, v, 2.4), g(w, v, 5.6), g(p, q, 5.6), n); } for (const [m, y0, y1] of [['skirt', 0, 2.4], ...(near ? [['glass', 2.4, 5.6]] : []), ['skirt', 5.6, 8.3]]) k.quad(m, g(c, a, y0), g(d, b, y0), g(d, b, y1), g(c, a, y1), n); if (near) for (let j = 1; j < 24; j++) { const p = lerp(c, d, j / 24), q = lerp(a, b, j / 24), w = lerp(c, d, (j + .06) / 24), v = lerp(a, b, (j + .06) / 24), l = Math.hypot(...n), o = n.map((h) => h / l * .14), lift = (h) => h.map((x, r) => x + o[r]); k.quad('rib', lift(g(p, q, .1)), lift(g(w, v, .1)), lift(g(w, v, 8.1)), lift(g(p, q, 8.1)), n); } });
    // ---- Low halls built against the outside: the practice hall and offices on the south-west, sheds on the two ends.
    const low = (ring, y, mat = 'sheet', open = 0) => { const r = outward(ring); r.forEach((a, i) => { const b = r[(i + 1) % r.length]; edge(a, b, (L) => { k.wall(mat, [0, 0], [L, 0], 0, Math.min(y(...a), y(...b)) - .3, open && L > 14 ? [{ u: L / 2, w: L - 4, y0: open, y1: open + 1.3, depth: .2 }] : [], { top: [[L, y(...b)], [0, y(...a)]] }); slab('rib', 0, L, Math.min(y(...a), y(...b)) - .3, Math.min(y(...a), y(...b)), .2); }); }); k.poly('roof', r.map(([u, w]) => [u, y(u, w) - .02, w]), [0, 1, 0]); };
    low([[-46, 33], [-54.5, 25.6], [-75.9, 45], [-80.9, 49.4], [-53.4, 79.1], [-23.2, 51.4], [-26, 48]], (u, w) => 10.9 - .035 * (-u - 44) - .034 * (w - 34)); low([[-53.4, 79.1], [-22.7, 50.8], [-2.3, 53.5], [5.7, 53], [12.5, 56.1], [-34.8, 99.7], [-50.3, 83.1]], () => 7.75, 'sheet', 4.4); low([[-64.1, 13.8], [-54.2, 24.8], [-75.9, 44.6], [-86.4, 33.6]], () => 4.1); low([[29.6, -51.4], [38.3, -61.3], [64.7, -31.9], [56.2, -24.2]], (u, w) => 7.2 - .11 * (sum(u, w) - 81) );
  });
  return k.finish();
}

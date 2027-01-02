// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './gare-lyon-saint-exupery-tgv-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u runs along the bird from its west point to the airport side, v across it, along the train
// hall. y = 0 is the forecourt. The wing tables were read off the LiDAR surface, the two wings averaged.
const VALLEY = [[-53, 2.4, 9.2], [-46, 3, 12.7], [-40, 3.5, 15.8], [-34, 4.8, 18.6], [-28, 5.3, 20.2], [-22, 5.6, 21.3], [-16, 6.3, 22.3], [-10, 7, 22.7], [-4, 7.4, 22.7], [2, 8.3, 22.2], [8, 9.2, 21.3], [14, 9.9, 20.4], [20, 10.7, 18.7], [26, 11.5, 16.6], [32, 12.3, 14], [38, 13.2, 11.8]];
const EDGE = [[-51.5, 7.6, 13.3], [-48, 9.5, 16.9], [-44, 11.5, 20.2], [-40, 13.2, 22.6], [-36, 15.3, 25.3], [-32, 17.7, 28], [-28, 19.6, 30], [-24, 21.2, 31.5], [-20, 23, 32.9], [-16, 24.8, 34.1], [-12, 26.6, 35.1], [-8, 28.3, 35.9], [-4, 30.1, 36.5], [0, 31.6, 36.8], [4, 33, 37], [8, 34.4, 37], [12, 35.7, 36.8], [16, 37, 36.5], [20, 38.4, 35.9], [24, 39.6, 35], [28, 40.8, 34], [32, 41.9, 32.7], [36, 43.2, 31.1], [40, 44.4, 29.5], [44, 45.3, 27.4], [46, 45.7, 26.3]];
const RIDGE = [[-53, 11.6], [-46, 15.4], [-40, 18.9], [-34, 22.1], [-28, 24.5], [-22, 26.3], [-16, 27.7], [-10, 28.7], [-4, 29.3], [2, 29.5], [8, 29.2], [14, 28.5], [20, 27.3], [26, 25.8], [32, 23.8], [38, 21.1], [44.5, 15.6]];
const VAULT = [[0, 8.05], [2, 8], [4, 7.95], [6, 7.8], [8, 7.55], [10, 7.25], [12, 6.95], [14, 6.55], [16, 6.1], [18, 5.5], [20, 4.9], [22, 4.2], [24, 3.5], [27, 2.4]];
const along = (table, u) => { let i = 0; while (i < table.length - 2 && u > table[i + 1][0]) i++; const a = table[i], b = table[i + 1], f = (u - a[0]) / (b[0] - a[0]); return a.map((v, k) => v + (b[k] - v) * f); };
const lerp = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const vault = (u) => along(VAULT, Math.min(27, Math.abs(u)))[1];
/** Plan line of the outer arch, which carries each wing and the glass below it. */
const archV = (u) => 8 + (u + 46) * .225;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'steel', seam: 'skin', shell: 'concrete', skylight: 'glass', entry: 'glass', void: 'glass' } }), { near } = k;
  const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  /** Square bar w wide and h high from p to q. */
  function bar(mat, p, q, w, h, skip = '') {
    const d = unit(sub(q, p)), side = unit(Math.hypot(d[0], d[2]) < .05 ? [1, 0, 0] : [-d[2], 0, d[0]]), up = cross(d, side).map((v) => v * (cross(d, side)[1] < 0 ? -1 : 1));
    const at = (o, a, b) => o.map((v, i) => v + side[i] * a * w / 2 + up[i] * b * h / 2), face = (a, b, c, e, hint) => k.quad(mat, at(p, a, b), at(p, c, e), at(q, c, e), at(q, a, b), hint);
    if (!skip.includes('t')) face(-1, 1, 1, 1, up); if (!skip.includes('b')) face(-1, -1, 1, -1, up.map((v) => -v));
    if (!skip.includes('s')) { face(1, -1, 1, 1, side); face(-1, -1, -1, 1, side.map((v) => -v)); }
    if (skip.includes('e')) return; for (const [o, s] of [[p, -1], [q, 1]]) k.quad(mat, at(o, -1, -1), at(o, 1, -1), at(o, 1, 1), at(o, -1, 1), d.map((v) => v * s));
  }
  const strand = (mat, pts, w, h) => { for (let i = 0; i < pts.length - 1; i++) bar(mat, pts[i], pts[i + 1], w, h, i && i < pts.length - 2 ? 'e' : ''); };

  k.within({ x: 0, z: 7.7, r: 5.7 * Math.PI / 180 }, () => {
    hall();
    for (const m of [1, -1]) wing(m);
    spine(); front(); body();
  });
  passage();
  return k.finish();

  // --- the two wings -------------------------------------------------------------------------------------------
  function wing(m) {
    const N = near ? 48 : 16, f = ([u, v, y]) => [u, y, v * m];
    const V = (t) => along(VALLEY, -53 + 91 * t), E = (t) => along(EDGE, -51.5 + 97.5 * t), P = (t, s, dy = 0) => { const p = lerp(V(t), E(t), s); return [p[0], p[1], p[2] + dy]; };
    const archAt = (t) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const s = (a + b) / 2, p = P(t, s); if (p[1] < archV(p[0])) a = s; else b = s; } return (a + b) / 2; };
    const skinY = (u, v) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const t = (a + b) / 2, s = clamp((v - V(t)[1]) / (E(t)[1] - V(t)[1]), 0, 1); if (P(t, s)[0] < u) a = t; else b = t; } const t = (a + b) / 2; return P(t, clamp((v - V(t)[1]) / (E(t)[1] - V(t)[1]), 0, 1))[2]; };
    const nrm = (t, s) => { const e = .01, a = sub(f(P(Math.min(1, t + e), s)), f(P(Math.max(0, t - e), s))), b = sub(f(P(t, 1)), f(P(t, 0))), n = unit(cross(a, b)); return n[1] < 0 ? n.map((v) => -v) : n; };
    const out = (n) => n.map((v) => -v), TH = .45, T = Array.from({ length: N + 1 }, (_, i) => i / N), A = T.map(archAt);
    const beyond = (t, dy = 0) => { const a = V(t), b = E(t), d = unit(sub(b, a)), c = .5 + 2.3 * clamp(t * 4, 0, 1); return [b[0] + d[0] * c, b[1] + d[1] * c, b[2] + d[2] * c + dy]; };
    for (let i = 0; i < N; i++) {
      const t = T[i], w = T[i + 1], a = A[i], b = A[i + 1], patch = (mat, s0, s1, r0, r1, dy, flip) => k.smooth(mat, [f(P(t, s0, dy)), f(P(w, r0, dy)), f(P(w, r1, dy)), f(P(t, s1, dy))], [nrm(t, s0), nrm(w, r0), nrm(w, r1), nrm(t, s1)].map((n) => (flip ? out(n) : n)));
      const S = near ? 8 : 2; for (let j = 0; j < S; j++) patch('skin', j / S, (j + 1) / S, j / S, (j + 1) / S, 0);
      patch('soffit', a, 1, b, 1, -TH, true);
      if (V(t)[0] < -30 || V(t)[0] > 26) patch('soffit', 0, a, 0, b, -TH, true);
      k.quad('steel', f(P(t, 1)), f(P(w, 1)), f(P(w, 1, -TH)), f(P(t, 1, -TH)), [0, .2, m]);
      if (near) for (let j = 1; j < 8; j++) { const s = j / 8, e = .0045; k.quad('seam', f(P(t, s - e, .28)), f(P(w, s - e, .28)), f(P(w, s + e, .28)), f(P(t, s + e, .28)), [0, 1, 0]); }
    }
    for (const [t, s] of [[0, -1], [1, 1]]) k.quad('steel', f(P(t, 0)), f(P(t, 1)), f(P(t, 1, -TH)), f(P(t, 0, -TH)), [s, 0, 0]);
    // 'rib' is steel by another name: a depth-layer rank on it would pull it through the steep skin.
    // Black ribs under the overhang, running out past the skin as a comb to the rim rail.
    for (let i = 0; i <= N; i++) { const t = T[i], h = near ? .55 : .7, w = near ? .24 : .5; bar('rib', f(P(t, A[i], -TH - h / 2 + .02)), f(beyond(t, -TH - h / 2 + .02)), w, h, near ? '' : 'e'); }
    strand('steel', T.map((t) => f(beyond(t, -.5))), near ? .32 : .6, near ? .4 : .6);
    // Outer arch and the edge arch beside the spine.
    strand('rib', T.map((t, i) => f(P(t, A[i], near ? -1.55 : -1.6))), 1, 1.2);
    strand('steel', T.map((t) => { const p = V(t); return f([p[0], p[1] - .25, p[2] + .2]); }), near ? .8 : 1, .9);
    // Glass hung from the arch, fanned with black mullions, down to the arch over the train hall.
    const n = near ? 40 : 12, U = Array.from({ length: n + 1 }, (_, i) => -30 + 61 * i / n), top = U.map((u) => skinY(u, archV(u)) - 1.4), foot = (u) => (Math.abs(u) < 27 ? vault(u) - .1 : 0), lean = (u) => u - Math.max(0, u) * .06;
    const lo = (u, d = 0) => [lean(u), foot(lean(u)), m * (archV(u) + .5 + d)], hi = (i, d = 0) => [U[i], top[i], m * (archV(U[i]) + d)];
    for (let i = 0; i < n; i++) k.quad('glass', lo(U[i]), lo(U[i + 1]), hi(i + 1), hi(i), [0, 0, m]);
    for (let i = 0; i <= n; i++) { const w = near ? .17 : .3, o = near ? .3 : .55, q = (p, e) => [p[0] + e, p[1], p[2]]; k.quad('steel', q(lo(U[i], o), -w), q(lo(U[i], o), w), q(hi(i, o), w), q(hi(i, o), -w), [0, 0, m]); if (near) for (const e of [-w, w]) k.quad('steel', q(lo(U[i], o), e), q(lo(U[i]), e), q(hi(i), e), q(hi(i, o), e), [e, 0, 0]); }
    // The screen turns in behind the arch and closes on the block at the back.
    const roofY = (u) => 11.3 + (u - 36) * .165, L = [[lean(31), archV(31) + .3], [31, 20]], R = [[31, 20], [37.6, 14.6]];
    k.poly('glass', [[L[0][0], 0, m * L[0][1]], [L[1][0], 0, m * L[1][1]], [31, skinY(31, 20) - .4, m * 20], [31, skinY(31, 25) - .8, m * 25.2]], [1, 0, 0]);
    k.quad('glass', [31, roofY(31), m * 20], [37.6, roofY(37.6), m * 14.6], [37.6, skinY(37.6, 14.6) - .4, m * 14.6], [31, skinY(31, 20) - .4, m * 20], [1, 0, m]);
    // Concrete strut taking the far end of the arch.
    const x = P(1, A[N], -1.4), S = [[38.4, 31], [40.4, 29.6], [x[0], x[1]]], sec = (c, w, d, y) => rect(w, d, c[0], c[1] * m).map(([a, b]) => [a, y, b]);
    const a0 = sec(S[0], 2.8, 1.7, 0), a1 = sec(S[1], 2, 1.4, x[2] * .62), a2 = sec(S[2], 1.2, 1.2, x[2]);
    for (const [p, q] of [[a0, a1], [a1, a2]]) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, c = [(p[0][0] + p[2][0]) / 2, 0, (p[0][2] + p[2][2]) / 2]; k.quad('concrete', p[i], p[j], q[j], q[i], [(p[i][0] + p[j][0]) / 2 - c[0], 0, (p[i][2] + p[j][2]) / 2 - c[2]]); }
  }

  // --- glazed ridge between the wings ---------------------------------------------------------------------------
  function spine() {
    const n = near ? 15 : 8, R = (u) => { const p = along(RIDGE, u); return [p[0], p[1], 0]; }, U = Array.from({ length: n + 1 }, (_, i) => -52 + 90 * i / n), half = 45 / n;
    for (const m of [1, -1]) {
      const V = (u) => { const p = along(VALLEY, u); return [p[0], p[2] + .3, (p[1] - .5) * m]; }, up = [0, 1, m];
      k.poly('skin', [V(-53), V(U[0]), R(U[0] + half), R(-53)], up);
      for (let i = 0; i < n; i++) { k.poly('skylight', [R(U[i] + half), R(Math.min(38, U[i + 1] + half)), V(U[i + 1])], up); k.poly('skin', [V(U[i]), V(U[i + 1]), R(U[i] + half)], up); }
      // Tail of the ridge, dropping on to the roof of the block behind.
      k.poly('skylight', [R(38), [44.5, 15.6, 0], V(38)], [1, 1, m]); k.poly('glass', [V(38), [44.5, 15.6, 0], [44.5, 12.65, 0], [38, 11.6, 12.7 * m]], [1, 0, m]);
      k.poly('steel', [[-53, 8.8, 0], [-53, 9.4, 1.9 * m], [-53, 11.6, 0]], [-1, 0, 0]);
      const W = U.filter((u) => u < -31).concat(-30); for (let i = 0; i < W.length; i++) { const a = i ? W[i - 1] : -53, b = W[i], p = along(VALLEY, a), q = along(VALLEY, b); k.quad('steel', [a, p[2] - .4, 0], [b, q[2] - .4, 0], [b, q[2] - .4, m * q[1]], [a, p[2] - .4, m * p[1]], [0, -1, 0]); }
    }
    strand('skin', [-53, ...U.slice(1, -1), 38, 44.5].map((u) => R(u)), near ? .5 : .7, .5);
  }

  // --- the one point at the west, and the entrance behind it ------------------------------------------------------
  function front() {
    for (const m of [1, -1]) {
      const S = [[[-64.2, 0, .1], [-62.6, 0, 2.8], [-57.2, 0, 3.2], [-57, 0, .1]], [[-60.4, 4.4, .7], [-59.3, 5.9, 4], [-55.2, 4.3, 4.4], [-55.6, 3.6, .8]], [[-56.8, 7.6, 1.2], [-55.6, 9.9, 6.2], [-51.6, 8.4, 6.6], [-52, 6.8, 1.6]], [[-53.8, 9.9, 1.6], [-52.2, 14.1, 8.6], [-48.6, 13.9, 9], [-49.4, 9.6, 2.2]]];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const n = (j + 1) % 4, a = S[i], b = S[i + 1], c = [0, 1, 2].map((q) => [...a, ...b].reduce((s, p) => s + p[q], 0) / 8), pts = [a[j], a[n], b[n], b[j]], mid = [0, 1, 2].map((q) => pts.reduce((s, p) => s + p[q], 0) / 4), g = ([x, y, z]) => [x, y, z * m]; k.poly('concrete', pts.map(g), g(sub(mid, c)), [[0, 1, 2], [0, 2, 3]]); }
      k.poly('concrete', S[3].map(([x, y, z]) => [x, y, z * m]), [.3, 1, 0]);
    }
    const w = archV(-30), glass = [[-30, 0, -w], [-30, 0, w], [-30, 24, w], [-30, 19.4, 5], [-30, 19.4, -5], [-30, 24, -w]];
    k.poly('entry', glass, [-1, 0, 0], [[0, 1, 3], [1, 2, 3], [0, 3, 4], [0, 4, 5]]);
    const n = near ? 9 : 5; for (let i = 0; i <= n; i++) { const v = -w + .3 + (2 * w - .6) * i / n, y = Math.abs(v) < 5 ? 19.4 : 19.4 + (Math.abs(v) - 5) / (w - 5) * 4.6; k.block('rib', [-30.3, (y - .5) / 2, v], [.6, y - .5, near ? .3 : .5], { skip: 'bte' }); }
    for (const y of near ? [5, 10, 15] : [8]) k.block('steel', [-30.45, y, 0], [.3, .35, 2 * w], { skip: 'e' });
  }

  // --- the block at the back, its finned glass and black comb ------------------------------------------------------
  function body() {
    const y = (u) => 11.3 + (u - 36) * .165, C = 57.5, X = 52.5, Z = 26.5;
    k.poly('concrete', [[31, y(31), -20], [X, y(X), -Z], [C, y(C), 0], [X, y(X), Z], [31, y(31), 20]], [0, 1, 0]);
    for (const m of [1, -1]) {
      const g = (u, h, v) => [u, h, v * m], side = [m * .3, 0, m];
      k.quad('glass', g(31, 0, 20), g(X, 0, Z), g(X, y(X) - 1.4, Z), g(31, y(31) - 1.4, 20), side); k.quad('concrete', g(31, y(31) - 1.4, 20), g(X, y(X) - 1.4, Z), g(X, y(X), Z), g(31, y(31), 20), side);
      const s = near ? 6 : 3; for (let i = 0; i < s; i++) { const f = (i + .5) / s, u = 31 + (X - 31) * f, v = 20 + (Z - 20) * f; k.within({ x: u, z: v * m, r: m * Math.atan2(Z - 20, X - 31) }, () => k.block('concrete', [0, (y(u) - 1.4) / 2, m * .3], [near ? .6 : 1, y(u) - 1.4, .8], { skip: 'bt' + (m > 0 ? 'n' : 's') })); }
      k.quad('glass', g(C, 0, 0), g(X, 0, Z), g(X, y(X) - 1.1, Z), g(C, y(C) - 1.1, 0), [1, 0, m * .2]); k.quad('concrete', g(C, y(C) - 1.1, 0), g(X, y(X) - 1.1, Z), g(X, y(X), Z), g(C, y(C), 0), [1, 0, m * .2]);
      const n = near ? 14 : 8; for (let i = 0; i < n; i++) { const f = (i + (near ? 2.4 : 1.8)) / (n + (near ? 2.4 : 1.8)), u = C + (X - C) * f, v = Z * f; k.within({ x: u, z: v * m, r: m * Math.atan2(C - X, Z) }, () => k.block('concrete', [.65, (y(u) - 1.1) / 2, 0], [1.3, y(u) - 1.1, near ? .36 : .8], { skip: 'btw' })); }
      // End wall: a leaning slab that carries the comb.
      const cut = [[50, 0], [54.4, 0], [53.6, 5.5], [55.4, 9], [59.4, 14], [59.4, 15.2], [50, 13.9]], tri = [[0, 1, 2], [0, 2, 3], [0, 3, 6], [3, 4, 6], [4, 5, 6]];
      for (const [d, s] of [[Z - .1, -1], [Z + .9, 1]]) k.poly('concrete', cut.map(([a, b]) => g(a, b, d)), [0, 0, m * s], tri);
      for (let i = 1; i < cut.length; i++) { const p = cut[i], q = cut[(i + 1) % cut.length], h = [q[1] - p[1], -(q[0] - p[0])]; k.quad('concrete', g(p[0], p[1], Z - .1), g(q[0], q[1], Z - .1), g(q[0], q[1], Z + .9), g(p[0], p[1], Z + .9), [h[0], h[1], 0]); }
      const c = near ? 16 : 7, tip = (f) => g(C + 5.2 + (59.2 - C - 5.2) * f, 15.25 - .3 * f, Z * f), root = (f) => g(C - .4 + (X - C) * f, y(C + (X - C) * f) - .3, Z * f);
      for (let i = 0; i < c; i++) { const f = .2 + .78 * i / (c - 1); bar('steel', root(f), tip(f), near ? .28 : .6, near ? .4 : .5); }
      bar('steel', tip(.14), tip(1), near ? .3 : .6, near ? .4 : .5);
    }
    k.prism('concrete', [[57.3, -4.6], [65.6, -1.7], [66.6, 0], [65.6, 1.7], [57.3, 4.6]], 9.6, 15.1);
  }

  // --- train hall: a flat vault of crossing ribs with glazed lozenges ------------------------------------------------
  function hall() {
    const p = near ? 4.65 : 9.3, S0 = 12, IN = 1, MID = 9.5, OUT = 18, H = near ? 1.75 : 2.9, end = (u) => 221 - .246 * u;
    const ST = near ? [0, IN, 5, MID, 14, OUT] : [0, MID, OUT], open = (u) => (u <= IN ? 0 : u <= MID ? H * (u - IN) / (MID - IN) : H * (OUT - u) / (OUT - MID)), mid = (u) => (near ? 1.35 * Math.max(0, 1 - u / 5) : 0);
    const GATE = { '-1': [133, 156], 1: [121, 142] }; // where the two access roads run through
    for (const d of [1, -1]) {
      for (const s of [1, -1]) {
        const q = (u, v, y = vault(u)) => [u * s, y, v * d], last = s < 0 ? 219 : 215.5, n = Math.floor((last - S0) / p), first = s < 0 || !near ? 0 : 1, UP = [s * .2, 1, 0];
        for (let j = first; j < n; j++) {
          const c = S0 + (j + .5) * p, zone = c > 133;
          for (let i = 0; i < ST.length - 1; i++) { const a = ST[i], b = ST[i + 1]; for (const e of [1, -1]) k.quad('shell', q(a, c + e * open(a)), q(b, c + e * open(b)), q(b, c + e * (p / 2 - (zone ? mid(b) : 0))), q(a, c + e * (p / 2 - (zone ? mid(a) : 0))), UP); }
          const rim = ST.filter((u) => u >= IN || !near).map((u) => [Math.max(u, near ? IN : 0), open(u)]), ring = [...rim.map(([u, h]) => q(u, c - h)), ...rim.slice(1, -1).reverse().map(([u, h]) => q(u, c + h))], tip = q(MID, c, vault(MID) + (near ? 1.05 : .9));
          ring.forEach((a, i) => k.poly('skylight', [a, ring[(i + 1) % ring.length], tip], UP));
          if (zone && near) for (const e of [1, -1]) for (const [a, b] of [[0, 1], [1, 5]]) k.quad('skylight', q(a, c + e * p / 2), q(b, c + e * p / 2), q(b, c + e * (p / 2 - mid(b))), q(a, c + e * (p / 2 - mid(a))), UP);
        }
        const B = S0 + n * p; for (let i = 0; i < ST.length - 1; i++) { const a = ST[i], b = ST[i + 1]; k.quad('shell', q(a, B), q(b, B), q(b, end(b * s)), q(a, end(a * s)), UP); }
        const [g0, g1] = GATE[s], runs = [[S0, g0], [g1, null]], W = [OUT, 22.5, 27];
        for (const [a, b] of runs) for (let i = 0; i < 2; i++) k.quad('shell', q(W[i], a), q(W[i + 1], a), q(W[i + 1], b ?? end(W[i + 1] * s)), q(W[i], b ?? end(W[i] * s)), UP);
        // Low side: parapet, slots between the concrete props, edge beam.
        for (const [a, b] of [[archV(27 * s) + .8, g0], [g1, end(27 * s)]]) { const A = [27 * s, a * d], C2 = [27 * s, b * d], fwd = s * d > 0, L = b - a, m = Math.max(1, Math.round(L / p)); k.wall('concrete', fwd ? A : C2, fwd ? C2 : A, 0, vault(27), Array.from({ length: m }, (_, i) => ({ u: (i + .5) * L / m, w: L / m - (near ? .9 : 2), y0: .5, y1: 1.6, depth: .5, glass: 'void' }))); }
        // Glass awning over the road where the vault is cut back.
        k.quad('skylight', q(OUT, g0), q(23, g0, 5.1), q(23, g1, 5.1), q(OUT, g1), UP); k.quad('steel', q(OUT, g0, vault(OUT) - .3), q(23, g0, 4.8), q(23, g1, 4.8), q(OUT, g1, vault(OUT) - .3), [0, -1, 0]); k.quad('steel', q(23, g0, 4.8), q(23, g1, 4.8), q(23, g1, 5.1), q(23, g0, 5.1), [s, 0, 0]);
        for (const v of [g0, g1]) k.quad('steel', q(OUT, v + (v === g0 ? .01 : -.01), vault(OUT) - .3), q(23, v + (v === g0 ? .01 : -.01), 4.8), q(23, v + (v === g0 ? .01 : -.01), 5.1), q(OUT, v + (v === g0 ? .01 : -.01)), [0, 0, v === g0 ? -d : d]);
        k.quad('concrete', q(OUT, g0), q(OUT, g1), q(OUT, g1, vault(OUT) - .7), q(OUT, g0, vault(OUT) - .7), [s, 0, 0]);
      }
      // Way through the hall for each road: side walls, ceiling, branching columns.
      const G = near ? [-27, -22.5, -18, -9, 0, 9, 18, 22.5, 27] : [-27, -18, 0, 18, 27], line = (i, u) => { const f = clamp((u + 18) / 36, 0, 1); return GATE[-1][i] + (GATE[1][i] - GATE[-1][i]) * f; }, drop = (u) => vault(u) - (Math.abs(u) <= 18 ? .7 : 0);
      for (let i = 0; i < G.length - 1; i++) { const a = G[i], b = G[i + 1], mid2 = (a + b) / 2, cut = Math.abs(mid2) < 18 ? .7 : 0; for (const [e, h] of [[0, 1], [1, -1]]) k.quad('concrete', [a, 0, d * line(e, a)], [b, 0, d * line(e, b)], [b, vault(b) - cut, d * line(e, b)], [a, vault(a) - cut, d * line(e, a)], [0, 0, h * d]); if (cut) k.quad('concrete', [a, drop(a), d * line(0, a)], [b, drop(b), d * line(0, b)], [b, drop(b), d * line(1, b)], [a, drop(a), d * line(1, a)], [0, -1, 0]); }
      for (const u of [-13, 0, 13]) { const z = d * (line(0, u) + line(1, u)) / 2, h = vault(u) - .72; k.loft('concrete', rect(1.1, 1.1, u, z), 0, rect(1.3, 1.3, u, z), h * .5); k.loft('concrete', rect(1.3, 1.3, u, z), h * .5, rect(5, 1.8, u, z), h); }
      // End mouth: arched edge over a dark recess.
      const F = near ? [-27, -24, -18, -12, -6, 0, 6, 12, 18, 24, 27] : [-27, -18, -9, 0, 9, 18, 27];
      for (let i = 0; i < F.length - 1; i++) { const a = F[i], b = F[i + 1], z = (u, by = 0) => d * (end(u) - by), lo = (u) => Math.max(.4, vault(u) - 1.1), h = [0, 0, d]; k.quad('concrete', [a, lo(a), z(a)], [b, lo(b), z(b)], [b, vault(b), z(b)], [a, vault(a), z(a)], h); k.quad('concrete', [a, lo(a), z(a)], [b, lo(b), z(b)], [b, lo(b), z(b, 2)], [a, lo(a), z(a, 2)], [0, -1, 0]); k.quad('void', [a, 0, z(a, 2)], [b, 0, z(b, 2)], [b, lo(b), z(b, 2)], [a, lo(a), z(a, 2)], h); }
      for (const s of [-1, 1]) k.quad('concrete', [26.98 * s, 0, d * end(27 * s)], [26.98 * s, 0, d * (end(27 * s) - 2)], [26.98 * s, 1.3, d * (end(27 * s) - 2)], [26.98 * s, 1.3, d * end(27 * s)], [-s, 0, 0]);
      for (const u of near ? [-18, -9, 0, 9, 18] : [-9, 9]) k.block('concrete', [u, (vault(u) - 1.1) / 2, d * (end(u) - 1.2)], [.9, vault(u) - 1.1, 1.6], { skip: 'bt' });
      // Pale rib where the vault meets the glass of the great hall, and its two feet.
      const Q = near ? [-27, -24, -20, -15, -10, -5, 0, 5, 10, 15, 20, 24, 27] : [-27, -18, 0, 18, 27], z = (u, by) => d * (archV(u) + .6 + by), W2 = 2;
      for (let i = 0; i < Q.length - 1; i++) { const a = Q[i], b = Q[i + 1], r = (u) => vault(u) + .7; k.quad('concrete', [a, r(a), z(a, 0)], [b, r(b), z(b, 0)], [b, r(b), z(b, W2)], [a, r(a), z(a, W2)], [0, 1, 0]); k.quad('concrete', [a, vault(a) - .3, z(a, W2)], [b, vault(b) - .3, z(b, W2)], [b, r(b), z(b, W2)], [a, r(a), z(a, W2)], [0, 0, d]); }
      for (const s of [-1, 1]) k.block('concrete', [27.8 * s, 1.55, z(27 * s, 1)], [1.6, 3.1, 2], { skip: 'b' });
    }
  }

  // --- raised gallery to the terminals (world axes) -------------------------------------------------------------------
  function passage() {
    const A = [[58, 20.2], [139.5, 37.6], [230.1, 72.9]], Bn = [[61.2, 7.6], [143.7, 24.9], [243.5, 65.4]], prof = [[0, 13], [.12, 12.9], [.32, 12.2], [.52, 11.1], [.72, 9.5], [.88, 7.9], [1, 6.7]], FL = 4.9;
    const pr = near ? prof : [prof[0], prof[2], prof[4], prof[6]], g = near ? 5.4 : 16;
    for (let e = 0; e < 2; e++) {
      const n = Math.round(Math.hypot(A[e + 1][0] - A[e][0], A[e + 1][1] - A[e][1]) / g), at = (f, w, y) => { const a = lerp(A[e], A[e + 1], f), b = lerp(Bn[e], Bn[e + 1], f), q = lerp(a, b, w); return [q[0], y, q[1]]; };
      const d = [A[e + 1][0] - A[e][0], A[e + 1][1] - A[e][1]], so = unit([-d[1], 0, d[0]]), no = so.map((v) => -v);
      for (let j = 0; j < pr.length - 1; j++) { const [w, y] = pr[j], [x, h] = pr[j + 1], lastJ = j === pr.length - 2; const f0 = near && lastJ ? n : 1; if (!(near && lastJ)) k.quad('skin', at(0, w, y), at(1, w, y), at(1, x, h), at(0, x, h), [0, 1, 0]); else for (let i = 0; i < f0; i++) { const a = i / n, b = (i + 1) / n, c = (a + b) / 2; k.poly('skylight', [at(a, x, h), at(b, x, h), at(c, w, y)], [0, 1, 0]); k.poly('skin', [at(a, x, h), at(a, w, y), at(c, w, y)], [0, 1, 0]); k.poly('skin', [at(b, x, h), at(b, w, y), at(c, w, y)], [0, 1, 0]); } }
      k.quad('steel', at(0, .17, FL), at(1, .17, FL), at(1, .87, FL), at(0, .87, FL), [0, -1, 0]);
      k.quad('glass', at(0, .17, FL), at(1, .17, FL), at(1, 0, 13), at(0, 0, 13), so); k.quad('glass', at(0, .87, FL), at(1, .87, FL), at(1, 1, 6.7), at(0, 1, 6.7), no);
      const push = (p, by) => p.map((v, i) => v + so[i] * by), w = near ? .16 : .35, o = near ? .3 : .55, m = near ? n * 2 : n;
      for (let i = e; i < m + e; i++) { const f = i / m, e2 = w / Math.hypot(...d), lo = (s) => push(at(f + s * e2, .17, FL), o), hi = (s) => push(at(f + s * e2, 0, 13), o); k.quad('steel', lo(-1), lo(1), hi(1), hi(-1), so); }
      for (const h of near ? [.02, .34, .66, .98] : [.05, .95]) { const y = (q) => FL + (13 - FL) * clamp(q, 0, 1), a = h - w / 8.1, b = h + w / 8.1, r = (f, q) => push(at(f, .17 * (1 - q), y(q)), o + .13); k.quad('steel', r(0, a), r(1, a), r(1, b), r(0, b), so); }
    }
    // Leaning concrete piers, clear of the roads below.
    for (const [x, e] of [[88, 0], [122, 0], [156, 1], [190, 1], [219, 1]]) {
      const f = (x - (A[e][0] + Bn[e][0]) / 2) / ((A[e + 1][0] + Bn[e + 1][0] - A[e][0] - Bn[e][0]) / 2), a = lerp(A[e], A[e + 1], f), b = lerp(Bn[e], Bn[e + 1], f), c = lerp(a, b, .52), r = Math.atan2(A[e + 1][1] - A[e][1], A[e + 1][0] - A[e][0]);
      k.within({ x: c[0], z: c[1], r }, () => { const lo = rect(3.6, 1.8, 1.2, 0), md = rect(1.6, 2.4, .4, 0), hi = rect(2.2, 7.5, 0, 0); k.loft('concrete', lo, 0, md, 2.8); k.loft('concrete', md, 2.8, hi, FL - .02); });
    }
  }
}

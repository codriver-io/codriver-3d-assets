// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './stade-marcel-michelin-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: u (x) across the pitch towards the east stand, w (z) along it towards the south. y = 0 is the street.
// Each stand is a fan of stations [inner point, outer point], followed along the stand. In a section t runs from the
// front row (0) to the back of the roof (1). `gaps` lists the bays where a stair breaks through the upper tier.
const line = (list) => list.map(([a, b, c, d]) => [[a, b], [c, d]]);
const EAST = line([[41.3, -58.7, 65.2, -63.7], ...[-48.8, -42.2, -26.9, -20.3, -5, 1.6, 16.9, 23.5, 38.8, 45.4].map((w) => [41.3, w, 65.2, w]), [41.3, 51.2, 65.2, 58.4]]);
const wu = (u, w) => u + .0077 * w, WEST = line([[wu(-46.9, -56.2), -56.2, wu(-67.6, -56.2), -56.2], ...[-47, -38.7, -30.4, -22.1, -13.8, -5.5, 2.8, 11.1, 19.4, 27.7, 36, 43.5, 50].map((w) => [wu(-46.9, w), w, wu(-67.6, w), w]), [wu(-46.9, 56.6), 56.6, wu(-67.6, 53.1), 53.1]]);
const NORTH = line([[-41, -58.6, -49.5, -71.8], [-34.5, -62.3, -41, -76.2], [-25.6, -65.9, -28.6, -80.3], [-19.6, -67.3, -21.9, -81.8], [-12, -68.9, -13, -83.2], [-5, -69.7, -5.6, -84], [1.4, -69.6, 1.2, -84.3], [8.5, -68.9, 9.2, -83.8], [15, -67.8, 17, -82.8], [21, -66.1, 23.6, -81.6], [28, -63.4, 32, -78.9], [34.2, -60.8, 40.6, -74.4]]);
const SOUTH = line([[-43.5, 58, -65.8, 63.4], [-37, 61.2, -48, 74], [-30, 64.2, -36.5, 80], [-22, 66.8, -26, 86], [-14, 68.5, -16, 88.3], [-5, 69.3, -5.5, 89.3], [4, 69.2, 5, 89], [12, 68.4, 14.5, 87.6], [20, 66.6, 24.5, 84.5], [28, 63.5, 35, 78], [34.5, 59.8, 46, 72], [41, 55.4, 57.5, 64.5]]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { louvre: 'deck', paving: 'concrete', soffit: 'concrete', seat: 'concrete' } }), { near } = k;
  /** Square tube between two points. */
  const tube = (p, q, w = near ? .4 : .7, mat = 'steel') => { const d = q.map((v, i) => v - p[i]), l = Math.hypot(...d), t = d.map((v) => v / l), s = Math.abs(t[1]) > .95 ? [1, 0, 0] : [t[2], 0, -t[0]].map((v) => v / Math.hypot(t[0], t[2])), n = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], h = w / 2, at = (o, a, b) => o.map((v, i) => v + s[i] * a * h + n[i] * b * h); for (const [a, b, c, e, m] of near ? [[-1, 1, 1, 1, n], [1, 1, 1, -1, s], [1, -1, -1, -1, n.map((v) => -v)], [-1, -1, -1, 1, s.map((v) => -v)]] : [[-1, .6, 1, .6, n], [1, -.6, -1, .6, s], [-1, -.6, 1, .6, n.map((v) => -v)]]) k.quad(mat, at(p, a, b), at(p, c, e), at(q, c, e), at(q, a, b), m); };

  /** Drawing tools of one stand. */
  const fan = (S) => {
    const P = (j, [t, y]) => { const [a, b] = S[j]; return [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t]; }, depth = (j) => Math.hypot(S[j][1][0] - S[j][0][0], S[j][1][1] - S[j][0][1]);
    const out = (j) => { const a = P(j, [0, 0]), b = P(j, [1, 0]), c = P(j + 1, [0, 0]), d = P(j + 1, [1, 0]); return [b[0] + d[0] - a[0] - c[0], 0, b[2] + d[2] - a[2] - c[2]].map((v) => v / 40); };
    /** One strip of a bay between two points of the section, seen from 'in', 'out', 'up' or 'down'. */
    const strip = (mat, j, a, b, side) => { const o = out(j); k.quad(mat, P(j, a), P(j + 1, a), P(j + 1, b), P(j, b), side === 'up' ? [0, 1, 0] : side === 'down' ? [0, -1, 0] : side === 'in' ? o.map((v) => -v) : o); };
    /** Rows of seats rising from a to b. */
    const seats = (mat, j, a, b, rows) => { if (!near) { const o = out(j); k.quad(mat, P(j, a), P(j + 1, a), P(j + 1, b), P(j, b), [-o[0], 2, -o[2]]); return; } for (let i = 0; i < rows; i++) { const f = (n) => a[0] + (b[0] - a[0]) * n / rows, y0 = a[1] + (b[1] - a[1]) * i / rows, y1 = a[1] + (b[1] - a[1]) * (i + 1) / rows; strip('concrete', j, [f(i), y0], [f(i), y1], 'in'); strip(mat, j, [f(i), y1], [f(i + 1), y1], 'up'); } };
    /** Upright wall in the plane of a station, facing on along the stand (1) or back (-1). The section must be convex. */
    const cheek = (mat, j, sec, dir) => { const i = Math.min(j, S.length - 2), a = P(i, [.5, 0]), b = P(i + 1, [.5, 0]); k.poly(mat, sec.map((p) => P(j, p)), [dir * (b[0] - a[0]), 0, dir * (b[2] - a[2])]); };
    return { P, strip, seats, cheek, depth, n: S.length - 1 };
  };
  /** Roof slab of a stand: pale sheet above, grey ribbed sheet below, a deep edge at the back. */
  const roof = (F, y0, y1, d0, d1, t0 = 0, t1 = 1, mat = 'roof', from = 0, to = F.n) => { for (let j = from; j < to; j++) { F.strip(mat, j, [t0, y0], [t1, y1], 'up'); F.strip('soffit', j, [t0, y0 - d0], [t1, y1 - d1], 'down'); F.strip('roof', j, [t0, y0 - d0], [t0, y0], 'in'); F.strip('roof', j, [t1, y1 - d1], [t1, y1], 'out'); } for (const [j, s] of [[from, -1], [to, 1]]) F.cheek('roof', j, [[t0, y0 - d0], [t0, y0], [t1, y1], [t1, y1 - d1]], s); };
  /** Two-tier stand. c: tl/yl top of the lower tier, tu/yu front of the upper tier, yt its top, tw line of the outer wall, yw its head. */
  const tiers = (F, c, gaps, low, high) => {
    const G = (j) => gaps.includes(j), m = c.tu + (1 - c.tu) * .42, ym = c.yu + (c.yt - c.yu) * .42;
    for (let j = 0; j < F.n; j++) {
      F.strip('clad', j, [0, 0], [0, c.y0 - .75], 'in'); F.strip('steel', j, [0, c.y0 - .75], [0, c.y0], 'in'); F.seats(low, j, [0, c.y0], [c.tl, c.yl], near ? c.nl : 1);
      F.strip('clad', j, [c.tl, c.yl], [c.tl, c.yu - 1.1], 'in'); F.strip('soffit', j, [c.tu, c.yu - 1.1], [c.tl, c.yu - 1.1], 'down'); F.strip('steel', j, [c.tu, c.yu - 1.1], [c.tu, c.yu], 'in');
      const e = G(j) ? [m, ym] : [1, c.yt]; F.seats(high, j, [c.tu, c.yu], e, Math.round(c.nu * (G(j) ? .42 : 1)));
      if (G(j)) { // Stair bay: open above, with a dark wall set back, two landings and a parapet.
        F.strip('concrete', j, [m, 0], [m, ym], 'out'); { const f = (a, b, y0, y1) => { const q = [F.P(a, [.84, y0]), F.P(a, [.95, y0]), F.P(b, [.95, y1]), F.P(b, [.84, y1])], o = q[1].map((v, i) => v - q[0][i]), low = (p) => [p[0], Math.max(.02, p[1] - .4), p[2]]; k.poly('concrete', q, [0, 1, 0]); k.poly('concrete', [low(q[1]), low(q[2]), q[2], q[1]], [o[0], 0, o[2]]); k.poly('concrete', q.map(low), [0, -1, 0]); if (near) tube([q[1][0], q[1][1] + 1, q[1][2]], [q[2][0], q[2][1] + 1, q[2][2]], .09); }; f(j + 1, j, 0, 4.6); f(j, j + 1, 4.6, 8.9); } for (const y of [4.6, 8.9]) { F.strip('concrete', j, [m, y], [.97, y], 'up'); F.strip('concrete', j, [m, y - .35], [.97, y - .35], 'down'); F.strip('concrete', j, [.97, y - .35], [.97, y], 'out'); if (near) for (const h of [.55, 1.05]) tube(F.P(j, [.96, y + h]), F.P(j + 1, [.96, y + h]), .09); }
        for (const [s, d] of [[j, 1], [j + 1, -1]]) { F.cheek('concrete', s, [[m, 0], [c.tw, 0], [c.tw, c.yw], [m, ym]], d); F.cheek('concrete', s, [[m, ym], [c.tw, c.yw], [1, c.yt - .9], [1, c.yt + .8]], d); }
      } else {
        F.strip('concrete', j, [1, c.yt], [1, c.yt + .8], 'in'); F.strip('concrete', j, [1, c.yt - .9], [1, c.yt + .8], 'out'); F.strip('soffit', j, [c.tw, c.yw], [1, c.yt - .9], 'down');
        for (const [mat, y0, y1] of [['clad', 0, 4.4], ['louvre', 4.4, 5.7], ['clad', 5.7, c.yw]]) F.strip(mat, j, [c.tw, y0], [c.tw, y1], 'out');
        if (near) { const a = F.P(j, [c.tw + .012, 0]), b = F.P(j + 1, [c.tw + .012, 0]), n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 2.4)), o = F.P(j, [c.tw, 0]), v = [a[0] - o[0], a[2] - o[2]], l = Math.hypot(...v); for (let i = 1; i < n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[2] + (b[2] - a[2]) * i / n; tube([x + v[0] / l * .02, 4.4, z + v[1] / l * .02], [x + v[0] / l * .02, 5.7, z + v[1] / l * .02], .14); } }
        if (near) for (const f of [1 / 3, 2 / 3]) { const mix = (p) => { const a = F.P(j, p), b = F.P(j + 1, p); return a.map((q, i) => q + (b[i] - q) * f); }; tube(mix([c.tw, c.yw - .2]), mix([1, c.yt - 1.05]), .4, 'concrete'); }
        if (near && G(j - 1)) { const Q = (f, y) => { const a = F.P(j, [.985, y]), b = F.P(j + 1, [.985, y]); return [a[0] + (b[0] - a[0]) * f, y, a[2] + (b[2] - a[2]) * f]; }, o = F.P(j, [2, 0]).map((q, i) => q - F.P(j, [1, 0])[i]); for (const s of [1, -1]) k.poly('concrete', [Q(0, 0), Q(.55, 0), Q(.55, 1), Q(0, 5.6)], o.map((q) => q * s)); }
      }
    }
    // Concrete ends of the stand, cut into convex pieces.
    for (const [j, s] of [[0, -1], [F.n, 1]]) { F.cheek('concrete', j, [[0, 0], [0, c.y0 + 2.4], [c.tl, c.yl + 2.2], [c.tl, 0]], s); F.cheek('concrete', j, [[c.tl, 0], [c.tl, c.yu], [c.tw, c.yw], [c.tw, 0]], s); F.cheek('concrete', j, [[c.tu, c.yu - 1.1], [c.tu, c.yu + 2.4], [1, c.yt + 2.2], [1, c.yt - .9], [c.tw, c.yw]], s); }
  };
  /** White frames behind a stand: a narrow V of tubes at each station, tied by one long tube. */
  const frames = (F, list, ye, yr, reach = 3.2) => { const T = (j, d) => 1 + d / F.depth(j), B = (j) => F.P(j, [T(j, reach), yr]); for (const j of list) { const foot = F.P(j, [T(j, 1.5), 0]), A = F.P(j, [T(j, .25), ye]), top = B(j); tube(foot, A, near ? .34 : .6); tube(foot, top, near ? .34 : .6); tube(A, top, near ? .3 : .55); if (near) { const mid = (p, q, f) => p.map((v, i) => v + (q[i] - v) * f); tube(mid(foot, A, .6), mid(foot, top, .8), .18); tube(mid(foot, A, .8), mid(foot, top, .8), .18); } } for (let i = 1; i < list.length; i++) tube(B(list[i - 1]), B(list[i]), near ? .38 : .7); };
  const posts = (F, t, y0, y1) => { for (let j = 0; j <= F.n; j++) tube(F.P(j, [t, y0]), F.P(j, [t, y1]), near ? .35 : .6); };
  const beams = (F, t0, y0, t1, y1, list) => { if (near) for (const j of list) tube(F.P(j, [t0, y0 + .12]), F.P(j, [t1, y1 + .12]), .46); };

  k.within({ r: -13.2 * Math.PI / 180 }, () => {
    const E = fan(EAST), W = fan(WEST), N = fan(NORTH), S = fan(SOUTH);
    // ---- Pitch with its lines and goals, and the paved strip round it.
    const lawn = [[-38, -57], [34.5, -57], [34.5, 58], [-38, 58]], bowl = [...NORTH.map((s) => s[0]), ...EAST.map((s) => s[0]), ...[...SOUTH].reverse().map((s) => s[0]), ...[...WEST].reverse().map((s) => s[0])];
    const PITCH = near ? .12 : 1.5; /* the far terrain is a coarse mesh: lift the distant pitch over it */ k.flat('grass', lawn, PITCH); k.flat('paving', bowl, PITCH, true, [lawn]);
    if (near) { const mark = (u0, u1, w0, w1) => k.flat('steel', [[u0, w0], [u1, w0], [u1, w1], [u0, w1]], .26); for (const w of [-49.5, -27.5, .5, 28.5, 50.5]) mark(-36.5, 33, w - .1, w + .1); for (const u of [-36.6, 32.9]) mark(u, u + .2, -56, 57); }
    for (const w of [-49.5, 50.5]) { for (const u of [-4.55, 1.05]) tube([u, .1, w], [u, 16, w], near ? .22 : .45); tube([-4.55, 3, w], [1.05, 3, w], near ? .2 : .45); }

    // ---- East stand: straight, 24 m deep, five stair bays.
    tiers(E, { y0: 1.7, tl: .5, yl: 6.4, tu: .43, yu: 8.8, yt: 16.8, tw: .72, yw: 10.8, nl: 9, nu: 14 }, [1, 3, 5, 7, 9], 'seat', 'seat');
    roof(E, 21.45, 21.05, .5, 1.5); posts(E, .94, 16, 19.7); frames(E, Array.from({ length: 12 }, (_, i) => i), 20.4, 21.8); beams(E, .01, 21.45, .99, 21.05, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const w of [-45.5, -23.6, -1.7, 20.2, 42.1]) k.block('louvre', [60.6, 21.65, w], [9, 1.2, near ? 3.6 : 4.4], { skip: 'b' });

    // ---- West stand: one long roof of folded sheet, lower glazed roofs at both ends.
    tiers(W, { y0: 1.7, tl: .5, yl: 6.4, tu: .43, yu: 8.8, yt: 16.2, tw: .8, yw: 11.6, nl: 9, nu: 13 }, [], 'blue', 'blue');
    { const a = -47, b = 50, n = near ? 24 : 12, w = (i) => a + (b - a) * i / n, top = (i) => (i % 2 ? 20.75 : 19.05), I = (i) => [wu(-49.6, w(i)), 20.95, w(i)], O = (i) => [wu(-68.6, w(i)), top(i), w(i)]; for (let i = 0; i < n; i++) { k.poly('roof', [I(i), O(i), O(i + 1)], [0, 1, 0]); k.poly('roof', [I(i), O(i + 1), I(i + 1)], [0, 1, 0]); const p = O(i), q = O(i + 1), f = [wu(-46.4, w(i)), 21, w(i)], g = [wu(-46.4, w(i + 1)), 21, w(i + 1)], dn = ([x, , z], y) => [x, y, z]; k.quad('roof', f, g, I(i + 1), I(i), [0, 1, 0]); k.quad('roof', dn(p, 18.6), dn(q, 18.6), q, p, [-1, 0, 0]); k.quad('roof', dn(f, 20.4), dn(g, 20.4), g, f, [1, 0, 0]); k.quad('soffit', dn(f, 20.4), dn(g, 20.4), dn(q, 18.6), dn(p, 18.6), [0, -1, 0]); }
      for (const [i, s] of [[0, -1], [n, 1]]) { const f = [wu(-46.4, w(i)), 21, w(i)], o = O(i); k.poly('roof', [[f[0], 20.4, f[2]], f, I(i), o, [o[0], 18.6, o[2]]], [0, 0, s]); }
      const end = (ring, s) => { const y = 17.95; k.flat('louvre', ring, y + .3); k.flat('soffit', ring, y, false); ring.forEach((p, i) => { const q = ring[(i + 1) % 4]; k.quad('roof', [p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + .3, q[1]], [p[0], y + .3, p[1]], [q[1] - p[1], 0, p[0] - q[0]]); }); }; end([[-68.3, -56.6], [-47.1, -56.6], [-46.9, -47.1], [-68.4, -47.1]]); end([[-68.1, 50.1], [-46.2, 50.1], [-46.1, 56.9], [-68, 53.4]]);
      posts(W, .94, 15.4, near ? 18.2 : 18); if (near) for (let j = 0; j <= W.n; j++) { const p = W.P(j, [.79, 0]), q = W.P(j, [.79, 11.4]), r = W.P(j, [1.02, 15.4]), e = W.P(j, [1.02, j && j < W.n - 1 ? 18.7 : 17.9]); tube(p, q, .7, 'concrete'); tube(q, r, .6, 'concrete'); tube(r, e, .4); } }

    // ---- North stand: curved, 14 to 16 m deep, three stair bays, and the dark corner building at its west end.
    tiers(N, { y0: 2.3, tl: .5, yl: 5.6, tu: .34, yu: 8.4, yt: 16.4, tw: .76, yw: 11, nl: 6, nu: 11 }, [2, 5, 8], 'seat', 'seat');
    roof(N, 20.15, 19.85, .5, 1.5, 0, 1); posts(N, .93, 15.6, 18.5); frames(N, [0, 2, 3, 5, 6, 8, 9, 11], 19.2, 21.5); beams(N, .01, 20.15, .99, 19.85, [1, 2, 3, 5, 6, 8, 9, 10]);
    if (near) for (const j of [2, 5, 8]) { const a = N.P(j, [.6, 0]), b = N.P(j + 1, [.6, 0]); k.block('louvre', [(a[0] + b[0]) / 2, 20.3, (a[2] + b[2]) / 2], [2, .9, 4.2], { skip: 'b', r: Math.atan2(b[2] - a[2], b[0] - a[0]) }); }
    const C = [[-41.6, -58.4], [-50.1, -71.9], [-56, -67.6], [-63.4, -61.4], [-46, -56.7]]; k.prism('clad', C, 0, 19.3, { cap: 'deck' });
    // The same pale ribbon of windows, sheet joints and white edge on the street sides of the corner building.
    for (const i of [1, 2, 3]) { const a = C[i], b = C[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], s = Math.sign(x[1] * ((a[0] + b[0]) / 2 + 50) - x[0] * ((a[1] + b[1]) / 2 + 63)), n = [x[1] * s, -x[0] * s], at = (u, y, o) => [a[0] + x[0] * u + n[0] * o, y, a[1] + x[1] * u + n[1] * o], pane = (mat, u0, u1, y0, y1, o) => k.quad(mat, at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o), [n[0], 0, n[1]]);
      for (const y of [4.4, 11.6]) pane('louvre', .4, L - .4, y, y + 1.3, near ? .15 : .1); pane('steel', 0, L, 18.7, 19.3, near ? .15 : .1); for (const u of [0, L - .35]) pane('steel', u, u + .35, 0, 18.7, near ? .15 : .1); if (near) for (let j = 1, m = Math.round(L / 2.4); j < m; j++) for (const [y0, y1] of [[.1, 4.4], [5.7, 11.6], [12.9, 18.7]]) pane('deck', L * j / m - .05, L * j / m + .05, y0, y1, .13); }

    // ---- South stand: one row of blue seats below, two floors of glazed boxes above, closed to the street.
    const V = .32, G = .43;
    for (let j = 0; j < S.n; j++) {
      S.strip('clad', j, [0, 0], [0, 1.4], 'in'); S.strip('steel', j, [0, 1.4], [0, 2.2], 'in'); S.seats('blue', j, [0, 2.2], [G, 5.7], 8); S.strip('glass', j, [G, 5.7], [G, 7.7], 'in');
      S.strip('soffit', j, [V, 7.7], [G, 7.7], 'down'); S.strip('steel', j, [V, 7.7], [V, 8.7], 'in'); S.seats('blue', j, [V, 8.7], [G, 9.6], 2); S.strip('glass', j, [G, 9.6], [G, 12.4], 'in');
      S.strip('soffit', j, [V + .03, 12.4], [G, 12.4], 'down'); S.strip('steel', j, [V + .03, 12.4], [V + .03, 13.4], 'in'); S.strip('concrete', j, [V + .03, 13.4], [G, 13.4], 'up'); S.strip('glass', j, [G, 13.4], [G, 18.4], 'in');
      const wall = [['concrete', 0, .9], ['glass', .9, 4], ['roof', 4, 5.4], ['glass', 5.4, 8.2], ['roof', 8.2, 9.6], ['glass', 9.6, 12.4], ['roof', 12.4, 13.8], ['glass', 13.8, 17], ['clad', 17, 18.4]]; for (const [mat, y0, y1] of wall) S.strip(mat, j, [.97, y0], [.97, y1], 'out');
      { const n = near ? 4 : 2, mix = (p, f) => { const a = S.P(j, p), b = S.P(j + 1, p); return a.map((q, i) => q + (b[i] - q) * f); }; for (let i = 0; i < n; i++) { const f = i / n; for (const [y0, y1] of [[5.7, 7.7], [9.7, 12.4], [13.4, 18.4]]) tube(mix([G - .004, y0], f), mix([G - .004, y1], f), near ? (i ? .14 : .3) : .5); for (const [y0, y1] of [[.9, 4], [5.4, 8.2], [9.6, 12.4], [13.8, 17]]) tube(mix([.974, y0], f), mix([.974, y1], f), near ? (i ? .16 : .34) : .55); } if (near) tube(mix([V + .035, 14.4], 0), mix([V + .035, 14.4], 1), .1); }
    }
    for (const [j, s] of [[0, -1], [S.n, 1]]) { S.cheek('concrete', j, [[0, 0], [0, 6.5], [V, 13.4], [G, 13.4], [G, 0]], s); S.cheek('concrete', j, [[G, 0], [G, 18.6], [.97, 18.6], [.97, 0]], s); }
    roof(S, 19.5, 19.35, .5, .9, 0, .4); roof(S, 19.65, 19.5, 1.1, 1, .4, 1, 'deck');
    for (const [u, w, a] of [[-14, 81, -.12], [-7.5, 82, -.05], [-.5, 82, 0], [6.5, 81.5, .08], [13, 80.3, .16], [-26, 79, -.25], [24, 77, .3]]) if (near || Math.abs(u) < 14) k.block('roof', [u, 20.1, w], [near ? 2.4 : 4, 1.4, 5], { skip: 'b', r: -a });

    // ---- Four lattice masts with a bank of floodlights that looks at the pitch.
    for (const [u, w, y0] of [[57.6, -68.7, 0], [-54, 59.7, 17], [-52.7, -55.4, 17], [51.6, 62.7, 18]]) k.within({ x: u, z: w, r: Math.atan2(w, u) + Math.PI / 2 }, () => {
      const c = (i, y) => { const h = 1.35 - .45 * y / 39; return [[-h, y, -h], [h, y, -h], [h, y, h], [-h, y, h]][i % 4]; }, n = near ? Math.round((36 - y0) / 3) : 3, y = (i) => y0 + (36 - y0) * i / n; for (let i = 0; i < 4; i++) { tube(c(i, y0), c(i, 37), near ? .26 : .5); for (let j = 0; j < n; j++) if (near || i % 2 === 0) tube(c(i + j % 2, y(j)), c(i + (j + 1) % 2, y(j + 1)), near ? .14 : .45); }
      k.block('steel', [0, 34.6, 0], [4.4, .25, 3.4], { skip: '' }); k.block('louvre', [0, 37.1, 1.1], [4.6, 3.8, .5], { skip: '' }); if (near) for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) k.block('glass', [-1.8 + q * .9, 35.75 + r * .9, 1.42], [.62, .62, .14], { skip: 'n' });
    });
  });
  return k.finish();
}

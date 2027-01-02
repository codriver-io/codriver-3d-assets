// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './grande-pyramide-la-grande-motte-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres: +X east, +Z south. Each wing is a pair of edge lines cut into flats, one height a flat; F is one storey.
const F = 2.79;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const run = (line) => { const at = [0]; for (let i = 1; i < line.length; i++) at.push(at[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])); return (t) => { const s = t * at.at(-1); let i = 1; while (i < line.length - 1 && at[i] < s) i++; return lerp(line[i - 1], line[i], (s - at[i - 1]) / (at[i] - at[i - 1])); }; };
// Outer edge first, then the edge on the inside of the bend; storeys at each cut.
const EAST = { out: [[-28.6, 11], [-26.89, 4.89], [-23.58, -3.66], [-18.33, -12.29], [-15.41, -15.86], [-9.18, -21.92], [-1.5, -27.24], [50, -56.3]], inn: [[-11.4, 14], [-13.08, 7.51], [-12.07, 4.63], [-9.37, -.63], [-4.59, -7.11], [.53, -11.9], [4.16, -14.38], [55.8, -43.8]], n: [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 5, 4, 4, 4, 4, 4] };
const WEST = { out: [[-30.5, 14.6], [-40.54, 21.05], [-44.89, 26.07], [-50.59, 35.17], [-54.62, 45.83], [-56.4, 52.4]], inn: [[-19, 28.2], [-25.89, 28.51], [-31.2, 32], [-33.62, 34.41], [-36.55, 38.68], [-40.9, 49.46], [-42.4, 55]], n: [15, 14, 14, 13, 12, 11, 9, 7, 5, 2], cut: [0, .2, .34, .47, .57, .65, .73, .8, .87, .93, 1] };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { awning: 'green', soffit: 'white' } }), { near } = k;
  let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const along = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  /** Balcony front of n storeys: deep dark loggias, wavy white parapets and a fin at the first edge. Outside is -Z. */
  const front = (a, b, n, from = 0, o = {}) => along(a, b, (L) => {
    const top = n * F, d = near ? 1.3 : .5, y0 = from * F; k.quad('glass', [0, y0, d], [L, y0, d], [L, top, d], [0, top, d], [0, 0, -1]);
    for (let j = Math.max(1, from); j <= n; j++) {
      const y = j * F, bulge = near ? .35 : .15, hi = j === n ? 1.05 : .95;
      if (near) { const m = Math.max(2, Math.round(L / 1.5)), pts = [[L, y + hi, -bulge], [0, y + hi, -bulge]]; for (let i = 0; i <= m; i++) pts.push([i * L / m, y - (i === 0 || i === m ? .3 : i % 2 ? .5 : .12), -bulge]); k.poly('white', pts, [0, 0, -1]); }
      else k.quad('white', [0, y - .35, -bulge], [L, y - .35, -bulge], [L, y + hi, -bulge], [0, y + hi, -bulge], [0, 0, -1]);
      if (near) { k.quad('white', [L, y, -bulge + .02], [0, y, -bulge + .02], [0, y + hi, -bulge + .02], [L, y + hi, -bulge + .02], [0, 0, 1]); if (j < n) k.quad('soffit', [0, y, -bulge], [L, y, -bulge], [L, y, d], [0, y, d], [0, 1, 0]); }
      else if (j === n) k.quad('white', [L, y, 0], [0, y, 0], [0, y + hi, 0], [L, y + hi, 0], [0, 0, 1]);
      else k.quad('white', [0, y + hi, -bulge], [L, y + hi, -bulge], [L, y + hi, d], [0, y + hi, d], [0, 1, 0]);
      k.quad('soffit', [0, y - .12, d], [L, y - .12, d], [L, y - .12, -bulge], [0, y - .12, -bulge], [0, -1, 0]);
      if (j > from && rnd() < (o.green ?? .3) * (near ? 1 : .4)) { const w = L * (.35 + rnd() * .55), u = rnd() * (L - w), drop = near ? .6 + rnd() * .8 : 1.1, z = near ? .35 : 0; k.quad(rnd() < .55 ? 'green' : 'awning', [u, y - .14 - drop, z], [u + w, y - .14 - drop, z], [u + w, y - .14, z + .25], [u, y - .14, z + .25], [0, 0, -1]); }
    }
    if (o.fin !== false) k.block('white', [.12, (y0 + top + .9) / 2, (d - .55) / 2], [.28, top + .9 - y0, d + .55], { skip: 'sb' });
  });
  /** Skyline screen: thin white wall with a rounded eye in each flat and a sloping top. */
  const sail = (a, b, base, ha, hb) => {
    along(a, b, (L) => { const h = Math.min(ha, hb), hole = h > 1.5 && L > 2.4 ? [{ u: L / 2, w: L * .56, y0: base + .4, y1: base + h - .35, arch: .8, glass: null, depth: .17, steps: near ? 4 : 2, side: 'white' }] : [], mirror = hole.map((q) => ({ ...q, u: L - q.u }));
      k.wall('white', [0, 0], [L, 0], base, base + Math.max(ha, hb), hole, { top: [[L, base + hb], [0, base + ha]], keepDepth: true });
      k.within({ x: L, z: .34, r: Math.PI }, () => k.wall('white', [0, 0], [L, 0], base, base + Math.max(ha, hb), mirror, { top: [[L, base + ha], [0, base + hb]] }));
      k.quad('white', [0, base + ha, 0], [L, base + hb, 0], [L, base + hb, .34], [0, base + ha, .34], [0, 1, 0]); });
  };
  /** Wing of stepped flats. side = +1 when the outer edge is on the left of travel. */
  const wing = ({ out, inn, n, cut }, side, end) => {
    const A = run(out), B = run(inn), t = cut || n.map((_, i) => i / n.length).concat(1), rise = (i) => { const a = n[Math.max(0, i - 1)], b = n[Math.min(n.length - 1, i)]; return (a + b) / 2 * F + (i < 13 ? 3.5 : Math.max(2.3, 3.5 - (i - 12) * .4)); };
    n.forEach((m, i) => {
      const a0 = A(t[i]), a1 = A(t[i + 1]), b0 = B(t[i]), b1 = B(t[i + 1]), y = m * F;
      if (side > 0) { front(a0, a1, m); front(b1, b0, m); } else { front(a1, a0, m); front(b0, b1, m); }
      k.poly('roof', [[a0[0], y, a0[1]], [a1[0], y, a1[1]], [b1[0], y, b1[1]], [b0[0], y, b0[1]]], [0, 1, 0]);
      const low = i + 1 < n.length ? n[i + 1] : 0; if (low < m) { if (i + 1 < n.length) { const [p, q] = side > 0 ? [a1, b1] : [b1, a1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('white', p, q, low * F, y, [{ u: L * .3, w: L * .3, y0: low * F + .1, y1: low * F + 2.3, depth: .3, side: 'white', glass: 'glass' }, { u: L * .7, w: L * .3, y0: low * F + .1, y1: low * F + 2.3, depth: .3, side: 'white', glass: 'glass' }]); along(p, q, (l) => k.block('white', [l / 2, y + .45, .15], [l, .9, .3])); } else { const [p, q] = side > 0 ? [a1, b1] : [b1, a1]; front(p, lerp(p, q, .5), m, 0); front(lerp(p, q, .5), q, m, 0); } }
      // The pierced screen stands on the harbour edge and flares up to the crest over the first two flats.
      const lift = (j) => end * [1, .32, .06][j] || 0, r0 = rise(i) + lift(i) - y, r1 = rise(i + 1) + lift(i + 1) - y; if (side > 0) sail(b1, b0, y, r1, r0); else sail(b0, b1, y, r0, r1);
    });
  };
  wing(EAST, 1, 5.6); wing(WEST, -1, 7.4);

  // Heart of the building with its crest and the curled emblem at the very top.
  const heart = [[-30.3, 14.4], [-28.8, 7.4], [-12.8, 7.4], [-11.2, 14.4], [-13.6, 19], [-19.2, 28.2], [-26, 28.6]], T = 18;
  front(heart[0], heart[1], T, 0); front(heart[1], heart[2], T, 15, { green: .1 }); front(heart[2], heart[3], T, 15, { green: .1 }); front(heart[3], heart[4], T, 16); front(heart[4], heart[5], T, 0); front(heart[5], heart[6], T, 13, { green: .1 }); front(heart[6], heart[0], T, 13, { green: .1 });
  k.poly('roof', heart.map(([x, z]) => [x, T * F, z]), [0, 1, 0]);
  sail(heart[0], heart[1], T * F, 8.1, 6.6); sail(heart[1], lerp(heart[1], heart[2], .5), T * F, 6.6, 3.2); sail(lerp(heart[1], heart[2], .5), heart[2], T * F, 3.2, 2.6); sail(heart[2], heart[3], T * F, 2.6, 2.4); sail(heart[6], heart[0], T * F, 2.4, 8.1); sail(heart[3], heart[4], T * F, 3.4, 4.6); sail(heart[4], heart[5], T * F, 4.6, 3.6);
  k.within({ x: -29.4, z: 12.4, y: T * F + 6.6, r: -Math.PI / 4 }, () => { const m = near ? 9 : 5, p = (i, r) => { const a = -1.5 + i * 3.6 / m; return [Math.cos(a) * r * 1.05, 1.9 + Math.sin(a) * r]; }; for (let i = 0; i < m; i++) { const w0 = 1.25 * Math.sin((i + .6) * Math.PI / (m + .9)) + .12, w1 = 1.25 * Math.sin((i + 1.6) * Math.PI / (m + .9)) + .12, [a, b, c, d] = [p(i, 2.1), p(i + 1, 2.1), p(i + 1, 2.1 - w1), p(i, 2.1 - w0)]; for (const s of [-1, 1]) k.quad('white', [...a, s * .4], [...b, s * .4], [...c, s * .4], [...d, s * .4], [0, 0, s]); k.quad('white', [...a, -.4], [...b, -.4], [...b, .4], [...a, .4], [a[0], a[1] - 1.9, 0]); k.quad('white', [...d, .4], [...c, .4], [...c, -.4], [...d, -.4], [-a[0], 1.9 - a[1], 0]); } });

  // Port wing: smooth white flanks, and a front of stepped balconies split by a blade.
  const E = run([[-11.2, 14.4], [-10.21, 14.68], [22, 40.6]]), W = run([[-19.2, 28.2], [-15.75, 29.22], [-13.45, 30.25], [15, 51.3]]), LEV = 16, flat = .52, step = (1 - flat) / LEV;
  const shape = (L) => [[L, .9], [L * flat, LEV * F + .9], [0, LEV * F + .9]], flip = (L) => shape(L).map(([u, y]) => [L - u, y]).reverse();
  const flank = (a, b, top, rev) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), list = []; for (const f of near ? [.12, .22, .34, .44, .56, .66, .76] : [.2, .42, .62]) for (let j = 0; j < LEV; j++) { const lim = f < flat ? LEV : LEV * (1 - f - .05) / (1 - flat); if (j + .9 > lim) continue; list.push({ u: rev ? L * (1 - f) : L * f, w: near ? 1.3 : 2.6, y0: j * F + .9, y1: j * F + 2.25, depth: .3, side: 'white', glass: 'glass' }); } k.wall('white', a, b, 0, LEV * F + .9, list, { top }); };
  const e0 = E(0), e1 = E(1), w0 = W(0), w1 = W(1), LE = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]), LW = Math.hypot(w1[0] - w0[0], w1[1] - w0[1]);
  flank(e0, e1, shape(LE)); flank(w1, w0, flip(LW), true);
  const P = (t) => lerp(e0, e1, t), Q = (t) => lerp(w0, w1, t), tri = (p, t0, t1, y0, y1) => [[p(t0)[0], y0, p(t0)[1]], [p(t1)[0], y1, p(t1)[1]]];
  k.poly('roof', [P(0), P(flat), Q(flat), Q(0)].map(([x, z]) => [x, LEV * F, z]), [0, 1, 0]);
  for (let i = 0; i < LEV; i++) {
    const t0 = flat + i * step, t1 = t0 + step, n = LEV - i, a = P(t0), b = Q(t0), c = P(t1), d = Q(t1), y = (n - 1) * F;
    if (i) k.poly('soffit', [P(t0 - step), a, b, Q(t0 - step)].map(([x, z]) => [x, n * F, z]), [0, 1, 0]);
    along(a, b, (L) => { const y1 = y + F; k.wall('glass', [0, 0], [L, 0], y, y1); if (near) for (let q = 1; q < 6; q++) if (q !== 3) k.block('white', [q * L / 6, y + F / 2, -.12], [.35, F, .22], { skip: 'sbt' }); if (rnd() < .5) { const w = L * .3, u = rnd() < .5 ? L * .08 : L * .6; k.quad('green', [u, y1 - .9, -.7], [u + w, y1 - .9, -.7], [u + w, y1 - .1, -.18], [u, y1 - .1, -.18], [0, .3, -1]); } });
    along(c, d, (L) => { k.block('white', [L / 2, y + .25, -.12], [L, 1.5, .26], { skip: near ? '' : 's' }); });
  }
  // Closing parapets of the flanks and the blade down the middle.
  const inward = (p, q, by) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / L * by, p[1] + (q[1] - p[1]) / L * by]; };
  for (const [e, o, th] of [[P, Q, .4], [Q, P, .4]]) { const top = LEV * F + .9, a = e(0), b = e(flat), c = e(1), ai = inward(a, o(0), th), bi = inward(b, o(flat), th), ci = inward(c, o(1), th), up = (p, y) => [p[0], y, p[1]]; k.quad('white', up(a, top), up(b, top), up(bi, top), up(ai, top), [0, 1, 0]); k.quad('white', up(b, top), up(c, .9), up(ci, .9), up(bi, top), [0, 1, 0]); const h = [ai[0] - a[0], 0, ai[1] - a[1]]; k.quad('white', up(ai, top - .9), up(bi, top - .9), up(bi, top), up(ai, top), h); k.poly('white', [up(bi, top - 1.6), up(bi, top), up(ci, .9), up(ci, -.0)], h); }
  const M = (t) => lerp(P(t), Q(t), .5), m0 = M(flat - .04), m1 = M(1.03), n = [-(m1[1] - m0[1]), m1[0] - m0[0]], nl = Math.hypot(...n), off = (p, s) => [p[0] + n[0] / nl * s * .35, p[1] + n[1] / nl * s * .35], top = LEV * F;
  for (const s of [-1, 1]) { const a = off(m0, s), b = off(m1, s); k.poly('white', [[a[0], top - 2, a[1]], [a[0], top + 2.2, a[1]], [b[0], 1.6, b[1]], [b[0], 0, b[1]], [b[0] + (a[0] - b[0]) * .06, 0, b[1] + (a[1] - b[1]) * .06]], [n[0] * s, 0, n[1] * s]); }
  { const [a, b, c, d] = [off(m0, -1), off(m0, 1), off(m1, 1), off(m1, -1)]; k.quad('white', [a[0], top + 2.2, a[1]], [b[0], top + 2.2, b[1]], [c[0], 1.6, c[1]], [d[0], 1.6, d[1]], [0, 1, 0]); k.quad('white', [d[0], 0, d[1]], [c[0], 0, c[1]], [c[0], 1.6, c[1]], [d[0], 1.6, d[1]], [m1[0] - m0[0], 0, m1[1] - m0[1]]); k.quad('white', [b[0], top - 2, b[1]], [a[0], top - 2, a[1]], [a[0], top + 2.2, a[1]], [b[0], top + 2.2, b[1]], [m0[0] - m1[0], 0, m0[1] - m1[1]]); }
  // Low entrance hall on the land side.
  const hall = [[-36.01, 5.97], [-43.44, 7.35], [-48.4, 10.7], [-40.54, 21.05], [-29.6, 14.4]]; k.prism('white', hall, 0, 3.4, { cap: 'roof' });
  return k.finish();
}

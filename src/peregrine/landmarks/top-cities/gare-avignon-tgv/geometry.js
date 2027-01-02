// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays } from './gare-avignon-tgv-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: X runs along the tracks from the west end to the east end, +Z faces the town side forecourt in the south.
// y = 0 is the southern forecourt; the platforms stand on the embankment 4.8 m higher.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { shell2: 'shell', trim: 'white', post: 'white' } }), { near } = k;
  const END = 169, PLAT = 4.8, PITCH = 9.34, X0 = -157, BAYS = 34, lerp = (t, a, b) => a + (b - a) * t;
  /** Value on a line of [x, value] points. */
  const on = (list) => (x) => { let i = 1; while (i < list.length - 1 && list[i][0] < x) i++; const [a, b] = [list[i - 1], list[i]], t = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return lerp(t, a[1], b[1]); };
  const south = on([[-169, 3.7], [-157, 5.8], [-141, 8.2], [-122, 10.9], [-104, 13.2], [-85, 15.1], [-66, 16.8], [-47, 17.95], [-28, 18.6], [-9, 18.85], [9, 18.6], [28, 18.1], [47, 17.1], [66, 15.6], [84.6, 13.7], [103, 11.4], [121, 8.9], [140, 5.9], [158.8, 2.6], [169, .6]]);
  const north = on([[-169, -1.1], [-104, .47], [-58, 1.05], [4, .91], [84, -.66], [169, -3.96]]);
  const ridge = on([[-169, 1], [-144, 4], [-112, 6.5], [-80, 8.2], [-40, 9.3], [-8, 9.6], [32, 8.6], [64, 7.2], [96, 5.5], [128, 3.2], [148, 1.4], [169, -1.4]]), top = (x) => 14.95 - 5.4 * (x / END) ** 2;
  // Points of the pointed vault: t = 1 at the foot, 0 at the ridge. `inset` draws the foot in for the recesses.
  const S = (x, t, inset = 0) => { const r = ridge(x); return [x, top(x) * Math.max(0, 1 - t ** 1.6) ** .6, r + (south(x) - inset - r) * t]; };
  const G = (x, t) => { const r = ridge(x); return [x, PLAT + (top(x) - PLAT) * Math.max(0, 1 - t ** 1.3) ** .75, r + (north(x) - r) * t]; };
  const normal = (f, x, t) => { const a = f(x, Math.min(1, t + .02)), b = f(x, Math.max(0, t - .02)), dy = b[1] - a[1], dz = b[2] - a[2], s = f === G ? -1 : 1; return [x / 900, Math.abs(dz) + .02, s * Math.abs(dy) + .001]; };
  const skin = (mat, f, x0, x1, t0, t1, arg) => { const g = arg ? (x, t) => f(x, t, arg) : f; k.smooth(mat, [g(x0, t0), g(x1, t0), g(x1, t1), g(x0, t1)], [normal(f, x0, t0), normal(f, x1, t0), normal(f, x1, t1), normal(f, x0, t1)]); };
  const rowsS = near ? [1, .985, .94, .86, .74, .58, .4, .2, .04] : [1, .94, .74, .58, .22, .04], HEAD = .58, INSET = 1.55, WIDE = 6.65;

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // South: a shell of pale concrete panels with a recess after each one, closing three quarters of the way up.
    const cells = [[-END, X0]]; for (let i = 0; i < BAYS; i++) cells.push([X0 + i * PITCH, X0 + i * PITCH + WIDE, X0 + (i + 1) * PITCH]); cells.push([X0 + BAYS * PITCH, END]);
    cells.forEach(([a, b, c], n) => {
      for (let j = 1; j < rowsS.length; j++) { const lo = rowsS[j - 1], hi = rowsS[j], m = near ? (a + b) / 2 : b, tone = (q) => (n * 3 + j * 2 + q) % 5 < 2 ? 'shell2' : 'shell';
        skin(tone(0), S, a, m, lo, hi); if (near) skin(tone(1), S, m, b, lo, hi);
        if (c === undefined) continue; if (hi < HEAD - 1e-6) { skin(tone(2), S, b, c, lo, hi); continue; }
        const glazed = hi >= (Math.abs((b + c) / 2) < 52 ? .93 : 2) || hi <= HEAD + 1e-6; skin(glazed ? 'glass' : 'rib', S, b, c, lo, hi, INSET);
        k.quad('rib', S(b, lo), S(b, hi), S(b, hi, INSET), S(b, lo, INSET), [1, 0, 0]); k.quad('rib', S(c, lo), S(c, hi), S(c, hi, INSET), S(c, lo, INSET), [-1, 0, 0]); }
      if (c !== undefined) k.quad('rib', S(b, HEAD), S(c, HEAD), S(c, HEAD, INSET), S(b, HEAD, INSET), [0, -1, .3]);
    });
    // Ridge: a flat metal band where the shell meets the glass.
    for (let i = 0; i < cells.length; i++) { const a = cells[i][0], b = i === cells.length - 1 ? END : cells[i + 1][0], e = .04, A = S(a, e), B = S(b, e), C = G(b, e), D = G(a, e), up = (p) => [p[0], p[1] + .22, p[2]]; k.quad('trim', up(A), up(B), up(C), up(D), [0, 1, 0]); k.quad('trim', A, B, up(B), up(A), [0, 0, 1]); k.quad('trim', D, C, up(C), up(D), [0, 0, -1]); }
    // North: glass from the platform to the ridge under fixed sun blades, with a steel rib at every half bay.
    const n = near ? 13 : 5, T = Array.from({ length: n + 1 }, (_, i) => Math.cos(i / n * Math.PI / 2 * .974)); T[n] = .04;
    const xs = [-END, X0]; for (let i = 1; i <= BAYS; i++) xs.push(X0 + i * PITCH); xs.push(END);
    for (let i = 1; i < xs.length; i++) for (let j = 0; j < n; j++) { const cut = lerp(near ? .66 : .62, T[j], T[j + 1]); skin('blue', G, xs[i - 1], xs[i], T[j], cut); skin('blade', G, xs[i - 1], xs[i], cut, T[j + 1]); }
    const fin = near ? xs.flatMap((x, i) => i && i < xs.length - 1 ? [x, x + PITCH / 2] : i ? [x - .3] : [x + .3]).filter((x) => x < END - .2) : xs.filter((_, i) => i % 2);
    const R = near ? [1, .9, .74, .55, .36, .18, .06] : [1, .8, .45, .06], w = near ? .13 : .22, out = near ? .16 : .55;
    for (const x of fin) for (let j = 1; j < R.length; j++) { const p = (t, dx, o) => { const q = G(x + dx, t), m = normal(G, x, t), l = Math.hypot(...m); return [q[0], q[1] + m[1] / l * o, q[2] + m[2] / l * o]; }, a = R[j - 1], b = R[j], mid = normal(G, x, (a + b) / 2);
      k.quad('trim', p(a, -w, out), p(a, w, out), p(b, w, out), p(b, -w, out), mid); if (near) for (const s of [-1, 1]) k.quad('trim', p(a, s * w, 0), p(a, s * w, out), p(b, s * w, out), p(b, s * w, 0), [s, 0, 0]); }
    // Both tips are closed by a small glazed end.
    for (const s of [-1, 1]) { const x = s * END, t = near ? [1, .94, .74, .4, .04] : [1, .74, .04], a = t.map((q) => S(x, q)), b = t.map((q) => G(x, q)).reverse(); k.poly('glass', [[x, 0, north(x)], ...a, ...b], [s, 0, 0]); }
    // The platform on its embankment wall along the glass, with the timber screen of the tracks left out.
    const run = [-END, -104, -58, 4, 84, END], D = 4.6;
    for (let i = 1; i < run.length; i++) { const [a, b] = [run[i - 1], run[i]], za = north(a), zb = north(b);
      k.quad('deck', [a, PLAT, za], [b, PLAT, zb], [b, PLAT, zb - D], [a, PLAT, za - D], [0, 1, 0]); k.quad('base', [a, 0, za - D], [b, 0, zb - D], [b, PLAT, zb - D], [a, PLAT, za - D], [0, 0, -1]); }
    for (const s of [-1, 1]) { const x = s * END, z = north(x); k.quad('base', [x, 0, z - D], [x, 0, z], [x, PLAT, z], [x, PLAT, z - D], [s, 0, 0]); }
    if (near) for (let x = -150; x < 155; x += 38) { k.block('post', [x, PLAT + 1.6, north(x) - 2.4], [.18, 3.2, .18]); k.block('post', [x, PLAT + 3.3, north(x) - 2.7], [.4, .14, 1.4], { skip: '' }); }
    // Northern arrivals building: a long white roof on posts over a low glazed front.
    const A = -95, B = 104, F = -34, H = -28.3;
    k.block('white', [(A + B) / 2, 7.35, (F + H) / 2], [B - A, .5, H - F], { skip: '' });
    for (const [p, q] of [[[A + 1, F + 1.2], [B - 1, F + 1.2]], [[B - 1, F + 1.2], [B - 1, H - .4]], [[B - 1, H - .4], [A + 1, H - .4]], [[A + 1, H - .4], [A + 1, F + 1.2]]]) {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), front = p[1] === q[1] && p[1] < -32, m = 28; k.wall(front ? 'white' : 'base', p, q, 0, 7.1, front ? bays(m, 1, L - 1, { w: (L - 2) / m - .5, y0: .5, y1: 6.5, glass: 'glass', depth: .25, bar: near }) : [], {}); }
    if (near) for (let x = A + 4; x < B; x += 8) k.block('post', [x, 3.55, F + .5], [.22, 7.1, .22], { skip: 'bt' });
  });
  return k.finish();
}

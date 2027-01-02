// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pau Pyrénées Airport, passenger terminal of 2002: a white trapezoid roof swelling towards
// the apron, cut by a concave edge at the street where a lens-shaped lower roof covers the
// glazed hall between two terracotta drums. The round control tower stands 175 m west.
import { masonry, circle } from './aeroport-pau-pyrenees-parts.js';
import { SPEC, PALETTES } from './config.js';

const lerp = (a, b, t) => a + (b - a) * t, hump = (t) => 4 * t * (1 - t);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'white', strut: 'frame', joint: 'terracotta', curtain: 'glass', louvre: 'panel' } }), { near } = k;
  const both = (mat, pts, n) => { k.poly(mat, pts, n); k.poly(mat, pts, n.map((v) => -v)); };
  const sheet = (mat, f, nu, nv) => { k.patch(mat, f, nu, nv, [0, 1, 0]); k.patch(mat, (u, v) => { const p = f(u, v); return [p[0], p[1] - .55, p[2]]; }, nu, nv, [0, -1, 0]); };
  // Edge fascia hung under a path of points.
  const fascia = (mat, path, h, out) => { for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i]; both(mat, [a, b, [b[0], b[1] - h, b[2]], [a[0], a[1] - h, a[2]]], out); } };
  const along = (f, n) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  // Curtain wall between two plan points, with mullions and transoms.
  function curtain(a, c, y0, y1, out, step = 3, lean = 0) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), l = lean / Math.max(.1, y1 - y0), at = (t, y) => [lerp(a[0], c[0], t) + out[0] * l * (y - y0), y, lerp(a[1], c[1], t) + out[2] * l * (y - y0)];
    k.poly('curtain', [at(0, y0), at(1, y0), at(1, y1), at(0, y1)], out);
    const n = Math.max(1, Math.round(L / (near ? step : step * 3))), off = (p) => [p[0] + out[0] * .06, p[1], p[2] + out[2] * .06];
    for (let i = 0; i <= n; i++) k.bar('frame', off(at(i / n, y0)), off(at(i / n, y1)), .14, .14);
    if (near) { const m = Math.max(1, Math.round((y1 - y0) / 2.2)); for (let i = 0; i <= m; i++) k.bar('frame', off(at(0, lerp(y0, y1, i / m))), off(at(1, lerp(y0, y1, i / m))), .1, .1); }
  }
  const A = [-20.6, -24.6], B = [33.5, -23.6], C = [-33, 26.5], D = [44.8, 27.2], EDGE = 11.4;
  const notch = (t) => [lerp(A[0], B[0], t), lerp(A[1], B[1], t) + 17.2 * hump(t)];
  // Main roof: s runs from the concave street edge to the apron.
  const roof = (t, s) => { const p = notch(t), q = [lerp(C[0], D[0], t), lerp(C[1], D[1], t)]; const v = lerp(p[1], q[1], s); return [lerp(p[0], q[0], s), EDGE + hump(t) * (2.4 + 2.5 * Math.max(0, (v + 7) / 34)), v]; };
  const bow = (t) => [lerp(A[0], B[0], t), lerp(A[1], B[1], t) - 5 * hump(t)];
  const lens = (t, s) => { const p = bow(t), q = notch(t); return [p[0], 9.9 + 1.7 * Math.sqrt(hump(t)) + .25 * s, lerp(p[1], q[1], s)]; };

  // Underside of the lens roof at x, less a gap that the edge fascia hides: the glazing below must not show through the sheet.
  const under = (x) => lens(Math.min(1, Math.max(0, (x - A[0]) / (B[0] - A[0]))), 0)[1] - 1.05;

  k.within({ x: -5, z: -3, r: 35.2 * Math.PI / 180 }, () => {
    const N = near ? 28 : 10;
    sheet('roof', roof, N, near ? 10 : 3); sheet('roof', lens, N, near ? 5 : 2);
    fascia('trim', along((t) => roof(t, 1), N), .55, [0, 0, 1]); fascia('trim', along((s) => roof(0, s), near ? 10 : 3), .55, [-1, 0, 0]); fascia('trim', along((s) => roof(1, s), near ? 10 : 3), .55, [1, 0, 0]);
    fascia('trim', along((t) => roof(t, 0), N), .55, [0, 0, -1]); fascia('trim', along((t) => { const p = lens(t, 0); return [p[0], p[1] + .02, p[2] - .02]; }, N), .75, [0, 0, -1]);
    // Clerestory between the two roofs.
    for (let i = 0; i < N; i++) { const t = i / N, q = (i + 1) / N, a = roof(t, 0), b = roof(q, 0), c = lens(t, 1), d = lens(q, 1); if (a[1] - c[1] < .7 && b[1] - d[1] < .7) continue; both('curtain', [[c[0], c[1] - .1, c[2] + .4], [d[0], d[1] - .1, d[2] + .4], [b[0], b[1] - .5, b[2] + .4], [a[0], a[1] - .5, a[2] + .4]], [0, 0, -1]); }

    // Terracotta drums either end of the hall.
    for (const [x, z] of [[-20.8, -15.8], [31.6, -16.6]]) {
      k.lathe('terracotta', x, z, [[4.7, 0], [4.7, 11]], near ? 28 : 12); k.flat('terracotta', circle(4.7, near ? 28 : 12, x, z), 11);
      if (near) for (let i = 1; i < 6; i++) k.lathe('joint', x, z, [[4.7, i * 1.85 - .05], [4.74, i * 1.85 - .05], [4.74, i * 1.85 + .05], [4.7, i * 1.85 + .05]], 28);
    }
    // Curved, outward-leaning street glazing with the door band below.
    const G = (t) => [lerp(-17, 27.8, t), -17.6 - 5.4 * hump(t)], g = near ? 14 : 5;
    for (let i = 0; i < g; i++) { const a = G(i / g), b = G((i + 1) / g), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l]; curtain(a, b, 0, Math.min(under(a[0]), under(b[0])), n, 3.2, 1.5); }
    if (near) for (let i = 0; i < g; i++) { const a = G(i / g), b = G((i + 1) / g); k.block('frame', [(a[0] + b[0]) / 2, 3.3, (a[1] + b[1]) / 2 - .9], [Math.abs(b[0] - a[0]) + .1, .3, 1.8], { skip: '' }); }

    // Street canopy: sloping louvres on raking steel struts, following the bow.
    const can = (t, s) => { const p = [lerp(-22, 38, t), -27.4 - 1.2 * hump(t)]; return [lerp(p[0], lerp(-24, 43, t), s), 5.1 + 1.9 * s, p[1] - 8.4 * s]; };
    const R = near ? 11 : 4, cn = near ? 14 : 5;
    for (let j = 0; j < R; j++) for (let i = 0; i < cn; i++) { const s0 = (j + .12) / R, s1 = (j + .78) / R, t0 = i / cn, t1 = (i + 1) / cn, up = .25; const q = [can(t0, s0), can(t1, s0), can(t1, s1), can(t0, s1)]; q[2][1] += up; q[3][1] += up; both('louvre', q, [0, 1, 0]); }
    const frames = near ? 9 : 5;
    for (let i = 0; i < frames; i++) { const t = i / (frames - 1), a = can(t, 0), b = can(t, 1), m = can(t, .45), foot = [m[0], 0, m[2] + 1.2]; k.bar('strut', [a[0], a[1] - .2, a[2]], [b[0], b[1] - .2, b[2]], .2, .3); k.tube('strut', foot, [lerp(foot[0], m[0], .5), 3.2, lerp(foot[2], m[2], .5)], .16); for (const s of [.12, .82]) { const e = can(t, s); k.tube('strut', [m[0], 3.2, m[2] + .6], [e[0], e[1] - .3, e[2]], .11); } }
    for (const s of [.03, .97]) for (let i = 0; i < cn; i++) { const a = can(i / cn, s), b = can((i + 1) / cn, s); k.bar('strut', [a[0], a[1] - .15, a[2]], [b[0], b[1] - .15, b[2]], .16, .16); }

    // Sides: terracotta below, glazing and metal panels above.
    const W0 = [-24.6, -12.8], W1 = [-30.3, 28], E0 = [35.4, -13.6], E1 = [43.6, 28];
    const west = [-.99, 0, -.14], east = [.98, 0, -.19];
    k.wall('terracotta', W1, W0, 0, 4.4); curtain(W0, [-26.8, 3], 4.4, 11, west); k.wall('panel', W1, [-26.8, 3], 4.4, 11);
    k.wall('panel', E0, E1, 0, 11, near ? [{ u: 11, w: 9, y0: 6, y1: 9.4, depth: .3, mull: 3 }, { u: 26, w: 9, y0: 6, y1: 9.4, depth: .3, mull: 3 }] : [{ u: 11, w: 9, y0: 6, y1: 9.4 }, { u: 26, w: 9, y0: 6, y1: 9.4 }]);
    // Lower strip along the east side.
    k.wall('terracotta', [39.2, -7.4], [47.1, 35.9], 0, 8.6); k.poly('trim', [[36.7, 8.6, -7.4], [39.2, 8.6, -7.4], [47.1, 8.6, 35.9], [45.2, 8.6, 35.9]], [0, 1, 0]); k.wall('terracotta', [36.4, -7.4], [39.2, -7.4], 0, 8.6);

    // Apron front: white base, a band of glazing, the louvred canopy and the arched clerestory above.
    const AF = 36.1, AW = -30, AE = 47;
    k.wall('white', [AE, AF], [AW, AF], 0, 5.2, [[14, 8, .1, 3.4], [30, 10, .1, 3.8], [48, 8, .1, 3.2], [63, 9, .1, 3.2]].map(([u, w, y0, y1]) => ({ u, w, y0, y1, depth: .7, glass: 'void', mull: 2 })));
    curtain([AW, AF - .15], [AE, AF - .15], 5.2, 10.6, [0, 0, 1], 3.5); k.wall('white', [AW, AF], [-30.3, 28], 0, 10.6);
    k.quad('trim', [AW, 10.6, 28], [AE - 1, 10.6, 28], [AE, 10.6, AF], [AW, 10.6, AF], [0, 1, 0]);
    for (let j = 0; j < (near ? 9 : 3); j++) { const s = 9 / (near ? 9 : 3), z = 28.2 + j * s; both('louvre', [[AW - 3.4, 11.05, z], [AE + 1.4, 11.05, z], [AE + 1.4, 11.35, z + s * .7], [AW - 3.4, 11.35, z + s * .7]], [0, 1, 0]); }
    for (let i = 0; i <= (near ? 12 : 5); i++) { const x = lerp(AW - 3, AE + 1.2, i / (near ? 12 : 5)); k.bar('strut', [x, 10.95, 27.8], [x, 10.95, 37.4], .16, .22); }
    k.bar('trim', [AW - 3.4, 11.2, 37.4], [AE + 1.4, 11.2, 37.4], .3, .3, true);
    for (let i = 0; i < N; i++) { const a = roof(i / N, 1), b = roof((i + 1) / N, 1); if (b[0] < AW || a[0] > 44) continue; k.quad('curtain', [a[0], 10.6, 26.6], [b[0], 10.6, 26.7], [b[0], b[1] - .6, 26.7], [a[0], a[1] - .6, 26.6], [0, 0, 1]); k.bar('frame', [a[0], 10.6, 26.75], [a[0], a[1] - .6, 26.75], .14, .14); }

    // West link: terracotta garden wall with a glazed box above it.
    const w = [[-49.3, -14], [-24.8, -13.6], [-28.6, 17.8], [-49.9, 17.8]];
    w.forEach((p, i) => { if (i !== 1) k.wall('terracotta', p, w[(i + 1) % 4], 0, 4.4); }); k.flat('gravel', w, 4.4);
    k.wall('panel', [-34, -7.4], [-26, -7.4], 4.4, 9.8); curtain([-42, -7.4], [-34, -7.4], 4.4, 9.6, [0, 0, -1]); curtain([-42, 7.8], [-42, -7.4], 4.4, 9.6, [-1, 0, 0]); k.wall('panel', [-27.6, 7.8], [-42, 7.8], 4.4, 9.8);
    k.flat('gravel', [[-42.2, -7.6], [-25.9, -7.6], [-27.6, 8], [-42.2, 8]], 9.8); k.block('trim', [-34.1, 9.75, -7.5], [16.4, .3, .3], { skip: '' }); k.block('trim', [-42.1, 9.75, .2], [.3, .3, 15.4], { skip: '' });

    // Control tower.
    k.within({ x: -174.7, z: 28.2 }, () => {
      const s = near ? 32 : 14, r = 5.9;
      k.lathe('white', 0, 0, [[r, 0], [r, 25.4], [6.6, 26.2], [6.6, 27.2]], s); k.lathe('curtain', 0, 0, [[6.05, 27.2], [6.45, 30.2]], s); k.lathe('white', 0, 0, [[6.75, 30.2], [6.75, 31.1]], s); k.flat('trim', circle(6.75, s), 31.1); k.flat('white', circle(6.75, s), 30.2, false); k.flat('trim', circle(6.6, s), 27.2);
      for (let i = 0; i < (near ? 16 : 8); i++) { const a = i * Math.PI / (near ? 8 : 4), c = Math.cos(a), q = Math.sin(a); k.bar('frame', [6.1 * c, 27.2, 6.1 * q], [6.5 * c, 30.2, 6.5 * q], .14, .14); if (!near || i % 2 === 0) for (const y of near ? [4.5, 8.5, 12.5, 16.5, 20.5] : [5.5, 12.5, 19.5]) k.within({ r: a }, () => k.block('void', [0, y, -r - .02], near ? [1, 1.3, .24] : [1.3, 2, .7], { skip: 's' })); }
      k.block('trim', [0, 31.7, 1], [3, 1.2, 2.2]); k.tube('frame', [-1.5, 31, -1], [-1.5, 35, -1], near ? .07 : .15); if (near) k.tube('frame', [2, 31, 2], [2, 33.6, 2], .06);
    });
  });
  return k.finish();
}

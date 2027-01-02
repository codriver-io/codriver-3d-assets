// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic } from './velodrome-national-saint-quentin-en-yvelines-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'frame', seam: 'deep' } }), { near } = k, q = classic(k, { trim: 'copper', wall: 'copper', roof: 'roof' });
  // X runs along the oval; the glazed entrance looks to -X, the motorway passes on the +X and -Z sides, 9 m lower.
  k.within({ x: 5, z: -3, r: 56 * Math.PI / 180 }, () => {
    const CX = -3.4, A = 65, B = 50, N = near ? 96 : 40, T = Array.from({ length: N }, (_, i) => (i + .5) / N * Math.PI * 2);
    const at = (t, d = 0) => [CX + (A - d) * Math.cos(t), (B - d) * Math.sin(t)], ry = (z) => 13.8 - 2.9 * (z / 50) ** 2, FASCIA = 2.9;
    const front = (t) => Math.cos(t) < -.74, inset = (t) => front(t) ? 4.5 : 1.3;
    const each = (fn) => T.forEach((t, i) => fn(t, T[(i + 1) % N], i));
    // Shallow barrel of coppery metal, straight along the oval and curved across it.
    { const n = near ? 20 : 10, z = Array.from({ length: n + 1 }, (_, i) => -B * Math.cos(i / n * Math.PI)); for (let i = 0; i < n; i++) { const X = (v) => A * Math.sqrt(Math.max(0, 1 - (v / B) ** 2)), [a, b] = [z[i], z[i + 1]], pa = [[CX - X(a), ry(a), a], [CX + X(a), ry(a), a]], pb = [[CX + X(b), ry(b), b], [CX - X(b), ry(b), b]]; k.poly('roof', X(a) < .01 ? [pa[0], ...pb] : X(b) < .01 ? [...pa, pb[0]] : [...pa, ...pb], [0, 1, 0]); } }
    if (near) { for (const [x, z] of [[-59.7, 8], [-59.9, -4.2], [-39.7, -.2], [-39.4, 4.8], [-31, -4.1], [-30.7, -9.9], [-26.9, -4.9], [-30.8, 8.2], [-30.6, 13.1], [-25.8, 7.9], [-15.5, -9.2], [-11.6, -4.2], [-1.9, -13.3], [-2, -36.3], [-14.8, -31.7], [-30.6, -31.5], [-29.9, 35.3], [-15.3, 13.8], [-11.4, 8], [-2.5, -5.3], [14.6, -32.4], [-2, 8.3], [-1.2, 16.1], [-15.4, 35.4], [10.8, -3.5], [13.9, -9.9], [29.8, -31.7], [11.6, 7.8], [14.1, 13.1], [25.8, -4.3], [30.6, -9.5], [-1, 39.1], [26.6, 7.1], [30.2, 7.1], [31.3, 12.7], [39.1, 4.6], [39.4, -1.2], [14.8, 35.3], [29.8, 34.6]]) k.block('deep', [x, ry(z) + .1, z], [2.6, .6, 2.2]); }
    for (const [x0, z0, x1, z1] of [[-48, -31, 47, -29], [-50, 30, 49.6, 30], [49.6, 30, 47, -29]]) { const n = x0 === 49.6 ? (near ? 10 : 6) : 1; for (let i = 0; i < n; i++) { const p = (u) => [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u], a = p(i / n), b = p((i + 1) / n), L = Math.hypot(x1 - x0, z1 - z0), w = near ? .4 : .8, o = [-(z1 - z0) / L * w, (x1 - x0) / L * w], d = near ? .14 : .5; const v = (s, e) => [s[0] + o[0] * e, ry(s[1] + o[1] * e) + d, s[1] + o[1] * e]; k.quad('deep', v(a, -1), v(b, -1), v(b, 1), v(a, 1), [0, 1, 0]); } }
    // Roof edge, dark soffit, and the drum standing back under it; the entrance is a deep glazed bay.
    each((t, s, i) => { const a = at(t), b = at(s), m = [(a[0] + b[0]) / 2 - CX, 0, (a[1] + b[1]) / 2], [ya, yb] = [ry(a[1]), ry(b[1])], c = at(t, inset(t)), d = at(s, inset(s));
      k.quad('deep', [a[0], ya - FASCIA, a[1]], [b[0], yb - FASCIA, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]], m);
      k.quad('deep', [a[0], ya - FASCIA, a[1]], [b[0], yb - FASCIA, b[1]], [d[0], yb - FASCIA, d[1]], [c[0], ya - FASCIA, c[1]], [0, -1, 0]);
      const glazed = front(t) && front(s), h = [ (d[1] - c[1]), 0, -(d[0] - c[0]) ], out = h[0] * m[0] + h[2] * m[2] > 0 ? h : h.map((v) => -v);
      k.quad(glazed ? 'glass' : 'copper', [c[0], 0, c[1]], [d[0], 0, d[1]], [d[0], yb - FASCIA, d[1]], [c[0], ya - FASCIA, c[1]], out);
      if (glazed) { const L = Math.hypot(d[0] - c[0], d[1] - c[1]); q.along(...(out[0] * -(d[1] - c[1]) + out[2] * (d[0] - c[0]) < 0 ? [c, d] : [d, c]), () => { k.block('frame', [0, (ya - FASCIA) / 2, -.1], [near ? .22 : .8, ya - FASCIA, near ? .3 : 1], { skip: 'sbt' }); if (near) for (const y of [2.9, 5.8, 8.6]) k.block('frame', [L / 2, y, -.08], [L, .16, .2], { skip: 'sew' }); if (near) k.block('frame', [L / 2, 3.4, -.25], [L, .9, .5], { skip: 'sew' }); }); }
      else if (near && !(front(t) || front(s))) { const o = Math.hypot(...out), n = out.map((v) => v / o * .14); if (i % 2) { const u = .05, p = (f, y) => [c[0] + (d[0] - c[0]) * f + n[0], y, c[1] + (d[1] - c[1]) * f + n[2]]; k.quad('seam', p(0, 0), p(u, 0), p(u, ya - FASCIA), p(0, ya - FASCIA), out); if (i % 6 === 1) k.quad('void', p(.2, 5.2), p(.75, 5.2), p(.75, 6.4), p(.2, 6.4), out); if (i % 12 === 5) k.quad('void', p(.15, .2), p(.8, .2), p(.8, 2.8), p(.15, 2.8), out); } } });
    // Pale concrete storey under the drum, showing where the land falls away to the motorway.
    each((t, s, i) => { if (Math.cos(t) < -.35 || Math.cos(s) < -.35) return; const a = at(t, -2.4), b = at(s, -2.4), c = at(t, 1.4), d = at(s, 1.4), m = [a[0] + b[0] - 2 * CX, 0, a[1] + b[1]], l = Math.hypot(m[0], m[2]); k.quad('concrete', [a[0], -9.2, a[1]], [b[0], -9.2, b[1]], [b[0], .45, b[1]], [a[0], .45, a[1]], m); k.quad('concrete', [a[0], .45, a[1]], [b[0], .45, b[1]], [d[0], .45, d[1]], [c[0], .45, c[1]], [0, 1, 0]); if (near && i % 2) for (const y of [-7.4, -4]) { const p = (f, h) => [a[0] + (b[0] - a[0]) * f + m[0] / l * .14, h, a[1] + (b[1] - a[1]) * f + m[2] / l * .14]; k.quad('void', p(.1, y), p(.9, y), p(.9, y + 1.5), p(.1, y + 1.5), m); } });
    const e = Math.acos(-.35); for (const s of [-1, 1]) { const i = T.map((t, j) => [t, j]).filter(([t]) => Math.cos(t) >= -.35 && Math.sign(Math.sin(t)) === s).sort((p, r) => Math.cos(p[0]) - Math.cos(r[0]))[0]; if (!i || !e) continue; const a = at(i[0], -2.4), c = at(i[0], 1.4); k.quad('concrete', [a[0], -9.2, a[1]], [c[0], -9.2, c[1]], [c[0], .45, c[1]], [a[0], .45, a[1]], [-1, 0, 0]); }
  });
  return k.finish();
}

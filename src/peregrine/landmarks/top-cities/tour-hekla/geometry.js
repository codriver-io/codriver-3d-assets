// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, offset } from './tour-hekla-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, {}), { near } = k, q = classic(k, { trim: 'fin', wall: 'glass', roof: 'metal' });
  // Cut-crystal shaft on seven edges. Each edge climbs to its own shoulder and then leans in to the crown.
  // [foot, waist, shoulder, crown], clockwise from the south-west corner; x east, y up, z south.
  const E = [
    [[-14.8, 8, 37.9], [-15.6, 70, 35], [-15.4, 172, 30], [-11, 213, 17]],
    [[-20.5, 8, 14.5], [-21.6, 100, 14], [-21.6, 188, 10], [-17, 211, 6]],
    [[-28, 8, -34.2], [-30.4, 62, -32], [-30, 160, -29], [-20.5, 215, -11]],
    [[-17.7, 8, -38.4], [-18.6, 104, -38], [-19, 164, -36.4], [-14.5, 220, -14.5]],
    [[-5, 8, -21], [-4.4, 58, -20], [-3.6, 186, -17.4], [-4, 218, -9]],
    [[20.9, 8, -5.6], [17.6, 112, -5.4], [13.6, 166, -5], [5, 213, -3]],
    [[15.4, 8, 19.5], [15, 66, 20], [11.6, 150, 19.4], [5, 211, 12]],
  ];
  const TOP = 204.5, n = E.length, facets = [];
  for (let i = 0; i < n; i++) { const a = E[i], b = E[(i + 1) % n]; for (let l = 0; l < 3; l++) { const [p, q1, r, s] = [a[l], b[l], b[l + 1], a[l + 1]]; facets.push(...((i + l) % 2 ? [[p, q1, r], [p, r, s]] : [[p, q1, s], [q1, r, s]]).map((t, j) => ({ t, side: i, l, kind: (i + l * 2 + j) % 3 }))); } }
  const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  /** Where the level y cuts a triangle, or null. */
  const cut = (t, y) => { const o = []; for (let i = 0; i < 3; i++) { const a = t[i], b = t[(i + 1) % 3]; if ((a[1] - y) * (b[1] - y) < 0) o.push(mix(a, b, (y - a[1]) / (b[1] - a[1]))); else if (Math.abs(a[1] - y) < 1e-6) o.push(a); } return o.length >= 2 ? [o[0], o.at(-1)] : null; };
  const below = (t, y) => { const o = []; for (let i = 0; i < 3; i++) { const a = t[i], b = t[(i + 1) % 3]; if (a[1] <= y) o.push(a); if ((a[1] - y) * (b[1] - y) < 0) o.push(mix(a, b, (y - a[1]) / (b[1] - a[1]))); } return o; };
  const ring = Array(n).fill(null).map(() => []);
  const cx = -6, cz = -1;
  for (const { t, side, kind } of facets) {
    const [a, b, c] = t, u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i]); let N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const len = Math.hypot(...N); N = N.map((w) => w / len);
    const m = [0, 2].map((i) => (a[i] + b[i] + c[i]) / 3), S = E[side][0], T = E[(side + 1) % n][0], out = [T[2] - S[2], 0, S[0] - T[0]]; if (N[0] * out[0] + N[2] * out[2] < 0 && (N[0] * (m[0] - cx) + N[2] * (m[1] - cz)) < 0) N = N.map((w) => -w);
    const body = below(t, TOP); if (body.length > 2) k.poly(kind === 1 ? 'glassdeep' : 'glass', body, N);
    const off = near ? .16 : .5, lift = (p, d = off) => p.map((w, i) => w + N[i] * d), ys = t.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
    // Level fins: close together on some facets, one per floor on the others.
    const pitch = near ? (kind === 0 ? 2 : 3.9) : 13, h = near ? (kind === 0 ? .55 : .7) : 2.4;
    for (let y = Math.ceil((y0 + .5) / pitch) * pitch; y + h < Math.min(y1, TOP); y += pitch) { const lo = cut(t, y), hi = cut(t, y + h); if (!lo || !hi) continue; const same = Math.hypot(lo[0][0] - hi[0][0], lo[0][2] - hi[0][2]) < Math.hypot(lo[0][0] - hi[1][0], lo[0][2] - hi[1][2]); const [p, r] = same ? hi : [hi[1], hi[0]]; if (Math.hypot(lo[0][0] - lo[1][0], lo[0][2] - lo[1][2]) > .6) k.quad('fin', lift(lo[0]), lift(lo[1]), lift(r), lift(p), N); }
    // Upright fins on the third kind of facet.
    if (near && kind === 2) { const w = [-N[2], 0, N[0]], l = Math.hypot(w[0], w[2]), e = w.map((s) => s / l), pr = t.map((p) => p[0] * e[0] + p[2] * e[2]), lo = Math.min(...pr), hi = Math.max(...pr); const edge = (s) => { const o = []; for (let i = 0; i < 3; i++) { const A = t[i], B = t[(i + 1) % 3], pa = pr[i], pb = pr[(i + 1) % 3]; if ((pa - s) * (pb - s) < 0) o.push(mix(A, B, (s - pa) / (pb - pa))); } return o.length === 2 ? o.sort((p, r) => p[1] - r[1]) : null; }; for (let s = lo + 1; s < hi - .4; s += 1.6) { const f = edge(s), g = edge(s + .28); if (!f || !g || f[0][1] > TOP) continue; const clip = ([p, r]) => [p, r[1] > TOP ? mix(p, r, (TOP - p[1]) / (r[1] - p[1])) : r]; const [A, B] = clip(f), [C, D] = clip(g); if (B[1] - A[1] > 2) k.quad('fin', lift(A, .3), lift(C, .3), lift(D, .3), lift(B, .3), N); } }
    const s = cut(t, TOP); if (s) ring[side].push(...s);
  }
  // Flat roof below the crown, ordered round the shaft.
  const pts = []; for (let i = 0; i < n; i++) { const o = E[i], P = o[2], Q = o[3], u = (TOP - P[1]) / (Q[1] - P[1]); pts.push([P[0] + (Q[0] - P[0]) * u, P[2] + (Q[2] - P[2]) * u]); }
  k.flat('metal', outward(pts), TOP); k.block('metal', [-7, TOP + 2.6, 1], [9, 5.2, 10]); if (near) k.block('metal', [-13.5, TOP + 1.6, -6], [5, 3.2, 5]);
  // Bright steel along every fold, open framework above the roof.
  const w = near ? .55 : 1.1; for (let i = 0; i < n; i++) { const a = E[i], b = E[(i + 1) % n]; for (let l = 0; l < 3; l++) { q.beam('fin', a[l], a[l + 1], w, w); const d = (i + l) % 2 ? [a[l], b[l + 1]] : [b[l], a[l + 1]]; q.beam('fin', ...d, w * .8, w * .8); } q.beam('copper', a[3], b[3], w, w); }
  for (let y = TOP + (near ? 1.8 : 4); y < 210; y += near ? 1.8 : 5) for (let i = 0; i < n; i++) { const P = (e) => mix(e[2], e[3], Math.min(1, (y - e[2][1]) / (e[3][1] - e[2][1]))), a = P(E[i]), b = P(E[(i + 1) % n]); q.beam(i % 2 ? 'copper' : 'fin', a, b, near ? .25 : .7, near ? .25 : .7); }
  // Loggias stacked beside the western fold.
  for (let y = 20; y < 184; y += near ? 7.8 : 23.4) for (const { t, side } of facets) { if (side !== 1) continue; const s = cut(t, y), e = E[1], l = y < e[1][1] ? 0 : 1, p = mix(e[l], e[l + 1], (y - e[l][1]) / (e[l + 1][1] - e[l][1])); if (!s) continue; const i = [0, 1].find((j) => Math.hypot(s[j][0] - p[0], s[j][2] - p[2]) < .05); if (i === undefined) continue; const a = s[i], b = s[1 - i], L = Math.hypot(a[0] - b[0], a[2] - b[2]); if (L < 5) continue; q.along([b[0], b[2]], [a[0], a[2]], (D) => { k.block('void', [D - 3, y + (near ? 3.5 : 8), -.2], [5, near ? 6.6 : 15, near ? 1.8 : 2.4], { skip: 'sb' }); k.block('fin', [D - 3, y - .2, -.5], [5.8, .5, 2.4], { skip: 's' }); }); }
  // Recessed glass lobby under a dark soffit.
  const foot = outward(E.map((e) => [e[0][0], e[0][2]])), lobby = offset(foot, -1.8); k.flat('metal', foot, 8, false); k.band('metal', foot, 7.6, 8.8, .35); k.walls('glass', lobby, 0, 8); if (near) lobby.forEach((p, i) => { const r = lobby[(i + 1) % n]; q.along(p, r, (L) => { const m = Math.max(2, Math.round(L / 4)); for (let j = 0; j <= m; j++) k.block('metal', [j * L / m, 4, -.1], [.3, 8, .4], { skip: 'bt' }); }); });
  return k.finish();
}

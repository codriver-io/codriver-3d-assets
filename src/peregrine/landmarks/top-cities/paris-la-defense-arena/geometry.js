// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import * as THREE from 'three';
import { masonry, offset, outward } from './paris-la-defense-arena-parts.js';
import { SPEC, PALETTES } from './config.js';
import { CROWN, SHELL, EDGE, SEAM, COURTS } from './paris-la-defense-arena-roof.js';

// The mapped outline is the roof edge; the façade stands back under it.
const LEDGE = 6.4, LIP = 4.4, RECESS = 3.4;
const SEAM_AT = 20; // SHELL[20..32] runs along the joint between the hall and the office wedge

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { fin: 'white', vent: 'shade', bar: 'white', base: 'panel' } }), { near } = k;
  // Hall roof: a soft membrane dome over its measured rim.
  const n = SHELL.length, rows = [1, .93, .84, .7, .45, 0];
  const node = (i, j) => { const p = SHELL[((i % n) + n) % n], s = rows[j]; return j === 5 ? CROWN.slice(0, 1).concat(CROWN[2], CROWN[1]) : [CROWN[0] + (p[0] - CROWN[0]) * s, p[2 + j], CROWN[1] + (p[1] - CROWN[1]) * s]; };
  const sub = (a, b) => a.map((v, i) => v - b[i]), cr = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const nrm = (i, j) => { if (j === 5) return [0, 1, 0]; const N = cr(sub(node(i + 1, j), node(i - 1, j)), sub(node(i, Math.min(5, j + 1)), node(i, Math.max(0, j - 1)))); return N[1] < 0 ? N.map((v) => -v) : N; };
  for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) { const c = j === 4 ? [[i, 4], [i + 1, 4], [i, 5]] : [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; k.smooth('roof', c.map((q) => node(...q)), c.map((q) => nrm(...q))); }
  // Welds of the membrane, a shade darker than the sheet.
  const rib = (p) => [p[0], p[1] + .12, p[2]]; for (let i = 0; i < n; i += near ? 4 : 8) for (let j = 0; j < 4; j++) k.bar('fin', rib(node(i, j)), rib(node(i, j + 1)), near ? .5 : 1.2, .16);
  // Office wedge: one raised sheet falling to the street, pierced by two courts.
  const seam = SEAM.map((y, i) => [SHELL[SEAM_AT + i][0], SHELL[SEAM_AT + i][1], y]), outer = [...EDGE, ...seam.slice(1, -1).reverse()], all = [...outer, ...COURTS.flat()];
  const V = (p) => new THREE.Vector2(p[0], p[1]), tris = THREE.ShapeUtils.triangulateShape(outer.map(V), COURTS.map((c) => c.map(V))), at = all.map((p) => [p[0], p[2], p[1]]), N = at.map(() => [0, 0, 0]);
  for (const t of tris) { let m = cr(sub(at[t[1]], at[t[0]]), sub(at[t[2]], at[t[0]])); if (m[1] < 0) m = m.map((v) => -v); for (const i of t) N[i] = N[i].map((v, q) => v + m[q]); }
  for (const t of tris) k.smooth('roof', t.map((i) => at[i]), t.map((i) => N[i]));
  for (let i = 0; i + 1 < seam.length; i++) { const a = seam[i], b = seam[i + 1], a0 = node(SEAM_AT + i, 0)[1] - .3, b0 = node(SEAM_AT + i + 1, 0)[1] - .3; if (a[2] > a0 || b[2] > b0) k.quad('white', [a[0], a0, a[1]], [b[0], b0, b[1]], [b[0], Math.max(b0, b[2]), b[1]], [a[0], Math.max(a0, a[2]), a[1]], [-.35, 0, .94]); }
  /** Glazed storeys along a -> b between y0 and the (sloping) heads ya, yb. */
  function offices(a, b, y0, ya, yb, hint, storeys, bay) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), P = (t, y, d = 0) => [a[0] + (b[0] - a[0]) * t + hint[0] * d, y, a[1] + (b[1] - a[1]) * t + hint[1] * d], top = (t) => ya + (yb - ya) * t, h = [hint[0], 0, hint[1]];
    k.quad('glass', P(0, y0), P(1, y0), P(1, yb), P(0, ya), h);
    for (let s = 0; s < storeys; s++) { const f = (s + .02) / storeys, g = (s + .3) / storeys, Y = (t, q) => y0 + (top(t) - y0) * q; k.quad('white', P(0, Y(0, f), .12), P(1, Y(1, f), .12), P(1, Y(1, g), .12), P(0, Y(0, g), .12), h); }
    if (near && L > 3) for (let i = 0, m = Math.max(1, Math.round(L / bay)); i <= m; i++) { const t = i / m, w = .09 / L; k.quad('bar', P(t - w, y0, .16), P(t + w, y0, .16), P(t + w, top(t), .16), P(t - w, top(t), .16), h); }
  }
  COURTS.forEach((c, j) => { const y0 = j ? .1 : 11, cx = c.reduce((s, p) => s + p[0], 0) / 4, cz = c.reduce((s, p) => s + p[1], 0) / 4; k.flat('base', c.map((p) => [p[0], p[1]]), y0); c.forEach((p, i) => { const q = c[(i + 1) % 4], d = [q[1] - p[1], p[0] - q[0]], l = Math.hypot(...d), s = d[0] * (cx - p[0]) + d[1] * (cz - p[1]) < 0 ? -1 / l : 1 / l; offices(p, q, y0, p[2] - .05, q[2] - .05, [d[0] * s, d[1] * s], j ? 9 : 7, 3.2); }); });
  // Perimeter, walked with the outside on the left: brow, soffit, scales, ledge and base.
  const line = [...SHELL.slice(32).map((p) => [p[0], p[1], p[2], 0]), ...SHELL.slice(0, 21).map((p) => [p[0], p[1], p[2], 0]), ...EDGE.slice(1, -1).map((p) => [p[0], p[1], p[2], 1])];
  const fwd = outward(line.map((p) => [p[0], p[1]])), path = fwd[0][0] === line[0][0] && fwd[1][0] === line[1][0] ? line : [...line].reverse(), ring = path.map((p) => [p[0], p[1]]), m = ring.length;
  const lip = offset(ring, -1.3), wall = offset(ring, -RECESS), ledge = offset(ring, -RECESS + .8), foot = offset(ring, -RECESS - .5);
  let run = 0;
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % m, a = path[i], b = path[j], out = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; }, o = out(ring[i], ring[j]), h = [o[0], 0, o[1]];
    const nn = (q) => { const u = out(ring[(q + m - 1) % m], ring[q]), v = out(ring[q], ring[(q + 1) % m]); return [u[0] + v[0], .25, u[1] + v[1]]; }, n0 = nn(i), n1 = nn(j);
    k.smooth('white', [[a[0], a[2], a[1]], [b[0], b[2], b[1]], [lip[j][0], b[2] - LIP, lip[j][1]], [lip[i][0], a[2] - LIP, lip[i][1]]], [n0, n1, [n1[0], -.3, n1[2]], [n0[0], -.3, n0[2]]]);
    k.quad('white', [lip[i][0], a[2] - LIP, lip[i][1]], [lip[j][0], b[2] - LIP, lip[j][1]], [wall[j][0], b[2] - LIP - .6, wall[j][1]], [wall[i][0], a[2] - LIP - .6, wall[i][1]], [0, -1, 0]);
    const top = Math.min(a[2], b[2]) - LIP - .6, office = a[3] && b[3], w0 = wall[i], w1 = wall[j], L = Math.hypot(w1[0] - w0[0], w1[1] - w0[1]);
    if (office) offices(w0, w1, LEDGE, a[2] - LIP - .6, b[2] - LIP - .6, o, 7, 3); else k.quad('shade', [w0[0], LEDGE, w0[1]], [w1[0], LEDGE, w1[1]], [w1[0], b[2] - LIP - .6, w1[1]], [w0[0], a[2] - LIP - .6, w0[1]], h);
    // Ledge and the perforated base below it.
    k.quad('white', [ledge[i][0], 5.4, ledge[i][1]], [ledge[j][0], 5.4, ledge[j][1]], [ledge[j][0], LEDGE, ledge[j][1]], [ledge[i][0], LEDGE, ledge[i][1]], h); k.quad('white', [ledge[i][0], LEDGE, ledge[i][1]], [ledge[j][0], LEDGE, ledge[j][1]], [w1[0], LEDGE, w1[1]], [w0[0], LEDGE, w0[1]], [0, 1, 0]);
    if (near) k.quad('white', [ledge[i][0], 5.4, ledge[i][1]], [ledge[j][0], 5.4, ledge[j][1]], [foot[j][0], 5.4, foot[j][1]], [foot[i][0], 5.4, foot[i][1]], [0, -1, 0]);
    const fl = Math.hypot(foot[j][0] - foot[i][0], foot[j][1] - foot[i][1]);
    k.wall('panel', foot[i], foot[j], -1, 5.6, near && fl > 8 ? [{ u: fl * .3, w: fl * .34, y0: .1, y1: 4.4, depth: .4, glass: 'base' }, { u: fl * .74, w: 1.9, y0: .1, y1: 3, depth: .3, glass: 'shade' }] : []);
    // Aluminium and glass scales, two staggered tiers.
    if (office || L < 1.2) { run += L; continue; }
    const pitch = near ? 2.9 : 6.4, r = pitch * .44, ux = (w1[0] - w0[0]) / L, uz = (w1[1] - w0[1]) / L, first = Math.ceil(run / pitch) * pitch - run;
    for (let u = first; u < L - .05; u += pitch) {
      const id = Math.round((run + u) / pitch);
      for (const tier of near ? [0, 1] : [id % 2]) {
        const uu = u + (tier ? pitch / 2 : 0); if (uu > L - r * .8) continue; const wob = (id * 37 + tier * 53) % 11 / 11, y0 = tier ? 12.6 + wob * 3 : LEDGE + .4, y1 = tier ? top - .1 : Math.min(top - 1, 17.4 + wob * 5.5), mat = (id * 5 + tier * 3) % 7 < 2 ? 'glass' : (id + tier) % 3 ? 'white' : 'fin', d0 = tier ? .15 : .35, seg = near ? 3 : 2;
        const Q = (q, y) => { const t = Math.PI * (1 - q / seg), x = uu + Math.cos(t) * r, d = d0 + Math.sin(t) * r * (near ? .8 : .45); return [[w0[0] + ux * x + o[0] * d, y, w0[1] + uz * x + o[1] * d], [ux * Math.cos(t) * .8 + o[0] * Math.sin(t), 0, uz * Math.cos(t) * .8 + o[1] * Math.sin(t)]]; };
        for (let q = 0; q < seg; q++) { const lift = (g) => 1.3 * (1 - Math.sin(Math.PI * g / seg)), lo = (g) => y0 + (tier ? lift(g) : 0), hi = (g) => y1 - (tier ? 0 : lift(g)), c = [Q(q, lo(q)), Q(q + 1, lo(q + 1)), Q(q + 1, hi(q + 1)), Q(q, hi(q))]; k.smooth(mat, c.map((v) => v[0]), c.map((v) => v[1])); }
      }
    }
    run += L;
  }
  // Main entrance on the forecourt: two giant screens either side of a deep white portal.
  k.within({ x: -31.05, z: 80.6, r: (180 + 25.65) * Math.PI / 180 }, () => {
    const F = RECESS - 2.9; // front of the frames, behind the roof edge
    for (const x of [-26, 26]) { k.block('white', [x, 13.9, F + 1.9], [23.4, 14.2, 3.8], { skip: 's' }); k.quad('screen', [x - 10.7, 7.9, F - .12], [x + 10.7, 7.9, F - .12], [x + 10.7, 20.1, F - .12], [x - 10.7, 20.1, F - .12], [0, 0, -1]); }
    k.block('white', [0, 13.6, F - 1.2], [27.4, 3.4, 10.4], { skip: 's' }); k.quad('screen', [-13.6, .1, F + .6], [13.6, .1, F + .6], [13.6, 11.9, F + .6], [-13.6, 11.9, F + .6], [0, 0, -1]);
    for (let i = 0; i <= 8; i++) k.block('white', [-13.6 + i * 3.4, 6, F + .35], [i % 8 ? .16 : .8, 11.8, .5], { skip: 'bts' });
    k.quad('white', [-13.6, 5.7, F + .05], [13.6, 5.7, F + .05], [13.6, 6.3, F + .05], [-13.6, 6.3, F + .05], [0, 0, -1]);
  });
  // Smoke vents: pairs of grey hatches along the long sides and the south end of the membrane.
  const hatch = (i, t, s) => { const a = SHELL[i], b = SHELL[(i + 1) % n], p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], c = [CROWN[0] - p[0], CROWN[1] - p[1]], cl = Math.hypot(...c), y = (q) => { let j = 0; while (j < 4 && rows[j + 1] > q) j++; const f = (rows[j] - q) / (rows[j] - rows[j + 1]), H = (g) => (g < 5 ? a[2 + g] + (b[2 + g] - a[2 + g]) * t : CROWN[2]); return H(j) + (H(j + 1) - H(j)) * f + .22; }, P = (u, w) => { const q = s - w / cl; return [CROWN[0] - c[0] * q + e[0] * u, y(q), CROWN[1] - c[1] * q + e[1] * u]; }; k.quad('vent', P(-1.6, 0), P(1.6, 0), P(1.6, 8), P(-1.6, 8), [0, 1, 0]); };
  for (const i of [12, 13, 14, 16, 17, 18, 35, 36, 37, 38, 40, 41, 49, 50, 51, 52]) for (const t of near ? [.25, .75] : [.5]) hatch(i, t, .9);
  return k.finish();
}

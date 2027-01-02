// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Groupama Stadium: a white folded roof on fifteen edges round a rounded opening, thin masts and leaning fins, glass front, blue and red stands.
import { masonry, outward } from './groupama-stadium-parts.js';
import { PALETTES, SPEC } from './config.js';

const CX = 11.5, CZ = 4.5; // middle of the pitch opening
// Roof edge measured on the height map: corners in plan with the height of the edge at each.
const EDGE = [[152, 12, 35.5], [131, 97, 29.8], [60, 157, 31], [-20, 158, 31], [-92, 102, 30], [-119, 21, 35.5], [-105, -34, 30.7], [-102, -87, 35.7], [-60, -119, 31.5], [0, -154, 34], [24, -154, 33.7], [76, -124, 32], [128, -94, 35.5], [133, -43, 31]];
/** Radius from the centre of a rounded rectangle (half sizes a × b, corner r) in direction t. */
const rounded = (a, b, r) => (t) => { const c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)); const d = Math.min(a / (c || 1e-9), b / (s || 1e-9)), x = d * c, z = d * s, ax = a - r, bz = b - r; if (x <= ax || z <= bz) return d; const p = c * ax + s * bz; return p + Math.sqrt(Math.max(0, p * p - (ax * ax + bz * bz - r * r))); };
const edgeAt = (t) => { const dx = Math.cos(t), dz = Math.sin(t); for (let i = 0; i < EDGE.length; i++) { const [x0, z0, y0] = EDGE[i], [x1, z1, y1] = EDGE[(i + 1) % EDGE.length], ax = x0 - CX, az = z0 - CZ, ex = x1 - x0, ez = z1 - z0, det = dx * -ez + ex * dz; if (Math.abs(det) < 1e-9) continue; const r = (ax * -ez + ex * az) / det, u = (dx * az - dz * ax) / det; if (r > 0 && u > -1e-6 && u < 1 + 1e-6) return [r, y0 + (y1 - y0) * u]; } return [140, 32]; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { clear: 'concrete', white: 'steel', terrace: 'concrete', dark: 'edge', soffit: 'edge', line: 'steel' } }), { near } = k;
  const at = (t, r, y) => [CX + Math.cos(t) * r, y, CZ + Math.sin(t) * r], up = [0, 1, 0];
  // Directions: every roof corner, and even steps between them.
  const T = []; { const c = EDGE.map(([x, z]) => Math.atan2(z - CZ, x - CX)).sort((a, b) => a - b), step = near ? .1 : .26; c.forEach((a, i) => { const e = i + 1 < c.length ? c[i + 1] : c[0] + Math.PI * 2, n = Math.max(1, Math.round((e - a) / step)); for (let j = 0; j < n; j++) T.push(a + ((e - a) * j) / n); }); }
  const ring = (fn) => T.map(fn), hole = rounded(43.5, 62.5, 11), lip = rounded(57, 78, 20), crest = rounded(101, 118.5, 58);
  const wallR = rounded(88, 106, 44), glassR = rounded(103, 126, 50), rimR = rounded(139.5, 163, 139);
  /** Skin between two rings of points, smooth along the ring only where asked. */
  const skin = (mat, A, B, side, gap = 0) => { const n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; k.quad(mat, A[i], A[j], B[j], B[i], [0, side, 0]); } };
  const rise = (mat, A, B, out) => { const n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, m = [(A[i][0] + A[j][0]) / 2 - CX, 0, (A[i][2] + A[j][2]) / 2 - CZ]; k.quad(mat, A[i], A[j], B[j], B[i], [m[0] * out, .01, m[2] * out]); } };

  // Roof: outer slope up to the crest, long fall to the translucent strip round the opening.
  const edge = ring((t) => { const [r, y] = edgeAt(t); return at(t, r, y); }), cr = ring((t) => at(t, crest(t), 45.4)), lp = ring((t) => at(t, lip(t), 41.7)), ho = ring((t) => at(t, hole(t), 38.4));
  skin('roof', edge, cr, 1); skin('roof', cr, lp, 1); skin('clear', lp, ho, 1);
  const under = ring((t) => { const [r, y] = edgeAt(t); return at(t, r, y - 1.6); }), uIn = ring((t) => at(t, wallR(t) - 2, 36.6)), hoU = ring((t) => at(t, hole(t), 36.6));
  rise('edge', under, edge, 1); skin('soffit', under, uIn, -1); skin('soffit', uIn, hoU, -1); rise('edge', hoU, ho, -1);
  if (near) { // seams of the roof sheets and the grid of the clear strip
    const strip = (t, r0, y0, r1, y1, w, mat, lift = .22) => { const d = [-Math.sin(t) * w, Math.cos(t) * w], p = (r, y, s) => { const q = at(t, r, y + lift); return [q[0] + d[0] * s, q[1], q[2] + d[1] * s]; }; k.quad(mat, p(r0, y0, -1), p(r0, y0, 1), p(r1, y1, 1), p(r1, y1, -1), up); };
    for (const t of T) strip(t, lip(t) - .3, 41.7, hole(t) + .2, 38.4, .22, 'soffit');
    // Cushion seams: every direction and three rounds between crest and rim.
    for (const t of T) { if (EDGE.some(([x, z]) => Math.abs(Math.atan2(z - CZ, x - CX) - t) < 1e-6 || Math.abs(Math.atan2(z - CZ, x - CX) + Math.PI * 2 - t) < 1e-6)) continue; const [r, y] = edgeAt(t); strip(t, r - .3, y, crest(t), 45.4, .1, 'clear'); strip(t, crest(t), 45.4, lip(t), 41.7, .1, 'clear'); }
    const round = (pt, w) => { const P = ring((t) => pt(t, -w)), Q = ring((t) => pt(t, w)); skin('clear', P, Q, 1); }, mix = (f, g, u, t, w) => { const [ra, ya] = f(t), [rb, yb] = g(t); return at(t, ra + (rb - ra) * u + w, ya + (yb - ya) * u + .3); };
    const E = edgeAt, C = (t) => [crest(t), 45.4], L = (t) => [lip(t), 41.7]; for (const u of [.4, .75]) round((t, w) => mix(E, C, u, t, w), .12); for (const u of [.25, .5, .75]) round((t, w) => mix(C, L, u, t, w), .12);
    EDGE.forEach(([x, z]) => { const t = Math.atan2(z - CZ, x - CX), [r, y] = edgeAt(t); strip(t, r - .2, y, crest(t), 45.4, .3, 'steel', .5); strip(t, crest(t), 45.4, lip(t), 41.7, .3, 'steel', .5); });
  }

  // Lower storey, the walk-round terrace, the long glass front, and the drum of the stands.
  const flatRing = (mat, a, b, y) => skin(mat, ring((t) => at(t, a(t), y)), ring((t) => at(t, b(t), y)), 1), wallRing = (mat, r, y0, y1) => rise(mat, ring((t) => at(t, r(t), y0)), ring((t) => at(t, r(t), y1)), 1);
  wallRing('concrete', rimR, -.6, 6.4); flatRing('terrace', rimR, glassR, 6.4);
  wallRing('dark', glassR, 6.4, 7); wallRing('glass', glassR, 7, 11.2); const slab = (t) => glassR(t) + 1.6;
  wallRing('white', slab, 11.2, 12.6); skin('white', ring((t) => at(t, slab(t), 11.2)), ring((t) => at(t, glassR(t), 11.2)), -1); flatRing('terrace', slab, wallR, 12.6);
  if (near) { const n = 120; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; k.block('dark', at(t, glassR(t) + .15, 9.1), [.4, 4.2, .3], { r: t + Math.PI / 2 }); } }
  // Drum: concrete, with a tall curtain wall in the middle of each side and dark recesses above it.
  const boxes = [0, Math.PI / 2, Math.PI, -Math.PI / 2], half = [.36, .3, .36, .3], inBox = (t) => boxes.some((b, i) => Math.abs(Math.atan2(Math.sin(t - b), Math.cos(t - b))) < half[i]);
  { const n = near ? 96 : 40; for (let i = 0; i < n; i++) { const t0 = (i / n) * Math.PI * 2, t1 = ((i + 1) / n) * Math.PI * 2, tm = (t0 + t1) / 2, h = [Math.cos(tm), 0, Math.sin(tm)], face = (mat, dr, y0, y1) => k.quad(mat, at(t0, wallR(t0) + dr, y0), at(t1, wallR(t1) + dr, y0), at(t1, wallR(t1) + dr, y1), at(t0, wallR(t0) + dr, y1), h);
    if (inBox(tm)) { const f = near ? 5 : 2, y0 = 12.6, H = (27 - y0) / f; for (let j = 0; j < f; j++) { face('glass', 0, y0 + j * H, y0 + (j + .78) * H); face('steel', 0, y0 + (j + .78) * H, y0 + (j + 1) * H); } face('dark', 0, 27, 36.6); } else { face('concrete', 0, 12.6, 31); face('dark', 0, 31, 36.6); } } }

  // White masts on the terrace, and groups of fins leaning out from the drum to the roof edge.
  const bar = (mat, a, b, w, d, t) => { const e = [-Math.sin(t) * w / 2, 0, Math.cos(t) * w / 2], o = [Math.cos(t) * d / 2, 0, Math.sin(t) * d / 2], c = (p, i, j) => [p[0] + e[0] * i + o[0] * j, p[1], p[2] + e[2] * i + o[2] * j]; for (const [i0, j0, i1, j1, h] of [[-1, 1, 1, 1, o], [1, -1, -1, -1, o.map((v) => -v)], [1, 1, 1, -1, e], [-1, -1, -1, 1, e.map((v) => -v)]]) k.quad(mat, c(a, i0, j0), c(a, i1, j1), c(b, i1, j1), c(b, i0, j0), h); };
  // Height of the soffit over a point r out from the centre in direction t.
  const soffit = (t, r) => { const [re, ye] = edgeAt(t), ri = wallR(t) - 2, u = (r - ri) / (re - ri); return 36.6 + (ye - 1.6 - 36.6) * Math.min(1, Math.max(0, u)); };
  const corners = EDGE.map(([x, z]) => Math.atan2(z - CZ, x - CX)).sort((a, b) => a - b);
  corners.forEach((a, i) => {
    const e = i + 1 < corners.length ? corners[i + 1] : corners[0] + Math.PI * 2, span = e - a; if (span < .3) { const t = (a + e) / 2; mast(t - .09); mast(t + .09); return; }
    for (const f of span > .5 ? [.2, .5, .8] : [.28, .72]) mast(a + span * f);
  });
  function mast(t) { const r = Math.min(glassR(t) + .2, edgeAt(t)[0] - 7), p = at(t, r, 12.6); bar('steel', p, at(t, r, soffit(t, r) + .3), near ? 1.1 : 1.5, near ? 1.1 : 1.5, t); }
  // Fins either side of each curtain wall: blades that start a third of the way up the drum, then kink out to the roof.
  boxes.forEach((b, i) => { for (const s of [-1, 1]) for (const g of [0, 1]) { const n = near ? 6 : 3; for (let j = 0; j < n; j++) { const t0 = b + s * (half[i] + .05 + g * .33 + (j / n) * .21), t1 = t0 + s * .016, r0 = wallR(t0) + .8, rm = r0 + .7, r1 = Math.min(wallR(t1) + 9, edgeAt(t1)[0] - 9), m = at(t0, rm, 25.5), w = near ? 1.75 : 2.6, d = near ? .7 : 1.2; bar('white', at(t0, r0, 18.6), m, w, d, t0); bar('white', m, at(t1, r1, soffit(t1, r1) + (near ? .05 : -.8)), w, d, t0); } } });

  // Stands: lower tier, box front, upper tier; blue seats below, red above, white blocks behind one goal.
  const N = near ? 72 : 28, tier = (r0, y0, r1, y1, steps, paint) => { for (let i = 0; i < N; i++) { const t0 = (i / N) * Math.PI * 2, t1 = ((i + 1) / N) * Math.PI * 2, tm = (t0 + t1) / 2, h = [-Math.cos(tm) * .5, 1, -Math.sin(tm) * .5], mat = paint(tm, i); for (let j = 0; j < steps; j++) { const u = j / steps, v = (j + 1) / steps, q = (t, w) => at(t, r0(t) + (r1(t) - r0(t)) * w, y0 + (y1 - y0) * w); k.quad(mat, q(t0, u), q(t1, u), q(t1, v), q(t0, v), h); } } };
  const inner = (r, y0, y1, mat) => { for (let i = 0; i < N; i++) { const t0 = (i / N) * Math.PI * 2, t1 = ((i + 1) / N) * Math.PI * 2, tm = (t0 + t1) / 2; k.quad(mat, at(t0, r(t0), y0), at(t1, r(t1), y0), at(t1, r(t1), y1), at(t0, r(t0), y1), [-Math.cos(tm), 0, -Math.sin(tm)]); } };
  const aisle = (t, r0, y0, r1, y1) => { const p = (r, y, s) => { const q = at(t, r, y + .3); return [q[0] - Math.sin(t) * s * .5, q[1], q[2] + Math.cos(t) * s * .5]; }; k.quad('white', p(r0(t), y0, -1), p(r0(t), y0, 1), p(r1(t), y1, 1), p(r1(t), y1, -1), up); };
  // White, blue and red blocks behind the south goal.
  const goal = (t) => { const x = Math.abs(Math.atan2(Math.cos(t), Math.sin(t))); return x < .07 ? 'red' : x < .33 ? 'white' : null; };
  const a0 = rounded(41, 60, 10), a1 = rounded(62, 82, 26), a2 = rounded(60, 80, 24);
  inner(a0, 0, 1.4, 'dark'); tier(a0, 1.4, a1, 12.5, 1, (t) => goal(t) || 'blue'); if (near) for (let i = 0; i < 36; i++) aisle((i / 36) * Math.PI * 2, a0, 1.4, a1, 12.5); inner(a1, 12.5, 14.6, 'glass'); // boxes set back above the lower tier
  { const A = Array.from({ length: N }, (_, i) => { const t = (i / N) * Math.PI * 2; return at(t, a1(t), 14.6); }), B = Array.from({ length: N }, (_, i) => { const t = (i / N) * Math.PI * 2; return at(t, a2(t), 14.6); }); for (let i = 0; i < N; i++) k.quad('dark', A[i], A[(i + 1) % N], B[(i + 1) % N], B[i], [0, -1, 0]); }
  inner(a2, 14.6, 17, 'red'); const top = (t) => wallR(t) - 1.2; tier(a2, 17, top, 33, 1, (t) => goal(t) || (Math.abs(Math.sin(2 * t)) > .94 ? 'blue' : 'red')); inner(top, 33, 36.6, 'dark'); if (near) for (let i = 0; i < 36; i++) aisle(((i + .5) / 36) * Math.PI * 2, a2, 17, top, 33);
  // Pitch, 105 by 68 m, north to south.
  const pitchRing = outward(Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * Math.PI * 2, p = at(t, a0(t), 0); return [p[0], p[2]]; })); k.flat('pitch', pitchRing, .12);
  if (near) { const L = (x, z, w, d) => k.flat('line', outward([[CX + x - w / 2, CZ + z - d / 2], [CX + x + w / 2, CZ + z - d / 2], [CX + x + w / 2, CZ + z + d / 2], [CX + x - w / 2, CZ + z + d / 2]]), .26); for (const s of [-1, 1]) { L(s * 34, 0, .5, 105.5); L(0, s * 52.5, 67.5, .5); L(0, s * 36, 40.3, .5); for (const e of [-1, 1]) L(e * 20.2, s * 44.25, .5, 16); } L(0, 0, 67.5, .5); for (let i = 0; i < 20; i++) { const t = (i / 20) * Math.PI * 2, u = ((i + 1) / 20) * Math.PI * 2, q = (a, r) => [CX + Math.cos(a) * r, .26, CZ + Math.sin(a) * r]; k.quad('line', q(t, 9), q(u, 9), q(u, 9.5), q(t, 9.5), up); } }
  return k.finish();
}

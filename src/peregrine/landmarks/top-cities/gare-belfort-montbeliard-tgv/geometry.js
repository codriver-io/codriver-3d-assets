// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Belfort - Montbéliard TGV (AREP, 2011): a ribbed metal shell over a
// trapezoid hall, a south canopy with a timber soffit, a tall glazed north hall
// standing over the railway cutting. Set out in a frame turned along the building:
// +X north-north-west (towards the hall), +Z east.
import * as THREE from 'three';
import { masonry } from './gare-belfort-montbeliard-tgv-parts.js';
import { SPEC, PALETTES } from './config.js';

// Plan edges [x, z] measured on the mapped outline (west, then east).
const WEST = [[-71.7, -7.7], [-50, -8.7], [-12.2, -11], [32.4, -14], [44.5, -14.2]];
const EAST = [[-71.7, 10.8], [-50, 12.6], [-11, 16.4], [31.9, 20.8], [44.5, 21.8]];
const at = (table, x) => {
  if (x <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) if (x <= table[i][0]) { const [a, va] = table[i - 1], [b, vb] = table[i]; return va + (vb - va) * (x - a) / (b - a); }
  return table.at(-1)[1];
};
// Heights above the plaza, from LiDAR sections: roof centre and the side parapets.
const ROOF = [[-71.7, 6], [-60, 5.3], [-50, 4.5], [-30, 4.6], [-10, 4.8], [22, 5.1]];
const EDGE = [[-71.7, 6], [-60, 5.3], [-50, 4.5], [-30, 4.6], [-10, 4.9], [2, 5.7], [12, 6.9], [22, 7.9]];
const HALL = 8.9, XH = 22, X1 = 43.6, XS = -50, XN = 46.6;
/** The north face is bowed in plan. */
const xEnd = (z) => XN - 2.6 * Math.min(1.2, ((z - 3) / 18) ** 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'metal', steel: 'metal', wood: 'soffit' } }), { near } = k;
  const R = near ? 4 : 2;
  k.within({ r: SPEC.turnDeg * Math.PI / 180 }, build);
  return k.finish();

  function build() {

  const porch = (x) => 3.4 + (XS - x) / (XS + 71.7) * 1.1; // the porch ceiling rises to the tip
  // Cross-section at x, [z, y, nz, ny], walked west foot, over the roof, east foot.
  function section(x, hall = x >= XH) {
    const zw = at(WEST, x), ze = at(EAST, x), yb = x < XS ? porch(x) : (hall ? 0 : 2.7);
    const h = hall ? HALL : at(ROOF, x), e = hall ? HALL : at(EDGE, x);
    const rt = hall ? 3.4 : Math.min(1.5, (e - yb) * .55), rb = hall ? 2 : (x < XS ? .5 : .3);
    const P = [];
    const arc = (cz, cy, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n; P.push([cz + r * Math.cos(t), cy + r * Math.sin(t), Math.cos(t), Math.sin(t)]); } };
    arc(zw + rb, yb + rb, rb, -Math.PI / 2, -Math.PI, hall ? R : 1);
    arc(zw + rt, e - rt, rt, Math.PI, Math.PI / 2, R);
    if (!hall && e - h > .15) { // parapet ridge standing above the flat roof
      P.push([zw + rt + .7, e, 0, 1], [zw + rt + 1.2, h, 0, 1]);
      P.push([ze - rt - 1.2, h, 0, 1], [ze - rt - .7, e, 0, 1]);
    }
    arc(ze - rt, e - rt, rt, Math.PI / 2, 0, R);
    arc(ze - rb, yb + rb, rb, 0, -Math.PI / 2, hall ? R : 1);
    return P;
  }
  // Keep the same point count at every station of one run.
  function sectionRun(x, hall, parapet) {
    const P = section(x, hall);
    if (parapet && P.length < section(XH - .01, false).length) { const h = at(ROOF, x), i = P.length / 2; const zw = at(WEST, x), ze = at(EAST, x), rt = Math.min(1.5, (at(EDGE, x) - (x < XS ? 3.4 : 2.7)) * .55); P.splice(i, 0, [zw + rt + .7, h, 0, 1], [zw + rt + 1.2, h, 0, 1], [ze - rt - 1.2, h, 0, 1], [ze - rt - .7, h, 0, 1]); }
    return P;
  }
  function loft(stations, hall, parapet, mat) {
    for (let s = 0; s < stations.length - 1; s++) {
      const a = sectionRun(stations[s], hall, parapet), b = sectionRun(stations[s + 1], hall, parapet);
      for (let i = 0; i < a.length - 1; i++) {
        const flat = Math.abs(a[i][3] - 1) < 1e-6 && Math.abs(a[i + 1][3] - 1) < 1e-6 && Math.abs(a[i + 1][0] - a[i][0]) > 2;
        const m = flat ? 'roof' : mat(s);
        const pts = [[stations[s], a[i][1], a[i][0]], [stations[s], a[i + 1][1], a[i + 1][0]], [stations[s + 1], b[i + 1][1], b[i + 1][0]], [stations[s + 1], b[i][1], b[i][0]]];
        const du = a[i + 1][0] - a[i][0], dv = a[i + 1][1] - a[i][1];
        if (Math.hypot(du, dv) > .9 || (du === 0 && dv === 0)) k.poly(m, pts, [0, du >= 0 ? Math.abs(du) : -Math.abs(du) * (dv < 0 ? -1 : 1), -dv]);
        else k.smooth(m, pts, [[0, a[i][3], a[i][2]], [0, a[i + 1][3], a[i + 1][2]], [0, b[i + 1][3], b[i + 1][2]], [0, b[i][3], b[i][2]]]);
      }
    }
  }
  const range = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
  const rib = (s) => (near && s % 2 ? 'rib' : 'metal');
  // South canopy, main body (parapet rising to the north), north hall.
  loft([...range(-71.7, -60, near ? 1.7 : 11), ...range(-60, XS, near ? 1.7 : 10).slice(1)], false, false, rib);
  const mid = near ? [...range(XS, -10, 1.8), ...range(-10, XH, 1.8).slice(1)] : [XS, -30, -10, 2, 12, XH];
  loft(mid, false, true, rib);
  loft(range(XH, X1, near ? 1.8 : 21.6), true, false, rib);

  // Step between the low roof and the hall: a clerestory facing south.
  const low = sectionRun(XH, false, true), hi = section(XH, true);
  const top = [...hi].filter((p) => p[1] > 4).map((p) => [XH, p[1], p[0]]);
  const foot = [...low].filter((p) => p[1] > 4).map((p) => [XH, p[1], p[0]]).reverse();
  const stepRing = [...top, ...foot];
  k.poly('metal', stepRing, [-1, 0, 0], triangles(stepRing.map((p) => [p[2], p[1]])));
  k.quad('glow', [XH - .12, 5.6, at(WEST, XH) + 3.6], [XH - .12, 5.6, at(EAST, XH) - 3.6], [XH - .12, 7.7, at(EAST, XH) - 3.6], [XH - .12, 7.7, at(WEST, XH) + 3.6], [-1, 0, 0]);
  if (near) for (let z = at(WEST, XH) + 3.6; z <= at(EAST, XH) - 3.6; z += 2.4) k.bar('steel', [XH - .24, 5.6, z], [XH - .24, 7.7, z], .14);
  // Skirts of the hall's lower corners, where it stands proud of the low body.
  for (const side of [-1, 1]) {
    const z = side < 0 ? at(WEST, XH) : at(EAST, XH);
    k.poly('metal', [[XH, 0, z - side * 2], [XH, .6, z - side * .6], [XH, 2, z], [XH, 2.7, z], [XH, 2.7, z - side * 2]], [-1, 0, 0]);
  }

  // North end: squircle glass wall with a heavy metal rim and leaning mullions.
  const end = section(XN, true).map((p) => [at(WEST, X1) + (p[0] - at(WEST, XN)) * (at(EAST, X1) - at(WEST, X1)) / (at(EAST, XN) - at(WEST, XN)), p[1]]);
  const zc = (at(WEST, X1) + at(EAST, X1)) / 2, half = (at(EAST, X1) - at(WEST, X1)) / 2;
  const outer = [...end];
  const inner = outer.map(([z, y]) => [zc + (z - zc) * (half - .8) / half, 4.45 + (y - 4.45) * (4.45 - .6) / 4.45]);
  const n = outer.length;
  const P3 = ([z, y], dx = 0) => [xEnd(z) + dx, y, z];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = outer[i], b = outer[j], c = inner[j], d = inner[i];
    const cuts = i === n - 1 ? (near ? 12 : 5) : Math.max(1, Math.ceil(Math.abs(b[0] - a[0]) / (near ? 3 : 7)));
    const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    for (let t = 0; t < cuts; t++) {
      const a0 = mix(a, b, t / cuts), b0 = mix(a, b, (t + 1) / cuts), d0 = mix(d, c, t / cuts), c0 = mix(d, c, (t + 1) / cuts);
      k.quad('metal', P3(a0), P3(b0), P3(c0), P3(d0), [1, 0, 0]); // rim face
      k.quad('metal', P3(d0), P3(c0), P3(c0, -.45), P3(d0, -.45), [0, 4.45 - (d0[1] + c0[1]) / 2, zc - (d0[0] + c0[0]) / 2]); // reveal
      // skin from the last station out to the bowed end
      const out = [0, (a0[1] + b0[1]) / 2 - 4.45, (a0[0] + b0[0]) / 2 - zc];
      k.quad(rib(0), [X1, a0[1], a0[0]], [X1, b0[1], b0[0]], P3(b0), P3(a0), out);
    }
  }
  // Glass: strips across, following the rounded opening.
  const yRange = (z) => {
    const ys = [];
    for (let i = 0; i < n; i++) { const a = inner[i], b = inner[(i + 1) % n]; if ((a[0] - z) * (b[0] - z) <= 0 && a[0] !== b[0]) ys.push(a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0])); }
    return ys.length ? [Math.min(...ys), Math.max(...ys)] : null;
  };
  const z0 = zc - half + .8, z1 = zc + half - .8;
  const marks = [z0 + .01, z0 + .5, z0 + 1.3, ...range(z0 + 2.4, z1 - 2.4, near ? 1.5 : 5), z1 - 1.3, z1 - .5, z1 - .01];
  for (let i = 0; i < marks.length - 1; i++) {
    const a = yRange(marks[i]), b = yRange(marks[i + 1]); if (!a || !b) continue;
    k.quad('glow', [xEnd(marks[i]) - .45, a[0], marks[i]], [xEnd(marks[i + 1]) - .45, b[0], marks[i + 1]], [xEnd(marks[i + 1]) - .45, b[1], marks[i + 1]], [xEnd(marks[i]) - .45, a[1], marks[i]], [1, 0, 0]);
  }
  const lean = 1.2, pitch = near ? 1.55 : 4.6;
  for (let z = z0 + .8; z < z1 - .3; z += pitch) {
    const a = yRange(z), zt = Math.min(z1 - .3, z + lean), b = yRange(zt);
    if (a && b) k.bar('steel', [xEnd(z) - .25, a[0], z], [xEnd(zt) - .25, b[1], zt], near ? .13 : .45, near ? .22 : .6);
  }
  if (near) for (const y of [3.1]) { const zs = range(z0, z1, 2); for (let i = 0; i < zs.length - 1; i++) k.bar('steel', [xEnd(zs[i]) - .3, y, zs[i]], [xEnd(zs[i + 1]) - .3, y, zs[i + 1]], .2); }

  // Side faces of the hall: a ribbon window in the metal skin.
  for (const side of [-1, 1]) {
    const table = side < 0 ? WEST : EAST, z = (x) => at(table, x) + side * .12;
    for (const [a, b] of [[XH + 1, 32.2], [32.2, X1 - 1]]) {
      k.quad('glass', [a, 2.2, z(a)], [b, 2.2, z(b)], [b, 3.9, z(b)], [a, 3.9, z(a)], [0, 0, side]);
      if (near) for (let x = a; x <= b + .01; x += (b - a) / 5) k.bar('steel', [x, 2.2, z(x) + side * .1], [x, 3.9, z(x) + side * .1], .14);
    }
  }
  // Main body below the skin: plinth, strip of windows, head.
  for (const side of [-1, 1]) {
    const table = side < 0 ? WEST : EAST, pts = [XS, -30, -10, 10, XH].map((x) => [x, at(table, x) - side * .35]);
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = side < 0 ? [pts[i], pts[i + 1]] : [pts[i + 1], pts[i]];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), bays = Math.round(L / (near ? 2.5 : 6.6));
      k.wall('concrete', a, b, 0, 2.7, Array.from({ length: bays }, (_, j) => ({ u: (j + .5) * L / bays, w: L / bays - (near ? .35 : 1), y0: .9, y1: 2.45, depth: .18, glass: 'glow', keepDepth: !near })));
    }
    // soffit under the skin's lower edge
    for (let i = 0; i < pts.length - 1; i++) { const [xa, za] = pts[i], [xb, zb] = pts[i + 1]; k.quad('soffit', [xa, 2.7, za], [xb, 2.7, zb], [xb, 2.7, zb + side * .36], [xa, 2.7, za + side * .36], [0, -1, 0]); }
  }

  // South entrance: recessed glazing, timber soffit, posts, the folded metal fin.
  const s0 = [-71.7, XS];
  k.quad('wood', [s0[0], porch(s0[0]), at(WEST, s0[0]) + .4], [s0[1], 3.4, at(WEST, XS) + .4], [s0[1], 3.4, at(EAST, XS) - .4], [s0[0], porch(s0[0]), at(EAST, s0[0]) - .4], [0, -1, 0]);
  { const zw = at(WEST, s0[0]), ze = at(EAST, s0[0]); const p = section(s0[0], false); const ring = p.map((q) => [s0[0], q[1], q[0]]); k.poly('metal', ring, [-1, 0, 0], triangles(ring.map((q) => [q[2], q[1]])));
    k.quad('wood', [s0[0] - .12, 4.8, zw + .9], [s0[0] - .12, 4.8, ze - .9], [s0[0] - .12, 5.45, ze - .9], [s0[0] - .12, 5.45, zw + .9], [-1, 0, 0]); }
  { const a = [XS, at(EAST, XS) - .35], b = [XS, at(WEST, XS) + .35], L = Math.abs(a[1] - b[1]), bays = near ? 9 : 4;
    k.wall('wood', a, b, 0, 3.4, Array.from({ length: bays }, (_, j) => ({ u: (j + .5) * L / bays, w: L / bays - (near ? .25 : .9), y0: j === 3 || j === 4 ? 0 : .15, y1: 2.95, depth: .2, glass: 'glow', keepDepth: true })));
    // gable above the doors closes the body's south end
    const ring = section(XS, false).filter((q) => q[1] >= 2.69).map((q) => [XS, q[1], q[0]]);
    const face = [[XS, 3.4, at(WEST, XS) + .02], ...ring.filter((q) => q[1] > 3.4), [XS, 3.4, at(EAST, XS) - .02]];
    k.poly('metal', face, [-1, 0, 0], triangles(face.map((q) => [q[2], q[1]])));
  }
  for (const [x, z] of [[-69, -5.8], [-69, 8.6], [-61, -6], [-61, 9], [-54, -3], [-54, 6]]) k.tube('steel', [x, 0, z], [x, porch(x), z], .16, .16, near ? 8 : 4);
  k.block('concrete', [-57, 1.7, 10.4], [1.1, 3.4, 1.1], { skip: 'bt' });
  { // the skin folds down to the ground along the west side of the porch
    const z = (x) => at(WEST, x), t = .45, A = [-61, 3.45], B = [XS, .02], C = [XS, 3.45];
    for (const [dz, dir] of [[0, -1], [t, 1]]) k.poly('metal', [A, B, C].map(([x, y]) => [x, y, z(x) + dz]), [0, 0, dir]);
    k.quad('metal', [A[0], A[1], z(A[0])], [B[0], B[1], z(B[0])], [B[0], B[1], z(B[0]) + t], [A[0], A[1], z(A[0]) + t], [-.6, -1, 0]);
  }

  // Below the plaza: the concrete base and piers that stand in the cutting.
  const deep = -2.95; // the terrain pad holds the cutting here at this level
  const base = [[-6, -9.6], [34, -11.8], [34, 18.4], [-6, 15.4]];
  k.walls('concrete', base, deep, 0, (i, L) => { const count = Math.floor(L / (near ? 4 : 8)); return Array.from({ length: count }, (_, j) => ({ u: (j + .5) * L / count, w: near ? 1.3 : 2.6, y0: -2.4, y1: -1.2, depth: .25, glass: 'dark' })); });
  for (const z of [-9, 3, 15]) k.block('concrete', [40.5, deep / 2, z], [1.6, -deep, 2.4], { skip: 'bt' });
  k.flat('concrete', [[34, at(WEST, 34)], [X1, at(WEST, X1)], [X1, at(EAST, X1)], [34, at(EAST, 34)]], -.02, false);

  // Roof furniture: the two solar fields, the plant boxes, the hall's skylight.
  const field = (x0, x1) => {
    const rows = near ? Math.round((x1 - x0) / 2.6) : 2, step = (x1 - x0) / rows;
    for (let i = 0; i < rows; i++) {
      const a = x0 + i * step + .2, b = a + step - (near ? .9 : .6), y = at(ROOF, a) + .25;
      const wa = at(WEST, a) + 4, ea = at(EAST, a) - 4;
      k.quad('solar', [a, y, wa], [b, at(ROOF, b) + .55, wa], [b, at(ROOF, b) + .55, ea], [a, y, ea], [0, 1, 0]);
    }
  };
  field(-47, -28); field(-12, 17);
  for (const [x, w, d] of [[-23, 4.5, 6], [-18, 3.5, 5.5]]) k.block('rib', [x, at(ROOF, x) + .7, 3], [w, 1.4, d]);
  for (let z = -3; z <= 8; z += near ? 1.5 : 5.5) k.block('dark', [33, HALL + .22, z], [1.6, .3, near ? 1 : 3.6]);
  }
}

// Ear clipping through three's own helper, for the few non-convex end faces.
function triangles(pts) { return THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(...p)), []); }

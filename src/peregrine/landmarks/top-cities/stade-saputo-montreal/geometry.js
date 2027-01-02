// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Saputo. Frame (before the mapped turn): +X east across the pitch, +Z south along it, origin at the centre spot.
import { masonry, rect } from './stade-saputo-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

const PITCH = [-16, -20]; // centre spot from the mapped origin
const RAKE = { d0: 1, y0: 1.4, d1: 28, y1: 11.4 }; // the wrapping stand's seating, d metres back from its front
const R0 = 19, R1 = 42; // roof front and back edges, d metres back
const roofY = (d) => (d < 31 ? 18.2 + (d - R0) * (2.0 / 12) : 20.2 - (d - 31) * (1.4 / 11));
const MAST = SPEC.height;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { soffit: 'concrete', riser: 'seat', bench: 'seat', grass2: 'grass', board: 'seat', screen: 'glass' } });
  const near = k.near;
  // Everything is written about the centre spot, then shifted and turned into the mapped frame.
  k.within({ x: PITCH[0], z: PITCH[1], r: SPEC.axisDeg * Math.PI / 180 }, () => build(k, near));
  return k.finish();
}

function build(k, near) {

  // ---- the path of the wrapping stand's front line: west end of the north arm, round the east side, to the south arm ----
  const st = []; // stations { x, z, nx, nz, aisle } (aisle: the segment leaving this station)
  const straight = (ax, az, bx, bz, nx, nz, bays) => {
    const L = Math.hypot(bx - ax, bz - az), aw = 1.3 / (L / bays);
    for (let i = 0; i < bays; i++) for (const [t, aisle] of [[i / bays, true], [(i + aw) / bays, false]]) st.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, nx, nz, aisle });
  };
  const arc = (cx, cz, r, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, nx = Math.cos(a), nz = Math.sin(a); st.push({ x: cx + r * nx, z: cz + r * nz, nx, nz, aisle: false }); } };
  const RC = 3, corner = near ? 9 : 4;
  straight(-35, -60, 38 - RC, -60, 0, -1, 7);
  arc(38 - RC, -60 + RC, RC, -Math.PI / 2, 0, corner);
  straight(38, -60 + RC, 38, 60 - RC, 1, 0, 11);
  arc(38 - RC, 60 - RC, RC, 0, Math.PI / 2, corner);
  straight(38 - RC, 60, -35, 60, 0, 1, 7);
  st.push({ x: -35, z: 60, nx: 0, nz: 1, aisle: false });

  const at = (s, d, y) => [s.x + s.nx * d, y, s.z + s.nz * d];
  /** One face of the sweep between two stations, from profile point (d0, y0) to (d1, y1); `up` picks which side it faces. */
  const face = (mat, a, b, d0, y0, d1, y1, up = 1) => {
    const nd = -(y1 - y0) * up, ny = (d1 - d0) * up, nx = (a.nx + b.nx) / 2, nz = (a.nz + b.nz) / 2;
    k.quad(mat, at(a, d0, y0), at(b, d0, y0), at(b, d1, y1), at(a, d1, y1), [nx * nd, ny, nz * nd]);
  };
  const sweep = (mat, d0, y0, d1, y1, up = 1) => { for (let i = 0; i < st.length - 1; i++) face(mat, st[i], st[i + 1], d0, y0, d1, y1, up); };

  // front wall behind the boards, and the walkway at the foot of the seats
  sweep('board', 0, 0, 0, RAKE.y0);
  sweep('concrete', 0, RAKE.y0, RAKE.d0, RAKE.y0);
  // seats
  const rows = near ? 18 : 1, dd = (RAKE.d1 - RAKE.d0) / rows, dy = (RAKE.y1 - RAKE.y0) / rows;
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1], seat = a.aisle ? 'concrete' : 'seat', riser = a.aisle ? 'concrete' : 'riser';
    if (near) for (let r = 0; r < rows; r++) {
      const d = RAKE.d0 + r * dd, y = RAKE.y0 + r * dy;
      face(riser, a, b, d, y, d, y + dy);
      face(seat, a, b, d, y + dy, d + dd, y + dy);
    } else face(seat, a, b, RAKE.d0, RAKE.y0, RAKE.d1, RAKE.y1);
  }
  // underside of the rake, seen through the steel behind
  sweep('concrete', 1, 0, 9, 2.9, -1); // closed down to the ground at the front
  sweep('concrete', 9, 2.9, 31, 10.9, -1);
  // concourse, the band of suites under the roof, and its outer face
  sweep('concrete', RAKE.d1, RAKE.y1, 31, RAKE.y1);
  sweep('wall', 31, RAKE.y1, 31, 16.0);
  sweep('concrete', 31, 16.0, 37, 16.0);
  sweep('wall', 37, 10.0, 37, 16.0, -1);
  sweep('soffit', 31, 10.0, 37, 10.0, -1);
  // windows: facing the pitch and facing out
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1], L = Math.hypot(b.x - a.x, b.z - a.z); if (L < (near ? 1.8 : 3)) continue;
    const n = Math.max(1, Math.round(L / (near ? 2.6 : 5.2)));
    for (let j = 0; j < n; j++) {
      const mix = (t) => ({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, nx: a.nx + (b.nx - a.nx) * t, nz: a.nz + (b.nz - a.nz) * t });
      const p = mix((j + .16) / n), q = mix((j + .84) / n), o = near ? .14 : .3;
      face('glass', p, q, 31 - o, 12.4, 31 - o, 15.2);
      face('glass', p, q, 37 + o, 11.4, 37 + o, 14.4, -1);
    }
  }
  // the roof: white top, grey soffit, deep fascias front and back
  const roofCuts = [R0, 31, R1];
  for (let j = 0; j < 2; j++) {
    const d0 = roofCuts[j], d1 = roofCuts[j + 1];
    sweep('roof', d0, roofY(d0), d1, roofY(d1));
    sweep('soffit', d0, roofY(d0) - 1.0, d1, roofY(d1) - 1.0, -1);
  }
  sweep('roof', R0, roofY(R0) - 1.0, R0, roofY(R0));
  sweep('roof', R1, roofY(R1) - 1.0, R1, roofY(R1), -1);
  // closed ends of the two arms, facing west
  for (const s of [st[0], st.at(-1)]) for (const hint of [[-1, 0, 0], [1, 0, 0]]) { // both faces: the steel behind is open
    const p = (d, y) => at(s, d, y);
    k.poly('wall', [p(0, 0), p(31, 0), p(31, 11.4), p(RAKE.d1, RAKE.y1), p(RAKE.d0, RAKE.y0), p(0, RAKE.y0)], hint);
    k.poly('wall', [p(31, 10), p(37, 10), p(37, 16), p(31, 16)], hint);
    k.poly('roof', [p(R0, roofY(R0) - 1), p(31, roofY(31) - 1), p(31, roofY(31)), p(R0, roofY(R0))], hint);
    k.poly('roof', [p(31, roofY(31) - 1), p(R1, roofY(R1) - 1), p(R1, roofY(R1)), p(31, roofY(31))], hint);
    if (hint[0] < 0) k.beam('steel', p(40, 0), p(40, roofY(40) - 1), .5);
  }
  // steel: rear columns carrying the roof, rails, cross bracing, and a triangular truss over the roof at each bay
  const bents = st.filter((s, i) => s.aisle || (i > 0 && st[i - 1].x !== s.x && Math.abs(s.nx) > .05 && Math.abs(s.nz) > .05 && i % (near ? 3 : 2) === 0)).concat(st.at(-1));
  const D = 40, under = roofY(D) - 1;
  for (const s of bents) {
    k.beam('steel', at(s, D, 0), at(s, D, under), .45);
    k.beam('steel', at(s, 31, 0), at(s, 31, 10.4), .4);
    k.beam('steel', at(s, 31, 10.2), at(s, D, 10.2), .3);
    const top = [at(s, R0 + 2, roofY(R0 + 2) - .1), at(s, 31, roofY(31) + 2.8), at(s, R1 - 1.5, roofY(R1 - 1.5) - .1)];
    k.beam('steel', top[0], top[1], near ? .3 : .6); k.beam('steel', top[1], top[2], near ? .3 : .6);
    k.beam('steel', at(s, 31, roofY(31) - .1), top[1], near ? .2 : .5);
  }
  for (let i = 0; i < bents.length - 1; i++) {
    const a = bents[i], b = bents[i + 1]; if (Math.hypot(b.x - a.x, b.z - a.z) > 16) continue;
    for (const y of [5.2, 10.2]) k.beam('steel', at(a, D, y), at(b, D, y), .25);
    k.beam('steel', at(a, 31, roofY(31) + 2.8), at(b, 31, roofY(31) + 2.8), .16);
    if (near) { for (const [y0, y1] of [[.2, 5.2], [5.2, 10.2]]) { k.beam('steel', at(a, D, y0), at(b, D, y1), .18); k.beam('steel', at(a, D, y1), at(b, D, y0), .18); } } else k.beam('steel', at(a, D, .3), at(b, D, 10.2), .35);
  }

  // ---- the west stand: its own rake, a suite band and a canopy falling away to the back ----
  {
    const FX = -42, z0 = -56, z1 = 53, bays = 9, BL = (z1 - z0) / bays;
    const P = (d, y, z) => [FX - d, y, z];
    const band = (mat, d0, y0, d1, y1, za = z0, zb = z1, up = 1) => k.quad(mat, P(d0, y0, za), P(d0, y0, zb), P(d1, y1, zb), P(d1, y1, za), [(y1 - y0) * up, (d1 - d0) * up, 0]);
    band('board', 0, 0, 0, 1.4);
    band('concrete', 0, 1.4, 1, 1.4);
    const n = near ? 12 : 1, wd = 17 / n, wy = 7.1 / n;
    for (let i = 0; i < bays; i++) for (const [za, zb, aisle] of [[z0 + i * BL, z0 + i * BL + 1.2, true], [z0 + i * BL + 1.2, z0 + (i + 1) * BL, false]]) {
      if (near) for (let r = 0; r < n; r++) { const d = 1 + r * wd, y = 1.4 + r * wy; band(aisle ? 'concrete' : 'riser', d, y, d, y + wy, za, zb); band(aisle ? 'concrete' : 'bench', d, y + wy, d + wd, y + wy, za, zb); }
      else band(aisle ? 'concrete' : 'bench', 1, 1.4, 18, 8.5, za, zb);
    }
    band('concrete', 18, 8.5, 19, 8.5);
    band('wall', 19, 8.5, 19, 10.8);
    band('concrete', 19, 10.8, 25, 10.8);
    band('wall', 25, 0, 25, 10.8, z0, z1, -1);
    for (let i = 0; i < (near ? 36 : 18); i++) { const w = (z1 - z0) / (near ? 36 : 18), za = z0 + i * w + w * .15, zb = za + w * .7; band('glass', 19 - (near ? .14 : .3), 9.0, 19 - (near ? .14 : .3), 10.5, za, zb); for (const [ya, yb] of [[2.2, 3.8], [5.6, 7.2]]) band('glass', 25 + (near ? .14 : .3), ya, 25 + (near ? .14 : .3), yb, za, zb, -1); }
    for (const [z, hint] of [[z0, [0, 0, -1]], [z1, [0, 0, 1]]]) { k.poly('wall', [P(0, 0, z), P(25, 0, z), P(25, 10.8, z), P(19, 10.8, z), P(19, 8.5, z), P(18, 8.5, z), P(1, 1.4, z), P(0, 1.4, z)], hint, [[0, 1, 5], [1, 2, 3], [1, 3, 4], [1, 4, 5], [0, 5, 6], [0, 6, 7]]); }
    // canopy
    const top = (d) => 15.2 - (d - 9) * (5.6 / 22);
    const c0 = z0 - 1, c1 = z1 + 1;
    band('roof', 9, top(9), 31, top(31), c0, c1);
    band('soffit', 9, top(9) - .7, 31, top(31) - .7, c0, c1, -1);
    band('roof', 9, top(9) - .7, 9, top(9), c0, c1);
    band('roof', 31, top(31) - .7, 31, top(31), c0, c1, -1);
    for (const [z, hint] of [[c0, [0, 0, -1]], [c1, [0, 0, 1]]]) k.poly('roof', [P(9, top(9) - .7, z), P(31, top(31) - .7, z), P(31, top(31), z), P(9, top(9), z)], hint);
    for (let i = 0; i <= bays; i++) {
      const z = z0 + .2 + i * (BL - .045);
      k.beam('steel', P(29, 0, z), P(29, top(29) - .65, z), .45);
      k.beam('steel', P(29, top(29) - .1, z), P(29, 17.0, z), .3);
      k.beam('steel', P(29, 17.0, z), P(11, top(11) - .1, z), near ? .22 : .5);
      k.beam('steel', P(29, 17.0, z), P(20, top(20) - .1, z), near ? .16 : .4);
    }
  }

  // ---- the club building at the south end of the west stand ----
  {
    const ring = rect(23, 33, -61.5, 71), H = 11.2;
    k.prism('wall', ring, 0, H, { top: false });
    k.flat('concrete', ring, H);
    for (let i = 0; i < 4; i++) { const a = ring[i], c = ring[(i + 1) % 4], L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.round(L / (near ? 2.8 : 5.6)); k.grid('glass', a, c, 1.2, H - .9, n, near ? 3 : 2, { fu: .72, fv: .55, by: near ? .12 : .3 }); }
    k.block('wall', [-57, H + .9, 62], [6, 2.8, 8]);
  }

  // ---- pitch: mown stripes, lines, goals ----
  {
    const X = 37.9, Z = 59.9, y = .14, stripes = 16, h = 2 * Z / stripes;
    for (let i = 0; i < stripes; i++) k.flat(i % 2 ? 'grass2' : 'grass', rect(X + 41.9, h, (X - 41.9) / 2, -Z + (i + .5) * h), y);
    const Y = .27, w = near ? .3 : .6;
    // the outline, halfway line and boxes as butted pieces, so no two faces overlap
    const along = (x, za, zb) => k.flat('line', rect(w, zb - za - w, x, (za + zb) / 2), Y);
    const across = (z, xa, xb) => k.flat('line', rect(xb - xa + w, w, (xa + xb) / 2, z), Y);
    across(-52.5, -34, 34); across(52.5, -34, 34); across(0, -34 + w, 34 - w);
    along(-34, -52.5, 0); along(-34, 0, 52.5); along(34, -52.5, 0); along(34, 0, 52.5);
    for (const s of [-1, 1]) for (const [hw, depth] of [[20.16, 16.5], [9.16, 5.5]]) {
      const z = s * (52.5 - depth);
      across(z, -hw, hw);
      for (const x of [-hw, hw]) along(x, Math.min(z, s * 52.5), Math.max(z, s * 52.5));
    }
    const n = near ? 36 : 14;
    for (let i = 0; i < n; i++) { const p = (r, j) => [Math.cos(j / n * Math.PI * 2) * r, Y, Math.sin(j / n * Math.PI * 2) * r]; k.quad('line', p(9.15 - w / 2, i), p(9.15 + w / 2, i), p(9.15 + w / 2, i + 1), p(9.15 - w / 2, i + 1), [0, 1, 0]); }
    for (const s of [-1, 1]) { const z = s * 52.8; for (const x of [-3.66, 3.66]) k.beam('line', [x, .1, z], [x, 2.55, z], .22); k.beam('line', [-3.77, 2.5, z], [3.77, 2.5, z], .22, .22, { caps: true }); }
  }
  // fences closing the two western corners
  for (const [a, c] of [[[-42, -56], [-35, -60]], [[-35, 60], [-42, 53]]]) { k.wall('steel', a, c, 0, 2.4, []); k.wall('steel', c, a, 0, 2.4, []); }

  // the screen on top of the north stand, facing the pitch (no content)
  k.block('screen', [-6, 15.5, -90.3], [13, 5.4, .5], { skip: '' });
  // ---- floodlight masts: tapering poles with a bank of lamps turned to the pitch ----
  for (const [x, z] of [[68, -90], [84, 92], [-50, -66], [-47, 58]]) {
    k.lathe('steel', x, z, [[.7, 0], [.32, MAST - 4]], near ? 8 : 4);
    k.within({ x, z, r: Math.atan2(-z, -x) }, () => { // +X towards the centre spot
      k.beam('steel', [0, MAST - 4.2, 0], [0, MAST, 0], .3, .3, { caps: true });
      for (const y of [MAST - 3.6, MAST - 2.2, MAST - .8]) { k.beam('steel', [0, y, -2.8], [0, y, 2.8], .2, .2, { caps: true }); for (let i = 0; i < (near ? 6 : 3); i++) { const w = 5.6 / (near ? 6 : 3); k.block('soffit', [.3, y, -2.8 + (i + .5) * w], [.4, 1.0, w * .75], { skip: '' }); } }
    });
  }
}

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './gare-lille-europe-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the tracks: +X runs south-east along the station, +Z towards the low west side (the park).
export const FRAME = { x: 0, z: 0, r: 59.4 * Math.PI / 180 };
// Wavy roof section [across, height above the street], IGN LiDAR HD profiles.
const SECTION = [[-13, 10.2], [-8, 10.6], [-4, 11.5], [0, 12.2], [4, 12.5], [7, 12], [11, 10.8], [15, 9.6], [19, 8.4], [22, 7.5], [26, 6.7], [31, 6.3], [35, 5.9]];
const topY = (v) => { if (v <= SECTION[0][0]) return SECTION[0][1]; for (let i = 0; i + 1 < SECTION.length; i++) { const [a, ya] = SECTION[i], [b, yb] = SECTION[i + 1]; if (v <= b) return ya + (yb - ya) * (v - a) / (b - a); } return SECTION.at(-1)[1]; };
const T = 0.95, EAST = -10, WEST = 32;
// [u from, u to, v from (east edge)] of each roof piece; the notch leaves Tour de Lille's core its seat.
const HALLS = [{ u0: -110, u1: -18 }, { u0: 5, u1: 58 }, { u0: 58, u1: 89, v0: -2 }, { u0: 89, u1: 155 }];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { soffit: 'edge', steel: 'mullion', door: 'glass' } }), { near } = k;
  const stations = (v0, v1) => { const pts = [v0, ...SECTION.map((p) => p[0]).filter((v) => v > v0 + .5 && v < v1 - .5), v1]; return near ? pts : pts.filter((v, i) => !i || i === pts.length - 1 || i % 2 === 0 || v === 4); };
  // glazed wall from a to b with a top that follows y(t), t along the wall
  function glazed(a, b, yAt, pitch, door) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = [dz / L, 0, -dx / L], at = (t, y, d = 0) => [a[0] + dx * t / L + n[0] * d, y, a[1] + dz * t / L + n[2] * d];
    const count = Math.max(1, Math.round(L / (near ? pitch : pitch * 2.6)));
    for (let i = 0; i < count; i++) {
      const t0 = i * L / count, t1 = (i + 1) * L / count;
      k.quad('concrete', at(t0, 0), at(t1, 0), at(t1, .7), at(t0, .7), n);
      k.quad('glass', at(t0, .7), at(t1, .7), at(t1, yAt(t1)), at(t0, yAt(t0)), n);
    }
    for (let i = 0; i <= count; i++) { const t = i * L / count, p = at(t, 0, .14); k.bar('mullion', [p[0], .6, p[2]], [p[0], yAt(t) - .05, p[2]], near ? .18 : .5, near ? .18 : .5); }
    if (near) {
      for (const y of [3.6, 7.2]) for (let i = 0; i < count; i++) { const t0 = i * L / count, t1 = (i + 1) * L / count; if (Math.min(yAt(t0), yAt(t1)) < y + .6) continue; k.quad('mullion', at(t0, y, .1), at(t1, y, .1), at(t1, y + .14, .1), at(t0, y + .14, .1), n); }
    }
    if (door !== undefined) {
      const t = door * L; k.quad('door', at(t - 4, 0, .24), at(t + 4, 0, .24), at(t + 4, 3.3, .24), at(t - 4, 3.3, .24), n);
      k.quad('roof', at(t - 5, 3.5, .24), at(t + 5, 3.5, .24), at(t + 5, 3.5, 2.4), at(t - 5, 3.5, 2.4), [0, 1, 0]); k.quad('soffit', at(t - 5, 3.3, .24), at(t + 5, 3.3, .24), at(t + 5, 3.3, 2.4), at(t - 5, 3.3, 2.4), [0, -1, 0]); k.quad('mullion', at(t - 5, 3.3, 2.4), at(t + 5, 3.3, 2.4), at(t + 5, 3.5, 2.4), at(t - 5, 3.5, 2.4), n);
    }
  }
  k.within(FRAME, () => {
    for (const h of HALLS) {
      const v0 = h.v0 ?? -13, vs = stations(v0, 35), { u0, u1 } = h;
      // roof slab: top, soffit, eave fascias
      for (let i = 0; i + 1 < vs.length; i++) {
        const a = vs[i], b = vs[i + 1], ya = topY(a), yb = topY(b);
        // far: the seams are strips of the roof itself, not a layer over it
        const cut = near ? [u0, u1] : [u0, ...Array.from({ length: Math.floor((u1 - u0 - 4) / 11) }, (_, j) => [u0 + 5 + j * 11, u0 + 6.8 + j * 11]).flat(), u1];
        for (let j = 0; j + 1 < cut.length; j++) k.quad(j % 2 ? 'seam' : 'roof', [cut[j], ya, a], [cut[j + 1], ya, a], [cut[j + 1], yb, b], [cut[j], yb, b], [0, 1, 0]);
        k.quad('soffit', [u0, ya - T, a], [u1, ya - T, a], [u1, yb - T, b], [u0, yb - T, b], [0, -1, 0]);
      }
      for (const [v, s] of [[v0, -1], [35, 1]]) k.quad('edge', [u0, topY(v) - T, v], [u1, topY(v) - T, v], [u1, topY(v), v], [u0, topY(v), v], [0, 0, s]);
      // standing seams across the roof
      if (near) for (let u = u0 + 3; u < u1 - 1; u += 4.4) for (let i = 0; i + 1 < vs.length; i++) { const a = vs[i], b = vs[i + 1]; k.quad('seam', [u, topY(a) + .12, a], [u + .55, topY(a) + .12, a], [u + .55, topY(b) + .12, b], [u, topY(b) + .12, b], [0, 1, 0]); }
    }
    // end fascias of the roof pieces
    for (const [u, s, v0] of [[-110, -1, -13], [-18, 1, -13], [5, -1, -13], [155, 1, -13]]) { const vs = stations(v0, 35); for (let i = 0; i + 1 < vs.length; i++) { const a = vs[i], b = vs[i + 1]; k.quad('edge', [u, topY(a) - T, a], [u, topY(b) - T, b], [u, topY(b), b], [u, topY(a), a], [s, 0, 0]); } }
    for (const [u, s] of [[58, -1], [89, 1]]) k.quad('edge', [u, topY(-13) - T, -13], [u, topY(-2) - T, -13 + 11], [u, topY(-2), -2], [u, topY(-13), -13], [s, 0, 0]);

    // walls: east and west glazing, glazed wavy ends
    const under = (v) => topY(v) - T + .02;
    const eastY = () => under(EAST), westY = () => under(WEST), notchY = () => under(1);
    for (const [u0, u1, door] of [[-107, -21, .55], [8, 55, .5], [92, 152, .35]]) {
      // east faces -Z, west faces +Z
      const e0 = u0 === 8 ? 8 : u0, e1 = u1 === 55 ? 58 : u1 === 152 ? 152 : u1, w1 = u1 === 55 ? 58 : u1, w0 = u0 === 92 ? 89 : u0;
      glazed([e0 === 92 ? 89 : e0, EAST], [e1, EAST], eastY, 4.4, door);
      glazed([w1, WEST], [w0, WEST], westY, 4.4);
    }
    // the notch: walls set back behind Tour de Lille's core
    glazed([58, 1], [89, 1], notchY, 4.4); glazed([58, EAST], [58, 1], (t) => under(EAST + t), 3.5); glazed([89, 1], [89, EAST], (t) => under(1 - t), 3.5);
    glazed([89, WEST], [58, WEST], westY, 4.4);
    // end walls: a from-to order keeps the outside on the left
    for (const [u, s] of [[-107, -1], [-21, 1], [8, -1], [152, 1]]) {
      const a = s < 0 ? [u, WEST] : [u, EAST], b = s < 0 ? [u, EAST] : [u, WEST];
      glazed(a, b, (t) => under(a[1] + (b[1] - a[1]) * t / Math.abs(b[1] - a[1])), 3, .5);
      // the great tubular arch that carries the roof at each end, just outside the glass
      const n = near ? 10 : 5; k.tube('steel', Array.from({ length: n + 1 }, (_, i) => { const v = EAST + 1 + (i / n) * (WEST - EAST - 2); return [u + s * .7, Math.max(0, Math.sin(Math.PI * i / n)) * (under(Math.max(v, 3)) - .9), v]; }), .32, near ? 6 : 4);
    }
    // tubular steel struts under both eaves: a V from one foot to the roof edge
    const step = near ? 12 : 24;
    for (const h of [[-104, -22], [10, 56], [92, 152]]) for (let u = h[0]; u <= h[1]; u += step) for (const [v, foot] of [[-12.2, -11], [34.2, 32.9]]) {
      for (const d of [-4, 4]) k.bar('steel', [u, 0, foot], [u + d, topY(v) - T, v], .35, .35);
    }
    // flat-roofed glass annex on the east side
    const x0 = 4, x1 = 56, z0 = -61, z1 = -36;
    glazed([x0, z0], [x1, z0], () => 9.4, 4); glazed([x1, z0], [x1, z1], () => 9.4, 4); glazed([x1, z1], [x0, z1], () => 9.4, 4, .5); glazed([x0, z1], [x0, z0], () => 9.4, 4);
    const lid = rect(x1 - x0 + 3, z1 - z0 + 3, (x0 + x1) / 2, (z0 + z1) / 2);
    k.walls('edge', lid, 9.4, 10.2, null, {}); k.flat('roof', lid, 10.2); k.flat('soffit', lid, 9.4, false);
    if (near) for (let x = x0 + 4; x < x1; x += 4.4) k.quad('seam', [x, 10.32, z0], [x + .3, 10.32, z0], [x + .3, 10.32, z1], [x, 10.32, z1], [0, 1, 0]);
  });
  return k.finish();
}

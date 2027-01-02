// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Gouin: a girder bridge over the Richelieu and a white drawbridge with leaning masts over the Chambly Canal.
import { roadKit, steel } from './pont-gouin-parts.js';
import { PROFILE, L, A, LEAF, Z, PIERS, ROAD } from './pont-gouin-profile.js';

export const EDGE = [-9.1, 10.6], MASTS = [-10.5, 11.9];
const ARM = [-8.9, 10.3], PIN = 71, PATH = [5, L - 5]; // the side path and its parapets come down to the street with the ramp

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H, at, face } = k, step = near ? 12 : 30, [road] = ROAD;
  const way = (s) => { const q = PROFILE.bridgePoint(s, 0, 0); return { along: [q.tx, 0, q.tz], right: [-q.tz, 0, q.tx] }; }, neg = (v) => v.map((x) => -x);
  /**
   * Upright plate seen from the side: rows of [height, west edge, east edge, half thickness, sideways shift], heights over the
   * road at station `s0`, so the shape stays rigid. `base`: absolute height of the first row.
   */
  const plate = (mat, s0, d, rows) => { const h = H(s0), P = ([y, a, b, t, c = 0], e, z) => at(e ? b : a, d + c + z * t, h + y), { along, right } = way(s0);
    for (let i = 1; i < rows.length; i++) { const lo = rows[i - 1], hi = rows[i]; for (const z of [-1, 1]) face(mat, [P(lo, 0, z), P(lo, 1, z), P(hi, 1, z), P(hi, 0, z)], z < 0 ? neg(right) : right); face(mat, [P(lo, 0, -1), P(lo, 0, 1), P(hi, 0, 1), P(hi, 0, -1)], neg(along)); face(mat, [P(lo, 1, -1), P(lo, 1, 1), P(hi, 1, 1), P(hi, 1, -1)], along); }
    const top = rows.at(-1); face(mat, [P(top, 0, -1), P(top, 1, -1), P(top, 1, 1), P(top, 0, 1)], [0, 1, 0]); };
  /** Long member seen from the side: rows of [station, underside, top], level heights over the road at the pin. */
  const arm = (mat, d, t, rows) => { const h = H(PIN), { along, right } = way(PIN); for (let i = 1; i < rows.length; i++) { const [a, a0, a1] = rows[i - 1], [b, b0, b1] = rows[i]; for (const z of [-1, 1]) face(mat, [at(a, d + z * t, h + a0), at(b, d + z * t, h + b0), at(b, d + z * t, h + b1), at(a, d + z * t, h + a1)], z < 0 ? neg(right) : right); face(mat, [at(a, d - t, h + a1), at(b, d - t, h + b1), at(b, d + t, h + b1), at(a, d + t, h + a1)], [0, 1, 0]); face(mat, [at(a, d - t, h + a0), at(b, d - t, h + b0), at(b, d + t, h + b0), at(a, d + t, h + a0)], [0, -1, 0]); }
    for (const [r, hint] of [[rows[0], neg(along)], [rows.at(-1), along]]) face(mat, [at(r[0], d - t, h + r[1]), at(r[0], d + t, h + r[1]), at(r[0], d + t, h + r[2]), at(r[0], d - t, h + r[2])], hint); };
  /** Level member across the bridge with a closed outline of [station, height] points. */
  const across = (mat, d0, d1, ring, ends = false) => { const h = H(PIN), { along, right } = way(PIN), n = ring.length, c = ring.reduce((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n], [0, 0]); ring.forEach(([s, y], i) => { const [s2, y2] = ring[(i + 1) % n], ms = (s + s2) / 2 - c[0], my = (y + y2) / 2 - c[1]; let nx = y2 - y, ny = s - s2; if (nx * ms + ny * my < 0) { nx = -nx; ny = -ny; } face(mat, [at(s, d0, h + y), at(s2, d0, h + y2), at(s2, d1, h + y2), at(s, d1, h + y)], [along[0] * nx, ny, along[2] * nx]); }); if (ends) for (let i = 1; i < n - 1; i++) { face(mat, [ring[0], ring[i], ring[i + 1]].map(([s, y]) => at(s, d0, h + y)), neg(right)); face(mat, [ring[0], ring[i], ring[i + 1]].map(([s, y]) => at(s, d1, h + y)), right); } };

  // ---- Drawbridge: leaf, masts, arms, counterweight, stays.
  k.bar('steel', A + .15, LEAF - .15, EDGE[0], EDGE[1], -1.15, -.62, { step }); // closer under the road, the depth ranks show it through the asphalt or lift the asphalt over the mapped lane lines
  if (near) for (let i = 1; i < 8; i++) { const s = A + i * 2.95; k.bar('steel', s - .15, s + .15, EDGE[0] + .5, EDGE[1] - .5, -1.7, -1.14, { step: 50 }); }
  for (const [i, d] of MASTS.entries()) { const e = i ? 1 : -1, foot = -H(PIN);
    // Mast: broad at the foot, narrow above the pin, its point leaning over the canal and a little outwards; the thinner leg in front of it.
    plate('white', PIN, d, [[-.4, 64.8, 69.8, .8], [5, 66.1, 70.3, .78], [11, 67.4, 71, .75], [15, 68.4, 72.3, .72], [20.5, 70.7, 73.3, .55, e * .15], [30.6, 75.8, 76.3, .2, e * .7]]);
    plate('white', PIN, d, [[-.4, 74.4, 76.4, .7], [8, 73.35, 75.05, .68], [14, 72.3, 73.9, .66], [19, 72.2, 73.2, .5, e * .1]]);
    k.solid('concrete', PIN, [[-9, d - 1.5], [8.6, d - 1.5], [8.6, d + 1.5], [-9, d + 1.5]], 0, [[-9, d - 1.5], [8.6, d - 1.5], [8.6, d + 1.5], [-9, d + 1.5]], -foot - .4);
    const inner = d - e * .8, a = ARM[i]; arm('white', a, .45, near ? [[60.4, 13.4, 17.1], [64, 13, 17.4], [68, 13, 17.9], [71, 13.4, 18.1], [73.4, 14.5, 17.9], [77, 15.5, 17.6], [82, 15.9, 17.3], [87.1, 16, 17.1]] : [[60.4, 13.4, 17.1], [70, 13.2, 18], [76, 15.3, 17.7], [87.1, 16, 17.1]]);
    // Pin through arm and mast, and the hydraulic ram on the leg.
    const ring = (r, y) => Array.from({ length: near ? 10 : 6 }, (_, j) => { const t = j / (near ? 10 : 6) * Math.PI * 2; return [PIN + Math.cos(t) * r, y + Math.sin(t) * r]; }); if (near) { across('steel', Math.min(a, d + e * .95), Math.max(a, d + e * .95), ring(.75, 15.8), true); steel(k, 'steel', [72, inner - e * .5, H(72) - .3], [74.5, inner + e * .2, H(PIN) + 7.2], .4); }
    steel(k, 'white', [86.5, a, H(PIN) + 16.2], [91.6, a, H(91.6) - .5], near ? .3 : .45); k.post('white', 91.6, a, H(91.6) - 1.1, H(91.6) + .3, 1.2, .5);
  }
  across('white', ARM[0] + .45, ARM[1] - .45, [[57.4, 17.2], [66.8, 16.4], [66.3, 9.7], [61.7, 9.9]], true); across('white', ARM[0] + .4, ARM[1] - .4, Array.from({ length: near ? 12 : 6 }, (_, i) => { const t = i / (near ? 12 : 6) * Math.PI * 2; return [70 + Math.cos(t) * 1.05, 15 + Math.sin(t) * 1.05]; })); across('white', ARM[0] - 1.1, ARM[1] + 1.1, [[85.9, 16], [87.1, 16], [87.1, 17.2], [85.9, 17.2]], true);

  // ---- River bridge: concrete slab on four steel girders with cross-frames; the first span is curved.
  k.bar('concrete', LEAF + .15, Z, EDGE[0], EDGE[1], -.42, -.13, { step, skip: [2] });
  // The slab shows only between the surfaces laid on it.
  for (const [l, r] of [[EDGE[0], -8.7], [-5.5, road[0]], [road[1], 5.4], [10.3, EDGE[1]]]) if (r - l > .02) k.strip('concrete', LEAF + .15, Z, l, r, -.13, { step });
  const beams = near ? [-6.9, -1.6, 3.7, 9] : [-6.9, 9]; for (const d of beams) { k.bar('steel', LEAF + .8, Z - .65, d - (near ? .06 : .2), d + (near ? .06 : .2), -2.75, -.42, { step }); if (near) k.bar('steel', LEAF + .8, Z - .65, d - .35, d + .35, -2.85, -2.74, { step }); }
  if (near) for (let s = LEAF + 8; s < Z - 4; s += 11.6) for (let i = 1; i < beams.length; i++) { const [a, b] = [beams[i - 1], beams[i]], h = H(s); steel(k, 'steel', [s, a, h - 1.1], [s, b, h - 1.1], .2); steel(k, 'steel', [s, a, h - 2.5], [s, b, h - 2.5], .2); }
  // Piers with a pointed nose against the current (from the south), a cap under the girders.
  const pier = (w, l0, l1) => [[-w, l0], [w, l0], [w, l1 - w], [0, l1 + .6], [-w, l1 - w]]; for (const s of PIERS) { const y = H(s) - 2.86; k.solid('concrete', s, pier(1.35, -7.6, 10.6), 0, pier(1.05, -7.6, 10.4), y - .9); k.solid('concrete', s, pier(1.3, -8.4, 11), y - .9, pier(1.3, -8.4, 11), y, { lift: 1, bottom: true, top: false }); }
  k.solid('concrete', LEAF + 2.4, k.rect(4.4, EDGE[1] - EDGE[0], .75), 0, k.rect(4.4, EDGE[1] - EDGE[0], .75), H(LEAF + 2.4) - 2.95, { top: false }); k.solid('concrete', Z + 1.4, k.rect(3.6, 21, .75), 0, k.rect(3.6, 21, .75), H(Z) - .6, { top: false });

  // ---- Surfaces: road, walk on the north, cycle path on the south, barriers, white parapets, four lookouts.
  k.pavement('asphalt', 0, L, road[0], road[1], .5, { step }); for (const [l, r, mat] of [[-8.7, -5.5, 'walk'], [5.4, 9.5, 'asphalt'], [9.5, 10.3, 'walk']]) k.bar(mat, ...PATH, l, r, -.25, near ? .1 : .2, { step });
  for (const d of [road[0] - .32, road[1] + .36]) k.rail('rail', ...PATH, d, { bars: [[1, .22], [.6, .18]], top: 1, every: 3, w: .2 }); const pads = [[195.6, 209.2], [405.4, 418.4]];
  for (const e of [0, 1]) { const d = e ? 10.45 : -8.95, stops = [PATH[0], ...pads.flat(), PATH[1]]; for (let i = 0; i < stops.length; i += 2) k.rail('white', stops[i], stops[i + 1], d, { bars: [[1.35, .18], [.95, .08], [.6, .08], [.25, .08]], top: 1.35, every: 3.5, w: .2 }); for (const [a, b] of pads) { const o = e ? 13.1 : -11.6, l = Math.min(d, o), r = Math.max(d, o); k.bar('concrete', a, b, l, r, -.45, .1, { step }); k.rail('white', a, b, o, { bars: [[1.35, .18], [.95, .08], [.6, .08]], top: 1.35, every: 3, w: .2 }); if (near) { k.bar('walk', a + 4, b - 4, e ? 11.6 : -10.6, e ? 12.1 : -10.1, .1, .55, { step: 50 }); for (const s of [a, b]) k.bar('white', s - .1, s + .1, l, r, 1.17, 1.35, { step: 50 }); } } }
  if (near) { for (const [a, b] of [[4, A - 3], [LEAF + 1, L - 4]]) k.strip('yellow', a, b, -.18, -.02, .1, { step }); for (const d of [road[0] + 1.1, road[1] - 1.1]) k.strip('paint', LEAF + 1, L - 4, d - .06, d + .06, .1, { step }); for (let s = LEAF + 3; s < Z + 30; s += 7) k.strip('paint', s, s + 2, 7.35, 7.5, .2, { step: 12 }); } else k.strip('yellow', LEAF + 1, L - 4, -.2, 0, .26, { step });
  // Lamps in pairs, as placed on the aerial picture; two slim leaning masts mark the east end.
  for (const s of near ? [151.4, 180.4, 220.4, 262.4, 305.4, 348.4, 391.4, 431.4, 473.4, 515.4] : [180.4, 262.4, 348.4, 431.4, 515.4]) for (const [d, a] of [[-9.4, 2.8], [10.9, -4.2]]) k.lamp(s, d, 8.6, a);
  for (const [i, d] of [-10.4, 12].entries()) { const e = i ? 1 : -1; plate('white', Z, d, [[-H(Z) + .01, Z - 1.6, Z + 2, .5], [0, Z - 1.4, Z + 1.4, .45], [11.5, Z - 4.4, Z - 4, .15, e * 1.6]]); }

  // ---- Operator's cabin on the west bank, and the flat-map ramps.
  k.solid('concrete', 71, k.rect(6, 6, -22), 0, k.rect(6, 6, -22), 3); k.solid('glass', 71, k.rect(5.4, 5.4, -22), 3, k.rect(5.4, 5.4, -22), 7.4); k.solid('walk', 71, k.rect(6.2, 6.2, -22), 7.4, k.rect(6.2, 6.2, -22), 8, { bottom: true });
  k.approach(near ? 0 : 30, A, -9.1, 10.6, { depth: 1.2, wall: 9 }); k.approach(Z + 3.2, near ? L : L - 30, -9.1, 10.6, { depth: 1.2, wall: 9 });
  return k.finish();
}

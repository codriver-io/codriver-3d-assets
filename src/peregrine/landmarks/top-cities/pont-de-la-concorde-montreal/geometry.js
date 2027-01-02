// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de la Concorde: a steel box girder of one depth on four raked piers with split heads, with concrete approaches.
import { roadKit } from './pont-de-la-concorde-montreal-parts.js';
import { PROFILE, L, A, Z, PIERS, NORTH, SOUTH, BARRIER, ROAD } from './pont-de-la-concorde-montreal-profile.js';

const MID = (NORTH + SOUTH) / 2;
/** Girder depth under the road, the same from end to end (photos 1, 3 and 4 show a straight soffit). */
export const DEPTH = 5.8;

/** [station, stretches across the deck where no mapped lane leaves it]. */
export const END_GAPS = [[.18, [[NORTH + .9, BARRIER - .35], [ROAD[0], -7.7], [7.1, ROAD[1]]]], [L - .18, [[NORTH + .9, BARRIER - .35], [ROAD[0], -7.8], [-2.3, 2.2], [7.7, ROAD[1]]]]];

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 8 : 20, W = 8.2;
  // steel box and the thin deck plate that oversails it, with a pale fascia
  k.sweep('steel', A, Z, (s) => { const y = H(s), low = Math.max(.1, y - DEPTH); return [[MID - W, low], [MID + W, low], [MID + W + .5, y - .9], [MID - W - .5, y - .9]]; }, { step, extra: PIERS, skip: [2] });
  k.sweep('fascia', A, Z, (s) => { const y = H(s); return [[NORTH, y - 1], [SOUTH, y - 1], [SOUTH, y - .4], [NORTH, y - .4]]; }, { step, skip: [2] }); k.strip('fascia', A, Z, NORTH + .5, SOUTH - .5, -.4, { step }); // its sides run on in the kerbs, one plain face
  if (near) for (let s = A + 4; s < Z; s += 8) for (const e of [-1, 1]) { const y = H(s), r = MID + e * (W + .45), o = e < 0 ? NORTH + .5 : SOUTH - .5; for (const side of [-.14, .14]) k.face('shadow', [k.at(s + side, r, y - 1.02), k.at(s + side, o, y - 1.02), k.at(s + side, r, y - 2.6)], [side * PROFILE.bridgePoint(s).tx, 0, side * PROFILE.bridgePoint(s).tz]); for (const v of [1, -1]) k.face('shadow', [k.at(s - .14, r, y - 2.6), k.at(s + .14, r, y - 2.6), k.at(s + .14, o, y - 1.02), k.at(s - .14, o, y - 1.02)], [0, v, 0]); }
  // piers: wall shafts whose upstream (south) end rakes out to an ice nose
  for (const s of PIERS) {
    const y = H(s) - DEPTH, foot = [[-4.4, -13.2], [4.4, -13.2], [4.4, 9.5], [0, 15.5], [-4.4, 9.5]], head = [[-3, -11], [3, -11], [3, 3.4], [0, 4.6], [-3, 3.4]];
    k.solid('concrete', s, foot, 0, head, y - 3); for (const e of [-1, 1]) k.solid('concrete', s, k.rect(6, 5.6, MID + e * 5), y - 3, k.rect(5.6, 4, MID + e * 5.9), y - .02, { lift: 1 }); // two bearing pedestals, daylight between them
  }
  // the four lanes, the barrier and the cycle path run through from end to end
  k.pavement('asphalt', 0, L, ROAD[0], ROAD[1], .14, { step });
  k.pavement('path', 0, L, NORTH + .9, BARRIER - .35, .14, { step });
  for (const [a, z, mat] of [[0, A, 'concrete'], [A, Z, 'fascia'], [Z, L, 'concrete']]) { const lo = mat === 'concrete' ? -.6 : -.4; const skip = mat === 'fascia' ? [0] : []; k.bar(mat, a, z, NORTH, NORTH + .9, lo, .22, { step, caps: false, skip }); k.bar(mat, a, z, ROAD[1], SOUTH, lo, .22, { step, caps: a >= Z, skip }); }
  k.bar('concrete', 0, L, BARRIER - .35, BARRIER + .5, -.1, .95, { step, caps: true });
  k.rail('rail', 0, L, NORTH + .3, { bars: [[1.45, .16], [1.05, .1], [.65, .1]], top: 1.45, every: 4 }); k.rail('rail', 0, L, SOUTH - .4, { bars: [[1.35, .16], [.95, .1], [.55, .1]], top: 1.35, every: 4 });
  // the mapped road is narrower than the deck at both ends, and goes on as two single lanes on the island: barriers close the rest
  for (const [s, gaps] of END_GAPS) for (const [l, r] of gaps) k.post('concrete', s, (l + r) / 2, H(s) - .1, H(s) + .95, .3, r - l);
  // lane paint is the map's own once the road is fitted; this is the plain fallback
  k.strip('yellow', 6, L - 6, -.42, -.28, near ? .12 : .28, { step }); if (near) { k.strip('yellow', 6, L - 6, -.1, .04, .12, { step }); for (let s = 8; s < L - 8; s += 12) for (const d of [-5.1, 4.6]) k.strip('paint', s, s + 3, d - .07, d + .07, .12, { step: 12 }); }
  for (let s = 24; s < L - 10; s += near ? 36 : 72) { k.lamp(s, SOUTH - .8, 9.6, -2.8); k.lamp(s + 18, NORTH + .7, 9.6, 2.8); }
  // approaches over the banks
  k.approach(0, A, NORTH, SOUTH, { depth: 1.5 }); k.approach(Z, L, NORTH, SOUTH, { depth: 1.5 });
  for (const s of [A, Z]) k.solid('concrete', s, k.rect(3, 28.2, MID), 0, k.rect(3, 28.2, MID), Math.max(.4, H(s) - DEPTH - .05));
  return k.finish();
}

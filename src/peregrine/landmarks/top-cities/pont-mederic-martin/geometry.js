// Pont Médéric-Martin: twin plate-girder decks of autoroute 15 on concrete piers with V-shaped legs.
import { roadKit } from './pont-mederic-martin-parts.js';
import { PROFILE, L, A, Z, PIERS, RIVER, ROAD } from './pont-mederic-martin-profile.js';

export const EDGE = 17.7, HALF = 8.85; // deck edge, and the middle of each of the two structures
const SLAB = 1, SHORE = [PIERS[RIVER[0]], PIERS[RIVER[1]]];
/** Girder depth: deep over the river, shallower over the land spans. */
export const depth = (s) => (s > SHORE[0] - 1 && s < SHORE[1] + 1 ? 3.2 : 2.3);

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 10 : 24, under = (s) => H(s) - SLAB - depth(s);
  // ---- Deck slab with its tall concrete fascia, one per structure, a slot between them.
  for (const e of [-1, 1]) k.sweep('concrete', A, Z, (s) => { const y = H(s); return [[e * .15, y - SLAB], [e * EDGE, y - SLAB], [e * EDGE, y - .13], [e * .15, y - .13]]; }, { step, skip: [2] }); // the top lies whole under road and barriers
  // ---- Plate girders: the outer pair with stiffeners; inner lines under each half.
  const runs = [[A + .2, SHORE[0]], SHORE, [SHORE[1], Z - .2]];
  for (const [a, b] of runs) {
    const d = depth((a + b) / 2);
    if (near) {
      for (const e of [-1, 1]) for (const [q, w] of [[16.9, .3], [11.6, .24], [6.2, .24], [.9, .24]]) {
        k.bar('girder', a, b, e * q - w / 2, e * q + w / 2, -SLAB - d + .1, -SLAB / 2, { step }); // up into the slab: flush with its underside, the depth ranks would show the girders through the road
        k.bar('girder', a, b, e * q - .4, e * q + .4, -SLAB - d, -SLAB - d + .12, { step });
      }
      const n = Math.round((b - a) / 2.4); for (let i = 1; i < n; i++) for (const e of [-1, 1]) k.post('rib', a + (b - a) * i / n, e * 17.16, under(a + (b - a) * i / n) + .11, H(a + (b - a) * i / n) - SLAB + .02, .2, .34, { top: false });
    } else for (const e of [-1, 1]) { k.bar('girder', a, b, e * 1, e * 17.05, -SLAB - d, -SLAB + .02, { step }); const n = Math.round((b - a) / 7.2); for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; k.post('rib', s, e * 17.2, under(s) + .11, H(s) - SLAB + .02, .4, .4, { top: false }); } }
  }
  // ---- River piers: one long plinth, then a pair of leaning legs under each structure.
  PIERS.forEach((s, i) => {
    const y1 = H(s) - SLAB - (i === RIVER[0] || i === RIVER[1] ? 2.3 : depth(s)) + .05, y2 = Math.min(y1, H(s) - SLAB - depth(s) + .05);
    if (i < RIVER[0] || i > RIVER[1]) { k.solid('concrete', s, k.rect(1.6, 29), 0, k.rect(1.6, 32.4), y1, { top: false }); return; }
    k.solid('concrete', s, k.rect(4.2, 31), 0, k.rect(4, 30.6), 2.6, { lift: 0 });
    for (const e of [-1, 1]) {
      k.solid('concrete', s, k.rect(3.4, 4.3, e * 13.1), 2.55, k.rect(3, 4.1, e * 15.5), y2, { lift: (y) => Math.max(0, Math.min(1, (y - 2.55) / (y2 - 2.55))), top: false });
      k.solid('concrete', s, k.rect(3.4, 3.2, e * 5.9), 2.55, k.rect(3, 3, e * 3.1), y2, { lift: (y) => Math.max(0, Math.min(1, (y - 2.55) / (y2 - 2.55))), top: false });
    }
    // The shore piers carry the shallow land girders on a block as deep as the difference.
    if (y1 > y2 + .2) for (const e of [-1, 1]) k.solid('concrete', s + (i === RIVER[0] ? -.95 : .95), k.rect(1.2, 16, e * HALF), y2 - .02, k.rect(1.2, 16, e * HALF), y1, { lift: 1, top: false });
  });
  // End walls that take the girders at both joints.
  for (const [s, e] of [[A, -1], [Z, 1]]) k.solid('concrete', s + e * .8, k.rect(2, 35), 0, k.rect(2, 35), H(s) - .6, { top: false });
  // ---- Two carriageways, the median barrier, parapets and lane lines.
  for (const [l, r] of ROAD) k.pavement('asphalt', 0, L, l, r, .14, { step });
  k.bar('barrier', 0, L, -1, 1, -.14, near ? .16 : .3, { step }); k.bar('barrier', 0, L, -.3, .3, near ? .1 : .2, 1, { step });
  for (const e of [-1, 1]) for (const [a, z, foot] of [[0, A, -.6], [A, Z, -.13], [Z, L, -.6]]) k.bar('barrier', a, z, e * 16.1, e * EDGE, foot, 1, { step });
  if (near) {
    for (const e of [-1, 1]) { for (const d of [4.75, 8.5, 12.25]) for (let s = 6; s < L - 8; s += 12) k.strip('paint', s, s + 3.2, e * d - .07, e * d + .07, .12, { step: 12 }); k.strip('paint', 4, L - 4, e * 15.9 - .07, e * 15.9 + .07, .12, { step }); k.strip('yellow', 4, L - 4, e * 1.25 - .08, e * 1.25 + .08, .12, { step }); }
  } else for (const e of [-1, 1]) k.strip('paint', 4, L - 4, e * 8.5 - .1, e * 8.5 + .1, .28, { step });
  // ---- Lamps in pairs on the parapets.
  for (let s = A + 22; s < Z; s += near ? 56 : 112) for (const e of [-1, 1]) k.lamp(s, e * 16.9, 11.5, -e * 3);
  k.approach(0, A, -EDGE + .1, EDGE - .1, { depth: 1.2, wall: 12, top: false }); k.approach(Z, L, -EDGE + .1, EDGE - .1, { depth: 1.2, wall: 12, top: false });
  return k.finish();
}

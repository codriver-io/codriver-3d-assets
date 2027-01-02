// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Charles-De Gaulle: ochre plate girders on wall piers with four tapered columns.
import { roadKit } from './pont-charles-de-gaulle-montreal-parts.js';
import { PROFILE, L, A, Z, PIERS, ROAD } from './pont-charles-de-gaulle-montreal-profile.js';

export const EDGE = 13.9, DEPTH = 3, WALL = 4.4;

export function create({ detail = 'near' } = {}) {
  const k = roadKit(PROFILE, detail), { near, H } = k, step = near ? 8 : 16;
  // slab, then the plate girders; the two outer ones carry the stiffeners seen from the banks
  k.sweep('parapet', A, Z, (s) => { const y = H(s); return [[-EDGE + .1, y - .5], [EDGE - .1, y - .5], [EDGE - .1, y - .12], [-EDGE + .1, y - .12]]; }, { step });
  for (const d of near ? [-12.8, -7.7, -2.6, 2.6, 7.7, 12.8] : [-12.8, 0, 12.8]) k.bar(Math.abs(d) > 12 ? 'girder' : 'shadow', A, Z, d - .3, d + .3, -DEPTH - .45, -.4, { step });
  // ribs crowd over every pier and thin out towards plain panels in mid-span; pale posts mark the field splices
  const ends = [A, ...PIERS, Z]; for (const e of [-1, 1]) for (const [i, s] of ends.entries()) for (const way of [-1, 1]) {
    const next = ends[i + way]; if (next === undefined) continue; const half = Math.abs(next - s) / 2;
    for (let u = near ? .7 : 2.2, j = 0; u < half * .72; u += near ? (u < half * .42 ? 1.35 : 2.7) : 2.9, j++) k.post('shadow', s + way * u, e * 13.18, H(s + way * u) - DEPTH - .4, H(s + way * u) - .45, near ? .3 : .42, .16, { top: false });
    if (near) k.post('parapet', s + way * half * .78, e * 13.2, H(s + way * half * .78) - DEPTH - .42, H(s + way * half * .78) - .45, .35, .2, { top: false });
  }
  // cross-bracing between the girders over every pier and at mid-span
  if (near) for (let i = 0; i < PIERS.length - 1; i++) for (const s of [PIERS[i] + 20, PIERS[i] + 41]) k.bar('shadow', s - .2, s + .2, -12.5, 12.5, -DEPTH, -1, { step: 60 });
  // piers: a wall across the river with four columns rising from it, all battered
  for (const s of PIERS) {
    const y = H(s) - DEPTH - .47;
    k.solid('concrete', s, k.rect(4.4, 28), 0, k.rect(3.5, 27), WALL, { lift: 0 });
    for (const d of [-11.4, -3.8, 3.8, 11.4]) k.solid('concrete', s, k.rect(3.2, 4, d), WALL, k.rect(2.2, 2.7, d), y, { lift: (h) => Math.max(0, Math.min(1, (h - WALL) / (y - WALL))) });
  }
  for (const s of [A, Z]) k.solid('concrete', s, k.rect(3, 26.8), 0, k.rect(3, 26.8), H(s) - DEPTH - .5);
  // carriageways, parapets and median wall
  for (const [l, r] of ROAD) { k.pavement('asphalt', 0, L, l, r, .14, { step }); for (const d of [l + .5, r - .5]) k.strip('paint', 4, L - 4, d - .07, d + .07, near ? .12 : .28, { step }); }
  if (near) for (let s = 8; s < L - 8; s += 12) for (const d of [-8.6, -4.9, 4.9, 8.6]) k.strip('paint', s, s + 3, d - .07, d + .07, .12, { step: 12 });
  for (const [a, z, foot] of [[0, A, -.6], [A, Z, -.62], [Z, L, -.6]]) { for (const e of [-1, 1]) k.bar('parapet', a, z, e * 12.95, e * (a === A ? EDGE : 13.6), a === A ? foot : -.6, 1.02, { step }); k.bar('concrete', a, z, -.8, .8, -.3, .95, { step }); }
  // lamps on both parapets, over the piers
  for (let i = 0; i <= PIERS.length; i++) { const s = i < PIERS.length ? PIERS[i] + 1.5 : A + 4; for (const e of near ? [-1, 1] : [i % 2 ? 1 : -1]) k.lamp(s, e * 13.2, 11.4, -e * 3.2); }
  k.approach(near ? 8 : 14, A, -13.5, 13.5, { depth: 1.6 }); k.approach(Z, L - (near ? 8 : 14), -13.5, 13.5, { depth: 1.6 });
  return k.finish();
}

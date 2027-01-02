// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-de-la-concorde-montreal-alignment.js';

export const DECK_MID = 17.6;
/** Offsets across the line: the deck's north edge, the barrier of the cycle path, the carriageway, the south edge. */
export const NORTH = -17.6, BARRIER = -10.2, ROAD = [-9.7, 9.2], SOUTH = 10.7;
const seed = createBridgeProfile({ ...SPEC, width: 36, roadEdges: [ROAD], centerline: CENTERLINE, profile: ({ length }) => [[0, 0], [length, 0]] });
export const L = seed.BRIDGE_LENGTH;
/** West abutment on the 13th mapped bend; spans 103.7 + 3 x 160 + 103.7 m from there. */
export const A = seed.projectBridge(-374, 104.6).s, Z = A + 687.4;
export const PIERS = [103.7, 263.7, 423.7, 583.7].map((v) => A + v);
const base = createBridgeProfile({
  ...SPEC, width: 36, defaultApproaches: [5, 5], palette: PALETTES.light, centerline: CENTERLINE, roadEdges: [ROAD], terrainPolicy: 'bank-fit', lateralBankFit: { blendM: 120 }, clipStandardEnds: true,
  // The island's ground bulges just before its end: one more station there, or it stands through the lanes in Full 3D world.
  groundControls: () => [{ s: 0, sampleS: 0 }, { s: A, sampleS: A - 20 }, { s: Z, sampleS: Z + 20 }, { s: L - 24, sampleS: L - 24 }, { s: L, sampleS: L }],
  // Flat-map ramps start inside the spans so that neither end is steeper than 8 %, also where the lane layer is off and both ends lie at 0.
  profile: () => [[0, 'start'], [PIERS[0] - 30, DECK_MID - .8], [PIERS[1], DECK_MID], [PIERS[2], DECK_MID], [PIERS[3] - 30, DECK_MID - .8], [L, 'end']],
});
// The loop runs beside the ramp 14 m and more out: it stays the map's own road.
const ownsPoint = (x, z) => { const q = base.projectBridge(x, z); return q.lateral > -19 && q.lateral < 12.7; };
// On the island the map has one line for each direction, 5 m either side of the axis: the end is read there.
// The kerbs were set out on the mapped lanes: nothing moves when those arrive.
export const PROFILE = { ...base, joinDatum: true, approachCentres: (s) => (s < L / 2 ? [-.25] : [-5, 4.5]), ownershipMargin: 1, ownsPoint, meshStep: 5, fittedLateral: (_s, d) => d };

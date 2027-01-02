// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';
import { CENTERLINE } from './pont-olivier-charbonneau-alignment.js';

/** Stations: the published spans from the Laval abutment. The slip roads leave and join on the land side of both abutments. */
export const A = 0, SPANS = [115, 280, 115, 76, 96, 96, 96, 96, 96, 76, 24, 24];
export const JOINTS = SPANS.reduce((list, v) => [...list, list.at(-1) + v], [A]);
export const TOWERS = [JOINTS[1], JOINTS[2]], STAYED = JOINTS[3], Z = JOINTS.at(-1);
export const ROAD = [[-12.9, -.6], [.6, 12.9]];
const base = createBridgeProfile({
  ...SPEC, width: 42, defaultApproaches: [5, 5], railGap: .42, palette: PALETTES.light, centerline: CENTERLINE, roadEdges: ROAD, terrainPolicy: 'bank-fit', clipStandardEnds: true,
  // The map's own ramps bring the road up to the abutments, lower than in reality: the ramps inside the spans make up the rest, at 8 % at most also where the lane layer is off and both ends lie at 0.
  profile: ({ length }) => [[0, 'start'], [A + 262, 13.4], [STAYED, 13.5], [STAYED + 290, 12.8], [Z - 255, 12.7], [length, 'end']],
});
export const L = base.BRIDGE_LENGTH;
export const PROFILE = { ...base, joinDatum: true,
  // At the Terrebonne end two mapped pieces with different grounds overlap on the right carriageway: the left one alone is read.
  approachCentres: (s) => (s < L / 2 ? [-6.75, 6.75] : [-6.75]), fittedLateral: (_s, d) => d, meshStep: 5, EXTRA: [...[15, 30, 45, 60, 90, 115, 130, 145, 160, 175, 200, 225, 250].flatMap((v) => [v, L - v]), STAYED + 10, STAYED + 20, STAYED + 30] };

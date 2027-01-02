// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Road fitting of the Pont François-Mitterrand: axis, carriageway and road height (landmarks/street-bridge.js).
import { DECK_M, streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// On the flat map the twin deck rises from the ring road's level at each end to BOW_M over RAMP_M
// (6 % at the steepest) and stays level between.
const R = SPEC.road, W = R.deckWidthM / 2, C = R.gapM / 2 + W;
export const ENDS = [R.endsXM[0] - 4, R.endsXM[1] + 4], AXIS = axisFrame({ x: R.axisM[0], z: R.axisM[1], deg: R.turnDeg });
export const ROAD = (x) => R.crownM - R.curve * (x - R.crownXM) ** 2;
export const BOW_M = 9.6, RAMP_M = 240;
const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 2 * W + R.gapM / 2, road: [[-C - W + .5, C + W - .5]], authored: (s) => ROAD(ENDS[0] + s),
  top: (s, L) => DECK_M + BOW_M * ease(Math.min(s, L - s) / RAMP_M), rampM: RAMP_M, footY: -2.5, sinkM: 8,
});

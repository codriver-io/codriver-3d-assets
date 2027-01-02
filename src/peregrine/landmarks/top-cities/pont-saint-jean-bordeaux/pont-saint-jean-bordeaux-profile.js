// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Road fitting of the Pont Saint-Jean: axis, carriageway and road height (landmarks/street-bridge.js).
import { DECK_M, streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The axis follows the mapped outline (OSM way 458861286). On the flat map the deck rises from the
// street at each end to BOW_M over RAMP_M (5.3 % at the steepest) and stays level between.
const R = SPEC.road, HALF = R.deckWidthM / 2;
export const ENDS = [-R.halfLengthM - 3.2, R.halfLengthM + 3.2], AXIS = axisFrame({ x: R.centre[0], z: R.centre[1], deg: R.turnDeg });
export const ROAD = (x) => R.crownM - R.curve * (x - R.crownXM) ** 2;
export const BOW_M = 6.4, RAMP_M = 180;
const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: HALF, road: [[-HALF + R.walkWestM, HALF - R.walkEastM]], authored: (s) => ROAD(ENDS[0] + s),
  top: (s, L) => DECK_M + BOW_M * ease(Math.min(s, L - s) / RAMP_M), rampM: RAMP_M, footY: -1.8, sinkM: 8,
});

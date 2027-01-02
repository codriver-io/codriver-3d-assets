// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Axis midway between the two mapped carriageways (OSM ways 416455095, 416455098, 416455101, 416455103, 758559530, 758559533), ODbL 1.0.
import { createBridgeProfile } from '../../bridge-profile.js';
import { SPEC, PALETTES } from './config.js';

const CENTERLINE = [[-0.553657, 44.8601131], [-0.549613, 44.8562097]];
/** Local metres of the two mapped tower pairs' midpoints. */
const TOWERS = [[-43.35, -28.4], [30.75, 72.6]];
/** Deck crown over the river and over sea level, and the level of both quays (IGN LiDAR HD). */
const CROWN = 12.6, SEA = 3, QUAY = 5.3;
/** Kerb of each carriageway: outside the mapped outer lane, which ends 11.3 to 11.8 m from the axis, and level with the towers' inner face (11.25 m). */
export const ROAD = 11.3;
const base = createBridgeProfile({ ...SPEC, width: 44, roadEdges: [[-ROAD, -.35], [.35, ROAD]], railGap: .35, clipStandardEnds: true, centerline: CENTERLINE, palette: PALETTES.light, modelDir: 'bridges', terrainPolicy: 'absolute-deck', profile: ({ length }) => [[0, 'start'], [length, 'end']] });
export const L = base.BRIDGE_LENGTH;
export const [NORTH, SOUTH] = TOWERS.map(([x, z]) => base.projectBridge(x, z).s), MID = (NORTH + SOUTH) / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), FOOT = 30, CREST = 100;
/** Share of the climb done `u` metres from an end: a short sag, one constant grade, a long crest. */
function rise(u, len) {
  const g = 1 / (len - (FOOT + CREST) / 2); u = clamp(u, 0, len);
  if (u < FOOT) return g * u * u / (2 * FOOT); if (u > len - CREST) return 1 - g * (len - u) ** 2 / (2 * CREST); return g * (u - FOOT / 2);
}
export function deckHeight(s, approaches = [0, 0]) {
  const side = s < MID ? 0 : 1, top = CROWN + SEA * clamp((approaches[0] + approaches[1]) / 2 / QUAY, 0, 1);
  return approaches[side] + (top - approaches[side]) * rise(side ? L - s : s, side ? L - MID : MID);
}
export const GRADE = CROWN / (MID - (FOOT + CREST) / 2);
const bridgePoint = (s, d = 0, y = null) => base.bridgePoint(s, d, y ?? deckHeight(s));
const bridgeRoadHeight = (lng, lat, heading, approaches, joins, sections) => base.bridgeRoadHeight(lng, lat, heading, approaches, joins, sections) === null ? null : deckHeight(base.stationAt([lng, lat]), approaches);
// The carriageways part towards the Bastide junction; on the structure the road keeps its authored edges.
// At the western end two pieces at different heights overlap on the right: the left carriageway is read.
const approachCentres = (s) => (s > L - 20 ? [-8.9, 9.3] : s < 20 ? [-7.4, -11, -14.6] : [-4.75, 4.75]);
const fittedLateral = (_s, d) => d;
export const PROFILE = { ...base, approachCentres, fittedLateral, deckHeight, bridgePoint, bridgeRoadHeight, meshStep: 6, knots: [[0, 'start'], [MID, CROWN], [L, 'end']] };
/** The kerb at a station: near both ends the mapped carriageways part, and the kerb goes out with them. */
export const kerb = (s) => ROAD + 1.5 * clamp((46 - s) / 18, 0, 1) + 1.6 * clamp((s - (L - 50)) / 32, 0, 1);
/** Half width of the whole deck, footways included, from the mapped outlines. */
export function half(s) { const t = clamp(Math.abs(s - MID) / 245, 0, 1); return 22 - 5 * t ** 1.7; }

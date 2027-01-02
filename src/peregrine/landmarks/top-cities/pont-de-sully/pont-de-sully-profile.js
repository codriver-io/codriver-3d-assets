// Road fitting of the Pont de Sully: axis, carriageway and road height (landmarks/street-bridge.js).
import { DECK_M, streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// Two bridges on one road over the tip of the Île Saint-Louis. Road heights over the low quay as
// surveyed, x along each axis; the street at every bridgehead becomes y = 0, and between the two
// the Boulevard Henri IV is a plain strip of road on the island.
export const SOUTH = { centre: [-62, 37], turn: -24.6, skew: .87, end: 80.5, deck: (x) => 6.6 - 1.05 * Math.min(1, Math.abs(x) / 88) ** 1.5 };
export const NORTH = { centre: [139, -55], turn: -24.3, skew: -.39, end: 46.5, deck: (x) => 6.4 - .9 * Math.min(1, Math.abs(x) / 50) ** 1.5 };
/** The skewed ends reach this much past each bridge's own on the axis. */
export const PAST = 6;
const at = (o) => axisFrame({ x: o.centre[0], z: o.centre[1], deg: o.turn });
export const LINE = [at(SOUTH)(-SOUTH.end - PAST), at(SOUTH)(SOUTH.end), at(NORTH)(-NORTH.end), at(NORTH)(NORTH.end + PAST)];
const d = (a, b) => Math.hypot(b.x - a.x, b.z - a.z), S1 = d(LINE[0], LINE[1]), S2 = S1 + d(LINE[1], LINE[2]), S3 = S2 + d(LINE[2], LINE[3]);
/** Stations: end of the south bridge, start of the north one. */
export const ISLAND = [S1, S2];
const south = (s) => SOUTH.deck(Math.max(-SOUTH.end, Math.min(SOUTH.end, s - PAST - SOUTH.end))), north = (s) => NORTH.deck(Math.max(-NORTH.end, Math.min(NORTH.end, s - S2 - NORTH.end)));
const mix = (a, b, t) => a + (b - a) * t;
export const authored = (s) => s <= S1 ? south(s) : s >= S2 ? north(s) : mix(south(S1), north(S2), (s - S1) / (S2 - S1));
const top = (s) => DECK_M + (s <= S1 ? south(s) - SOUTH.deck(SOUTH.end) : s >= S2 ? north(s) - NORTH.deck(NORTH.end) : 0);
export const ROAD = [-6.2, 5.4], LENGTH = S3;
const k = { x: (LINE[2].x - LINE[1].x) / (S2 - S1), z: (LINE[2].z - LINE[1].z) / (S2 - S1) };
/** The island's road belongs to the model where its strip lies. */
function groundApproachAt(x, z) {
  const u = (x - LINE[1].x) * k.x + (z - LINE[1].z) * k.z, v = -(x - LINE[1].x) * k.z + (z - LINE[1].z) * k.x;
  return u > -PAST && u < S2 - S1 + PAST && v > ROAD[0] - 1 && v < ROAD[1] + 1 ? { tx: k.x, tz: k.z, halfWidth: 6 } : null;
}
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: LINE, half: 11.2, road: [ROAD], authored, top, controls: Array.from({ length: 6 }, (_, i) => S1 + (S2 - S1) * i / 5), groundApproachAt,
  fixedApproaches: [null, 0], // the right bank is at grade, where the lane details hold no height to read
});

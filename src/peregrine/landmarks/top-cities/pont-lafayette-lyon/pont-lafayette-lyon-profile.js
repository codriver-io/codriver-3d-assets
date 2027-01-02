// Road fitting of the Pont Lafayette: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The quay streets are y = 0 in the drawing already; u runs along the axis as in geometry.js.
export const ENDS = [13, 198], AXIS = axisFrame({ x: -100.1, z: 1.1, deg: -0.92 });
export const deckY = (u) => { const t = (u - 104) / 94; return .1 + .85 * Math.max(0, 1 - t * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), // The map draws the two directions as one-way roads 3 m either side of the axis.
  approachCentres: () => [-2.9, 2.8], half: 10.6, road: [[-6.4, 6.6]], authored: (s) => deckY(ENDS[0] + s) - .14,
});

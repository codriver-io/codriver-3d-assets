// Road fitting of the Pont Wilson: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The quay streets are y = 0 in the drawing already; u runs along the axis as in geometry.js.
export const ENDS = [12.4, 211], AXIS = axisFrame({ x: -94.8, z: -7.3, deg: 4.2 });
export const deckY = (u) => { const t = (u - 116) / 106; return .1 + 2 * Math.max(0, 1 - t * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 10.3, road: [[-5.3, 5.3]], authored: (s) => deckY(ENDS[0] + s) - .14,
});

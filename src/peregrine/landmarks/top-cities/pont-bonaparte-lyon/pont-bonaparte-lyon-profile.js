// Road fitting of the Pont Bonaparte: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The quay streets are y = 0 in the drawing already; u runs along the axis as in geometry.js.
export const ENDS = [9.5, 125], AXIS = axisFrame({ x: -61.2, z: -26.1, deg: 23.04 });
export const deckY = (u) => { const t = (u - 67.25) / 57.75; return .1 + 1.55 * Math.max(0, 1 - t * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 14.2, road: [[-6.6, 6.4]], authored: (s) => deckY(ENDS[0] + s) - .14,
});

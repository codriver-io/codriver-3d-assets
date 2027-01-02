// Road fitting of the Pont de la Guillotière: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The quay streets are y = 0 in the drawing already; u runs along the axis as in geometry.js.
export const ENDS = [10, 215], AXIS = axisFrame({ x: -95, z: -54.9, deg: 23.21 });
export const deckY = (u) => { const t = (u - 112.5) / 102.5; return .1 + 1.05 * Math.max(0, 1 - t * t); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 15.2, road: [[-10, 10.4]], authored: (s) => deckY(ENDS[0] + s) - .14,
});

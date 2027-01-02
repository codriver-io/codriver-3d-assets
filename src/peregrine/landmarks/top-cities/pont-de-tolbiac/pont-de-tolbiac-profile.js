// Road fitting of the Pont de Tolbiac: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// Road height over the low quay as surveyed, x along the axis; the street at each end becomes y = 0.
export const DECK = (x) => 7.3 - 1.35 * Math.min(1, Math.abs(x + 4) / 95) ** 1.25;
export const ENDS = [-100, 88], AXIS = axisFrame({ x: -32, z: 85, deg: -40 });
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 10.4, road: [[-5.6, 5.8]], authored: (s) => DECK(ENDS[0] + s),
});

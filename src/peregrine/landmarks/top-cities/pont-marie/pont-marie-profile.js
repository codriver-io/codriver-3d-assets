// Road fitting of the Pont Marie: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// Road height over the low quay as surveyed, x along the axis; the street at each end becomes y = 0.
export const DECK = (x) => 8.35 - 1.55 * (Math.min(47, Math.abs(x + 1)) / 47) ** 1.6;
export const ENDS = [-47, 46.5], AXIS = axisFrame({ x: 0, z: -17, deg: -60.5 });
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 12.1, road: [[-6.6, 7.2]], authored: (s) => DECK(ENDS[0] + s),
});

// Road fitting of the Pont d’Austerlitz: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// Road height over the low quay as surveyed, x along the axis; the street at each end becomes y = 0.
export const DECK = (x) => 8.3 - .85 * Math.min(1, Math.abs(x) / 95) ** 1.35;
export const ENDS = [-90, 89], AXIS = axisFrame({ x: 24, z: -26, deg: -40.5 });
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 16, road: [[-9.6, 11]], authored: (s) => DECK(ENDS[0] + s),
});

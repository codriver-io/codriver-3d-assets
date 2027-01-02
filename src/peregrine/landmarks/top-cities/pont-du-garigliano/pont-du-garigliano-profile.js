// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Road fitting of the Pont du Garigliano: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// Road height over the low quay as surveyed, x along the axis; the street at each end becomes y = 0. The stone abutments run 3 m past the girders.
export const DECK = (x) => 12.95 - 1.75 * Math.max(0, (15 - x) / 122) ** 1.3 - .3 * Math.max(0, (x - 15) / 90);
export const ENDS = [-110, 106], AXIS = axisFrame({ x: -38, z: -58, deg: 34.7 });
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 12.8, road: [[-9.4, 9.4]], authored: (s) => DECK(ENDS[0] + s),
});

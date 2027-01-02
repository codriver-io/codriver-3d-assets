// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Road fitting of the Pont de Neuilly: axis, carriageway and road height (landmarks/street-bridge.js).
import { streetBridge, axisFrame } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The road is level, 7.8 m over the quays; line 1 of the metro runs between the two carriageways.
export const DECK = () => 7.8;
export const ENDS = [-99.15, 112.35], AXIS = axisFrame({ x: 23.6, z: 13.8, deg: 25.55 });
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: ENDS.map((u) => AXIS(u)), half: 23, road: [[-17.2, -4.6], [2.4, 17.2]], authored: (s) => DECK(ENDS[0] + s),
});

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Terminal 2 (halls C, D, E and F) with its TGV station. Dimensions and their evidence: docs/3d-top-cities-cdg-terminal-2.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is the road doors of halls D and E, the highest and the lowest side of the drawn ground.
// SITE is the ground between the halls: flat in the survey (105 to 107 m), humped by 8 m in the open terrain.
const SITE = [[2.56493, 49.004692], [2.567093, 49.005159], [2.568983, 49.00489], [2.573611, 49.005177], [2.57624, 49.005653], [2.578678, 49.005698], [2.580431, 49.00347], [2.577199, 49.002913], [2.573871, 49.003075], [2.568983, 49.00277], [2.566874, 49.002392], [2.565121, 49.002626]];
export const SPEC = { id: 'cdg-terminal-2', name: "Paris Charles de Gaulle Airport, Terminal 2 and TGV station", kind: 'building', ready: true, origin: [2.5732279, 49.0038297], height: 80.1, padM: 640, frontageBearing: 0,
  terrainPad: { rings: [...FOOTPRINTS, SITE], refs: [[2.56693, 49.003273], [2.576925, 49.003758]], datum: 'median', featherM: 30 }, nearM: 2600 };
export const PALETTES = {
  light: { roof: '#b6bcbf', rib: '#8b959a', vault: '#b4b5b1', rim: '#e6e7e4', concrete: '#b5b1a8', glass: '#5d7480', lit: '#8ea4ad', station: '#a3b2b4', frame: '#dfe3e3', hotel: '#c9cccb', band: '#3f4c54', deck: '#8e8f8f', white: '#eeeeea', tower: '#53676a' },
  dark: { roof: '#6a7077', rib: '#4c535a', vault: '#5f6063', rim: '#83878a', concrete: '#55565a', glass: '#c79a58', lit: '#d9b06c', station: '#a08a5e', frame: '#5b6268', hotel: '#5d6166', band: '#c79a58', deck: '#3b3e42', white: '#8d9195', tower: '#333d40' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Halls C, D, E and F of Terminal 2 at Paris-Charles de Gaulle, facing each other in pairs across two road loops, with the TGV station's rising glass roofs, the lens-shaped hotel that stands across it and the south control tower. Halls A, B and G, the satellites, the viaducts, car parks, boarding bridges and lightweight sheds stay with the map. The platforms under the station roofs are not modelled: the roofs close down to the ground. The control tower is set from the mapped outline and height, because the LiDAR survey predates or misses it. Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the raised roads of the lane details pass between the halls and in front of the hotel. Full 3D world: checked from afar, near and at street level."
};

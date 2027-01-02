// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// La Seine Musicale. Dimensions and their evidence: docs/3d-top-cities-la-seine-musicale.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is the esplanade in front of the big hall.
export const SPEC = { id: 'la-seine-musicale', name: "La Seine Musicale", kind: 'building', ready: true, origin: [2.2300262, 48.8258271], height: 43.4, padM: 215, frontageBearing: 125,
  terrainPad: { rings: FOOTPRINTS, refs: [[2.231186, 48.825019], [2.231022, 48.825126]], datum: 'median', featherM: 10 } };
export const PALETTES = {
  light: { white: '#e3e1da', deck: '#c9c5bb', grass: '#7f9a4f', path: '#b9b19c', tree: '#5d7a3a', glass: '#5d7f92', sky: '#7fa3c4', gold: '#857648', timber: '#c4a358', steel: '#c9cfd1', roof: '#8f9496', rail: '#8a7a66', cell: '#305952', screen: '#23303c' },
  dark: { white: '#62656a', deck: '#4e4f50', grass: '#2f3d26', path: '#4a473f', tree: '#26331f', glass: '#c79a58', sky: '#5a5648', gold: '#d3a24e', timber: '#8a6a34', steel: '#5a6166', roof: '#3c4043', rail: '#3d3832', cell: '#17302d', screen: '#8fb0c8' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 2017 music centre on the point of the Île Seguin: a white podium shaped like a ship with a garden mound on its roof, the glass and timber egg of the auditorium and the travelling sail of solar cells beside it. The sail moves with the sun; it stands here where the aerial survey caught it, on the south side. The timber lattice of the egg is a diamond grid with level rings, simpler than the real pattern of hexagons and triangles. Quays, footbridges, the pools round the egg and the furniture of the terraces stay with the map or are left out. The programme shown on the giant screen is left out. Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly."
};

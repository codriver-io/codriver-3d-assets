// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Charleroi belfry and town hall. Dimensions and their evidence: docs/3d-top-cities-beffroi-de-charleroi.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'beffroi-de-charleroi', name: 'Charleroi Belfry and Town Hall', kind: 'building', ready: true, origin: [4.44363, 50.41249], height: 70, padM: 95, frontageBearing: 123, terrainPad: { rings: FOOTPRINTS, datum: 'median', featherM: 15 },
  belfry: { x: .2, z: -.3, turn: 4.6, side: 7.42 }, floor: 6.6, cornice: 16.2, parapet: 17.8,
};
export const PALETTES = {
  light: { stone: '#cdbfa8', trim: '#dbd0bc', grey: '#a8a69f', brick: '#6f5a4b', slate: '#4b4b4e', seam: '#66594f', bronze: '#6d5836', copper: '#6f9c86', metal: '#44352d', glass: '#46525a', void: '#2f2f33', dial: '#f2efe6', sky: '#8fa3ad' },
  dark: { stone: '#7f7460', trim: '#968a72', grey: '#63625d', brick: '#4e4037', slate: '#2a2d33', seam: '#393431', bronze: '#5a4a30', copper: '#456355', metal: '#2b2422', glass: '#c79a58', void: '#33291f', dial: '#f6e7bd', sky: '#3f4d57' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at Place Charles II; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open LiDAR elevation models 2021-2022 and orthophotos of the Service public de Wallonie',
  note: "The Charleroi belfry of 1936, a brown brick shaft with slit windows, white square clocks, round balconies and tapering stone octagons under a dark pyramid, together with the town hall it belongs to: seven tall windows between columns on Place Charles II, a steep slate mansard with bronze eyes and campanile, and long wings that narrow to the foot of the tower. The ground falls by about a metre round the building. Courtyard walls and the roofs between the wings are laid out from one photograph taken from the belfry and the elevation model. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

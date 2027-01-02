// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Ronquières inclined plane, tower and canal bridge. Dimensions and their evidence: docs/3d-top-cities-plan-incline-de-ronquieres.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'plan-incline-de-ronquieres', name: 'Ronquières Inclined Plane', kind: 'building', ready: true, origin: [4.21999, 50.59095], height: 157.5, padM: 345, frontageBearing: 188,
  turn: 8.8, deck: 25.9, water: 25, tower: 148, incline: { top: 18.6, slope: 0.05, from: -16, to: -368 },
  // The canal arrives on its bridge 25 m above the valley floor: the pad holds the floor level under tower, bridge and slope.
  terrainPad: { rings: FOOTPRINTS, refs: [[4.2207, 50.59095], [4.21914, 50.59095]], datum: 'median', featherM: 12 },
};
export const PALETTES = {
  light: { concrete: '#b5a88d', wall: '#cbc3b0', water: '#5f7780', teal: '#4d938c', roof: '#8c867a', glass: '#4a5a62', rail: '#5a5148', bed: '#a39c8f', tank: '#8a7468', steel: '#8b9296' },
  dark: { concrete: '#6b6353', wall: '#6d685e', water: '#26343c', teal: '#2c5450', roof: '#47443e', glass: '#c79a58', rail: '#2f2b27', bed: '#4b4842', tank: '#4a403a', steel: '#4a5054' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 on the valley road beside the tower; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling. Full 3D world levels the valley floor under the model through terrainPad.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open LiDAR elevation models 2021-2022 and orthophotos of the Service public de Wallonie',
  note: "The 148 m concrete tower of the Ronquières boat lift with its lights under the roof and lattice mast, the two turquoise gate galleries cantilevered on raking legs, the canal arriving on a bridge of 70 round columns, and the railed double slope with a water tank waiting at the top. The lower lock basins, the counterweights, the cable drums and the museum buildings are left out. The canal south of the bridge stays with the base map. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport international Jean-Lesage. Dimensions and their evidence: docs/3d-top-cities-aeroport-quebec-jean-lesage.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  "id": "aeroport-quebec-jean-lesage",
  "name": "Aéroport international Jean-Lesage",
  "kind": "building",
  "ready": true,
  "origin": [
    -71.38319,
    46.79228
  ],
  "height": 43,
  "padM": 265,
  "frontageBearing": 115,
  "nearM": 700,
  "rangeM": 2600,
  "terrainPad": { rings: [FOOTPRINTS[0]], datum: 'median', featherM: 8 }
};
export const PALETTES = {
  light: { white: '#dde0e2', roof: '#a5aaab', glass: '#57727f', screen: '#9fbcc0', base: '#b2b0a9', frame: '#cbd0d3', dark: '#3a4349', metal: '#8d9497', tower: '#c3c0b7' },
  dark: { white: '#777d85', roof: '#4a4f53', glass: '#b09a62', screen: '#8b9892', base: '#5c5b57', frame: '#676e74', dark: '#2a2f35', metal: '#42474b', tower: '#66645f' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Passenger terminal of Québec City Jean Lesage International Airport: a long glazed hall with a north-east pier and boarding bridges, the landside canopies, and the control tower beside the forecourt.",
};

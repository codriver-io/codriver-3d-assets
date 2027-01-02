// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Centre Vidéotron. Dimensions and their evidence: docs/3d-top-cities-centre-videotron.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  "id": "centre-videotron",
  "name": "Centre Vidéotron",
  "kind": "building",
  "ready": true,
  "origin": [
    -71.24814,
    46.82903
  ],
  "height": 40,
  "padM": 125,
  "frontageBearing": 145,
  "nearM": 700,
  "rangeM": 2600,
  "terrainPad": { rings: FOOTPRINTS, datum: 'median', featherM: 8 }
};
export const PALETTES = {
  light: { white: '#e8ebec', roof: '#d3d6d5', ledge: '#b4b6b0', base: '#3a4044', glass: '#3d535d', hall: '#8aa2ad', frame: '#c5cacc', stone: '#b9b7b0' },
  dark: { white: '#868d96', roof: '#767a7d', ledge: '#64665f', base: '#1c2024', glass: '#9c8a5c', hall: '#c3a468', frame: '#6b7278', stone: '#5f5e59' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Québec City's arena of 2015: a white drift-shaped drum cut by two irregular ribbons of windows, under a shallow white dome, with a rectangular glazed entrance hall on its south-east side.",
};

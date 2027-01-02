// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare Jean-Talon (Park Avenue station). Dimensions and their evidence: docs/3d-top-cities-gare-jean-talon-montreal.md
export const SPEC = {
  "id": "gare-jean-talon-montreal",
  "name": "Gare Jean-Talon (Park Avenue station)",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.62379,
    45.53053
  ],
  "height": 18.8,
  "padM": 50,
  "frontageBearing": 113
};
export const PALETTES = {
  light: { stone: '#c7bda8', trim: '#b3a993', roof: '#8d8d89', glass: '#38454c', bronze: '#45453d', lamp: '#e9dfc0' },
  dark: { stone: '#645f55', trim: '#56524a', roof: '#45474a', glass: '#b09a62', bronze: '#24251f', lamp: '#ffd995' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Canadian Pacific's former Park Avenue station of 1931, a limestone front with four fluted columns in antis between end pavilions, tall dark glazed bays and a set-back attic with three arched windows.",
};

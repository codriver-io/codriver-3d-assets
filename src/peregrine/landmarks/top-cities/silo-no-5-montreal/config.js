// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Silo no. 5. Dimensions and their evidence: docs/3d-top-cities-silo-no-5-montreal.md
export const SPEC = {
  "id": "silo-no-5-montreal",
  "name": "Silo no. 5",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.5505,
    45.49716
  ],
  "height": 70,
  "padM": 45,
  "frontageBearing": 275,
  // Full 3D world: the pier is one level in reality (LiDAR 12.9-14.7 m, water 7 m below). The ring is the pier under the
  // whole complex, quay gallery included; its level is the ground at the street end, where the main door is.
  "terrainPad": { "rings": [[[-73.55041, 45.499186], [-73.54991, 45.499186], [-73.549423, 45.499113], [-73.549372, 45.498028], [-73.549372, 45.497377], [-73.54968, 45.495406], [-73.550321, 45.495496], [-73.550897, 45.495577], [-73.550897, 45.496473], [-73.550782, 45.496645], [-73.550474, 45.496726], [-73.550436, 45.497431]]], "refs": [[-73.550883, 45.495968], [-73.550861, 45.496147]], "datum": "median", "featherM": 20 }
};
export const PALETTES = {
  light: { concrete: '#a8a297', sheet: '#c6c5bd', rust: '#7a5141', brown: '#64493d', steel: '#77736c', glass: '#3d464c', roof: '#7c7871', pale: '#b9b3a6' },
  dark: { concrete: '#5a5750', sheet: '#6d6d69', rust: '#52301f', brown: '#3c261e', steel: '#403e3a', glass: '#171c20', roof: '#3f3d3a', pale: '#656158' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Disused grain elevator complex of the port, on Pointe-du-Moulin beside the Lachine Canal: the steel elevator of 1906, its concrete annex of 1913–1914 to the south and the long concrete elevator of 1958 to the north, joined by raised conveyor galleries.",
};

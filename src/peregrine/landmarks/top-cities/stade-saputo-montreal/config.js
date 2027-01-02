// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Saputo. Dimensions and their evidence: docs/3d-top-cities-stade-saputo-montreal.md
export const SPEC = {
  "id": "stade-saputo-montreal",
  "name": "Stade Saputo",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.55245,
    45.5629
  ],
  "height": 52,
  "padM": 155,
  "frontageBearing": 180,
  // Full 3D world: levelled at the south entrance, which is the level of the pitch (y = 0). One ring round the whole
  // stadium: the mapped stands are an open C, and rings of their own would leave the pitch under the natural slope.
  "terrainPad": { "rings": [[[-73.553399, 45.563587], [-73.553387, 45.564076], [-73.552322, 45.564076], [-73.551552, 45.563841], [-73.551436, 45.563443], [-73.551424, 45.562538], [-73.551501, 45.562104], [-73.552707, 45.562086], [-73.553425, 45.56214], [-73.553656, 45.562448], [-73.553784, 45.563171], [-73.553759, 45.563515]]], "refs": [[-73.552301, 45.56213], [-73.552558, 45.56213]], "datum": "median", "featherM": 20 },
  "axisDeg": -11.6
};
export const PALETTES = {
  light: { roof: '#e8e9e6', soffit: '#9da1a3', steel: '#b9bfc2', concrete: '#b4b1a9', wall: '#dedcd5', glass: '#546874', seat: '#2f61a6', riser: '#27497c', bench: '#7b86a0', grass: '#4a7a38', grass2: '#568942', line: '#eef0e8', board: '#2b477a', screen: '#1b2026' },
  dark: { roof: '#777b80', soffit: '#41464b', steel: '#6e747a', concrete: '#565550', wall: '#6d6d6a', glass: '#b59560', seat: '#1d3660', riser: '#172a48', bench: '#474e5a', grass: '#27422a', grass2: '#2d4a2e', line: '#8c928a', board: '#17264a', screen: '#0d1014' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Montréal’s open-air soccer stadium of 2008, enlarged in 2012: a long blue stand wrapped round three sides of the pitch under a flat white roof with triangular trusses on exposed steel, a separate west stand under its sloped canopy, the white club building, and tall floodlight masts.",
};

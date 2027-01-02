// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Chambéry - Challes-les-Eaux. Dimensions and their evidence: docs/3d-top-cities-gare-de-chambery.md
// One ring round the building and its platforms, or the ground climbs through the outer platform.
// Its level is the square along the front (south-west side); the tracks are behind.
export const SPEC = { id: 'gare-de-chambery', name: 'Gare de Chambéry – Challes-les-Eaux', kind: 'building', ready: true, origin: [5.9192, 45.5712], height: 16.4, padM: 190, frontageBearing: 241, nearM: 700,
  terrainPad: { rings: [[[5.918978,45.571869],[5.919074,45.57262],[5.91936,45.572694],[5.919912,45.571949],[5.920439,45.571141],[5.92067,45.570315],[5.920365,45.570195],[5.920216,45.570144],[5.920055,45.570347],[5.919026,45.571727]]], refs: [[5.919765, 45.570585], [5.919585, 45.57082], [5.919457, 45.571001]], datum: 'median', featherM: 20 } };
export const PALETTES = {
  light: { frit: '#949ca0', bar: '#343c41', glass: '#45525a', clear: '#7d8a90', mull: '#e6e8e6', roof: '#c3c6c3', wood: '#a8703f', concrete: '#b9b4a8', tile: '#dcd8cc', red: '#b9472c', light: '#96623a', platform: '#a5a19a', steel: '#cfd3d2', edge: '#8d9496' },
  dark: { frit: '#6d7376', bar: '#2c3033', glass: '#94733f', clear: '#d3a761', mull: '#8d908f', roof: '#5a5c5b', wood: '#7a4f2c', concrete: '#6b6860', tile: '#7b786f', red: '#6d2c1e', light: '#5e3d24', platform: '#4d4b47', steel: '#777b7b', edge: '#54595b' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The station as rebuilt in 2017-2019: a glass bar 75 m long whose upper front is fritted glass behind thin white mullions, then a taller glass hall under a wide roof lined with timber. The footbridge over the tracks runs through the hall and ends above the square in two steel arches on a concrete portal. The model includes the footbridge with its two stairs and the three curved platform roofs with their red steel. The remaining white tiled offices north of the glass bar are simplified and partly guessed: no photograph shows them well. The bus station beside them is left to the base map. The sign, the logo and the other lettering are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

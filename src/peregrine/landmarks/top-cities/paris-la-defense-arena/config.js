// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Paris La Défense Arena. Dimensions and their evidence: docs/3d-top-cities-paris-la-defense-arena.md
export const SPEC = { id: 'paris-la-defense-arena', name: "Paris La Défense Arena", kind: 'building', ready: true, origin: [2.229554, 48.89565], height: 45.3, padM: 135, frontageBearing: 206 };
export const PALETTES = {
  light: { roof: '#dfe3e3', white: '#e4e8e9', fin: '#cfd6d9', glass: '#8fb0bd', shade: '#4f6772', panel: '#b9bcba', base: '#80868a', bar: '#dfe3e4', screen: '#1c2126', vent: '#a9adae' },
  dark: { roof: '#6b7176', white: '#737b81', fin: '#5f686f', glass: '#c79a58', shade: '#2b3840', panel: '#4b5054', base: '#3b4145', bar: '#565e63', screen: '#8fa6b8', vent: '#494e52' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The covered arena of 2017 beside the Grande Arche: a soft white membrane roof with a rounded brow over two staggered tiers of aluminium and glass scales, two giant screens round the forecourt entrance and an office wedge with courts along the north side. The sponsor's name on the portal is left out (the arena has been called Plenitude Arena since 2025). The scales follow the real rhythm of roughly 570 in staggered tiers, but not their individual lengths. The office front on the north side is simplified to glazed storeys: no free photograph shows it closely. Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly."
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Bollaert-Delelis. Dimensions and their evidence: docs/3d-top-cities-stade-bollaert-delelis.md
export const SPEC = { id: 'stade-bollaert-delelis', name: 'Stade Bollaert-Delelis', kind: 'building', ready: true, origin: [2.815, 50.43278], height: 73, padM: 70, frontageBearing: 172 };
export const PALETTES = {
  light: { roof: '#e6e8e9', edge: '#f4f4f2', panel: '#cfd6da', soffit: '#8e959b', truss: '#f2f3f3', concrete: '#a8a7a2', seat: '#7f868e', aisle: '#e2bd2d', band: '#a83036', grass: '#5e8a4a', grass2: '#699655', glass: '#46535f' },
  dark: { roof: '#686d74', edge: '#83878c', panel: '#5d666f', soffit: '#3b4047', truss: '#8d9196', concrete: '#52524f', seat: '#3f444b', aisle: '#7d6a22', band: '#5e2327', grass: '#36532f', grass2: '#3e5e36', glass: '#c79a58' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Stade Bollaert-Delelis in Lens: four separate stands under pale sloping roofs, hung from four great white lattice trusses that cross at tall corner masts. The roofs, trusses and masts were read from the IGN LiDAR surface; the stands' insides and outer walls follow photographs and the club's display model. Club names, crests, advertising boards and the giant screens are left out, the seats are plain grey rows with yellow aisles, and the pitch is drawn at street level, though the real one lies a little lower. The stands' outer walls are simplified: no open photograph shows the north and east sides close up. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

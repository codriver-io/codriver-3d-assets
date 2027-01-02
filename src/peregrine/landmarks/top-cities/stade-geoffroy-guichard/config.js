// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Geoffroy-Guichard, Saint-Étienne. Dimensions and their evidence: docs/3d-top-cities-stade-geoffroy-guichard.md
export const SPEC = { id: 'stade-geoffroy-guichard', name: 'Stade Geoffroy-Guichard', kind: 'building', ready: true, origin: [4.39034, 45.46086], height: 39.8, padM: 150, frontageBearing: 282.5, nearM: 800 };
export const PALETTES = {
  light: { roof: '#e3e6e6', clad: '#9da3a8', soffit: '#4c5552', green: '#2f7a55', lime: '#58a845', seat: '#2f7d56', white: '#dcdfdc', concrete: '#b4aea2', steel: '#c4c8ca', dark: '#3a4043', glass: '#5b737c', solar: '#2c3644', pitch: '#5f8a4d' },
  dark: { roof: '#6f7880', clad: '#4d545b', soffit: '#252c2a', green: '#2c6047', lime: '#3d7032', seat: '#1f4d38', white: '#868c8c', concrete: '#5a5854', steel: '#757c82', dark: '#1e2325', glass: '#c19a62', solar: '#171d27', pitch: '#35562f' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The football ground of Saint-Étienne, opened in 1931 and rebuilt for Euro 2016 with one white roof on four sloping planes round the rectangular pitch. The model shows the grey clad fronts cut by tall deep bays with balconies, the solar panels on the west roof, and the older east stand with its four concrete cylinders and steel cable masts. The west bays are drawn with upright sides: the real piers lean a little. The bays on the north and south fronts repeat the west ones, their number is estimated. Seats are one green with a few white blocks. Lettering, club signs, floodlights, screens and roof trusses are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

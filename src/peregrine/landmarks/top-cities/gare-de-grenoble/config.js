// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Grenoble. Dimensions and their evidence: docs/3d-top-cities-gare-de-grenoble.md
export const SPEC = { id: 'gare-de-grenoble', name: 'Gare de Grenoble', kind: 'building', ready: true, origin: [5.7147, 45.1912], height: 14.6, padM: 170, frontageBearing: 72.4, nearM: 700 };
export const PALETTES = {
  light: { concrete: '#c4c1b8', joint: '#a39c8f', glass: '#5a4a35', fin: '#dfe1df', white: '#e9eae7', roof: '#b5b2aa', solar: '#2c3644', steel: '#8b9296', dark: '#33373a', bronze: '#6b5a3c', platform: '#9b9c9a' },
  dark: { concrete: '#77736a', joint: '#615d56', glass: '#c18f48', fin: '#8d918f', white: '#8f918f', roof: '#55544f', solar: '#171d27', steel: '#565c60', dark: '#1c1f21', bronze: '#a98c55', platform: '#4f4d49' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The station rebuilt for the 1968 Winter Olympics: a glass box 153 m long behind thin upright fins, closed at the south end by a concrete wall that keeps the marks of its boards and carries a large bronze clock. The model includes the white canopy on the square and the three nearest platform roofs. Calder's steel sculpture on the square is left out: it is a protected work of art. The glass bays of the track side repeat the front, they were not seen on a photograph. Shop signs and lettering are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

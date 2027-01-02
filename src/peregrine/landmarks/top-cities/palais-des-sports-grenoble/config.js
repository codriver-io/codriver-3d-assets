// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais des sports Pierre-Mendès-France, Grenoble. Dimensions and their evidence: docs/3d-top-cities-palais-des-sports-grenoble.md
export const SPEC = { id: 'palais-des-sports-grenoble', name: 'Palais des sports de Grenoble', kind: 'building', ready: true, origin: [5.740723, 45.185586], height: 26.9, padM: 78, frontageBearing: 60, nearM: 800 };
export const PALETTES = {
  light: { shell: '#96948e', edge: '#e8e6df', soffit: '#8f8b84', clad: '#4d3a32', fin: '#dcdedd', glass: '#55686f', concrete: '#d2cec4', dark: '#3a3432' },
  dark: { shell: '#4c4c4a', edge: '#8f8e8a', soffit: '#33312f', clad: '#2b221e', fin: '#7f8483', glass: '#c69a58', concrete: '#6b6963', dark: '#1c1918' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The ice stadium of the 1968 Winter Olympics: two thin concrete barrel vaults of unequal height that cross, stand on four points and reach far out over leaning brown walls with white fins. The model shows both shells with their measured curves, the strip of glass between them, the four feet and the walls. The shells are smooth: the marks of the formwork and the roof lights are left out. The shape of the feet below 5 m is estimated. Banners and signs are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

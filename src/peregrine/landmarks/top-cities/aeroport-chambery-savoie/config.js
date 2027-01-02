// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Chambéry Savoie Mont Blanc: passenger terminal and control tower. Evidence: docs/3d-top-cities-aeroport-chambery-savoie.md
export const SPEC = { id: 'aeroport-chambery-savoie', name: 'Aéroport Chambéry Savoie Mont Blanc', kind: 'building', ready: true, origin: [5.883854, 45.638281], height: 22, padM: 170, frontageBearing: 0, nearM: 700 };
export const PALETTES = {
  light: { roof: '#ced4d5', white: '#e7e8e4', metal: '#9ba4a8', rib: '#dde2e2', glass: '#566872', cab: '#262c31', concrete: '#b7b5ad', trim: '#7c868b', light: '#b9bfc0' },
  dark: { roof: '#5d6364', white: '#8b8c88', metal: '#50575b', rib: '#767d80', glass: '#b98f4e', cab: '#4a5a52', concrete: '#66645f', trim: '#454c50', light: '#8a7a5c' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The passenger terminal and control tower of the airport between Chambéry and the lake of Le Bourget. The check-in hall lies under one long sloping roof with slanted ends; beside the apron, the departure wing turns its glass front over into the roof between proud steel ribs and starts with a round glazed head. The white tower with its dark cab stands 40 m further south on the control building. The road side of the terminal and the back of the control building were not seen on a photograph: their windows are a plain guess. The heights of the slim masts are estimated. Signs, logos and the regional emblem are left out. The small glazed room that a photograph shows on the control building does not appear in the height survey and is left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

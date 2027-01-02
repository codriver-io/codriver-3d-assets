// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Les trois tours de l'Île Verte, Grenoble. Dimensions and their evidence: docs/3d-top-cities-tours-ile-verte-grenoble.md
export const SPEC = { id: 'tours-ile-verte-grenoble', name: 'Tours de l’Île Verte', kind: 'building', ready: true, origin: [5.73762, 45.19262], height: 98.6, padM: 215, frontageBearing: 90, nearM: 900, rangeM: 4200 };
export const PALETTES = {
  light: { concrete: '#dddbd2', shade: '#b9b6ab', glass: '#4a555c', red: '#9c5a48', roof: '#8f8d88', white: '#eceae4' },
  dark: { concrete: '#7f807d', shade: '#5a5a57', glass: '#97794a', red: '#5a3a30', roof: '#454543', white: '#92938f' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The three residential towers Vercors, Mont-Blanc and Belledonne, built from 1963 to 1967 and at 98 m the tallest inhabited towers of Europe when they opened. Each is a stepped lens in plan, covered by stacks of two-storey concrete boxes that shift by half a step from bay to bay. The three towers are drawn alike; the ground floor halls were not seen on a photograph and are plain. Balcony rails and blinds are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Basilique Sainte-Thérèse, Lisieux. Dimensions and their evidence: docs/3d-top-cities-basilique-sainte-therese-lisieux.md
export const SPEC = { id: 'basilique-sainte-therese-lisieux', name: "Basilique Sainte-Thérèse de Lisieux", kind: 'building', ready: true, origin: [0.2364, 49.1396], height: 92, padM: 90, frontageBearing: 255.3,
  // The forecourt is y = 0; the church stands on ground 5.5 m higher.
  terrainPad: {"rings":[[[0.235486,49.139964],[0.235858,49.140028],[0.236276,49.138986],[0.235904,49.138922]]],"refs":[[0.235688,49.139813],[0.235758,49.13964],[0.235898,49.139292],[0.235967,49.139118],[0.235816,49.139742],[0.236025,49.139221]],"datum":"median","featherM":4,"terraces":[{"ring":[[0.236041,49.139818],[0.237356,49.140044],[0.237614,49.139401],[0.236299,49.139175]],"offsetM":5.5,"featherM":6}]} };
export const PALETTES = {
  light: { stone: '#cfc4aa', trim: '#ded5bf', weather: '#8b8476', slate: '#66717a', copper: '#9fbab1', glass: '#45545c', recess: '#5a5548', door: '#6b4438', steps: '#b7b1a2' },
  dark: { stone: '#5e594d', trim: '#6b665a', weather: '#46433c', slate: '#373e44', copper: '#5d716b', glass: '#c79a58', recess: '#8a6b3f', door: '#5a3c30', steps: '#4b4943' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The pilgrimage basilica on the hill above Lisieux, begun in 1929 and consecrated in 1954: a pale stone Latin cross with a great arched porch between two octagonal towers, a stone dome on an arcaded drum, slate roofs, a glazed copper apse and two cloister galleries ending in small domed pavilions. The figures, reliefs, inscriptions and mosaics are suggested as simple raised shapes, not copied. The separate bell tower of 1975, 95 m to the south-west, stays with the map. The published height of the dome is 97 m; the laser model reaches 90.7 m above the forecourt and may miss the thin cross, so the measured figure is used. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

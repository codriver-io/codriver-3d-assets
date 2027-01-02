// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Cathédrale Notre-Dame-de-la-Treille. Dimensions and their evidence: docs/3d-top-cities-notre-dame-de-la-treille.md
export const SPEC = { id: 'notre-dame-de-la-treille', name: "Cathédrale Notre-Dame-de-la-Treille", kind: 'building', ready: true, origin: [3.062361, 50.639972], height: 38.2, padM: 45, frontageBearing: 235 };
export const PALETTES = {
  light: { stone: '#adaaa2', trim: '#c4c1b9', front: '#a3a5a3', marble: '#f0ece4', steel: '#7f8687', rose: '#4a5f63', dark: '#2c2f31', glass: '#4a5055', door: '#5d4636', slate: '#54545b', lead: '#8f8f8b', step: '#8b8b88' },
  dark: { stone: '#524e46', trim: '#5e594f', front: '#4d5052', marble: '#b98f57', steel: '#3b4042', rose: '#8a6d4a', dark: '#1d1f21', glass: '#c79a58', door: '#33281f', slate: '#2e2c34', lead: '#444543', step: '#3f4040' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lille's cathedral, begun in 1854 and closed in 1999 by a contemporary front: a grey stone screen round a thirty-metre ogive of translucent marble slabs in a steel arch, with a painted glass rose, before a neo-Gothic nave, transept and crown of chapels under steep slate roofs. Tracery, balustrades and pinnacles are reduced to their main members. Both transept fronts are unfinished in reality and are drawn as plain masses; the south flank of the choir is hidden by trees in every photograph found and follows the aerial survey. The old brick bell tower beside the cathedral stays with the map. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Arras town hall and belfry. Dimensions and their evidence: docs/3d-top-cities-beffroi-arras.md
export const SPEC = { id: 'beffroi-arras', name: "Beffroi et hôtel de ville d'Arras", kind: 'building', ready: true, origin: [2.777009, 50.291121], height: 77, padM: 55, frontageBearing: 127 };
export const PALETTES = {
  light: { stone: '#c6bda8', trim: '#ddd5c0', carved: '#a89e89', slate: '#4b535c', glass: '#46525c', door: '#3f3a33', dial: '#e8e0c4', gold: '#d4a83a' },
  dark: { stone: '#605c52', trim: '#726c5f', carved: '#4b473f', slate: '#343a43', glass: '#c79a58', door: '#8a6a3e', dial: '#d9c78c', gold: '#8a7030' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The town hall of Arras on the place des Héros and its belfry: a Gothic hall on seven arcades with eight windows, roundels and a steep dormered slate roof, Renaissance wings, and a 77 m stone belfry ending in an open crown and a golden lion. Rebuilt after 1918. Carved ornament is suggested as plain bosses and mouldings; flamboyant tracery of the windows, parapet and belfry is simplified to single mullions and posts. The courtyard fronts are plain Renaissance bays. The lion is a few blocks. Interiors and the arcade vaults are not modelled. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

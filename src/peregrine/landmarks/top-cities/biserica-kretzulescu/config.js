// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Kretzulescu Church. Dimensions and their evidence: docs/3d-top-cities-biserica-kretzulescu.md
export const SPEC = { id: 'biserica-kretzulescu', name: "Kretzulescu Church", kind: 'building', ready: true, origin: [26.0963, 44.4384], height: 37.5, padM: 45, frontageBearing: 259 };
export const PALETTES = {
  light: { brick: '#b06a4a', panel: '#c08560', stone: '#cfc4ae', tile: '#7d4b3b', ridge: '#64392d', wood: '#43302a', glass: '#3f474d', door: '#6e4a30', gold: '#d2a640' },
  dark: { brick: '#573a2e', panel: '#614536', stone: '#676257', tile: '#4a342c', ridge: '#3b2922', wood: '#2c211c', glass: '#c79a58', door: '#5b4029', gold: '#8c7233' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright",
  "note": "The Kretzulescu church of 1722 on Calea Victoriei: a red brick church with a three-sided porch on stone columns, blind arcades under wide tiled eaves, and two tall brick towers under ribbed domes. There is no open height survey here: the plan is the mapped outline, and every height is estimated from photographs scaled on that outline, so the towers may be a metre or two off. The carved window frames, the painted porch and the lattice windows are suggested or left out. The garden, the bust and the crosses in it stay with the map. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Terminal 1. Dimensions and their evidence: docs/3d-top-cities-cdg-terminal-1.md
export const SPEC = { id: 'cdg-terminal-1', name: "Paris Charles de Gaulle Airport, Terminal 1", kind: 'building', ready: true, origin: [2.541837, 49.0144031], height: 40.6, padM: 120, frontageBearing: 180 };
export const PALETTES = {
  light: { concrete: '#b3a99b', course: '#a3998b', groove: '#6d665d', deck: '#8f8e8a', patio: '#c0b7a6', parking: '#7c7874', kerb: '#947263', core: '#4a4b4b', slab: '#aaa296', glass: '#56646b', plant: '#8c887f', white: '#e2e1dc', tile: '#8a6a5c', green: '#76875a' },
  dark: { concrete: '#605c58', course: '#565350', groove: '#34322f', deck: '#43444a', patio: '#666159', parking: '#3f3f43', kerb: '#5b3b33', core: '#8a6a3e', slab: '#6b665e', glass: '#c79a58', plant: '#4d4d50', white: '#c9c6bb', tile: '#54342c', green: '#3f4a36' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Terminal 1 of Paris-Charles de Gaulle (1974): a drum of raw concrete on forked pillars over its ramps, with sunken patios in the roof ring, a car deck and an open well at the centre. The viaducts, the underground ways to the satellites, the seven satellites and the new junction building are the map's. The lift tubes across the well, the vehicles and all airline signs are left out; the terminal keeps its own name on the south side. Forks, ramp levels and course heights are set from photographs. Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the ring road and the seven tunnels of the satellites meet the drum. Full 3D world: checked from afar, near and at street level."
};

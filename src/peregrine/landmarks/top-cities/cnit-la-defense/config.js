// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// CNIT. Dimensions and their evidence: docs/3d-top-cities-cnit-la-defense.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is the parvis at both ends of the front.
export const SPEC = { id: 'cnit-la-defense', name: "CNIT", kind: 'building', ready: true, origin: [2.2395206, 48.8927614], height: 39, padM: 135, frontageBearing: 206,
  terrainPad: { rings: FOOTPRINTS, refs: [[2.238578, 48.892366], [2.239616, 48.892025]], datum: 'median', featherM: 30 } };
export const PALETTES = {
  light: { shell: '#dddcd6', rim: '#c4c3bd', soffit: '#a5a7a7', glass: '#465a65', glass2: '#566c77', hall: '#39464e', frame: '#9aa3a6', apron: '#5c6a72', concrete: '#b3b0a8' },
  dark: { shell: '#7b8088', rim: '#666b73', soffit: '#474c53', glass: '#8a7045', glass2: '#c79a58', hall: '#d3a862', frame: '#2f363d', apron: '#333c44', concrete: '#5d6066' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The CNIT of 1958 at La Défense: a white concrete shell in three fluted sectors standing on three points, the widest vault of its kind, over glazed fronts, with two curved glass aprons on the sides away from the square. The shell carries nine flutes per half sector; the real corrugation divides further towards the feet. Shop signs, banners, the terrace stairs down to the lower level and the interior building are left out. The feet stop at the level of the square, because on the north side the real ones go down past the deck. Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the shell stands clear of the esplanade and its neighbours. Full 3D world: checked from afar, near and at street level."
};

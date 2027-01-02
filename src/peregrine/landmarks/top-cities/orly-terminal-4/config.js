// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Orly 4. Dimensions and their evidence: docs/3d-top-cities-orly-terminal-4.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is both ends of the town front; its middle stands on a false hump in the open terrain (survey: flat, 86.5 m).
export const SPEC = { id: 'orly-terminal-4', name: "Paris-Orly Airport, Orly 4 (former South Terminal)", kind: 'building', ready: true, origin: [2.3686382, 48.7280958], height: 52.6, padM: 420, frontageBearing: 344,
  terrainPad: { rings: FOOTPRINTS, refs: [[2.366964, 48.728536], [2.370163, 48.72885]], datum: 'median', featherM: 30 } };
export const PALETTES = {
  light: { frame: '#d3d5d3', teal: '#1f5a66', window: '#8fa3aa', hall: '#3d484d', yellow: '#d6b64c', concrete: '#b9b7b0', roof: '#b9bbb8', terrace: '#c2beb4', canopy: '#c6c6c0', rib: '#b3b3ad', metal: '#aab1b5', skylight: '#7f9aa6', white: '#e4e5e2' },
  dark: { frame: '#5c6268', teal: '#1b3138', window: '#c79a58', hall: '#d3a862', yellow: '#8f7430', concrete: '#5b5d60', roof: '#4d5156', terrace: '#4b4c4d', canopy: '#54575a', rib: '#494c4f', metal: '#4c5359', skylight: '#8d7a55', white: '#7a7f84' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Orly 4, the former South Terminal of 1961: a 206 m office slab in teal and white curtain walling over a pale canopy, terraces and gate halls on the runway side, and the 1966 control tower with its splayed legs and radome. The hall linking to Orly 3, the airport railway viaduct, footbridges, light masts and boarding bridges stay with the map. Company names and the old roof lettering are left out. Interior courts and roof plant are reduced to blocks. Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the N7 runs under the terminal with lane details on. Full 3D world: checked from afar, near and at street level."
};

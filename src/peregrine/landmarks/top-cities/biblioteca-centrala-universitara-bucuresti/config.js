// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Central University Library. Dimensions and their evidence: docs/3d-top-cities-biblioteca-centrala-universitara-bucuresti.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'biblioteca-centrala-universitara-bucuresti', name: "Central University Library", kind: 'building', ready: true, origin: [26.0968, 44.4394], height: 32.2, padM: 75,
  // The front stands on its street: a round pad sank it 2.2 m and left the rear in the ground.
  terrainPad: { rings: [FOOTPRINTS[0], [[26.097001,44.439898],[26.097029,44.439844],[26.097254,44.439505],[26.097282,44.43948],[26.097334,44.439464],[26.097387,44.439448],[26.09782,44.439392],[26.097992,44.439371],[26.098104,44.439387],[26.098157,44.439403],[26.09829,44.439476],[26.098312,44.439514],[26.098195,44.43995],[26.098173,44.439988],[26.098145,44.440029],[26.098036,44.440185],[26.097909,44.440232],[26.097855,44.440248],[26.097802,44.440232],[26.097106,44.440003],[26.097068,44.43999],[26.097033,44.439968],[26.097011,44.439929]]], refs: [[26.097082,44.439882],[26.097222,44.439712]], datum: 'median', featherM: 12 },
  frontageBearing: 245 };
export const PALETTES = {
  light: { stone: '#c9bca3', trim: '#ebe3d1', base: '#ab9d8e', slate: '#45464a', metal: '#2f3233', frame: '#8c5336', glass: '#59646b', door: '#6b432c', dial: '#e9ecec' },
  dark: { stone: '#625c51', trim: '#726b5e', base: '#4a443d', slate: '#25272b', metal: '#17191b', frame: '#8a5a38', glass: '#c79a58', door: '#7a5230', dial: '#d9cfae' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright",
  "note": "The former Royal Foundation of Carol I, now the Central University Library: a pale stone palace of 1893-1914 on Calea Victoriei, with a four-column portico and clock pediment between two concave wings, round corner towers and steep dark roofs with oval dormers. There is no open height survey here: the plan is the mapped outline and the heights are estimated from photographs scaled on it. The rear blocks and the modern extension are plain, because no open photograph shows them well. Carved ornament is suggested, the lettering is left out, and the king's statue in the square stays with the map. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

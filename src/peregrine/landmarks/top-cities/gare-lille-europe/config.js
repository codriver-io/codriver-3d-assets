// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Lille-Europe. Dimensions and their evidence: docs/3d-top-cities-gare-lille-europe.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is the street at the doors of the north hall and at the annex.
export const SPEC = { id: 'gare-lille-europe', name: "Gare de Lille-Europe", kind: 'building', ready: true, origin: [3.0755, 50.6394], height: 13.2, padM: 175, frontageBearing: 59,
  terrainPad: { rings: FOOTPRINTS, refs: [[3.075486, 50.639786], [3.076562, 50.639481]], datum: 'median', featherM: 30 } };
export const PALETTES = {
  light: { roof: '#9ca4a7', seam: '#6f777b', edge: '#5b6367', soffit: '#8b9194', glass: '#55747d', mullion: '#c9d0d2', steel: '#7f9a99', concrete: '#b2afa7', door: '#3a4448' },
  dark: { roof: '#4c5254', seam: '#393f42', edge: '#2f3437', soffit: '#33383b', glass: '#c79a58', mullion: '#5a6163', steel: '#4a5b5b', concrete: '#4b4a46', door: '#e2bd7c' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lille-Europe, the 1994 high-speed station: two long glass halls under overhanging wave-shaped metal roofs on tubular struts, with a flat glass annex on the road side. Tracks, platforms, the road viaduct and the white-arched bridges, and Tour de Lille and Tour Lilleurope (separate) are left out; the roof is notched where Tour de Lille's core comes down. Station name and company signs are left out. Door positions are approximate. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

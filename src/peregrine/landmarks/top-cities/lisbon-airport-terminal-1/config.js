// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Lisbon Airport Terminal 1. Dimensions and their evidence: docs/3d-top-cities-lisbon-airport-terminal-1.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'lisbon-airport-terminal-1', name: "Lisbon Airport Terminal 1", kind: 'building', ready: true, origin: [-9.1286,38.769], height: 29.6, padM: 970, frontageBearing: 122.9, terrainPad: { rings: FOOTPRINTS, refs: [[-9.128305, 38.768958], [-9.12843, 38.768806]], datum: 'median', featherM: 25 }, rotunda: [-2.5, -51.5], radius: 18.6 };
export const PALETTES = {
  light: { stone: '#cdc2ac', clad: '#c3c8ca', glass: '#4f8283', mullion: '#8fbdb2', window: '#4d5b63', frame: '#dcdedd', roof: '#c9c1b2', slate: '#77797a', plant: '#a2a4a3', soffit: '#b3b5b4', red: '#a02f2b', dark: '#33383b' },
  dark: { stone: '#77705f', clad: '#676b6d', glass: '#c79a58', mullion: '#5f756f', window: '#b98e50', frame: '#87898a', roof: '#4d4a44', slate: '#36383a', plant: '#4b4d4d', soffit: '#6b6250', red: '#6e2f2b', dark: '#1f2224' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; setting-out checked on the 2018 orthophotos of the Direção-Geral do Território',
  note: "Lisbon airport Terminal 1: the round arrivals hall in green glass between two blank limestone walls, metal-clad service towers around its rim, the crossed bridges on its roof, the low white canopy and the red metro entrance in front, the departures roof on branching white columns, and the kilometre of low halls and piers towards the runway. No open elevation data covers Lisbon, so all heights are estimates. The operator's name, lettering, clocks and signs are left out, and so are the raised departures road, the covered walkway to the car park, aircraft and loading bridges. The new south pier is under construction and is not modelled. Window rhythm away from the forecourt is schematic. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

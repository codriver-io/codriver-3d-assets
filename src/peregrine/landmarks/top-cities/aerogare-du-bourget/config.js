// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Le Bourget historic terminal. Dimensions and their evidence: docs/3d-top-cities-aerogare-du-bourget.md
import { FOOTPRINTS } from './footprint.js';

// Full 3D world: y = 0 is the forecourt at the middle doors.
export const SPEC = { id: 'aerogare-du-bourget', name: "Le Bourget historic terminal (1937)", kind: 'building', ready: true, origin: [2.4359392, 48.9484432], height: 20.2, padM: 125, frontageBearing: 120,
  terrainPad: { rings: FOOTPRINTS, refs: [[2.43572, 48.947707], [2.435597, 48.947581]], datum: 'median', featherM: 20 } };
export const PALETTES = {
  light: { stucco: '#c3b5a2', stone: '#cfc3ab', statue: '#b3a68e', concrete: '#a9a49b', glass: '#a9b4b2', frame: '#dcd9cf', dark: '#414b50', roof: '#e2e2dd', terrace: '#8d8c88', skylight: '#b9c7c9', olive: '#8d8a3f', gold: '#c5b255', rail: '#c3c6c6' },
  dark: { stucco: '#56514b', stone: '#605b52', statue: '#4a463e', concrete: '#494846', glass: '#c79a58', frame: '#4f4b43', dark: '#b98d50', roof: '#5e6265', terrace: '#3d3f41', skylight: '#d0a666', olive: '#45441f', gold: '#6c6230', rail: '#5c6062' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 1937 terminal of Le Bourget airport, now the Musée de l'Air et de l'Espace: a 233 m bar with louvred glazing between concrete claustra, a bowed centre with a stone pylon of stacked figures, terraces and a small faceted control cab on the apron side, with the museum halls behind it as plain sheds. The map draws the south-west half of the terminal and the two museum halls beyond it as one building, so the halls are part of this model: their heights are measured, their windows and roof lights are simplified. The museum's aircraft and the lettering on the façade are left out. The three figures on the pylon are suggested as faceted relief, not copied. Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

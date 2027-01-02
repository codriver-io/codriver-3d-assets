// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Princes' Gates. Dimensions and their evidence: docs/3d-top-cities-princes-gates.md
export const SPEC = {
  id: 'princes-gates', name: "Princes' Gates", kind: 'building', ready: true, origin: [-79.40944, 43.63472], height: 25.5, padM: 58, frontageBearing: 70,
  centre: [-4.98, -6.04], turn: 70, half: 3.45, spring: 9, capital: 12.5, cornice: 15.2, attic: 17.9, statue: 19.9, colonnade: [11.3, 2.8, 9], beam: [7.85, 10.6],
};
export const PALETTES = {
  light: { stone: '#d0be9c', trim: '#e0d4bb', carved: '#bfb097', statue: '#efece4', vault: '#a99b83', lead: '#878b8c', void: '#5d5548', water: '#a7c0c4', red: '#c8232c', pole: '#dcdcd8' },
  dark: { stone: '#85795f', trim: '#9b8f76', carved: '#75694f', statue: '#c4bfb2', vault: '#675b45', lead: '#43484b', void: '#352e24', water: '#3f555c', red: '#7e1c22', pole: '#83847f' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the plaza; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on the open HRDEM elevation model of Natural Resources Canada, setting-out checked on public orthophotos of the City of Toronto',
  note: "The monumental entrance of Exhibition Place in Toronto, opened in 1927: a great arch between detached columns with the Winged Victory above it, two colonnades of nine columns under a row of flags, and curved end pylons with fountains. The top of the statue is scaled from a photograph, within about half a metre. The published 20 metres seems to leave the statue out. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

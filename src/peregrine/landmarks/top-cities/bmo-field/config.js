// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// BMO Field. Dimensions and their evidence: docs/3d-top-cities-bmo-field.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: 'bmo-field', name: 'BMO Field', kind: 'building', ready: true, origin: [-79.41861, 43.63333], height: 47.5, padM: 125,
  // The pitch and the stands on one level: a round pad took the lowest spot of 125 m and sank the stadium 3.8 m.
  terrainPad: { rings: [FOOTPRINTS[0], [[-79.420045,43.633576],[-79.419873,43.633124],[-79.419658,43.632704],[-79.419637,43.632666],[-79.419411,43.632335],[-79.419359,43.632319],[-79.418934,43.632267],[-79.418791,43.632268],[-79.418732,43.632274],[-79.418056,43.632459],[-79.417714,43.632553],[-79.417662,43.632568],[-79.417043,43.632955],[-79.417021,43.632993],[-79.417075,43.633105],[-79.417214,43.633378],[-79.417514,43.633966],[-79.417572,43.634079],[-79.417593,43.634117],[-79.417646,43.634133],[-79.419465,43.633856],[-79.419874,43.633749],[-79.419926,43.633733],[-79.420023,43.633614]]], refs: [[-79.419151,43.633244],[-79.418147,43.63351]], datum: 'median', featherM: 12 },
  frontageBearing: 20,
  // Frame: +u east-north-east across the pitch, +v south-south-east along it.
  centre: [3, 8], turn: -20.4, along: [-62.5, 70], east: [41, 57, 101.5], west: [43, 59, 89.5], roof: 36.3, arch: [42.5, 47.3], south: [63, 73.5, 84.5], southRoof: 23.2,
};
export const PALETTES = {
  light: { roof: '#d6d8d8', steel: '#5d6366', white: '#f1f2f1', seat: '#b8232b', concrete: '#a9a9a5', grey: '#4d5256', red: '#a81f28', glass: '#33424b', grass: '#4f8a3c', stripe: '#5b9746', line: '#f0f3ee', lamp: '#eef0ec', screen: '#1f2730' },
  dark: { roof: '#7b7f81', steel: '#363b3e', white: '#c3c6c6', seat: '#741c22', concrete: '#686864', grey: '#2e3235', red: '#6d191f', glass: '#d0a35a', grass: '#2d5426', stripe: '#345e2b', line: '#b4bbae', lamp: '#fff1c4', screen: '#53708c' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the pitch; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on the open HRDEM elevation model of Natural Resources Canada, setting-out checked on public orthophotos of the City of Toronto',
  note: "Toronto's soccer and football stadium at Exhibition Place, opened in 2007 and rebuilt in 2014 to 2016: red stands on three sides under canopies hung from white bowstring trusses, open towards the city at the north end. The backs of the stands are known from photographs of the west side only; the east side repeats them. Heights inside the stands are estimated from photograph 3. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

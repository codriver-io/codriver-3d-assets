// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Fort de la Bastille, Grenoble. Dimensions and their evidence: docs/3d-top-cities-bastille-grenoble.md
const ORIGIN = [5.7247, 45.1988], M = 111195, K = Math.cos(ORIGIN[1] * Math.PI / 180), T = -3 * Math.PI / 180;
const geo = ([u, w]) => [ORIGIN[0] + (u * Math.cos(T) - w * Math.sin(T)) / (111320 * K), ORIGIN[1] - (u * Math.sin(T) + w * Math.cos(T)) / M];
const RING = [[-33, -60], [113, -66], [113, 6], [88, 14], [78, 22], [54, 29], [30, 29], [6, 32], [-10, 33], [-34, 22], [-36, 4]].map(geo);
export const SPEC = {
  id: 'bastille-grenoble', name: 'Fort de la Bastille', kind: 'building', ready: true, origin: ORIGIN, height: 45, padM: 120, frontageBearing: 183, nearM: 800, rangeM: 4200,
  // The fort was cut into a spur: its ditch, road and yards lie within 2 m of one level, the ground falls away to the south.
  terrainPad: { rings: [[...RING, RING[0]]], refs: [[-26, -30], [-26, -24], [90, -61], [70, -56], [6, 20]].map(geo), datum: 'median', featherM: 14 },
};
export const PALETTES = {
  light: { stone: '#bdb8aa', joint: '#a6a192', shade: '#8f897b', grass: '#99916a', leaf: '#6f7d4a', gravel: '#bbb3a0', dark: '#38352f', glass: '#4d6470', concrete: '#c9c7c0', roof: '#a9aaa6', metal: '#7d858a', bubble: '#8fb0bd', rust: '#6b5140' },
  dark: { stone: '#7a7568', joint: '#666257', shade: '#4d493f', grass: '#3d4030', leaf: '#343b26', gravel: '#4f4b42', dark: '#181613', glass: '#b98f4e', concrete: '#6c6a65', roof: '#4a4b49', metal: '#4b5155', bubble: '#c9b384', rust: '#3a2c23' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The top of the fort above Grenoble, built from 1823 to 1848 under General Haxo: the long block of vaulted casemates under its grass roof, the gate and its gallery, the two bastions on the ditch, and the terrace that looks over the city. The model includes the restaurant, the upper cable-car station with five of its round cabins at the dock, and the two radio masts. The number and spacing of the vaults on the terrace follow one oblique photograph and are partly estimated. The side towards the plateau was not seen on a photograph and is left plain. The cabins are docked outside the station; the cables down to the city are left out. The heights of the masts are estimated. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

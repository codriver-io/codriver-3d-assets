// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Nancy-Ville, Nancy. Dimensions and their evidence: docs/3d-top-cities-gare-de-nancy.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: "gare-de-nancy",
  name: "Gare de Nancy-Ville",
  kind: "building",
  ready: true,
  origin: [6.17466,48.68953],
  height: 21.3,
  padM: 60,
  // The whole station on the level of its square.
  terrainPad: { rings: [FOOTPRINTS[0], [[6.173685,48.690351],[6.173709,48.690313],[6.174486,48.689224],[6.174635,48.689017],[6.174694,48.688936],[6.175289,48.688552],[6.175346,48.688536],[6.175404,48.688552],[6.175605,48.688617],[6.175629,48.688656],[6.175468,48.688933],[6.175444,48.688971],[6.175199,48.689318],[6.174189,48.690504],[6.174131,48.69052],[6.174073,48.690504],[6.173709,48.690389]]], refs: [[6.174673,48.689468],[6.174473,48.689363]], datum: 'median', featherM: 12 },
 
  frontageBearing: 64,
  corner: [-15,-8],
  turnDeg: 64,
  nearM: 550,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#bf955b","#6b5537"],
  trim: ["#d0b07e","#7b6648"],
  zinc: ["#8b9296","#444c52"],
  rglass: ["#b9c2c4","#5f6258"],
  window: ["#41505a","#c49d5c"],
  door: ["#2e3a41","#ffd89a"],
  metal: ["#3b4245","#22272a"],
  canopy: ["#737d81","#3c4347"],
  hall: ["#647b84","#6d6a50"],
  white: ["#c3c5bf","#666a6b"],
  dark: ["#54585a","#2a2e31"],
  clock: ["#dedacb","#ffeab0"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Station hall of the 1850s frontispiece as it stands on Place Thiers; platforms, canopies and tracks are left to the base map.",
};

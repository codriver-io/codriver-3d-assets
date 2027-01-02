// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Strasbourg, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-gare-de-strasbourg.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  id: "gare-de-strasbourg",
  name: "Gare de Strasbourg",
  kind: "building",
  ready: true,
  origin: [7.73435,48.58509],
  height: 25,
  padM: 60,
  // The whole station: a round pad left the ends of the hall 1.2 m in the ground and the square 2 m low.
  terrainPad: { rings: [FOOTPRINTS[0], [[7.733216,48.584843],[7.733455,48.584155],[7.733479,48.584117],[7.733553,48.584089],[7.733611,48.584073],[7.73388,48.584112],[7.733938,48.584128],[7.734551,48.584501],[7.734608,48.584536],[7.734663,48.584572],[7.734719,48.584615],[7.734779,48.584662],[7.734842,48.584716],[7.734897,48.584767],[7.734936,48.58481],[7.735017,48.584904],[7.735053,48.58495],[7.735086,48.584996],[7.73511,48.585035],[7.73514,48.585082],[7.735168,48.585132],[7.735203,48.585198],[7.735227,48.585253],[7.735488,48.585961],[7.735464,48.586],[7.735232,48.586091],[7.735174,48.586107],[7.734168,48.585889],[7.734111,48.585874],[7.73324,48.584882]]], refs: [[7.733865,48.584542],[7.734996,48.585846]], datum: 'median', featherM: 12 },
 
  frontageBearing: 119,
  corner: [0,0],
  turnDeg: 119.9,
  nearM: 650,
};
// Material: [day, night].
const COLOURS = {
  shell: ["#b4c4c8","#4f6169"],
  clear: ["#56716f","#a08452"],
  glow: ["#4d6363","#d6b071"],
  steel: ["#e3e8e8","#a9b6ba"],
  stone: ["#b9a98f","#6d6254"],
  trim: ["#c9bba2","#7a6f60"],
  metal: ["#b3bbbd","#4f5b63"],
  slate: ["#8f9698","#414b53"],
  skylight: ["#8c8874","#6b6248"],
  gable: ["#6e4238","#3d2826"],
  rust: ["#8a4a3c","#4a2d2a"],
  window: ["#4d5a60","#c9a05c"],
  door: ["#6e7f80","#ffe0a4"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The glass shell is opaque pale glass; the hall behind it is not modelled inside.",
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Colmar, Colmar. Dimensions and their evidence: docs/3d-top-cities-gare-de-colmar.md
export const SPEC = {
  id: "gare-de-colmar",
  name: "Gare de Colmar",
  kind: "building",
  ready: true,
  origin: [7.34689,48.07247],
  height: 39,
  padM: 60,
  frontageBearing: 116,
  corner: [0,0],
  turnDeg: 115.8,
  nearM: 650,
};
// Material: [day, night].
const COLOURS = {
  brick: ["#a96a5b","#57382f"],
  stone: ["#c3ac8e","#8a7258"],
  trim: ["#d6c7ac","#8f8069"],
  slate: ["#565f68","#2d343d"],
  copper: ["#83b5a0","#4f7266"],
  window: ["#49555c","#cda25e"],
  glow: ["#4a5b68","#f4cd86"],
  door: ["#3a3f42","#ffd795"],
  metal: ["#5a6268","#343c42"],
  flat: ["#8c8b86","#46474a"],
  white: ["#efece2","#fff0c4"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The platform canopies are left to the base map.",
};

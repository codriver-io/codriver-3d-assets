// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Tour Thiers, Nancy. Dimensions and their evidence: docs/3d-top-cities-tour-thiers-nancy.md
export const SPEC = {
  id: "tour-thiers-nancy",
  name: "Tour Thiers",
  kind: "building",
  ready: true,
  origin: [6.17488,48.69055],
  height: 96.5,
  padM: 50,
  frontageBearing: 66,
  corner: [0,0],
  turnDeg: 65.6,
  nearM: 900,
};
// Material: [day, night].
const COLOURS = {
  frame: ["#b9bcba","#3c4148"],
  glass: ["#48535f","#222b36"],
  glow: ["#4e5861","#d8ae66"],
  stone: ["#c2bcae","#75716a"],
  joint: ["#a39d90","#5f5b55"],
  dark: ["#3c3f42","#24272a"],
  roof: ["#797873","#383a3b"],
  metal: ["#5c6063","#2f3235"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Three staggered slabs as photographed in 2015 to 2021, with the low podium; no hotel or shop lettering.",
};

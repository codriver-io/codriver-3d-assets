// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Belfort - Montbéliard TGV, Belfort-Montbéliard. Dimensions and their evidence: docs/3d-top-cities-gare-belfort-montbeliard-tgv.md
export const SPEC = {
  id: "gare-belfort-montbeliard-tgv",
  name: "Gare de Belfort - Montbéliard TGV",
  kind: "building",
  ready: true,
  origin: [6.89772,47.58558],
  height: 9,
  padM: 50,
  frontageBearing: 158,
  turnDeg: -112,
  belowGradeM: 3,
  nearM: 550,
  terrainPad: {"rings":[[[6.8979719,47.5849306],[6.8976167,47.5854645],[6.897981,47.5855639],[6.8982436,47.5850047]]],"datum":"median","featherM":4,"terraces":[{"ring":[[6.8976167,47.5854645],[6.8972891,47.5859282],[6.8977645,47.586058],[6.897981,47.5855639]],"offsetM":-3,"featherM":6}]},
};
// Material: [day, night].
const COLOURS = {
  metal: ["#a2acb3","#4f5c66"],
  rib: ["#8e999f","#414d57"],
  roof: ["#aeb3b4","#444d55"],
  steel: ["#6f7a80","#333d45"],
  glass: ["#5d7480","#39464e"],
  glow: ["#7d97a3","#e9b76c"],
  wood: ["#b98d5c","#8c6236"],
  soffit: ["#a89273","#5c4a34"],
  concrete: ["#b7b5ae","#625f59"],
  solar: ["#2f3d55","#1b2433"],
  dark: ["#474d52","#252a30"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The hall behind the glass is not modelled; the platforms, their canopy and the tracks are left to the base map.",
};

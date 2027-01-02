// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Mulhouse-Ville, Mulhouse. Dimensions and their evidence: docs/3d-top-cities-gare-de-mulhouse.md
export const SPEC = {
  id: "gare-de-mulhouse",
  name: "Gare de Mulhouse-Ville",
  kind: "building",
  ready: true,
  origin: [7.34275,47.74234],
  height: 29,
  padM: 60,
  frontageBearing: 321,
  corner: [0,0],
  turnDeg: -39,
  nearM: 650,
  belowGradeM: 3.2,
  terrainPad: {"rings":[[[7.3415905,47.7418091],[7.3422865,47.7421972],[7.3423479,47.7422744],[7.3425162,47.7423364],[7.3429864,47.7425924],[7.3430145,47.742649],[7.3432523,47.7427793],[7.3433364,47.7427811],[7.3438053,47.7430335],[7.3439175,47.742941],[7.3437252,47.7428368],[7.3438,47.742773],[7.3435475,47.7425197],[7.3427901,47.7421073],[7.3424842,47.7420328],[7.3417762,47.7416537]]],"refs":[[7.3426151,47.7424514],[7.3430973,47.7427371],[7.343454,47.742897],[7.3423078,47.7423077],[7.3419138,47.7420355]],"datum":"median","featherM":10},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#c6a08c","#715a50"],
  trim: ["#cdb3a0","#8f7a6b"],
  slate: ["#5a616a","#2c323a"],
  metal: ["#54585c","#2b3035"],
  window: ["#465057","#c89e5c"],
  glow: ["#59666c","#f1cd8a"],
  skylight: ["#8b9da8","#56636e"],
  door: ["#353a3d","#ffd896"],
  white: ["#eee9dd","#fff0c4"],
  flat: ["#8f8d88","#45464a"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The footbridge over the tracks and the platform canopies are left to the base map.",
};

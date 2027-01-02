// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Palais de l’Europe, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-palais-de-l-europe-strasbourg.md
export const SPEC = {
  id: "palais-de-l-europe-strasbourg",
  name: "Palais de l’Europe",
  kind: "building",
  ready: true,
  origin: [7.771882,48.594889],
  height: 30.2,
  padM: 86,
  frontageBearing: 222.5,
  belowGradeM: 1,
  terrainPad: {"rings":[[[7.7707304,48.5948535],[7.7707404,48.5948694],[7.7708473,48.5949465],[7.7709542,48.5950237],[7.7710611,48.5951009],[7.771168,48.595178],[7.7712749,48.5952552],[7.7713818,48.5953323],[7.7714887,48.5954095],[7.7715956,48.5954867],[7.7717025,48.5955638],[7.7718094,48.595641],[7.7718574,48.595641],[7.7719736,48.5955706],[7.7720897,48.5955002],[7.7722059,48.5954298],[7.7723221,48.5953594],[7.7724382,48.595289],[7.7725544,48.5952186],[7.7726705,48.5951482],[7.7727867,48.5950778],[7.7729029,48.5950074],[7.773019,48.594937],[7.773019,48.5949052],[7.7729093,48.5948194],[7.7727996,48.5947336],[7.7726899,48.5946478],[7.7725803,48.594562],[7.7724706,48.5944762],[7.7723609,48.5943903],[7.7722512,48.5943045],[7.7721415,48.5942187],[7.7720314,48.5941392],[7.7720074,48.5941326],[7.7718922,48.5941293],[7.7718682,48.5941359],[7.7717113,48.5941822],[7.7715545,48.5942285],[7.7714143,48.5943135],[7.771302,48.5944009],[7.7711897,48.5944882],[7.7710773,48.5945756],[7.770965,48.5946629],[7.7708527,48.5947503],[7.7707404,48.5948376]]],"refs":[[7.7710577,48.59456],[7.7715818,48.5941937]],"datum":"median","featherM":10},
};
// Material: [day, night].
const COLOURS = {
  white: ["#d6d5cf","#75757a"],
  panel: ["#b9bab6","#66676b"],
  frame: ["#5d5a55","#2c2b2a"],
  fin: ["#694238","#33221e"],
  bronze: ["#54443c","#b78f58"],
  glass: ["#4a535a","#c79a58"],
  copper: ["#57534e","#2d3634"],
  seam: ["#6b665f","#38423f"],
  gravel: ["#a3988a","#4d4842"],
  paving: ["#8f8d84","#45443f"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The square main building only; the forecourt, flags, lawns and neighbouring Council of Europe buildings stay with the base map.",
};

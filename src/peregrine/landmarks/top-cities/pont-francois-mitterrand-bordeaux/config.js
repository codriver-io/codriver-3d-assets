// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont François-Mitterrand, Bègles / Bouliac (Bordeaux). Dimensions and their evidence: docs/3d-top-cities-pont-francois-mitterrand-bordeaux.md
export const SPEC = {
  id: "pont-francois-mitterrand-bordeaux",
  name: "Pont François-Mitterrand",
  kind: "bridge",
  ready: true,
  origin: [-0.527684,44.807489],
  height: 21.1,
  padM: 350,
  frontageBearing: 317,
  rangeM: 3000,
  nearM: 1000,
  belowGradeM: 19.9,
  laneMaterials: ['mark'], // its own dashes step aside for the mapped lanes
  road: {"axisM":[-0.51,-0.55],"turnDeg":-43.18,"endsXM":[-317,325],"deckWidthM":15,"gapM":1,"crownM":10.8,"crownXM":-22,"curve":0.000032,"depthMidM":2.5,"depthPierM":5.4,"piersXM":[-256,-152,-48,56,160,264],"profile":"y = 10.8 - 0.000032 (x + 22)^2"},
};
// Material: [day, night].
const COLOURS = {
  concrete: ["#a5a196","#4d5053"],
  trim: ["#b3afa4","#5b5e60"],
  asphalt: ["#565a5c","#2a3035"],
  shade: ["#77705f","#35373a"],
  rail: ["#5f9a80","#3a5b4d"],
  pole: ["#9aa09f","#58636a"],
  lamp: ["#e6e0ca","#ffd999"],
  mark: ["#d8d6cc","#8e979b"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Two girders, piers and railings of the ring-road bridge. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river.",
};

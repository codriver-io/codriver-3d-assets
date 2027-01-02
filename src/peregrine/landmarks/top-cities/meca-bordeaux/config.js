// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// MÉCA, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-meca-bordeaux.md
export const SPEC = {
  id: "meca-bordeaux",
  name: "MÉCA",
  kind: "building",
  ready: true,
  origin: [-0.55224,44.82858],
  height: 36.6,
  padM: 60,
  frontageBearing: 31,
  terrainPad: {"rings":[[[-0.5529475,44.8285459],[-0.5529255,44.8286614],[-0.5529035,44.8287768],[-0.5528815,44.8288923],[-0.5528595,44.8290077],[-0.5528376,44.8291232],[-0.5528283,44.8291391],[-0.5527333,44.8292199],[-0.5526885,44.8292199],[-0.5525687,44.829153],[-0.5524489,44.8290862],[-0.5523291,44.8290193],[-0.5522093,44.8289524],[-0.5520895,44.8288856],[-0.5519697,44.8288187],[-0.5518499,44.8287518],[-0.5517301,44.828685],[-0.5516341,44.8286259],[-0.551538,44.8285669],[-0.551442,44.8285079],[-0.5514327,44.828492],[-0.5514346,44.8283918],[-0.5514364,44.8282917],[-0.5514383,44.8281915],[-0.5514401,44.8280914],[-0.5514419,44.8279912],[-0.5514512,44.8279753],[-0.5515756,44.8278655],[-0.5516204,44.8278655],[-0.5517381,44.8279243],[-0.5518557,44.8279832],[-0.5519734,44.828042],[-0.5520911,44.8281008],[-0.5522088,44.8281596],[-0.5523264,44.8282185],[-0.5524441,44.8282773],[-0.5525618,44.8283361],[-0.5526873,44.8284008],[-0.5528127,44.8284654],[-0.5529382,44.82853]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  panel: ["#e6e3da","#6f6a5e"],
  joint: ["#b9b2a3","#514d45"],
  soffit: ["#a39a88","#8d7c5c"],
  roof: ["#8d979d","#3b434b"],
  paving: ["#b4afa5","#6b675d"],
  glass: ["#3f4b57","#c79a58"],
  glow: ["#5a6570","#d9ab66"],
  frame: ["#7d868c","#454c53"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "No lettering, sign, sculpture or street furniture; the words painted on the ramps are left out.",
};

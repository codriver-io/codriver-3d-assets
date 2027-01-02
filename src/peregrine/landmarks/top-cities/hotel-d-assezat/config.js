// Hôtel d’Assézat, Toulouse. Dimensions and their evidence: docs/3d-top-cities-hotel-d-assezat.md
export const SPEC = {
  id: "hotel-d-assezat",
  name: "Hôtel d’Assézat",
  kind: "building",
  ready: true,
  origin: [1.442025,43.600327],
  height: 35.2,
  padM: 24,
  frontageBearing: 205,
  terrainPad: {"rings":[[[1.4417757,43.6005067],[1.4418067,43.6005292],[1.4419564,43.6005292],[1.442106,43.6005292],[1.4422557,43.6005292],[1.4422867,43.6005067],[1.4422867,43.6004168],[1.4422793,43.6003005],[1.4422718,43.6001842],[1.4422346,43.600115],[1.4422036,43.6000925],[1.4421817,43.6000991],[1.4420353,43.6001481],[1.441889,43.600197],[1.4417848,43.6002338],[1.4417757,43.6002497],[1.4417757,43.6003782]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  brick: ["#b07a5f","#5a3e31"],
  brickDark: ["#8f5e49","#482f26"],
  stone: ["#cfbfa0","#776b57"],
  trim: ["#c4b292","#6d614e"],
  tile: ["#a4694e","#48302a"],
  glass: ["#5f7078","#d0a05c"],
  door: ["#4b5650","#28302c"],
  void: ["#322b27","#1c1816"],
  wood: ["#6b5240","#372b23"],
  cobble: ["#8f8b83","#45433f"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The four ranges round the court; adjoining houses stay with the base map.",
};

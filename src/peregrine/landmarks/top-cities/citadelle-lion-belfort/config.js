// Citadelle et Lion de Belfort, Belfort. Dimensions and their evidence: docs/3d-top-cities-citadelle-lion-belfort.md
export const SPEC = {
  id: "citadelle-lion-belfort",
  name: "Citadelle et Lion de Belfort",
  kind: "building",
  ready: true,
  origin: [6.86456,47.63664],
  height: 80,
  padM: 20,
  frontageBearing: 302,
  corner: [10,3],
  turnDeg: -58,
  nearM: 800,
  rangeM: 3000,
  terrainPad: {"rings":[[[6.8634356,47.6364435],[6.8635204,47.6365349],[6.8636335,47.6364873],[6.8635487,47.6363959]]],"refs":[[6.863454,47.6364463],[6.8635247,47.6365225],[6.8635685,47.6364511]],"datum":"median","featherM":6,"terraces":[{"ring":[[6.8634216,47.636174],[6.8647214,47.6375757],[6.8651963,47.6373758],[6.8638964,47.6359741]],"offsetM":-0.5,"featherM":4},{"ring":[[6.8639247,47.6360045],[6.865168,47.6373453],[6.8653715,47.6372596],[6.8641282,47.6359189]],"offsetM":20,"featherM":4},{"ring":[[6.8644673,47.6362845],[6.8647471,47.6362303],[6.8649873,47.6363198],[6.8653207,47.6366455],[6.8652713,47.6367616],[6.8650183,47.6368787]],"offsetM":20,"featherM":6}]},
};
// Material: [day, night].
const COLOURS = {
  rock: ["#8f8a7d","#5b5548"],
  niche: ["#77725f","#38332c"],
  grass: ["#6d744f","#343a2c"],
  stone: ["#96705f","#7a5140"],
  wall: ["#8b7a69","#544a3e"],
  lion: ["#a67c6c","#c08a68"],
  trim: ["#a4877a","#6e5648"],
  glass: ["#4c5257","#c79a58"],
  gravel: ["#a79c8a","#4f493f"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The hill is part of the model: a simplified cliff and slopes set out from measured sections.",
};

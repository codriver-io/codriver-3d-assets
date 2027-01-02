// Halle aux Grains, Toulouse. Dimensions and their evidence: docs/3d-top-cities-halle-aux-grains-toulouse.md
export const SPEC = {
  id: "halle-aux-grains-toulouse",
  name: "Halle aux Grains",
  kind: "building",
  ready: true,
  origin: [1.454478,43.599882],
  height: 20.2,
  padM: 40,
  frontageBearing: 283,
  terrainPad: {"rings":[[[1.4540475,43.5998068],[1.4540759,43.5998961],[1.4541046,43.5999863],[1.4541334,43.6000764],[1.4541644,43.6000989],[1.4542931,43.6001099],[1.4544219,43.600121],[1.4545506,43.6001321],[1.4545725,43.6001255],[1.4546903,43.6000458],[1.4548081,43.5999662],[1.4548172,43.5999503],[1.454781,43.5998365],[1.4547447,43.5997227],[1.4547137,43.5997002],[1.4545595,43.5996661],[1.4544054,43.5996319],[1.4543835,43.5996385],[1.4542745,43.5996893],[1.4541655,43.5997401],[1.4540566,43.5997909]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  brick: ["#9a6e5a","#54352a"],
  brickLight: ["#ab7a62","#633d2d"],
  pebble: ["#94897b","#5b5046"],
  stone: ["#cdc4b1","#756e60"],
  tile: ["#8c6352","#4c3027"],
  tileRidge: ["#7c5647","#432a22"],
  zinc: ["#a3a9ab","#50575c"],
  lantern: ["#b4c0c4","#b99a63"],
  glass: ["#474c51","#c79a58"],
  door: ["#35564b","#1f3029"],
  void: ["#352f2b","#1d1916"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The hall with its two wings and four corner pavilions; the square and its trees stay with the base map.",
};

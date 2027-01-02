// Basilique Notre-Dame de la Daurade, Toulouse. Dimensions and their evidence: docs/3d-top-cities-basilique-de-la-daurade.md
export const SPEC = {
  id: "basilique-de-la-daurade",
  name: "Basilique Notre-Dame de la Daurade",
  kind: "building",
  ready: true,
  origin: [1.439762,43.60092],
  height: 30,
  padM: 26,
  frontageBearing: 232,
  terrainPad: {"rings":[[[1.4393584,43.6009365],[1.4393704,43.6009653],[1.4394486,43.6010178],[1.4395973,43.6010911],[1.439746,43.6011645],[1.4398157,43.6011933],[1.4398376,43.6011999],[1.4400512,43.6012363],[1.4402054,43.6012368],[1.4402273,43.6012302],[1.4402678,43.6011825],[1.4402769,43.6011666],[1.4403097,43.6010511],[1.4403424,43.6009356],[1.4403333,43.6009197],[1.4402123,43.6008642],[1.4400914,43.6008088],[1.4399704,43.6007533],[1.4398494,43.6006978],[1.4397284,43.6006423],[1.439686,43.600637],[1.4396641,43.6006436],[1.4395772,43.6006871],[1.4394893,43.6007689],[1.4394014,43.6008506],[1.4393923,43.6008665]]],"datum":"median","featherM":14,"refs":[[1.439515,43.60067],[1.439362,43.600811]]},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#c0b7a3","#6b6456"],
  trim: ["#cbc3b1","#756e60"],
  brick: ["#a06a52","#54382c"],
  brickDark: ["#8a5844","#472f25"],
  pale: ["#c3aa8e","#6c5c4a"],
  tile: ["#a8694c","#4a3028"],
  zinc: ["#8d959b","#3f464c"],
  glass: ["#4a4f54","#b98f55"],
  door: ["#8d2f2f","#54201f"],
  iron: ["#3d4142","#1f2223"],
  void: ["#38332e","#1f1b18"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The church and its attached vestries; the presbytery houses and the college to the south stay with the base map.",
};

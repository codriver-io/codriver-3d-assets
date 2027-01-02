// Ponts Couverts, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-ponts-couverts-strasbourg.md
export const SPEC = {
  id: "ponts-couverts-strasbourg",
  name: "Ponts Couverts",
  kind: "building",
  ready: true,
  origin: [7.739375,48.579816],
  height: 27.9,
  padM: 64,
  frontageBearing: 243,
  terrainPad: {"rings":[[[7.7389393,48.5803044],[7.7389492,48.5803203],[7.7390581,48.5803529],[7.7391061,48.5803529],[7.7391566,48.5802835],[7.7392267,48.580185],[7.7392968,48.5800865],[7.7393668,48.5799879],[7.7394369,48.5798894],[7.739507,48.5797909],[7.7395771,48.5796924],[7.7396471,48.5795939],[7.7397172,48.5794954],[7.7397873,48.5793969],[7.7397873,48.5793651],[7.7396814,48.5793307],[7.7396334,48.5793307],[7.7395612,48.5794282],[7.7394889,48.5795256],[7.7394167,48.5796231],[7.7393444,48.5797206],[7.7392722,48.579818],[7.7392076,48.5799121],[7.739143,48.5800062],[7.7390784,48.5801003],[7.7390138,48.5801944],[7.7389492,48.5802885]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  brick: ["#a08669","#4f3f33"],
  ochre: ["#a58b6b","#5b4d3a"],
  stone: ["#a58c74","#594b3e"],
  joint: ["#8f775c","#443830"],
  tile: ["#685a50","#322723"],
  wood: ["#4f4238","#28211c"],
  void: ["#2b2724","#c79a58"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Three separate towers; the stone bridges, the quays and the Vauban dam stay with the base map.",
};

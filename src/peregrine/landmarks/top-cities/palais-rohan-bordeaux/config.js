// Palais Rohan, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-palais-rohan-bordeaux.md
export const SPEC = {
  id: "palais-rohan-bordeaux",
  name: "Palais Rohan",
  kind: "building",
  ready: true,
  origin: [-0.579437,44.837872],
  height: 26.6,
  padM: 62,
  frontageBearing: 82,
  terrainPad: {"rings":[[[-0.5799187,44.8383352],[-0.579887,44.8383577],[-0.5797289,44.8383734],[-0.5795777,44.8383449],[-0.5794265,44.8383164],[-0.5792752,44.8382879],[-0.579124,44.8382594],[-0.5789728,44.838231],[-0.5789411,44.8382085],[-0.5789232,44.8381378],[-0.5788991,44.8380162],[-0.578875,44.8378946],[-0.5788509,44.837773],[-0.5788406,44.8377015],[-0.5788499,44.8376856],[-0.578983,44.8376225],[-0.579116,44.8375593],[-0.5792491,44.8374961],[-0.5793821,44.837433],[-0.5795152,44.8373698],[-0.5795376,44.8373632],[-0.5796957,44.8373475],[-0.5797274,44.83737],[-0.5797702,44.8374891],[-0.579813,44.8376082],[-0.5798336,44.8377125],[-0.5798543,44.8378167],[-0.579875,44.837921],[-0.5798956,44.8380252],[-0.5799163,44.8381295],[-0.5799175,44.8382323]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#c2b394","#6d5b41"],
  trim: ["#cdc0a3","#7b684b"],
  slate: ["#50565e","#262c35"],
  tile: ["#a98a70","#4a3324"],
  lead: ["#8b9094","#3a4046"],
  glass: ["#4a5157","#c79a58"],
  frame: ["#dcd9cf","#8d8168"],
  dial: ["#e3dfd2","#b9a274"],
  void: ["#2f2d2b","#1f1d1b"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Palace, wings and court screen. Flags, inscriptions and the arms are left out or reduced to plain shapes.",
};

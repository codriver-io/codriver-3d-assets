// Palais du Rhin, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-palais-du-rhin.md
export const SPEC = {
  id: "palais-du-rhin",
  name: "Palais du Rhin",
  kind: "building",
  ready: true,
  origin: [7.752559,48.587636],
  height: 43.5,
  padM: 46,
  frontageBearing: 112,
  terrainPad: {"rings":[[[7.7520522,48.5874136],[7.7520767,48.5875105],[7.7521012,48.5876073],[7.7521256,48.5877042],[7.7521372,48.5877396],[7.7521472,48.5877555],[7.7521761,48.5877864],[7.7522602,48.5878673],[7.7523444,48.5879482],[7.7524285,48.5880291],[7.7524525,48.5880357],[7.7525995,48.5879964],[7.7527466,48.5879571],[7.7528936,48.5879178],[7.7530406,48.5878786],[7.7530746,48.5878561],[7.7530377,48.5877274],[7.7530008,48.5875987],[7.7529154,48.5874588],[7.7529054,48.5874429],[7.7528019,48.5873417],[7.7526983,48.5872405],[7.7526743,48.5872339],[7.7525273,48.5872732],[7.7523802,48.5873125],[7.7522332,48.5873518],[7.7520862,48.5873911]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#b0a38a","#655843"],
  trim: ["#bdb096","#6e614b"],
  rust: ["#a4977e","#5d513d"],
  render: ["#b9b0a0","#5f594f"],
  tile: ["#744339","#39221e"],
  zinc: ["#85898c","#3f4347"],
  copper: ["#86a898","#42554c"],
  statue: ["#a2a08d","#55534a"],
  glass: ["#4b565e","#d2a45c"],
  iron: ["#3a3f41","#1f2223"],
  gravel: ["#a39d90","#4c4942"],
  void: ["#2d2926","#191715"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The palace only; its garden, coach house and railings stay with the base map.",
};

// Mont Sainte-Odile, Ottrott. Dimensions and their evidence: docs/3d-top-cities-mont-sainte-odile.md
export const SPEC = {
  id: "mont-sainte-odile",
  name: "Mont Sainte-Odile",
  kind: "building",
  ready: true,
  origin: [7.4043,48.43761],
  height: 23.6,
  padM: 30,
  frontageBearing: 232,
  nearM: 650,
  rangeM: 2500,
  terrainPad: {"rings":[[[7.403975,48.4373944],[7.4044625,48.4378975],[7.4047333,48.4381131],[7.4051937,48.4380951],[7.4054916,48.4379154],[7.4053832,48.4374842],[7.4050041,48.4373944],[7.4047062,48.4371429],[7.4043542,48.437053],[7.403948,48.4372866]]],"refs":[[7.4047062,48.4375651],[7.4050447,48.4377717],[7.4045708,48.4374483],[7.4044625,48.4373405]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#8e6b5e","#6d4a3e"],
  trim: ["#a28277","#7c5a4c"],
  render: ["#d5c8b2","#8d7c66"],
  slate: ["#4f565e","#272d35"],
  zinc: ["#97a1a7","#4a535b"],
  glass: ["#49535a","#d0a25c"],
  louvre: ["#3d3a3a","#241f1e"],
  door: ["#4a372d","#8a6238"],
  flat: ["#8f8a82","#46454a"],
  statue: ["#5e6a62","#6f7a6c"],
  metal: ["#50565a","#2e3338"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The rock under the convent, the terraces, trees and the two small chapels stay out of the model.",
};

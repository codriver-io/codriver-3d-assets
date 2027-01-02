// Porte de Bourgogne, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-porte-de-bourgogne-bordeaux.md
export const SPEC = {
  id: "porte-de-bourgogne-bordeaux",
  name: "Porte de Bourgogne",
  kind: "building",
  ready: true,
  origin: [-0.566259,44.836332],
  height: 21,
  padM: 22,
  frontageBearing: 58,
  terrainPad: {"rings":[[[-0.5663849,44.836387],[-0.5663756,44.8364029],[-0.5663109,44.8364333],[-0.5662661,44.8364333],[-0.5662011,44.8363638],[-0.566136,44.8362943],[-0.566136,44.8362625],[-0.5662007,44.8362321],[-0.5662455,44.8362321],[-0.5663105,44.8363016],[-0.5663756,44.8363711]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#c2a67c","#6f5c42"],
  trim: ["#cdb48c","#7d694c"],
  joint: ["#a68c67","#584834"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The gate alone; the square, tram wires and lamp posts belong to the base map. No inscription is modelled.",
};

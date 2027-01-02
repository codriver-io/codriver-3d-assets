// Collégiale Saint-Martin, Colmar. Dimensions and their evidence: docs/3d-top-cities-collegiale-saint-martin-colmar.md
export const SPEC = {
  id: "collegiale-saint-martin-colmar",
  name: "Collégiale Saint-Martin",
  kind: "building",
  ready: true,
  origin: [7.35821,48.07735],
  height: 71,
  padM: 45,
  frontageBearing: 205,
  turnDeg: 25,
  nearM: 600,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#a98a60","#77603f"],
  dark: ["#96805f","#5d4d37"],
  trim: ["#b69a6e","#84704c"],
  tiles: ["#694c3f","#3f3330"],
  diamond: ["#5c6a4d","#2f3d33"],
  glass: ["#3f454a","#b98f52"],
  wood: ["#5d4431","#33271e"],
  metal: ["#8b9a94","#434e4c"],
  copper: ["#5f6a63","#39423e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Tracery, statues and carved portals are simplified.",
};

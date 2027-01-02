// Ancien hôtel de ville de Saint-Denis, Saint-Denis (La Réunion). Dimensions and their evidence: docs/3d-top-cities-ancien-hotel-de-ville-saint-denis.md
export const SPEC = {
  id: "ancien-hotel-de-ville-saint-denis",
  name: "Ancien hôtel de ville de Saint-Denis",
  kind: "building",
  ready: true,
  origin: [55.4487,-20.879],
  height: 24,
  padM: 30,
  frontageBearing: 72,
  nearM: 450,
  rangeM: 1500,
};
// Material: [day, night].
const COLOURS = {
  white: ["#d3d3cf","#918f88"],
  basalt: ["#56585b","#2c2d30"],
  grey: ["#7f8284","#4a4b4d"],
  roof: ["#787e80","#3d3f42"],
  glass: ["#56616a","#d2a468"],
  door: ["#444c50","#c08f52"],
  louvre: ["#4a4c4e","#2a2b2c"],
  clock: ["#d4d2c8","#e0cfa0"],
  dome: ["#544840","#32292a"],
  metal: ["#3b4547","#22282a"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Painted as in 2024: white with dark basalt frames. The forecourt fence and flagpoles are left out.",
};

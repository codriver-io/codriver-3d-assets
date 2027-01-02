// Basilique Saint-Epvre, Nancy. Dimensions and their evidence: docs/3d-top-cities-basilique-saint-epvre-nancy.md
export const SPEC = {
  id: "basilique-saint-epvre-nancy",
  name: "Basilique Saint-Epvre",
  kind: "building",
  ready: true,
  origin: [6.17994,48.69587],
  height: 87,
  padM: 40,
  frontageBearing: 336,
  nearM: 700,
  rangeM: 2800,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#bbb3a1","#6e6656"],
  trim: ["#cac2b1","#83796a"],
  carved: ["#b0a693","#8f7852"],
  copper: ["#6c9481","#32483f"],
  rust: ["#7f7458","#3f382b"],
  glass: ["#3d454b","#cda15a"],
  dark: ["#33302c","#1d1b19"],
  wood: ["#6a4a33","#4f3725"],
  metal: ["#3f4547","#262b2e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Statues and tracery are suggested, not copied. The bronze figures on the steps are left out.",
};

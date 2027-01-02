// Église Sainte-Foy, Sélestat. Dimensions and their evidence: docs/3d-top-cities-eglise-sainte-foy-selestat.md
export const SPEC = {
  id: "eglise-sainte-foy-selestat",
  name: "Église Sainte-Foy",
  kind: "building",
  ready: true,
  origin: [7.45608,48.25931],
  height: 44.6,
  padM: 30,
  frontageBearing: 267,
  nearM: 550,
  rangeM: 2200,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#9c7568","#7a5648"],
  trim: ["#7d5548","#54392f"],
  gable: ["#a0644e","#744433"],
  helm: ["#92685a","#5f4036"],
  infill: ["#8f746b","#4f3932"],
  roof: ["#665a4a","#332c26"],
  carved: ["#7c5044","#7a5236"],
  glass: ["#3f464b","#d2a052"],
  dark: ["#2b2523","#1c1817"],
  door: ["#33241d","#6f4c2c"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The priory buildings, now a school, and the garden south of the church stay with the base map.",
};

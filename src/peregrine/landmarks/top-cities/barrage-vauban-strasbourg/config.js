// Barrage Vauban, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-barrage-vauban-strasbourg.md
export const SPEC = {
  id: "barrage-vauban-strasbourg",
  name: "Barrage Vauban",
  kind: "building",
  ready: true,
  origin: [7.738,48.5796],
  height: 13.7,
  padM: 25,
  frontageBearing: 45,
  turnDeg: 45,
  nearM: 500,
  rangeM: 1500,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#8f6757","#7d5a3c"],
  band: ["#a67f6e","#926c48"],
  render: ["#e0cda6","#ad8c5a"],
  glass: ["#3c4143","#c2934f"],
  slit: ["#3a302d","#2a211c"],
  vault: ["#4f403a","#6d4a2a"],
  moss: ["#776249","#34352b"],
  terrace: ["#a08c80","#4d4542"],
  wood: ["#54493f","#2f2924"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The gallery inside the dam is not modelled; the arches are open from side to side.",
};

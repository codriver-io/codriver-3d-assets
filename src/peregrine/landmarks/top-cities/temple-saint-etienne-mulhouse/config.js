// Temple Saint-Étienne, Mulhouse. Dimensions and their evidence: docs/3d-top-cities-temple-saint-etienne-mulhouse.md
export const SPEC = {
  id: "temple-saint-etienne-mulhouse",
  name: "Temple Saint-Étienne",
  kind: "building",
  ready: true,
  origin: [7.33876,47.74718],
  height: 97,
  padM: 35,
  frontageBearing: 198,
  turnDeg: 18,
  nearM: 600,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#9a8375","#6d5746"],
  trim: ["#a8917f","#83694f"],
  dark: ["#5b4d45","#332a25"],
  glass: ["#434a4e","#c39853"],
  slate: ["#7f8b90","#3c464d"],
  door: ["#643230","#4a2624"],
  clock: ["#d8d2c2","#e2c98e"],
  steps: ["#97786d","#4b3a35"],
  wood: ["#5a4032","#33251e"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Openwork spires are drawn as a dark core with stone ribs.",
};

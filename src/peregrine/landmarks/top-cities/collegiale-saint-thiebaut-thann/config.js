// Collégiale Saint-Thiébaut, Thann. Dimensions and their evidence: docs/3d-top-cities-collegiale-saint-thiebaut-thann.md
export const SPEC = {
  id: "collegiale-saint-thiebaut-thann",
  name: "Collégiale Saint-Thiébaut",
  kind: "building",
  ready: true,
  origin: [7.10167,47.81104],
  height: 78.1,
  padM: 35,
  frontageBearing: 292,
  nearM: 650,
  rangeM: 2600,
};
// Material: [day, night].
const COLOURS = {
  stone: ["#a68155","#6d5a3f"],
  dark: ["#3d352c","#211d19"],
  trim: ["#b59467","#7c6848"],
  render: ["#a99379","#6f5e49"],
  naveTiles: ["#5d4a45","#2f2829"],
  choirTiles: ["#41574a","#222f2b"],
  chapelTiles: ["#3b6043","#223a2a"],
  sacristy: ["#74382c","#4a2a24"],
  diamondG: ["#4f6151","#2a3530"],
  diamondR: ["#7a4a3b","#432c27"],
  glass: ["#3c454b","#c79a52"],
  carved: ["#96754c","#8a6c42"],
  door: ["#8c2f2a","#5c2420"],
  metal: ["#51565a","#2f3439"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Statues, tracery and the carved scenes of the west portal are suggested, not copied.",
};

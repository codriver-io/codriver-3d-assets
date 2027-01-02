// Église Saint-Paul, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-eglise-saint-paul-strasbourg.md
export const SPEC = {
  id: "eglise-saint-paul-strasbourg",
  name: "Église Saint-Paul",
  kind: "building",
  ready: true,
  origin: [7.759836,48.586307],
  height: 76.4,
  padM: 38,
  frontageBearing: 201.5,
  terrainPad: {"rings":[[[7.7594588,48.5862096],[7.7594721,48.5863005],[7.7594854,48.5863915],[7.7594957,48.5864091],[7.7595553,48.5865088],[7.7595653,48.5865247],[7.7597636,48.5865803],[7.7597876,48.5865869],[7.7599421,48.5866096],[7.7600297,48.5865866],[7.7600537,48.58658],[7.7601348,48.5864945],[7.7602271,48.5863656],[7.7602275,48.586332],[7.7601752,48.5862457],[7.7601554,48.5862141],[7.7600697,48.5861395],[7.7599839,48.5860649],[7.759938,48.5860485],[7.7598854,48.5860332],[7.7598651,48.5860385],[7.7597811,48.5860607],[7.7596498,48.5860956],[7.7595186,48.5861305],[7.7594809,48.5861569],[7.759464,48.5861932]]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#9c7b6e","#553d35"],
  trim: ["#ad9082","#624a41"],
  slate: ["#535a63","#24282d"],
  lead: ["#a5adb0","#4c5357"],
  glass: ["#474d56","#c79a58"],
  door: ["#4d3a30","#251c17"],
  dial: ["#4a5560","#d0b27a"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The church only; the river wall and square stay with the base map.",
};

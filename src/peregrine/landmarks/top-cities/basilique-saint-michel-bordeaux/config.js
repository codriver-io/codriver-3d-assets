// Basilique Saint-Michel, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-basilique-saint-michel-bordeaux.md
export const SPEC = {
  id: "basilique-saint-michel-bordeaux",
  name: "Basilique Saint-Michel",
  kind: "building",
  ready: true,
  origin: [-0.565003,44.834378],
  height: 114,
  padM: 30,
  frontageBearing: 263.5,
  belowGradeM: 3.2,
  terrainPad: {"rings":[[[-0.5655238,44.834628],[-0.5645043,44.8345457],[-0.5645689,44.834144],[-0.5655883,44.8342264]],[[-0.5660462,44.8344713],[-0.5657693,44.834449],[-0.5658023,44.8342437],[-0.5660792,44.834266]]],"refs":[[-0.5657467,44.8345104],[-0.5657078,44.8344349]],"datum":"median","featherM":12,"terraces":[{"ring":[[-0.5648693,44.8345751],[-0.5644917,44.8345446],[-0.5645563,44.834143],[-0.5649339,44.8341735]],"offsetM":-2.8,"featherM":12}]},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#bdae92","#5d5343"],
  trim: ["#a79a83","#4c4539"],
  slate: ["#4d535c","#242a33"],
  tile: ["#8a5f49","#3f2c24"],
  glass: ["#3b4148","#8a6a3c"],
  void: ["#2f2d2b","#6b5130"],
  door: ["#6d3f37","#38211d"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Church and bell tower only. Sculpture is suggested by mouldings; the clock and all inscriptions are left out.",
};

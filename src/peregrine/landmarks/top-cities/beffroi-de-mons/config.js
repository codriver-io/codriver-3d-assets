// Mons belfry, Mons. Dimensions and their evidence: docs/3d-top-cities-beffroi-de-mons.md
export const SPEC = {
  id: "beffroi-de-mons",
  name: "Mons belfry",
  kind: "building",
  ready: true,
  origin: [3.949967,50.454093],
  height: 87,
  padM: 20,
  frontageBearing: 87.4,
  belowGradeM: 0,
  terrainPad: {"rings":[[[3.9498682,50.4541559],[3.9500658,50.4541559],[3.9500658,50.4540301],[3.9498682,50.4540301]]],"refs":[[3.9501081,50.4541379],[3.9501222,50.454093]],"datum":"median","featherM":3},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#cdc6b8","#5e564a"],
  trim: ["#bab5a9","#575248"],
  slate: ["#42474e","#1d2025"],
  lead: ["#5c6268","#2a2d32"],
  glass: ["#3b444c","#c79a58"],
  dark: ["#26282b","#141517"],
  dial: ["#c9c3ae","#b9a878"],
  gold: ["#b8913f","#6d5628"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the Service public de Wallonie surface model and orthophotos, CC BY 4.0",
  note: "The tower only. The castle walls, chapel and houses around it stay with the base map.",
};

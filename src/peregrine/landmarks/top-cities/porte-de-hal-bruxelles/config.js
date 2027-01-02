// Halle Gate, Brussels. Dimensions and their evidence: docs/3d-top-cities-porte-de-hal-bruxelles.md
export const SPEC = {
  id: "porte-de-hal-bruxelles",
  name: "Halle Gate",
  kind: "building",
  ready: true,
  origin: [4.3449,50.833018],
  height: 42,
  padM: 24,
  frontageBearing: 8.5,
  belowGradeM: 1,
  terrainPad: {"rings":[[[4.3447648,50.8331761],[4.3451024,50.8331442],[4.345073,50.8330198],[4.3447354,50.8330517]]],"refs":[[4.3448274,50.8331974],[4.3450525,50.8331762]],"datum":"median","featherM":4},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#d3ccbd","#6b6455"],
  trim: ["#bfb7a6","#5d5649"],
  relief: ["#9d9584","#514b3f"],
  slate: ["#474c55","#1f2328"],
  glass: ["#3c444b","#c79a58"],
  door: ["#4b3a2c","#8a673c"],
  copper: ["#6e4c40","#38271f"],
  iron: ["#33363a","#181a1c"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on Digitaal Vlaanderen DHMV II and orthophotos",
  note: "The gate tower only. The park, the ditch and the footbridge on the south side stay with the base map.",
};

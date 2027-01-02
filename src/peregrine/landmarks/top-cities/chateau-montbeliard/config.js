// Château des ducs de Wurtemberg, Montbéliard. Dimensions and their evidence: docs/3d-top-cities-chateau-montbeliard.md
export const SPEC = {
  id: "chateau-montbeliard",
  name: "Château des ducs de Wurtemberg",
  kind: "building",
  ready: true,
  origin: [6.80101,47.5094],
  height: 50,
  padM: 50,
  frontageBearing: 153,
  corner: [-4,4],
  turnDeg: 153,
  nearM: 700,
  belowGradeM: 0,
  terrainPad: {"rings":[[[6.8007223,47.5090616],[6.8013503,47.5092777],[6.8014679,47.5093988],[6.8014426,47.5095313],[6.8012991,47.5096029],[6.801001,47.5096616],[6.8008884,47.5096329],[6.8008656,47.5095444],[6.8004627,47.5094057]]],"refs":[[6.80149,47.5095476],[6.80141,47.5092579],[6.8010425,47.5091516],[6.8010364,47.5096939],[6.8013579,47.5096634]],"datum":"median","featherM":8},
};
// Material: [day, night].
const COLOURS = {
  render: ["#d8cec4","#6e665f"],
  frame: ["#96604f","#4d352e"],
  window: ["#3d4a52","#c99d5b"],
  tan: ["#9c8a70","#6e5c42"],
  white: ["#d9d4c6","#7a7364"],
  rampart: ["#b3ac9d","#5a554b"],
  rock: ["#7d7a6c","#35352f"],
  tile: ["#5e4339","#33241f"],
  slate: ["#474d55","#272b31"],
  copper: ["#6d9282","#38504a"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The castle on its rock: the two round towers, the scrolled gable, the long wing and the terraces that carry them.",
};

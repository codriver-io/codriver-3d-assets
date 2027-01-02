// Palais Rohan, Strasbourg. Dimensions and their evidence: docs/3d-top-cities-palais-rohan-strasbourg.md
export const SPEC = {
  id: "palais-rohan-strasbourg",
  name: "Palais Rohan",
  kind: "building",
  ready: true,
  origin: [7.752203,48.581027],
  height: 27,
  padM: 40,
  frontageBearing: 327,
  belowGradeM: 3.2,
  terrainPad: {"rings":[[[7.7515599,48.5811594],[7.7515698,48.5811753],[7.7517463,48.5812512],[7.751875,48.5813052],[7.7520038,48.5813591],[7.7521325,48.5814131],[7.7522613,48.5814671],[7.7522853,48.5814737],[7.7524215,48.5814487],[7.7525578,48.5814237],[7.7525818,48.5814171],[7.7526542,48.5813196],[7.7527265,48.5812222],[7.7527989,48.5811247],[7.7528712,48.5810272],[7.7529436,48.5809298],[7.7529436,48.580898],[7.7528046,48.5808367],[7.7526656,48.5807754],[7.7525323,48.5807216],[7.7523989,48.5806678],[7.7522656,48.5806139],[7.7521322,48.5805601],[7.7520842,48.5805601],[7.7520012,48.580638],[7.7519183,48.5807159],[7.7518353,48.5807938],[7.7517224,48.5809023],[7.7516095,48.5810107],[7.7515996,48.5810266]]],"refs":[[7.751831,48.581297],[7.752059,48.581395]],"datum":"median","featherM":12},
};
// Material: [day, night].
const COLOURS = {
  stone: ["#c9bea8","#6d624d"],
  trim: ["#d3c9b4","#776b55"],
  base: ["#b08c78","#5c473c"],
  slate: ["#59606a","#262c35"],
  copper: ["#8fb5a3","#475d54"],
  zinc: ["#969b9e","#464b4f"],
  chimney: ["#b9a68c","#625744"],
  statue: ["#c2b59c","#6b6150"],
  glass: ["#4c5963","#cf9f59"],
  door: ["#4a3e36","#241e1b"],
  iron: ["#33383a","#1b1e1f"],
  cobble: ["#aca396","#575045"],
  void: ["#312c28","#1b1816"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The palace round its court, without the river terrace and its balustrade, which stay with the base map.",
};

// Château de Pau, Pau. Dimensions and their evidence: docs/3d-top-cities-chateau-de-pau.md
export const SPEC = {
  id: "chateau-de-pau",
  name: "Château de Pau",
  kind: "building",
  ready: true,
  origin: [-0.375555,43.294792],
  height: 39,
  padM: 60,
  frontageBearing: 75,
  terrainPad: {
    "rings": [[[-0.376096,43.2949999],[-0.37588,43.2950942],[-0.375787,43.2951135],[-0.3751101,43.2950679],[-0.3750154,43.2950585],[-0.3749624,43.2945759],[-0.3750318,43.294496],[-0.3755016,43.2945496],[-0.3756453,43.2945891],[-0.3760526,43.2947168],[-0.3761649,43.2947602]]],
    "refs": [[-0.375071,43.294969],[-0.375007,43.294796]],
    "datum": "median",
    "featherM": 10
  },
};
// Material: [day, night].
const COLOURS = {
  stone: ["#ccc3b0","#655d4f"],
  white: ["#eeebe3","#767061"],
  trim: ["#cfc6b4","#6e6757"],
  rubble: ["#a79c88","#544d42"],
  brick: ["#b08c79","#523e34"],
  brickDark: ["#a5806d","#4a3228"],
  slate: ["#494f58","#232932"],
  ridge: ["#5b6168","#2c323a"],
  glass: ["#3f464e","#c79a58"],
  void: ["#2c2a28","#1c1a19"],
  paving: ["#b2a996","#57524a"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "The castle proper; the moat bridge, terrace gardens and the Tour de la Monnaie below stay with the base map.",
};

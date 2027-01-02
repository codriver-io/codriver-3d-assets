// Gare de Pau, Pau. Dimensions and their evidence: docs/3d-top-cities-gare-de-pau.md
export const SPEC = {
  id: "gare-de-pau",
  name: "Gare de Pau",
  kind: "building",
  ready: true,
  origin: [-0.369762,43.29164],
  height: 14,
  padM: 80,
  frontageBearing: 17,
  terrainPad: {"rings":[[[-0.3704646,43.2915343],[-0.3704275,43.2916243],[-0.3703904,43.2917143],[-0.3703533,43.2918043],[-0.3703223,43.2918774],[-0.3702914,43.2918999],[-0.3701467,43.2918681],[-0.3700021,43.2918363],[-0.3698574,43.2918045],[-0.3697127,43.2917727],[-0.3695681,43.2917409],[-0.3694234,43.2917091],[-0.3692787,43.2916773],[-0.3691341,43.2916455],[-0.3689894,43.2916138],[-0.3689585,43.2915913],[-0.3689646,43.2915556],[-0.3690078,43.2914452],[-0.3690543,43.2913466],[-0.3691008,43.2912481],[-0.369137,43.2912202],[-0.3692811,43.2912526],[-0.3694252,43.291285],[-0.3695692,43.2913174],[-0.3697133,43.2913498],[-0.3698574,43.2913822],[-0.3700015,43.2914146],[-0.3701455,43.291447],[-0.3702896,43.2914794],[-0.3704337,43.2915118]]],"refs":[[-0.3702914,43.2918999],[-0.3693526,43.2914806]],"datum":"median","featherM":14},
};
// Material: [day, night].
const COLOURS = {
  wall: ["#e2dbcf","#7c705e"],
  wallShade: ["#b5a994","#5e5548"],
  trim: ["#d2cdc2","#77726a"],
  slate: ["#868c91","#272d35"],
  zinc: ["#8d9296","#454b52"],
  metal: ["#9ba1a3","#474d53"],
  metalLight: ["#c2c4c1","#5a5f63"],
  skylight: ["#7f8c94","#a08a62"],
  canopy: ["#a7adab","#6a6350"],
  gable: ["#6d7a82","#a98a58"],
  frame: ["#4a5354","#23282b"],
  glass: ["#3d474e","#d0a463"],
  clock: ["#f0ece0","#e8dcb8"],
  ink: ["#26282a","#1a1b1c"],
  paving: ["#a9a49a","#4a4843"],
  void: ["#2a2c2e","#17191b"],
};
const pick = (i) => Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v[i]]));
export const PALETTES = { light: pick(0), dark: pick(1) };
export const MANIFEST = {
  elevationDatum: "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  attribution: "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  note: "Main building and train shed only; tracks, platforms beyond the shed, the bus station and the bicycle shelter stay with the base map.",
};

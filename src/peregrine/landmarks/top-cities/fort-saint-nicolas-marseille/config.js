// Fort Saint-Nicolas, Marseille. Dimensions and their evidence: docs/3d-top-cities-fort-saint-nicolas-marseille.md
export const SPEC = {
  "id": "fort-saint-nicolas-marseille",
  "name": "Fort Saint-Nicolas",
  "kind": "building",
  "ready": true,
  "origin": [
    5.36262,
    43.29196
  ],
  "height": 46.6,
  "padM": 215,
  "nearM": 900,
  "frontageBearing": 90,
  "terrainPad": {"rings":[[[5.3623978,43.2923373],[5.3624596,43.2931368],[5.3622374,43.2933075],[5.3622744,43.2934242],[5.3624966,43.2935769],[5.3629285,43.2936758],[5.3631013,43.293038],[5.3634963,43.293011],[5.3636073,43.2927236],[5.3635086,43.2926786],[5.3637184,43.2923283]],[[5.3633605,43.2920319],[5.3637431,43.2920319],[5.3637184,43.2916905],[5.3636567,43.291403],[5.3635209,43.2911335],[5.3633605,43.2911335],[5.3633605,43.2917803]]],"refs":[[5.36262,43.2922385],[5.363052,43.2922295]],"datum":"median","featherM":25}
};
export const PALETTES = {
  "light": {
    "stone": "#cbb096",
    "trim": "#ddcfba",
    "deck": "#c9bfac",
    "rock": "#c8c2b4",
    "grass": "#90977a",
    "dark": "#5a4e44",
    "roof": "#9c664c"
  },
  "dark": {
    "stone": "#5f5650",
    "trim": "#686563",
    "deck": "#5a5753",
    "rock": "#5b5a57",
    "grass": "#434b35",
    "dark": "#2a2624",
    "roof": "#493228"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Vauban-era citadel over the entrance of the Vieux-Port, cut in two by the boulevard: pinkish limestone bastions and a square keep on a white cliff to the south, and the low harbour works with their pentagonal bastion to the north. The rock and the grass slopes are part of the model, because the flat map has no hill; in the 3D world the real ground hides most of them. The houses inside the works, the garden, masts and the yacht club at the foot are left out or stay as mapped. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};

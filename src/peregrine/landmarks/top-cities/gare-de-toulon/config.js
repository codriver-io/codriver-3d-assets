// Gare de Toulon, Toulon. Dimensions and their evidence: docs/3d-top-cities-gare-de-toulon.md
export const SPEC = {
  "id": "gare-de-toulon",
  "name": "Gare de Toulon",
  "kind": "building",
  "ready": true,
  "origin": [
    5.929631,
    43.12854
  ],
  "height": 15.6,
  "padM": 80,
  "nearM": 700,
  "frontageBearing": 209,
  "centre": [
    -8,
    19
  ],
  "axisDeg": 29,
  "terrainPad": {"rings":[[[5.9285065,43.1288306],[5.928583,43.1288017],[5.9285597,43.1287691],[5.9287688,43.1286886],[5.9287927,43.12872],[5.9290714,43.1286072],[5.929081,43.1286198],[5.9302711,43.1281465],[5.9301613,43.128002],[5.9299998,43.1280673],[5.9300296,43.1281066],[5.9299065,43.128102],[5.9297115,43.128112],[5.9290871,43.1283646],[5.9289599,43.1284603],[5.9287396,43.1285463],[5.9287575,43.1285699],[5.9284121,43.1287045]]],"refs":[[5.9289826,43.1283864],[5.9298438,43.128038]],"datum":"median","featherM":10}
};
export const PALETTES = {
  "light": {
    "stone": "#cfbf9f",
    "trim": "#dccfb2",
    "brick": "#9c5a4e",
    "panel": "#9c5a4e",
    "glass": "#4c5b62",
    "tile": "#b8795c",
    "zinc": "#9fa5a6",
    "iron": "#4a5254",
    "dial": "#f4f0e4",
    "white": "#dcdad3"
  },
  "dark": {
    "stone": "#615e54",
    "trim": "#67655e",
    "brick": "#432020",
    "panel": "#432020",
    "glass": "#e0b873",
    "tile": "#4f2b21",
    "zinc": "#4b5158",
    "iron": "#23282d",
    "dial": "#fff2c8",
    "white": "#676b70"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The station of the arsenal city: a pale pavilion with three tall glazed arches under a carved clock gable, long low wings of red brick between stone piers with tile roofs, and glass shop fronts under flat canopies. Tracks, platforms, trains and the footbridge are not modelled. Shop signs, operator marks and the name over the door are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};

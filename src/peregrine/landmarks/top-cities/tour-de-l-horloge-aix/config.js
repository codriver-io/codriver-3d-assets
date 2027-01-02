// Tour de l’Horloge and Hôtel de Ville, Aix-en-Provence, Aix-en-Provence. Dimensions and their evidence: docs/3d-top-cities-tour-de-l-horloge-aix.md
export const SPEC = {
  "id": "tour-de-l-horloge-aix",
  "name": "Tour de l’Horloge and Hôtel de Ville, Aix-en-Provence",
  "kind": "building",
  "ready": true,
  "origin": [
    5.4475,
    43.5298
  ],
  "height": 33,
  "padM": 45,
  "nearM": 600,
  "frontageBearing": 90,
  "centre": [
    -7,
    -6
  ],
  "tower": [
    18.6,
    -29.3
  ],
  "towerDeg": -13.5,
  "terrainPad": {"rings":[[[5.4476908,43.5300551],[5.4477007,43.5297227],[5.4471209,43.5296419],[5.4470676,43.5299222],[5.4471184,43.5299635]]],"refs":[[5.4477478,43.5299617],[5.4477602,43.5297641]],"datum":"median","featherM":8}
};
export const PALETTES = {
  "light": {
    "stone": "#d9b57e",
    "shell": "#d9b57e",
    "trim": "#e6cda0",
    "glass": "#566066",
    "door": "#6b4c35",
    "iron": "#3f4447",
    "tile": "#b98a68",
    "pave": "#c9bda8",
    "dial": "#5a4330",
    "cream": "#e2cc9c"
  },
  "dark": {
    "stone": "#665943",
    "shell": "#665943",
    "trim": "#6c6455",
    "glass": "#d0a35e",
    "door": "#32251c",
    "iron": "#1e2126",
    "tile": "#574437",
    "pave": "#5e5d59",
    "dial": "#2a2119",
    "cream": "#f0d9a0"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The clock tower of the old town gate, golden stone over an arched street with its clock, astronomical dial and wrought-iron bell cage, joined to the seventeenth-century town hall with its columned doorway, iron balcony and closed courtyard. The figures beside the clock, the season figure and the bust over the door are plain silhouettes. The dials carry hands but no numerals. Flags and the façade’s carved garlands are left out. Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it."
};

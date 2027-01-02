// Saint-Hyacinthe Cathedral. Dimensions and their evidence: docs/3d-top-cities-cathedrale-saint-hyacinthe.md
export const SPEC = {
  "id": "cathedrale-saint-hyacinthe",
  "name": "Saint-Hyacinthe Cathedral",
  "kind": "building",
  "ready": true,
  "origin": [-72.949, 45.6247],
  "height": 50.4,
  "padM": 50,
  "frontageBearing": 136,
  "terrainPad": {
    "rings": [[[-72.9500521,45.6251123],[-72.9499542,45.6252775],[-72.9498051,45.6253777],[-72.949569,45.6254461],[-72.9493329,45.6253777],[-72.9490779,45.625277],[-72.94889,45.6251766],[-72.9487417,45.6250687],[-72.9485171,45.6248039],[-72.9484192,45.6246387],[-72.9485171,45.6244735],[-72.9486777,45.6243657],[-72.9489138,45.6242973],[-72.9491499,45.6243657],[-72.9495242,45.6245078],[-72.9497817,45.6246259],[-72.9499065,45.6247167],[-72.9500044,45.6248819]]],
    "refs": [[-72.9486933,45.6245793],[-72.9487161,45.6245638],[-72.948739,45.6245484],[-72.9487619,45.6245329],[-72.9487848,45.6245175],[-72.9488076,45.624502],[-72.9488305,45.6244866]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#999a99",
    "trim": "#afafac",
    "base": "#aeaaa3",
    "glass": "#4d565d",
    "copper": "#6db39c",
    "roof": "#c6cdd0",
    "door": "#6b3826",
    "statue": "#dcdad4"
  },
  "dark": {
    "stone": "#4c4f54",
    "trim": "#595c62",
    "base": "#5e646c",
    "glass": "#c4a063",
    "copper": "#3d6868",
    "roof": "#758090",
    "door": "#3c2521",
    "statue": "#767e89"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Cathedral finished in 1880 with a front of 1906 by Napoléon Bourassa: rough grey stone, two square towers with green copper spires and corner pinnacles, a gable with a round window between them, and three deep entrance arches on paired columns. Carved capitals and tympana are plain. The side walls stand behind trees in every open photograph, so their windows are estimated. The bishop’s house and its link are not part of the model. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};

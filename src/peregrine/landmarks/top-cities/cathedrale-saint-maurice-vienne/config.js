// Cathédrale Saint-Maurice, Vienne. Dimensions and their evidence: docs/3d-top-cities-cathedrale-saint-maurice-vienne.md
export const SPEC = {
  "id": "cathedrale-saint-maurice-vienne",
  "name": "Cathédrale Saint-Maurice",
  "kind": "building",
  "ready": true,
  "origin": [4.87306, 45.52417],
  "height": 39.3,
  "padM": 78,
  "frontageBearing": 267,
  "terrainPad": {
    "rings": [
      [
        [4.8726347, 45.5243024],
        [4.8726416, 45.5243423],
        [4.8726737, 45.5243648],
        [4.872798, 45.5243726],
        [4.8729223, 45.5243804],
        [4.8730466, 45.5243882],
        [4.8731709, 45.524396],
        [4.8732952, 45.5244038],
        [4.8734195, 45.5244116],
        [4.8735438, 45.5244195],
        [4.8735565, 45.5244201],
        [4.8736924, 45.5244213],
        [4.8738283, 45.5244225],
        [4.8738604, 45.5244],
        [4.8739012, 45.5243256],
        [4.8739421, 45.5242511],
        [4.873943, 45.5242046],
        [4.8739274, 45.5241768],
        [4.8738666, 45.5240769],
        [4.8738402, 45.5240355],
        [4.8738175, 45.5240289],
        [4.8736742, 45.5240006],
        [4.8735309, 45.5239723],
        [4.8735118, 45.5239721],
        [4.8733763, 45.5239754],
        [4.8732408, 45.5239787],
        [4.8731053, 45.523982],
        [4.8729698, 45.5239853],
        [4.8728343, 45.5239886],
        [4.8726988, 45.5239918],
        [4.8726667, 45.5240143],
        [4.8726547, 45.5240537],
        [4.8726481, 45.5241366],
        [4.8726414, 45.5242195]
      ]
    ],
    "datum": "median",
    "featherM": 15,
    "refs": [
      [4.872798, 45.5243726],
      [4.8726667, 45.5240143]
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d6cbb4",
    "trim": "#e4dac4",
    "shell": "#9f9177",
    "tile": "#9a4f3a",
    "eaves": "#5a483c",
    "lead": "#a7a59c",
    "glass": "#474f5a",
    "void": "#38322d",
    "door": "#6b4432"
  },
  "dark": {
    "stone": "#736a59",
    "trim": "#847b68",
    "shell": "#5e5545",
    "tile": "#4f2b21",
    "eaves": "#2f2620",
    "lead": "#504e48",
    "glass": "#c0955a",
    "void": "#1c1917",
    "door": "#3a261d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The former cathedral of Vienne, built between the twelfth and the sixteenth century. The model shows the flamboyant west front with its three deep portals, pierced galleries and great window, the two square towers under wide low roofs, the long nave with its aisles and two tiers of flying buttresses, and the apse with its tall windows. The broad stairs that climb about three metres to the west terrace are left out, because they start below the ground plane of the model. The sculpture of the portals is reduced to stepped mouldings. The ground rises about two metres towards the apse, which the model does not follow. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};

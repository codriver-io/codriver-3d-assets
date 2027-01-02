// Église Saint-Nizier, Lyon. Dimensions and their evidence: docs/3d-top-cities-eglise-saint-nizier-lyon.md
export const SPEC = {
  "id": "eglise-saint-nizier-lyon",
  "name": "Église Saint-Nizier",
  "kind": "building",
  "ready": true,
  "origin": [4.833598, 45.764711],
  "height": 57.6,
  "padM": 56,
  "frontageBearing": 268,
  "terrainPad": {
    "rings": [
      [
        [4.8331952, 45.7647318],
        [4.833196, 45.7647453],
        [4.8332035, 45.7648103],
        [4.8332129, 45.7648262],
        [4.8332402, 45.7648523],
        [4.833293, 45.7648703],
        [4.8334216, 45.7648814],
        [4.8335502, 45.7648926],
        [4.8336789, 45.7649038],
        [4.8338075, 45.764915],
        [4.833951, 45.7649243],
        [4.8340748, 45.7649003],
        [4.8340976, 45.7648937],
        [4.8341745, 45.764847],
        [4.8341839, 45.7648311],
        [4.8341911, 45.764726],
        [4.8341983, 45.7646208],
        [4.8341889, 45.7646049],
        [4.8341127, 45.7645469],
        [4.8340899, 45.7645403],
        [4.8339749, 45.7645113],
        [4.8338497, 45.7645079],
        [4.8338367, 45.7645076],
        [4.8337039, 45.764514],
        [4.8335711, 45.7645204],
        [4.8334382, 45.7645268],
        [4.8333054, 45.7645331],
        [4.8332555, 45.7645469],
        [4.8332236, 45.7645699],
        [4.8332142, 45.7645858],
        [4.833201, 45.7646498],
        [4.8331999, 45.7646635]
      ]
    ],
    "datum": "median",
    "featherM": 20,
    "refs": [
      [4.8332129, 45.7648262],
      [4.8335711, 45.7645204]
    ]
  }
};
export const PALETTES = {
  "light": {
    "stone": "#d9cdb4",
    "trim": "#e6dcc6",
    "shell": "#b9ae98",
    "brick": "#b27459",
    "tile": "#7c6e5e",
    "lace": "#a59d8d",
    "slot": "#7a7267",
    "lead": "#a8a9a4",
    "glass": "#4a525b",
    "void": "#36302a",
    "door": "#5a3d2c",
    "shop": "#4a4038",
    "dial": "#2f3034"
  },
  "dark": {
    "stone": "#746b58",
    "trim": "#857c68",
    "shell": "#5e5748",
    "brick": "#5f3c30",
    "tile": "#40372f",
    "lace": "#5b564c",
    "slot": "#3b3731",
    "lead": "#50534f",
    "glass": "#c79a5c",
    "void": "#1b1816",
    "door": "#33241c",
    "shop": "#d9a45a",
    "dial": "#1e2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Flamboyant Gothic church of the Presqu’île, built from the fifteenth century on. The model shows its west front with the coffered Renaissance porch between two towers, the clock, the pink brick spire on the north and the open stone spire on the south, the tall nave with its flying buttresses, the transept with its great windows, and the five-sided choir above an arcaded terrace of shops. Tracery, crockets and pinnacles are simplified, and statues are reduced to turned masses. The south spire is a closed pyramid with dark slots in place of its real openwork. The nave windows are partly assumed, because the streets are too narrow for a full view. Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good."
};

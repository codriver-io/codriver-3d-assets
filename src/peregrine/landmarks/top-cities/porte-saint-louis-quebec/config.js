// Porte Saint-Louis. Dimensions and their evidence: docs/3d-top-cities-porte-saint-louis-quebec.md
export const SPEC = {
  "id": "porte-saint-louis-quebec",
  "name": "Porte Saint-Louis",
  "kind": "building",
  "ready": true,
  "origin": [-71.2113, 46.8094],
  "height": 24.2,
  "padM": 35,
  "frontageBearing": 230,
  "terrainPad": {
    "rings": [[[-71.2117696,46.8094686],[-71.2116696,46.8096338],[-71.2113653,46.809733],[-71.2111046,46.8096686],[-71.2109296,46.809554],[-71.210824,46.8093821],[-71.2109312,46.8091619],[-71.2109909,46.809127],[-71.2112322,46.8090586],[-71.2115169,46.8091323],[-71.2116696,46.8093034]]],
    "refs": [[-71.2113515,46.8092442],[-71.2113812,46.8092684],[-71.211411,46.8092926],[-71.2114407,46.8093169],[-71.2114704,46.8093411],[-71.2115001,46.8093654],[-71.2115298,46.8093896]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#8d8f8f",
    "dressed": "#aeafad",
    "copper": "#5b9c84",
    "iron": "#4f7d6e",
    "dark": "#33353a",
    "slab": "#9d9d9a",
    "grass": "#6b7a4b"
  },
  "dark": {
    "stone": "#4c5055",
    "dressed": "#5c6167",
    "copper": "#335c59",
    "iron": "#2d4b4c",
    "dark": "#1f232d",
    "slab": "#55595f",
    "grass": "#3c4937"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "City gate of 1880 in the ramparts of Old Québec: a wide flat arch over the street with battlements, a tall square tower with a green copper roof on one side, and a round turret with a pointed roof towards the old town. Only short lengths of the ramparts are modelled. The slope of the street (0.8 m through the gate) is left out, so the arch stands on level ground. The rough stone is one plain tone with dressed corners. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};

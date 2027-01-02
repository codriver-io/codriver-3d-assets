// Saint-Jérôme Cathedral. Dimensions and their evidence: docs/3d-top-cities-cathedrale-saint-jerome.md
export const SPEC = {
  "id": "cathedrale-saint-jerome",
  "name": "Saint-Jérôme Cathedral",
  "kind": "building",
  "ready": true,
  "origin": [-74.00183, 45.778],
  "height": 66.5,
  "padM": 55,
  "frontageBearing": 281,
  "terrainPad": {
    "rings": [[[-74.0027318,45.7779426],[-74.0026582,45.7782223],[-74.0025601,45.7783875],[-74.0023233,45.7784559],[-74.0020343,45.7784755],[-74.001844,45.7784511],[-74.0016072,45.7783827],[-74.0013816,45.7783121],[-74.0011677,45.7782019],[-74.0011347,45.7781683],[-74.0010366,45.7780031],[-74.0010417,45.7779339],[-74.0011398,45.7777687],[-74.0011906,45.7777439],[-74.0014274,45.7776755],[-74.0017126,45.7776229],[-74.0019545,45.7775979],[-74.0020824,45.7776142],[-74.0021342,45.7776209],[-74.002371,45.7776893],[-74.0026337,45.7777774]]],
    "refs": [[-74.0024967,45.7779768],[-74.0024856,45.7780167],[-74.0024745,45.7780566],[-74.0024633,45.7780964],[-74.0024522,45.7781363],[-74.0024411,45.7781762],[-74.00243,45.7782161]],
    "datum": "median",
    "featherM": 40
  }
};
export const PALETTES = {
  "light": {
    "stone": "#a6a8a9",
    "trim": "#bcbebe",
    "glass": "#5a6670",
    "silver": "#dbe1e6",
    "roof": "#bfc8cf",
    "louvre": "#4b5157",
    "door": "#a5382c",
    "base": "#969899"
  },
  "dark": {
    "stone": "#555960",
    "trim": "#61666c",
    "glass": "#c4a063",
    "silver": "#697587",
    "roof": "#5c697b",
    "louvre": "#2b333e",
    "door": "#5a2524",
    "base": "#4d5259"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Cathedral of 1899 on Place du Curé-Labelle: grey limestone walls, a single tall front tower with a silver belfry and spire over a columned porch, two round corner turrets with small silver spires, and transepts that end in round apses. The carved dormers of the spires are plain gablets. Windows of the choir and of the side walls are counted from two photographs only, the north side is drawn like the south side. The rectory joined to the south side stays the map’s own building. Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently."
};

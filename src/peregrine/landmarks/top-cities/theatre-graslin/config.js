// Théâtre Graslin, Nantes. Dimensions and their evidence: docs/3d-top-cities-theatre-graslin.md
export const SPEC = {
  "id": "theatre-graslin",
  "name": "Théâtre Graslin",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.56222,
    47.21365
  ],
  "height": 21.6,
  "padM": 48,
  "frontageBearing": 180,
  "terrainPad": {"rings":[[[-1.562158,47.2133127],[-1.5620786,47.2133127],[-1.5620588,47.2133398],[-1.5619993,47.2133669],[-1.5619993,47.2136925],[-1.5619794,47.2139503],[-1.5619993,47.2139638],[-1.562148,47.2139774],[-1.5622968,47.2139774],[-1.5624258,47.2139706],[-1.5624456,47.213957],[-1.5624654,47.2133737],[-1.5624258,47.2133602],[-1.5623861,47.2133195]]],"refs":[[-1.562086,47.213266],[-1.56235,47.213266]],"datum":"median","featherM":15}
};
export const PALETTES = {
  "light": {
    "stone": "#e1dccf",
    "trim": "#ebe7dc",
    "relief": "#d6cfbf",
    "step": "#a69a86",
    "glass": "#46525f",
    "void": "#35383b",
    "door": "#54504a",
    "slate": "#59606a",
    "lead": "#8a8f93"
  },
  "dark": {
    "stone": "#7e7972",
    "trim": "#847f79",
    "relief": "#787269",
    "step": "#5d554a",
    "glass": "#b98f56",
    "void": "#6f5232",
    "door": "#2f2c29",
    "slate": "#32353a",
    "lead": "#4d4f51"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The city theatre: eight tall Corinthian columns above a flight of steps, a dark glazed porch between two inscribed panels, and a stepped attic lined with eight statues, in front of a long plain block under a low slate roof. The inscriptions, banners, lamps, posters and the fountain of the square are left out. Cityscape: verified. Full 3D world: verified."
};

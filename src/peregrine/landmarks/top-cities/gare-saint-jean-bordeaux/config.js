// Gare Saint-Jean, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-gare-saint-jean-bordeaux.md
export const SPEC = {
  "id": "gare-saint-jean-bordeaux",
  "name": "Gare Saint-Jean",
  "kind": "building",
  "ready": true,
  "origin": [
    -0.5565,
    44.8259
  ],
  "height": 27.5,
  "padM": 60,
  "nearM": 750,
  "frontageBearing": 285
};
export const PALETTES = {
  "light": {
    "stone": "#d9cdb2",
    "trim": "#e6dcc4",
    "slate": "#4c535c",
    "zinc": "#8f9aa3",
    "shed": "#7f8b95",
    "roofGlass": "#5d6c78",
    "steel": "#5b93b5",
    "iron": "#3c4145",
    "glass": "#48525a",
    "door": "#6b3731",
    "white": "#efece2",
    "void": "#2c2f33"
  },
  "dark": {
    "stone": "#8a7f68",
    "trim": "#988d75",
    "slate": "#2b3138",
    "zinc": "#525b63",
    "shed": "#46505a",
    "roofGlass": "#6f6a55",
    "steel": "#3a627b",
    "iron": "#24282c",
    "glass": "#d3a55f",
    "door": "#4a2723",
    "white": "#d9d3bd",
    "void": "#5d4a2f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Bordeaux’s main station, opened in 1898: a long pale limestone front with a central departures hall of nine tall arched windows under a steep slate roof with a clock, a glass marquise, two hotel-like pavilions with mansard roofs, low wings, and behind them one iron and glass train shed 298 m long and 56 m wide. The carved figures, pilaster capitals, station lettering and the platforms inside the shed are left out. The low glass roof over the tram stop, the free-standing platform canopies and the Belcier hall across the tracks are not part of the model. Cityscape: verified. Full 3D world: verified."
};

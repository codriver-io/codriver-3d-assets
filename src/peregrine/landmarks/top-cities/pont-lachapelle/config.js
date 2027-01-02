// Pont Lachapelle. Dimensions and their evidence: docs/3d-top-cities-pont-lachapelle.md
export const SPEC = {
  "id": "pont-lachapelle",
  "name": "Pont Lachapelle",
  "kind": "bridge",
  "ready": true,
  "origin": [-73.72833, 45.53306],
  "height": 26,
  "padM": 60,
  "frontageBearing": 51,
  "footprintless": true
};
export const PALETTES = {
  "light": {
    "steel": "#a9b5bb",
    "shadow": "#6d777c",
    "concrete": "#bfbbb0",
    "stone": "#b3ab99",
    "asphalt": "#6a6c6e",
    "walk": "#b9b6ad",
    "rail": "#c2cacc",
    "paint": "#eceae0"
  },
  "dark": {
    "steel": "#5c6a7a",
    "shadow": "#3d4754",
    "concrete": "#676d74",
    "stone": "#616466",
    "asphalt": "#3b414c",
    "walk": "#646a72",
    "rail": "#697584",
    "paint": "#7f8790"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Twin bridges of route 117 over the Rivière des Prairies between Montréal and Laval: a riveted steel cantilever truss of 1930 whose top chord rises to a peak over each river pier, and beside it three white-grey steel tied arches of 1976, the middle one 26 m above the river, both on the same long piers. Rivets, lattice faces and gusset plates are left out. The panel layout is read from the aerial picture; the exact member sizes are estimated from photographs. The access ramps on both banks are flat-map ramps, not the real street levels. Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river."
};

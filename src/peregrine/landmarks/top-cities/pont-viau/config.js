// Pont Viau. Dimensions and their evidence: docs/3d-top-cities-pont-viau.md
export const SPEC = {
  "id": "pont-viau",
  "name": "Pont Viau",
  "kind": "bridge",
  "ready": true,
  "origin": [-73.67553, 45.55739],
  "height": 22.8,
  "padM": 60,
  "frontageBearing": 23,
  "footprintless": true
};
export const PALETTES = {
  "light": {
    "concrete": "#beb8a8",
    "asphalt": "#66686b",
    "walk": "#c4c1b7",
    "barrier": "#dcdedb",
    "rail": "#4a4f54",
    "paint": "#ebe9df",
    "yellow": "#d8b04a",
    "bus": "#935a52",
    "pole": "#a9b1b4",
    "sign": "#3a6b52",
    "lamp": "#eef0ea"
  },
  "dark": {
    "concrete": "#676b6f",
    "asphalt": "#393f4a",
    "walk": "#6a7078",
    "barrier": "#76808d",
    "rail": "#2b3037",
    "paint": "#7e8690",
    "yellow": "#746736",
    "bus": "#5b3838",
    "pole": "#5c6776",
    "sign": "#234336",
    "lamp": "#ffdd9c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Road bridge of 1930 between Ahuntsic and Laval, rebuilt in 1962 and widened in 1993: a row of flat open-spandrel concrete arches with slender cross-walls over low rounded river piers, and a wide deck carried past them on brackets, with a bus lane between yellow lines in the middle. The piers at both banks are hidden by trees on every picture found, so the two outer half-spans are estimated from the rhythm of the visible piers. Bracket and cross-wall spacing is estimated from photographs. The access ramps on both banks are flat-map ramps, steeper than the real streets, so the quay roads under the end spans have less headroom than in reality. Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river."
};

// Pont Médéric-Martin. Dimensions and their evidence: docs/3d-top-cities-pont-mederic-martin.md
export const SPEC = {
  "id": "pont-mederic-martin",
  "name": "Pont Médéric-Martin",
  "kind": "bridge",
  "ready": true,
  "origin": [-73.7122, 45.5402],
  "height": 27.2,
  "padM": 60,
  "frontageBearing": 41,
  "footprintless": true
};
export const PALETTES = {
  "light": {
    "concrete": "#b9b5aa",
    "girder": "#8fa3b0",
    "rib": "#7f94a2",
    "asphalt": "#66686b",
    "barrier": "#d3d0c6",
    "paint": "#ebe9df",
    "yellow": "#d8b04a",
    "pole": "#a9b1b4",
    "lamp": "#eef0ea"
  },
  "dark": {
    "concrete": "#646a70",
    "girder": "#4e6074",
    "rib": "#46576b",
    "asphalt": "#393f4a",
    "barrier": "#727881",
    "paint": "#7e8690",
    "yellow": "#746736",
    "pole": "#5c6776",
    "lamp": "#ffdd9c"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Eight-lane motorway bridge of autoroute 15 between Laval and Montréal (1958, doubled on its west side in 1976): long blue-grey steel plate girders with close stiffeners, carried over the Rivière des Prairies by broad concrete piers that open into pairs of V-shaped legs. Only one freely licensed photograph shows the bridge from the side. The river piers stand at an even 78 m, read from one visible pier foot, the deck joints and that photograph; the piers on land follow the joints and keep clear of the riverside streets, and their shape is estimated. In reality both ends stand on banks 13 m above the river. On the flat map the deck comes down over its land spans and continues in ramps, so it stands lower than the real one near the ends. Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river."
};

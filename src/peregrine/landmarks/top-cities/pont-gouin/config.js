// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Gouin. Dimensions and their evidence: docs/3d-top-cities-pont-gouin.md
export const SPEC = {
  "id": "pont-gouin",
  "name": "Pont Gouin",
  "kind": "bridge",
  "ready": true,
  "origin": [-73.24662, 45.30611],
  "height": 34.2,
  "padM": 60,
  "frontageBearing": 260,
  "footprintless": true
};
export const PALETTES = {
  "light": {
    "white": "#e9ebea",
    "steel": "#a9b1b4",
    "concrete": "#bdb9af",
    "asphalt": "#66686a",
    "walk": "#b5b2aa",
    "rail": "#aeb8ba",
    "paint": "#ece9dc",
    "yellow": "#d8b04a",
    "glass": "#3f7a58",
    "pole": "#a3aaac",
    "lamp": "#f1ead2"
  },
  "dark": {
    "white": "#7d8796",
    "steel": "#5c6776",
    "concrete": "#666c73",
    "asphalt": "#393f4a",
    "walk": "#626870",
    "rail": "#5e6b7a",
    "paint": "#7f868e",
    "yellow": "#746736",
    "glass": "#c4a063",
    "pole": "#596471",
    "lamp": "#818788"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR (Open Government Licence – Canada)",
  "note": "Road bridge of 2019 over the Richelieu between Saint-Jean and Iberville: a low steel girder bridge on six river piers, and at its west end a white drawbridge over the Chambly Canal, with two leaning masts, long overhead arms and a massive counterweight hanging over the road. The number and depth of the river girders are estimated, because no open picture shows the underside. The real town and river banks stand 3 to 4 m above the river; on the flat map the bridge is about 1.5 m lower at its west end and comes down to street level with two ramps. The operator’s cabin is a plain box and the wall painting beside it is left out. Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river."
};

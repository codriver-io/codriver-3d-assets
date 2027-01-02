// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade de la Beaujoire, Nantes. Dimensions and their evidence: docs/3d-top-cities-stade-de-la-beaujoire.md
export const SPEC = {
  "id": "stade-de-la-beaujoire",
  "name": "Stade de la Beaujoire",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.52475,
    47.25602
  ],
  "height": 37,
  "padM": 122,
  "frontageBearing": 270,
  "terrainPad": {"rings":[[[-1.5247699,47.2551337],[-1.5244125,47.2551541],[-1.5243133,47.2551744],[-1.5242934,47.255188],[-1.524075,47.2552355],[-1.5238765,47.2553576],[-1.5238567,47.2553576],[-1.5237872,47.255405],[-1.5236383,47.255595],[-1.5235787,47.2557984],[-1.5235688,47.2558934],[-1.5235688,47.2560833],[-1.5235886,47.2562258],[-1.523668,47.2564292],[-1.5237375,47.2565174],[-1.5237971,47.2566327],[-1.5239559,47.2567345],[-1.5239758,47.2567345],[-1.5240552,47.2567955],[-1.5241346,47.2568226],[-1.524214,47.2568362],[-1.5243728,47.2568905],[-1.5246805,47.2569176],[-1.5250677,47.256904],[-1.5253853,47.2568159],[-1.5256434,47.2566395],[-1.5256732,47.2565853],[-1.525693,47.2565785],[-1.5257427,47.2564971],[-1.5257625,47.2564903],[-1.5258022,47.256436],[-1.5258717,47.2562325],[-1.5258817,47.2560969],[-1.5258618,47.2558324],[-1.5258122,47.255595],[-1.5257725,47.2555543],[-1.5257725,47.2555339],[-1.5257328,47.2554932],[-1.5256732,47.2553847],[-1.5253555,47.2552219],[-1.5252861,47.2552151],[-1.5250379,47.2551541]]],"refs":[[-1.525957,47.25593],[-1.525957,47.25611]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "roof": "#7a8286",
    "white": "#dfe2df",
    "rim": "#5f8f74",
    "steel": "#4b5054",
    "dark": "#3a3e40",
    "concrete": "#b7b3a9",
    "fin": "#c4c0b5",
    "panel": "#8d8f8d",
    "glass": "#53626b",
    "seat": "#3f7a59",
    "seatb": "#d3b53a",
    "grass": "#5f8a45",
    "ground": "#8d8a7c",
    "line": "#eceee9"
  },
  "dark": {
    "roof": "#44484a",
    "white": "#7d7c7b",
    "rim": "#354f40",
    "steel": "#2a2c2e",
    "dark": "#202223",
    "concrete": "#66625d",
    "fin": "#6e6a64",
    "panel": "#4f4f4e",
    "glass": "#b98f56",
    "seat": "#234331",
    "seatb": "#766420",
    "grass": "#354c26",
    "ground": "#4f4c44",
    "line": "#848380"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Nantes football ground: an oval bowl whose roof undulates from two low ends up to a tall western stand, with a green rim round the pitch, a white rim outside, yellow and green seats and raking concrete blades. Club names, advertising, floodlights, screens, ticket booths and the training ground are left out. Cityscape: verified. Full 3D world: verified."
};

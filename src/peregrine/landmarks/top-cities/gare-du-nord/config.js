// Gare du Nord, Paris. Dimensions and their evidence: docs/3d-top-cities-gare-du-nord.md
import { FOOTPRINTS } from './footprint.js';

export const SPEC = {
  "id": "gare-du-nord",
  "name": "Gare du Nord",
  "kind": "building",
  "ready": true,
  "origin": [
    2.355,
    48.88
  ],
  "height": 41,
  "padM": 150,
  "frontageBearing": 197.4,
  // Pad on the outline, level with the square before the middle doors: a round pad fell to the low ground north of the shed, 3.4 m under the square.
  "terrainPad": { rings: FOOTPRINTS, refs: [[2.354706, 48.880104], [2.354967, 48.880050]], datum: 'median', featherM: 25 }
};
export const PALETTES = {
  "light": {
    "stone": "#d9c8a4",
    "trim": "#e3d5b6",
    "glass": "#6f8a8a",
    "door": "#7ea09c",
    "shed": "#8c7a6b",
    "zinc": "#8d959a",
    "skylight": "#a9bbbc",
    "steel": "#6f7674",
    "clock": "#efe9da",
    "void": "#3f4646",
    "flag": "#a8433c",
    "flagblue": "#2f4a7a"
  },
  "dark": {
    "stone": "#7c725e",
    "trim": "#887d68",
    "glass": "#a88a56",
    "door": "#8f7a50",
    "shed": "#4b423b",
    "zinc": "#50565b",
    "skylight": "#77735f",
    "steel": "#3f4443",
    "clock": "#a8a394",
    "void": "#22282a",
    "flag": "#612b29",
    "flagblue": "#1d2c48"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The northern railway terminus of Paris, built in 1861-1866 to designs by Jacques Ignace Hittorff: a broad gabled stone front with three great arched windows, giant paired pilasters, nine crowning statues and two gabled end pavilions, before a wide iron train shed. Capitals, friezes and statues are simplified and the lettering is left out. The shed is closed on the track side by plain glazing. The suburban hall on the east side is a simplified glass and steel block. Cityscape: verified. Full 3D world: verified."
};

// Gare de Lyon-Perrache (Alexis Cendrier, 1857). Dimensions and their evidence: docs/3d-top-cities-gare-de-lyon-perrache.md
import { FOOTPRINTS } from './footprint.js';
// The pad's level is the forecourt before the main doors.
export const SPEC = {
  "id": "gare-de-lyon-perrache",
  "name": "Gare de Lyon-Perrache",
  "kind": "building",
  "ready": true,
  "origin": [
    4.8259,
    45.7486
  ],
  "height": 21,
  "padM": 240,
  "frontageBearing": 31,
  "terrainPad": { rings: FOOTPRINTS, refs: [[4.825823, 45.748655], [4.826043, 45.748563]], datum: 'median', featherM: 20 }
};
export const PALETTES = {
  "light": {
    "stone": "#d8d0bf",
    "trim": "#fbeed2",
    "zinc": "#737e85",
    "glazing": "#96afb8",
    "glass": "#4c5d66",
    "iron": "#5f8a87",
    "paving": "#8a857c",
    "rail": "#57514a",
    "lamp": "#f2eedf"
  },
  "dark": {
    "stone": "#9a917c",
    "trim": "#a89d7f",
    "zinc": "#4f585e",
    "glazing": "#6f7f86",
    "glass": "#c79a58",
    "iron": "#3b5756",
    "paving": "#484644",
    "rail": "#2f2c29",
    "lamp": "#fff2c8"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lyon's first great station, opened in 1857 to the plans of Alexis Cendrier: a long stone passenger building facing north-east with gabled end pavilions and a taller centre block with arched windows and a clock, and two iron and glass train sheds behind it. The model shows the building, its marquise, both sheds and the platform roofs; the 1976 transport interchange is not part of it. Facade detail is simplified: carved relief is a few faceted bosses, the clock has no numerals, the lettering is omitted. The rear of the building and the far (south-west) facades are plain. The sheds are drawn as pitched roofs on columns with flat glazed gable screens; the iron trusses are only suggested. The arcaded east wing and the low west wing are regularised. The embankment walls and ramps are not modelled. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

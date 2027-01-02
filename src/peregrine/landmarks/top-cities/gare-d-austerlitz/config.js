// Gare d'Austerlitz, Paris. Dimensions and their evidence: docs/3d-top-cities-gare-d-austerlitz.md
import { FOOTPRINTS } from './footprint.js';

export const SPEC = {
  "id": "gare-d-austerlitz",
  "name": "Gare d'Austerlitz",
  "kind": "building",
  "ready": true,
  "origin": [
    2.3652,
    48.8424
  ],
  "height": 32.3,
  "padM": 170,
  "frontageBearing": 60,
  // Pad on the outline, level with the pavement before the clock pavilion: a round pad fell to the river quay and sank the streets by up to 6 m.
  "terrainPad": { rings: FOOTPRINTS, refs: [[2.366405, 48.842468], [2.366529, 48.842318]], datum: 'median', featherM: 20 }
};
export const PALETTES = {
  "light": {
    "stone": "#cfbf9c",
    "trim": "#ddd0b1",
    "slate": "#4b525c",
    "zinc": "#96a1a6",
    "glass": "#6f858f",
    "teal": "#46918f",
    "red": "#7c3f39",
    "dark": "#30363c",
    "iron": "#7f898e",
    "clock": "#efece2",
    "flag": "#2f4a86"
  },
  "dark": {
    "stone": "#736a56",
    "trim": "#7d745f",
    "slate": "#2b3038",
    "zinc": "#4a5257",
    "glass": "#8b7a4e",
    "teal": "#2a5554",
    "red": "#4a2623",
    "dark": "#15191d",
    "iron": "#3f474c",
    "clock": "#e6dcb8",
    "flag": "#1d2c4f"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The station built for the Orléans railway between 1862 and 1867. A stone front with a clock pavilion looks over the quay, and the metro crosses the building through a turquoise iron arch into the 280 m long iron train hall. Carved groups, medallions and shields are simple shapes, the building works on the west side are left out, and lettering is not drawn. Cityscape: verified. Full 3D world: verified."
};

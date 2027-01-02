// Place de la Bourse, Bordeaux. Dimensions and their evidence: docs/3d-top-cities-place-de-la-bourse-bordeaux.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  "id": "place-de-la-bourse-bordeaux",
  "name": "Place de la Bourse",
  "kind": "building",
  "ready": true,
  "origin": [
    -0.5697,
    44.8415
  ],
  "height": 37,
  "padM": 60,
  // The whole square, or the open ground comes up through it: the open terrain behind has the roofs in it.
  terrainPad: { rings: [FOOTPRINTS[0], [[-0.571156,44.842038],[-0.57114,44.841864],[-0.571021,44.841173],[-0.570999,44.841135],[-0.570036,44.840312],[-0.569982,44.840297],[-0.569875,44.840314],[-0.569588,44.840375],[-0.569448,44.840406],[-0.569394,44.840422],[-0.569372,44.84046],[-0.569619,44.84133],[-0.569873,44.841838],[-0.570276,44.842553],[-0.570298,44.842591],[-0.570358,44.842609],[-0.570406,44.842603],[-0.570763,44.842522],[-0.570898,44.842491],[-0.570951,44.842476],[-0.570995,44.842462],[-0.571021,44.842419]]], refs: [[-0.5694, 44.8416], [-0.5697, 44.8422]], datum: 'median', featherM: 12 },
 
  "nearM": 750,
  "frontageBearing": 70.5
};
export const PALETTES = {
  "light": {
    "stone": "#d6c9ab",
    "trim": "#e3d8bd",
    "slate": "#4a5058",
    "zinc": "#8b959c",
    "glass": "#4a545c",
    "door": "#8c8f8a",
    "shade": "#8d8268",
    "iron": "#33373a",
    "roofGlass": "#76848a",
    "bronze": "#5b5748",
    "water": "#6f8c93"
  },
  "dark": {
    "stone": "#9a8a66",
    "trim": "#ab9b76",
    "slate": "#2a2f36",
    "zinc": "#4e575e",
    "glass": "#c79a58",
    "door": "#5a5240",
    "shade": "#5b5038",
    "iron": "#202326",
    "roofGlass": "#7a7150",
    "bronze": "#3c3a30",
    "water": "#33464d"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The royal square opened to the Garonne between 1730 and 1755: a half octagon of pale limestone fronts with an arcaded ground floor, tall first-floor windows, balustrades and slate mansard roofs, the Palais de la Bourse on the north side, the Hôtel des Fermes (customs house) on the south side, a small free-standing pavilion in the middle, columned pediments and domed belvederes, and the Three Graces fountain. The water mirror across the quay road is not part of the model. The carved masks, pediment reliefs, capitals and window ironwork are simplified; the vases are plain; the inner courts and rear walls are plain. The avant-corps of the north front of the Palais are drawn like those of the square. Cityscape: verified. Full 3D world: verified."
};

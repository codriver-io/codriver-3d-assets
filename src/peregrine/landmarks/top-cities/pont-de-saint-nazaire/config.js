// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de Saint-Nazaire, Saint-Nazaire. Dimensions and their evidence: docs/3d-top-cities-pont-de-saint-nazaire.md
import { FOOTPRINTS } from './footprint.js';

export const SPEC = {
  "id": "pont-de-saint-nazaire",
  "name": "Pont de Saint-Nazaire",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -2.1669,
    47.2806
  ],
  "height": 125,
  "padM": 1950,
  "nearM": 2400,
  "frontageBearing": 240,
  "rangeM": 9000,
  "terrainPolicy": "absolute-deck",
  "belowGradeM": 0
};
export const PALETTES = {
  "light": {
    "concrete": "#928d82",
    "dark": "#5d5f5e",
    "walk": "#b1aea6",
    "asphalt": "#565b60",
    "paint": "#dcdcd6",
    "steel": "#7d93a3",
    "blue": "#2f62a8",
    "red": "#b23a34",
    "white": "#e9e8e2",
    "cable": "#a9b1b6",
    "lamp": "#e8e0c4"
  },
  "dark": {
    "concrete": "#57554f",
    "dark": "#26292b",
    "walk": "#55565a",
    "asphalt": "#2b2f34",
    "paint": "#8d9092",
    "steel": "#465561",
    "blue": "#203f6b",
    "red": "#6f2925",
    "white": "#8b8c8a",
    "cable": "#6d777d",
    "lamp": "#ffd591"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local flat-map y=0 is the low land at both ends (about 1.9 m above the French levelling datum); the road surface comes down to it over the first and last 190 m and has its crest at 61.8 m. No Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 3,356 m road bridge over the mouth of the Loire, opened in 1975: an S-shaped line of paired concrete piers rising to a 404 m cable-stayed span between two red and white steel pylons. Stay anchor distances, the section of the girders and the H-shaped piers are estimated from photographs and the published counts. Bearings, the measuring gear on the pylons and road signs are left out. The real abutments stand on embankments of 5 to 6 m that the map does not have: the ends of the viaducts come down instead."
};

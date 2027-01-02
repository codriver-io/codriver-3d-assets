// Hôtel-Dieu Saint-Jacques, Toulouse. Dimensions and their evidence: docs/3d-top-cities-hotel-dieu-saint-jacques-toulouse.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  "id": "hotel-dieu-saint-jacques-toulouse",
  "name": "Hôtel-Dieu Saint-Jacques",
  "kind": "building",
  "ready": true,
  "origin": [
    1.4372,
    43.5996
  ],
  "height": 27,
  "padM": 30,
  // The whole site, courts included: a round pad left the ground 2.6 m up in the west courts.
  terrainPad: { rings: [FOOTPRINTS[0], [[1.435277,43.60026],[1.435299,43.600222],[1.43642,43.599077],[1.436473,43.599062],[1.436748,43.599118],[1.43741,43.599268],[1.437627,43.599323],[1.43768,43.599339],[1.437702,43.599377],[1.437674,43.59999],[1.437652,43.600028],[1.437526,43.60015],[1.436162,43.600609],[1.436109,43.600625],[1.436057,43.600609],[1.435453,43.600374],[1.435299,43.600298]]], refs: [[1.437267,43.599975],[1.436109,43.600571]], datum: 'median', featherM: 12 },
 
  "frontageBearing": 62
};
export const PALETTES = {
  "light": {
    "brick": "#9a604e",
    "brickDark": "#73463a",
    "stone": "#bda88b",
    "tile": "#8f5844",
    "white": "#dcd8cd",
    "glass": "#56636a",
    "door": "#4b3a30",
    "grey": "#8f9698"
  },
  "dark": {
    "brick": "#7a4a37",
    "brickDark": "#53312a",
    "stone": "#8f7f66",
    "tile": "#4a2c24",
    "white": "#8d8573",
    "glass": "#d9a35a",
    "door": "#33271f",
    "grey": "#4a4f52"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The old hospital beside the Pont Neuf: a long brick river front bent in the middle under a small pediment and bell turret, two wings round the garden court, and the stump of the medieval Daurade bridge in the water. The river lies 3.3 m below the court; on the flat map both are at one level, so the foot of the river wall is not shown. The garden, the quay wall and the gatehouse are left out. The facades of the western courts are estimated: no free photograph shows them. Cityscape: verified. Full 3D world: verified."
};

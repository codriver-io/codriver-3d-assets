// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Rennes, Rennes. Dimensions and their evidence: docs/3d-top-cities-gare-de-rennes.md
export const SPEC = {
  "id": "gare-de-rennes",
  "name": "Gare de Rennes",
  "kind": "building",
  "ready": true,
  "origin": [
    -1.67228,
    48.1034
  ],
  "height": 19.5,
  "padM": 100,
  "frontageBearing": -12,
  "terrainPad": {"rings":[[[-1.6728056,48.1024553],[-1.6727854,48.1024553],[-1.6727451,48.1024824],[-1.6725736,48.1026655],[-1.672503,48.1026859],[-1.6724525,48.1026859],[-1.6724323,48.1026995],[-1.6724525,48.1027537],[-1.6724323,48.102808],[-1.6724021,48.1028215],[-1.6722608,48.1029775],[-1.6722305,48.1029911],[-1.6718573,48.1033777],[-1.6718169,48.1034049],[-1.6717665,48.1034184],[-1.6714638,48.1034523],[-1.6714032,48.1034727],[-1.6714133,48.1035812],[-1.6714638,48.1036694],[-1.6715041,48.1036897],[-1.6716454,48.1037101],[-1.6716757,48.1037304],[-1.6718169,48.1041917],[-1.6718371,48.1042052],[-1.6719279,48.1041917],[-1.6732092,48.1040153],[-1.6733,48.1040017],[-1.6733403,48.1039814],[-1.6731285,48.1033438],[-1.6731587,48.1032896],[-1.6731587,48.1032353],[-1.6730578,48.1029436],[-1.6730578,48.1028894],[-1.6730175,48.1027537],[-1.6729469,48.1026181],[-1.6729166,48.1025909],[-1.6729065,48.1025502],[-1.6728662,48.102496]]],"refs":[[-1.672906,48.104114],[-1.672643,48.104152]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "etfe": "#d3dbe2",
    "white": "#eef0ef",
    "roof": "#c9cccb",
    "glass": "#3f4d58",
    "pane": "#7f929c",
    "frame": "#8b9297",
    "concrete": "#b9b6af",
    "paving": "#bdb8ae",
    "grass": "#7f8a58",
    "mast": "#5d5a55",
    "void": "#2f3133"
  },
  "dark": {
    "etfe": "#76787c",
    "white": "#858483",
    "roof": "#717070",
    "glass": "#b98f56",
    "pane": "#475056",
    "frame": "#4e5053",
    "concrete": "#686460",
    "paving": "#6a6560",
    "grass": "#474c30",
    "mast": "#34322f",
    "void": "#6f5232"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The station rebuilt over the tracks: four overlapping rows of translucent air cushions roll over the hall like waves above a planted square that climbs from the street, with a flat roof and long vaulted rooflights behind. The station and operator names, platforms, tracks, wires, shelters and the office block at the southern end are left out. Cityscape: verified. Full 3D world: verified."
};

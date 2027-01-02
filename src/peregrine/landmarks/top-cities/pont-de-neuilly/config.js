// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de Neuilly, Neuilly-sur-Seine. Dimensions and their evidence: docs/3d-top-cities-pont-de-neuilly.md
export const SPEC = {
  "id": "pont-de-neuilly",
  "name": "Pont de Neuilly",
  "kind": "bridge",
  "ready": true,
  "origin": [
    2.2541,
    48.8868
  ],
  "height": 12.0,
  "padM": 130,
  "frontageBearing": 206,
  "belowGradeM": 14.2,
  "footprintless": true,
  // Three small mapped huts on the south pavement (OSM ways 67505381, 67505382, 81128623): on the
  // map they stand on the quay and the island, so they would rise through the deck.
  "buildingFootprints": [[[2.255103, 48.886651], [2.255112, 48.886663], [2.255085, 48.886672], [2.255074, 48.886675], [2.25506, 48.886656], [2.255087, 48.886647], [2.255092, 48.886654], [2.255103, 48.886651]], [[2.255919, 48.886389], [2.255927, 48.886386], [2.255924, 48.886381], [2.255949, 48.886372], [2.255964, 48.886392], [2.255953, 48.886395], [2.25593, 48.886403], [2.255919, 48.886389]], [[2.254342, 48.886891], [2.25435, 48.886889], [2.254345, 48.886883], [2.254374, 48.886874], [2.254389, 48.886894], [2.254378, 48.886898], [2.254353, 48.886906], [2.254342, 48.886891]]]
};
export const PALETTES = {
  "light": {
    "steel": "#3f4a50",
    "post": "#d3d3cc",
    "concrete": "#c2beb4",
    "asphalt": "#5e6164",
    "ballast": "#77726b",
    "stone": "#cfc4ab",
    "coping": "#dcd3bd",
    "rail": "#7d8288",
    "lamp": "#efe9d6"
  },
  "dark": {
    "steel": "#23292c",
    "post": "#767470",
    "concrete": "#6d6963",
    "asphalt": "#353537",
    "ballast": "#433f3b",
    "stone": "#746c5e",
    "coping": "#7b7468",
    "rail": "#46484b",
    "lamp": "#efe9d6"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The road and metro bridge between Neuilly and La Défense: two wide shallow steel arches, 87 and 67 m, with rows of white posts, meeting on the island of Puteaux between dressed-stone abutments and monumental stairs. Road signs, traffic lights, the statue of Perronet and the underpasses on the banks are left out. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};

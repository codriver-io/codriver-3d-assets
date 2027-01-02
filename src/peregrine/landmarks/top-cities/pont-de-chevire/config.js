// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont de Cheviré, Nantes. Dimensions and their evidence: docs/3d-top-cities-pont-de-chevire.md
export const SPEC = {
  "id": "pont-de-chevire",
  "name": "Pont de Cheviré",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -1.6145,
    47.1923
  ],
  "height": 50.8,
  "belowGradeM": 29.9,
  "padM": 900,
  "frontageBearing": 90,
  "rangeM": 6000,
  "nearM": 1500,
  "terrainPolicy": "bank-fit"
};
export const PALETTES = {
  "light": {
    "concrete": "#b3aea1",
    "soffit": "#8f8a7e",
    "rib": "#9d988b",
    "footing": "#c3bfb3",
    "steel": "#b0573f",
    "fascia": "#a34a3c",
    "asphalt": "#5d6165",
    "paint": "#dedcd2",
    "mast": "#8a9094"
  },
  "dark": {
    "concrete": "#646059",
    "soffit": "#504c45",
    "rib": "#58544c",
    "footing": "#6d6962",
    "steel": "#633023",
    "fascia": "#5b2921",
    "asphalt": "#343538",
    "paint": "#7c7974",
    "mast": "#4d4f51"
  }
};
export const MANIFEST = {
  "elevationDatum": "Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The high motorway viaduct over the Loire west of Nantes: a kilometre and a half of slender concrete girder with a red edge, rising in a curve to a 242 m river span whose middle is a rust-red steel box, on tall split piers with flared feet. Traffic signs, wind screens, cameras, lettering and the ships below are left out. Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the arches, piers and abutments stand in the cut of the river."
};

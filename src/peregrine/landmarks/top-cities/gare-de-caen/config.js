// Gare de Caen. Dimensions and their evidence: docs/3d-top-cities-gare-de-caen.md
export const SPEC = { id: 'gare-de-caen', name: "Gare de Caen", kind: 'building', ready: true, origin: [-0.34789, 49.176677], height: 15, padM: 80, frontageBearing: 157 };
export const PALETTES = {
  light: { render: '#d9d0bd', trim: '#e6e0d1', pier: '#cbc3b2', metal: '#626a6b', panel: '#a7adac', louvre: '#818785', glass: '#5c6b71', canopy: '#b3b7b6', roof: '#8b8a86', deck: '#74777a', blue: '#5fa3bb' },
  dark: { render: '#5c5952', trim: '#68655c', pier: '#57544d', metal: '#25292c', panel: '#45494c', louvre: '#a98350', glass: '#c79a58', canopy: '#4b4f51', roof: '#3f4042', deck: '#2f3133', blue: '#c79a58' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The 1934 station of Caen: a long pale two-storey bar under a flat roof, a porch of thin concrete piers along the square, and a tall hall whose bowed front is made of dark metal fins. The canopies over the platforms, the bus station to the east and the older offices to the west stay with the map. The lettering, the operator's sign and the clocks are left out. The heights are measured; the pier spacing and the fins are counted and estimated from photographs. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

// Gare de Lille-Flandres. Dimensions and their evidence: docs/3d-top-cities-gare-lille-flandres.md
export const SPEC = { id: 'gare-lille-flandres', name: "Gare de Lille-Flandres", kind: 'building', ready: true, origin: [3.0712, 50.636], height: 29.2, padM: 200, frontageBearing: 281 };
export const PALETTES = {
  light: { stone: '#cfc5ad', stonedk: '#b4a98f', glass: '#5f6f70', frame: '#8c9486', metal: '#a3a8a9', panel: '#5c636b', hallglass: '#a9bcbe', iron: '#7d8588', brick: '#957263', terrace: '#8d8a83', clock: '#f1efe8', dark: '#3b3d40' },
  dark: { stone: '#5f5a4e', stonedk: '#4c483e', glass: '#c79a58', frame: '#4a4a3f', metal: '#4a5054', panel: '#2b2f35', hallglass: '#5b5446', iron: '#3f4649', brick: '#4f332a', terrace: '#3f3e3b', clock: '#e8d8a8', dark: '#17181a' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lille-Flandres station: the 1867 stone front brought from the old Paris Gare du Nord, with its clock aedicule, nine arched entrances and pedimented end pavilions, and the glazed iron train hall behind. Tracks, platforms and platform canopies are left out, as are the station name lettering and shop signs (a plain dark frieze stands for the name). Relief (keystones, roundels, capitals) is simplified. The station buildings behind the front and along the sides are plain volumes; the booking hall roof behind the front is simplified. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

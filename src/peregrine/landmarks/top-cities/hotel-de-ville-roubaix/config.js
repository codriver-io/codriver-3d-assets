// Hôtel de ville de Roubaix. Dimensions and their evidence: docs/3d-top-cities-hotel-de-ville-roubaix.md
export const SPEC = { id: 'hotel-de-ville-roubaix', name: 'Hôtel de ville de Roubaix', kind: 'building', ready: true, origin: [3.174, 50.6912], height: 53, padM: 60, frontageBearing: 350.5 };
export const PALETTES = {
  light: { stone: '#d6cdb9', relief: '#c3b9a3', wing: '#b3a893', slate: '#4d5560', lead: '#8f979f', glass: '#4b5863', dark: '#33363b', dial: '#eceadf', roof: '#8d9296' },
  dark: { stone: '#7c7972', relief: '#706d66', wing: '#67635c', slate: '#2a2f38', lead: '#50565e', glass: '#c79a58', dark: '#1b1d21', dial: '#d8cfb0', roof: '#4b4f55' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Roubaix's town hall on the Grand-Place: the cream stone front with its great arched window, clock and carved gable, steep slate roof and slender lead campanile, between two long lower wings with pedimented fronts. Roofs were read from the IGN LiDAR surface; the storeys and the campanile's stages come from frontal photographs scaled on the mapped width. The carved friezes, statues and coats of arms are plain raised panels, the lettering over the door is left out, and the courtyard sides are simplified because no open photograph shows them. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

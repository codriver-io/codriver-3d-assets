// Château de Vaux-le-Vicomte. Dimensions and their evidence: docs/3d-top-cities-chateau-vaux-le-vicomte.md
export const SPEC = { id: 'chateau-vaux-le-vicomte', name: "Château de Vaux-le-Vicomte", kind: 'building', ready: true, origin: [2.7141, 48.5659], height: 41.4, padM: 60, frontageBearing: 354 };
export const PALETTES = {
  light: { stone: '#d6be8d', trim: '#e6dcc0', base: '#b9ae98', gravel: '#d2c6ab', lawn: '#93a86f', slate: '#4c535e', glass: '#4b5862', gold: '#c99a3a' },
  dark: { stone: '#625944', trim: '#6e675a', base: '#4a463d', gravel: '#4b473e', lawn: '#313a29', slate: '#2a2f37', glass: '#c79a58', gold: '#7a6230' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Le Vau's château for Nicolas Fouquet on its moated platform: four steep slate pavilions, the columned entrance front with its clock, and the oval saloon under a great slate dome and open lantern on the garden side. Giant pilasters, urns, lucarnes and balustrades are modelled; statues and carved reliefs are only suggested. The stables and gardens stay with the map. The moat is the map's own water. The gardens, forecourt road and moat banks differ in level by about 2 m in reality; the model stands on the garden level. Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly."
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Groupama Stadium, Décines-Charpieu. Dimensions and their evidence: docs/3d-top-cities-groupama-stadium.md
export const SPEC = { id: 'groupama-stadium', name: 'Groupama Stadium', kind: 'building', ready: true, origin: [4.98187, 45.76525], height: 45.5, padM: 182, frontageBearing: 0, nearM: 900 };
export const PALETTES = {
  light: { roof: '#e9ebea', clear: '#b9c5c9', soffit: '#50555a', edge: '#3f4448', steel: '#d9dbd7', concrete: '#b9b4aa', terrace: '#c9c6bd', glass: '#5f7c8e', dark: '#33383d', blue: '#3a578f', red: '#973a3d', white: '#d8d9d6', pitch: '#64874f', line: '#dfe6d8' },
  dark: { roof: '#7f8894', clear: '#5f6c78', soffit: '#2b3036', edge: '#22262b', steel: '#8b9299', concrete: '#5f5f60', terrace: '#61636a', glass: '#c19a62', dark: '#1d2126', blue: '#22386a', red: '#6c262c', white: '#7f858d', pitch: '#39592f', line: '#98a194' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The home of Olympique Lyonnais, opened in January 2016 with about 59,000 seats under a broad white roof of folded panels. The model shows the roof with its rising and falling edge, the translucent strip round the opening, the thin masts and leaning concrete fins, the glass fronts on the raised terrace and the blue, red and white stands. The squares on the north and south, which stand at the terrace's level, are not modelled: the terrace ends in a wall there. Masts, fins and glass fronts are laid out evenly from photographs of the south side. Roof trusses, screens, lettering and sculptures are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

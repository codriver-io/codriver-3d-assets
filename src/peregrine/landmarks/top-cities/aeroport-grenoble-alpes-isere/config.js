// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Aéroport Grenoble Alpes Isère. Dimensions and their evidence: docs/3d-top-cities-aeroport-grenoble-alpes-isere.md
export const SPEC = { id: 'aeroport-grenoble-alpes-isere', name: 'Aéroport Grenoble Alpes Isère', kind: 'building', ready: true, origin: [5.332449, 45.36018], height: 17.5, padM: 170, frontageBearing: 180, nearM: 700 };
export const PALETTES = {
  light: { glass: '#4a6160', green: '#5f7f74', cab: '#527c79', white: '#e8eae7', roof: '#9aa6af', grey: '#7d7f80', red: '#94504c', wall: '#d5d3cb', tower: '#8fa6b6', dark: '#333b44', canopy: '#b4cdc6', steel: '#a3aaac', light: '#bfd3cc' },
  dark: { glass: '#c0a068', green: '#6b7a5c', cab: '#6f7f72', white: '#8f9391', roof: '#454d54', grey: '#383a3b', red: '#4a2c2b', wall: '#6e6c67', tower: '#465360', dark: '#1a1e23', canopy: '#5f706c', steel: '#575d5f', light: '#4a5653' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The small airport that serves Grenoble and the ski resorts of Isère. The model shows the departures hall, a glass front behind leaning white columns and a long glass canopy under one roof that falls towards the car park, the low arrival and gate buildings, and the small blue control tower. No photograph of the apron side or of the arrivals building was found: their windows are estimated. The tower follows one photograph taken before 2000; its colour may have changed. Names and signs are left out. Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate."
};

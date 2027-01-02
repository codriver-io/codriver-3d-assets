// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Caen-Carpiquet airport terminal. Dimensions and their evidence: docs/3d-top-cities-aeroport-caen-carpiquet.md
export const SPEC = { id: 'aeroport-caen-carpiquet', name: "Caen-Carpiquet Airport terminal", kind: 'building', ready: true, origin: [-0.459, 49.183], height: 11.5, padM: 70, frontageBearing: 35 };
export const PALETTES = {
  light: { roof: '#e1e4e5', edge: '#b8bfc3', soffit: '#c6c8c5', glass: '#6f8790', frame: '#e4e7e6', panel: '#dddeda', dark: '#48545a', annex: '#b9bcba', steel: '#cfd3d3' },
  dark: { roof: '#5b6064', edge: '#4a5055', soffit: '#565550', glass: '#c79a58', frame: '#5d5f5e', panel: '#5c5d5b', dark: '#a98350', annex: '#4c4f50', steel: '#6a6e6f' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The passenger terminal of Caen-Carpiquet airport, opened in 2002: one wide curved metal roof sweeping almost to the ground at both ends over bowed glazed fronts, with a thin canopy on raking struts at the entrance. The lettering, the operator's names and all aircraft are left out. The old control tower and the older buildings, 130 m to the south-east, stay with the map. The front towards the apron is estimated from the car park front: no free photograph shows it. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

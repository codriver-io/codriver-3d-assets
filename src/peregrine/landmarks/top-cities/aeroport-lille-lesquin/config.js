// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Lille-Lesquin airport terminal. Dimensions and their evidence: docs/3d-top-cities-aeroport-lille-lesquin.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = { id: 'aeroport-lille-lesquin', name: "Lille-Lesquin airport terminal", kind: 'building', ready: true, origin: [3.106, 50.571], height: 27.5, padM: 180,
  // The surveyed ground is flat at 44.4 to 45.4; a round pad took the lowest spot of 180 m and sank the terminal 2.4 m.
  terrainPad: { rings: [FOOTPRINTS[0], [[3.105063,50.571371],[3.105088,50.571333],[3.105528,50.571145],[3.105588,50.571129],[3.106867,50.571311],[3.10699,50.57133],[3.10705,50.571346],[3.108132,50.571841],[3.108157,50.571879],[3.108132,50.571917],[3.107983,50.572014],[3.107923,50.57203],[3.106229,50.572033],[3.106148,50.572032],[3.105232,50.571991],[3.105172,50.571975],[3.105147,50.571937],[3.105089,50.57155]]], refs: [[3.107183,50.571712],[3.107048,50.571909]], datum: 'median', featherM: 12 },
  frontageBearing: 355 };
export const PALETTES = {
  light: { roof: '#b3b9bc', white: '#e4e6e4', glass: '#5f7985', mullion: '#c3c8ca', soffit: '#6f767a', concrete: '#aaa79e', steel: '#8e969b' },
  dark: { roof: '#454a4d', white: '#8d9092', glass: '#c79a58', mullion: '#565b5e', soffit: '#2e3235', concrete: '#4a4945', steel: '#41464a' },
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "Lille-Lesquin airport terminal: a long glass hall under a tilted metal roof with a round rooflight, a blade-like ridge and pointed west wing, a raked louvred east wing, and boarding walkways on the apron side. No aircraft and no airline or company names. The control tower stands away from the terminal (no tower in the 270 m LiDAR tile) and is not modelled; the departures road deck is left to the map so a car there is not hidden; car parks are left out. Struts and glazing rhythm are approximate. Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level."
};

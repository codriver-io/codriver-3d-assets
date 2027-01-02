// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Galeries Lafayette Haussmann, Paris. Dimensions and their evidence: docs/3d-top-cities-galeries-lafayette-haussmann.md
export const SPEC = {
  "id": "galeries-lafayette-haussmann",
  "name": "Galeries Lafayette Haussmann",
  "kind": "building",
  "ready": true,
  "origin": [
    2.332,
    48.8737
  ],
  "height": 48.4,
  "padM": 14,
  "nearM": 800,
  "frontageBearing": 191.8,
  "centre": [
    15,
    5
  ],
  "axisDeg": 191.8
};
export const PALETTES = {
  "light": {
    "stone": "#cfc4ab",
    "trim": "#dcd2bc",
    "party": "#c4bca9",
    "shop": "#4a3a35",
    "awning": "#9f2f33",
    "rail": "#4b4d4c",
    "zinc": "#89939a",
    "pale": "#d5d8d5",
    "terrace": "#a8a69c",
    "plant": "#a9aeae",
    "dome": "#8fb1b4",
    "glass": "#56636b",
    "lit": "#5b6870",
    "void": "#3b3f42"
  },
  "dark": {
    "stone": "#726a5b",
    "trim": "#797164",
    "party": "#6c665a",
    "shop": "#c08a4c",
    "awning": "#57191b",
    "rail": "#292a28",
    "zinc": "#4b4f52",
    "pale": "#757571",
    "terrace": "#5c5a53",
    "plant": "#5d5e5c",
    "dome": "#8d8260",
    "glass": "#2c343b",
    "lit": "#e0a95c",
    "void": "#1d2024"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The flagship department store on boulevard Haussmann (Georges Chedanne and Ferdinand Chanut, from 1907): long stone fronts with balconies over a red awning, bright glazed floors stepped back above them, and the great glass dome of 1912 sunk in the roof terrace. Signs, posters and lettering are left out. Roof plant is simplified. The men’s and home stores across the street stay with the base map. Cityscape: verified. Full 3D world: verified."
};

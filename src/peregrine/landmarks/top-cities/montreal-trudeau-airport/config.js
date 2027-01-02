// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Montréal–Trudeau International Airport terminal. Dimensions and their evidence: docs/3d-top-cities-montreal-trudeau-airport.md
export const SPEC = {
  "id": "montreal-trudeau-airport",
  "name": "Montréal–Trudeau International Airport terminal",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.751261,
    45.457441
  ],
  "height": 57,
  "padM": 420,
  "frontageBearing": 177,
  "nearM": 750,
  "rangeM": 2800,
  "terrainPad": {"rings": [[[-73.758049, 45.459642], [-73.747932, 45.459282], [-73.74441, 45.458653], [-73.74441, 45.458159], [-73.746779, 45.45789], [-73.747804, 45.457728], [-73.751261, 45.457638], [-73.75171, 45.457531], [-73.751722, 45.455752], [-73.753823, 45.455015], [-73.756064, 45.454701], [-73.756192, 45.455644], [-73.754335, 45.455779], [-73.753246, 45.457261], [-73.753631, 45.458474], [-73.758049, 45.458519]]], "datum": "median", "featherM": 25}
};
export const PALETTES = {
  light: { metal: '#c3c8ca', dark: '#5d656b', white: '#e6e8e6', roof: '#a0a29e', glass: '#5f8389', blue: '#3f7f9f', spandrel: '#4c7480', concrete: '#9c9b95', steel: '#8d9599', bridge: '#b3b8ba' },
  dark: { metal: '#5b6266', dark: '#2e3439', white: '#7b8184', roof: '#474b4e', glass: '#c9b57c', blue: '#22506f', spandrel: '#2c444c', concrete: '#535250', steel: '#4a5156', bridge: '#555b5f' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Main passenger terminal of Montréal–Trudeau International Airport in Dorval, with its control tower, the hotel block over the transborder hall and the attached jetties.",
};

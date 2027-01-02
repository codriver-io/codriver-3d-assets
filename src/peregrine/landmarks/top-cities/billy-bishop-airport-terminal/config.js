// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Billy Bishop Toronto City Airport terminal. Dimensions and their evidence: docs/3d-top-cities-billy-bishop-airport-terminal.md
export const SPEC = { id: 'billy-bishop-airport-terminal', name: "Billy Bishop Toronto City Airport terminal", kind: 'building', ready: true, origin: [-79.3965,43.6316], height: 18, padM: 285, frontageBearing: 323.5 };
export const PALETTES = {
  light: { panel: '#d5d8d9', seam: '#bcc1c3', blue: '#234670', mullion: '#54718f', glass: '#45545f', frame: '#e2e4e3', roof: '#b9bbb9', old: '#7b7c7c', brick: '#9b9b97', plant: '#a4a8aa', dark: '#2e3338' },
  dark: { panel: '#75797c', seam: '#62676a', blue: '#b08a52', mullion: '#4a4438', glass: '#c79a58', frame: '#8b8d8c', roof: '#4a4c4c', old: '#3a3b3c', brick: '#5a554b', plant: '#55585a', dark: '#1d2023' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on the open HRDEM elevation model of Natural Resources Canada and public orthophotos',
  note: "The passenger terminal of Billy Bishop Toronto City Airport on the Toronto Islands: a white metal-clad building with bands of deep blue glass towards the forecourt, the long white screen wall that runs over the front and past its end as a gateway, the glazed atrium wing, the low concourse with its walkways to the stands, the two-storey link to the ferry building at the quay, and the airport's squat control tower with its flared dark cab. Airline names, signs and lettering, aircraft, boarding stairs, roof light masts and the pedestrian tunnel pavilion on the mainland are left out. The hangars, the fire hall and the airfield buildings stay as mapped. Window rhythm on the apron and hangar sides is schematic: no close photograph of them was found. Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.",
};

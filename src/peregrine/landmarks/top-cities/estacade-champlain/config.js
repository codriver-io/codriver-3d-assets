// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Estacade du pont Champlain. Dimensions and their evidence: docs/3d-top-cities-estacade-champlain.md
const STRIP = [[-73.531321, 45.466956], [-73.530067, 45.466855], [-73.528814, 45.466754], [-73.52756, 45.466654], [-73.526307, 45.466553], [-73.525054, 45.466452], [-73.5238, 45.466351], [-73.522547, 45.46625], [-73.521293, 45.466149], [-73.52004, 45.466048], [-73.518786, 45.465947], [-73.517533, 45.465846], [-73.51628, 45.465745], [-73.515026, 45.465645], [-73.513773, 45.465544], [-73.512519, 45.465443], [-73.511266, 45.465342], [-73.510012, 45.465241], [-73.508759, 45.46514], [-73.507506, 45.465039], [-73.506252, 45.464938], [-73.506283, 45.464751], [-73.507536, 45.464852], [-73.50879, 45.464953], [-73.510043, 45.465054], [-73.511297, 45.465154], [-73.51255, 45.465255], [-73.513803, 45.465356], [-73.515057, 45.465457], [-73.51631, 45.465558], [-73.517564, 45.465659], [-73.518817, 45.46576], [-73.52007, 45.465861], [-73.521324, 45.465962], [-73.522577, 45.466063], [-73.523831, 45.466163], [-73.525084, 45.466264], [-73.526338, 45.466365], [-73.527591, 45.466466], [-73.528844, 45.466567], [-73.530098, 45.466668], [-73.531351, 45.466769]];
export const SPEC = {
  "id": "estacade-champlain",
  "name": "Estacade du pont Champlain",
  "kind": "bridge",
  "ready": true,
  "origin": [
    -73.518801,
    45.465858
  ],
  "height": 19.3,
  "padM": 1060,
  "frontageBearing": 187,
  "footprintless": true,
  "nearM": 1250,
  "rangeM": 3600,
  // Full 3D world: only the river strip is held at water level; both banks keep their own ground.
  "terrainPad": { rings: [STRIP], datum: 'median', featherM: 6 }
};
export const PALETTES = {
  light: { concrete: '#c4bdb1', pier: '#b9aea0', slot: '#6f675f', steel: '#bcc5c9', road: '#8a8177', path: '#55585d', line: '#d6b13f', rail: '#d5dadc', grass: '#7d8d59', lamp: '#eef0ea' },
  dark: { concrete: '#5f6061', pier: '#565450', slot: '#302f2f', steel: '#5a646b', road: '#403f40', path: '#2e3237', line: '#8f7a36', rail: '#737c82', grass: '#35402f', lamp: '#ffdf9e' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Ice-control structure of 1965 across the St Lawrence just upstream of the Champlain Bridge: 72 concrete piers and two end piers, with pointed upstream noses under a 2 km service deck that carries a cycle path, no cars.",
};

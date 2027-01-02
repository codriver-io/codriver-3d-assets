// Sun Life Building. Dimensions and their evidence: docs/3d-top-cities-sun-life-building-montreal.md
export const SPEC = {
  "id": "sun-life-building-montreal",
  "name": "Sun Life Building",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.5702,
    45.5002
  ],
  "height": 122,
  "padM": 82,
  "frontageBearing": 214,
  "axisDeg": 33.5
};
export const PALETTES = {
  light: { wall: '#bcbbb4', trim: '#cdccc4', shade: '#807f7b', roof: '#767a7a', deck: '#989b98', door: '#4b463e', glass: '#46535b' },
  dark: { wall: '#6a6b6a', trim: '#767772', shade: '#53555a', roof: '#3d4245', deck: '#5a5e60', door: '#2a2826', glass: '#b79a66' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Sun Life's former head office on Dorchester Square, a wedding cake of pale Stanstead granite stepping from a colonnaded base to a tower crowned by a second great colonnade.",
};

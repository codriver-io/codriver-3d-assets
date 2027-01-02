// Citadelle de Québec. Dimensions and their evidence: docs/3d-top-cities-citadelle-de-quebec.md
export const SPEC = {
  "id": "citadelle-de-quebec",
  "name": "Citadelle de Québec",
  "kind": "building",
  "ready": true,
  "origin": [
    -71.20744,
    46.80722
  ],
  "height": 15.5,
  "padM": 215,
  "frontageBearing": 300,
  // Full 3D world: the ground of the fort is levelled at the parade ground; the ring is the outer wall line.
  "terrainPad": { "rings": [[[-71.2070423, 46.8058662], [-71.2074938, 46.8055168], [-71.2078744, 46.8060639], [-71.2076041, 46.8063145], [-71.2084624, 46.8069415], [-71.2088128, 46.8067816], [-71.2095859, 46.8070754], [-71.2090688, 46.8074661], [-71.2087669, 46.8074006], [-71.2085057, 46.8077033], [-71.2084283, 46.8077922], [-71.2081592, 46.8080985], [-71.2083784, 46.8082737], [-71.2081422, 46.8087309], [-71.2073376, 46.8086214], [-71.2071854, 46.8083914], [-71.2060016, 46.8084498], [-71.2059031, 46.8086923], [-71.2057732, 46.8087238], [-71.2046523, 46.8089582], [-71.204592, 46.8088998], [-71.2047954, 46.8084857], [-71.2046576, 46.8084417], [-71.205117, 46.8079117], [-71.2054976, 46.8075883], [-71.2058388, 46.8071392], [-71.2057443, 46.8070817], [-71.2059018, 46.8067475], [-71.2060659, 46.8064016], [-71.206289, 46.8063001], [-71.2064701, 46.8063594], [-71.2064688, 46.8063576], [-71.2070988, 46.8059264], [-71.2070423, 46.8058662]]], "refs": [[-71.20744, 46.8075793], [-71.206915, 46.80722], [-71.2066525, 46.807759], [-71.2070463, 46.8069505], [-71.2077025, 46.8074895], [-71.20639, 46.8080285], [-71.20744, 46.806681], [-71.2082275, 46.8073997]], "datum": "median", "featherM": 12 }
};
export const PALETTES = {
  light: { wall: '#a39c8c', trim: '#b9b4a6', turf: '#788658', house: '#a5a198', brick: '#6f594d', copper: '#6f9079', pale: '#86c0a4', seam: '#8f8d85', slate: '#6a6761', paving: '#9d9b94', glass: '#4a5560', iron: '#35383a' },
  dark: { wall: '#5c5a57', trim: '#6b6a67', turf: '#3a4431', house: '#5f5e5c', brick: '#4b3a33', copper: '#3a4e43', pale: '#466556', seam: '#4f4f4d', slate: '#3b3b3b', paving: '#525250', glass: '#b08c4e', iron: '#232627' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "Star-shaped hilltop fort on Cap Diamant, built 1820-1850 under Lieutenant-Colonel Elias Walker Durnford: stone ramparts under grass, bastions, ravelins and the Dalhousie Gate around a parade ground, with the garrison's stone buildings and the vice-regal residence inside.",
};

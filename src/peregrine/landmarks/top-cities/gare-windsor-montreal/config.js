// Windsor Station. Dimensions and their evidence: docs/3d-top-cities-gare-windsor-montreal.md
import { FOOTPRINTS } from './footprint.js';
export const SPEC = {
  "id": "gare-windsor-montreal",
  "name": "Windsor Station",
  "kind": "building",
  "ready": true,
  "origin": [
    -73.56827,
    45.49707
  ],
  "height": 63,
  "padM": 125,
  "frontageBearing": 304,
  terrainPad: { rings: [FOOTPRINTS[0]], datum: 'median', featherM: 10 },
};
export const PALETTES = {
  light: { stone: '#c1b8a7', base: '#aaa193', trim: '#d5ccba', slate: '#616a74', copper: '#78a493', glass: '#3d4952', skylight: '#98b0ba', deck: '#86847f', door: '#4a3f35' },
  dark: { stone: '#66635c', base: '#59564f', trim: '#757167', slate: '#353b43', copper: '#3f5a52', glass: '#86704a', skylight: '#5d6b72', deck: '#47474a', door: '#2b2622' },
};
export const MANIFEST = {
  elevationDatum: 'Rigid local ground plane y=0 at the footings (median terrain pad: the real site falls about 12 m); metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.',
  attribution: 'Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights measured on NRCan HRDEM LiDAR, Open Government Licence – Canada',
  note: "The Canadian Pacific's Romanesque Revival terminus and head office in rusticated grey Montreal limestone, with tiers of round-arched windows, a gabled porte-cochère, green copper turrets and a tall tower wing.",
};

// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Louvre-Lens, Lens. Dimensions and their evidence: docs/3d-top-cities-louvre-lens.md
export const SPEC = {
  "id": "louvre-lens",
  "name": "Louvre-Lens",
  "kind": "building",
  "ready": true,
  "origin": [
    2.8033,
    50.4307
  ],
  "height": 6.8,
  "padM": 250,
  "frontageBearing": 5,
  "terrainPad": {"rings":[[[2.8021218,50.4298476],[2.8021959,50.4298476],[2.8026718,50.429929],[2.802693,50.4299493],[2.8027035,50.4300307],[2.8027564,50.430146],[2.8028093,50.4302138],[2.8028305,50.4302206],[2.8028728,50.4302749],[2.8029256,50.430302],[2.8029256,50.4303156],[2.8031372,50.4304241],[2.8032429,50.430458],[2.8034227,50.4304919],[2.8037506,50.4304919],[2.8039621,50.4304512],[2.8040891,50.4304105],[2.8043112,50.4302952],[2.8043112,50.4302817],[2.804364,50.4302545],[2.804364,50.430241],[2.8044275,50.4301935],[2.8044381,50.4301664],[2.8044698,50.4301528],[2.8045756,50.4301528],[2.8048188,50.4301799],[2.8050409,50.4302681],[2.8052207,50.430302],[2.8057707,50.4303359],[2.8065216,50.4304038],[2.8065745,50.4304377],[2.8065745,50.4304851],[2.8065428,50.4305665],[2.8065322,50.4306954],[2.8064793,50.4307293],[2.8058236,50.4306683],[2.8055698,50.4306751],[2.80539,50.4307158],[2.8052842,50.4307429],[2.8050727,50.4308514],[2.8050727,50.430865],[2.8050198,50.4308921],[2.8050198,50.4309057],[2.8049563,50.4309532],[2.8049034,50.431021],[2.8048717,50.4311024],[2.8048294,50.4311295],[2.8045333,50.4311227],[2.8043746,50.4311431],[2.8041525,50.4312041],[2.8039939,50.4312855],[2.80374,50.4312719],[2.8032747,50.4312719],[2.8030208,50.4313126],[2.8028939,50.4313533],[2.8028199,50.431394],[2.8027564,50.4314076],[2.8021007,50.431428],[2.8020584,50.4314008],[2.8020478,50.4311702],[2.8020689,50.4311499],[2.8021747,50.4311227],[2.8021853,50.4311092],[2.8022699,50.431082],[2.8024391,50.4309735],[2.8025555,50.4308446],[2.8026189,50.4306818],[2.8026083,50.4305191],[2.8025555,50.4304038],[2.8025026,50.4303359],[2.8023228,50.4301935],[2.8023016,50.4301935],[2.8022593,50.4301596],[2.8022382,50.4301596],[2.8021641,50.4301189],[2.8020372,50.430085],[2.8020161,50.4300646],[2.8020161,50.4300104],[2.8020584,50.4299018],[2.8020795,50.4298679]]],"refs":[[2.804284,50.431125],[2.804565,50.431109]],"datum":"median","featherM":20}
};
export const PALETTES = {
  "light": {
    "glass": "#76909a",
    "alu": "#bcc3c7",
    "edge": "#d5d9da",
    "seam": "#a3abb0",
    "mull": "#c4cccf",
    "roof": "#c3c8ca",
    "glazing": "#9fb0b8",
    "dark": "#7d8a91"
  },
  "dark": {
    "glass": "#b98f56",
    "alu": "#696b6d",
    "edge": "#777778",
    "seam": "#5b5e61",
    "mull": "#6e7072",
    "roof": "#6d6e6f",
    "glazing": "#596165",
    "dark": "#464c50"
  }
};
export const MANIFEST = {
  "elevationDatum": "Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.",
  "attribution": "Original procedural geometry for Codriver; mapped footprint © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright; heights and setting-out measured on IGN LiDAR HD and BD ORTHO, Licence Ouverte / Etalab 2.0",
  "note": "The Louvre’s museum in the coalfield, opened in 2012: five long, low, barely curved halls touching at their corners, a square glass one in the middle and polished aluminium galleries on both sides. The round glass rooms inside the hall, the park with its concrete paths and mounds, sculptures and signs are left out. Cityscape: verified. Full 3D world: verified."
};

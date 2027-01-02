// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// © OpenStreetMap contributors, ODbL 1.0. Outer rings of the ground this model replaces, [lng, lat].
export const OSM_WAYS = [];
export const FOOTPRINTS = [
  [[3.0746781,50.6405111],[3.0755283,50.6395985],[3.0749433,50.6393793],[3.0740931,50.6402919]],
  [[3.0756941,50.6394207],[3.076034,50.6390577],[3.0754476,50.6388377],[3.0751091,50.6392015]],
  [[3.0763074,50.638764],[3.0767762,50.6382609],[3.0761912,50.6380418],[3.0757224,50.6385439]],
  [[3.076272,50.6396479],[3.0766473,50.6392455],[3.0763428,50.6391314],[3.0759674,50.6395338]],
  // The mapped station is one 540 m outline, cut in three by the map tiles. The renderer drops a part when its middle
  // is owned: the first ring reaches the middle of the north part, these two small squares the middles of the others.
  [[3.0757377,50.6387127],[3.0757666,50.6386818],[3.0757178,50.6386635],[3.075689,50.6386944]],
  [[3.0768087,50.6380196],[3.0768375,50.6379886],[3.0767887,50.6379704],[3.0767599,50.6380013]],
];

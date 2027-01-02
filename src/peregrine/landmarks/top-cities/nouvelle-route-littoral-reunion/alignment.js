// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Plan and level of the Nouvelle Route du Littoral sea viaduct, shared by the model and its tests.
// s: metres along the deck from the Saint-Denis end (east) towards La Possession (west).
// v: metres across it, positive to the left of westbound traffic: towards the cliff.
// y: metres above sea level.

/** Midway between the two mapped carriageways, OSM ways 953899735 / 953899736 [x east, z south]. */
export const LINE = [[2457.9,-917.6],[2373.5,-937.4],[2324.4,-946.8],[2245.9,-958.7],[2166.4,-966.8],[2080.3,-971.2],[2014.2,-971.2],[1930.7,-967.9],[1863.7,-962.8],[1783.9,-952.6],[1714.9,-940.5],[1655.7,-927.3],[1593.2,-911.5],[1493.8,-881.7],[1361.6,-838.1],[1161.5,-772.4],[1053,-737.5],[951.5,-705.3],[765,-647.8],[570.5,-588.7],[481.5,-561.9],[292.9,-506.9],[214.9,-484.3],[103.7,-452.2],[47,-436.8],[-168.2,-377],[-408.2,-308.8],[-536.5,-272.5],[-679,-233.2],[-713.7,-221.8],[-776.7,-198.6],[-834.1,-175],[-893.9,-146.9],[-929.6,-128.6],[-961,-111.6],[-1018.2,-77.4],[-1103.5,-20.9],[-1169.9,29.8],[-1222.8,75.6],[-1369.7,211],[-1541.4,369.5],[-1624.8,445.5],[-1713.7,520],[-1775.2,565.8],[-1825.2,599],[-1886.5,637.4],[-1971,684.3],[-2164.5,788.4],[-2212.8,815.6],[-2242,832.8],[-2296.3,867.2],[-2344.4,900.3],[-2393.9,935.5],[-2454.7,984.7]];

export const STATIONS = LINE.reduce((out, p, i) => { out.push(i ? out[i - 1] + Math.hypot(p[0] - LINE[i - 1][0], p[1] - LINE[i - 1][1]) : 0); return out; }, []);
export const LENGTH = STATIONS.at(-1);

const unit = (x, z) => { const l = Math.hypot(x, z); return [x / l, z / l]; };
const TANGENTS = LINE.map((p, i) => { const a = LINE[Math.max(0, i - 1)], b = LINE[Math.min(LINE.length - 1, i + 1)]; return unit(b[0] - a[0], b[1] - a[1]); });

/** Point and unit tangent of the deck axis at station s. */
export function frameAt(s) {
  let i = 1; while (i < LINE.length - 1 && STATIONS[i] < s) i++;
  const t = (s - STATIONS[i - 1]) / (STATIONS[i] - STATIONS[i - 1]), k = Math.max(0, Math.min(1, t));
  const [tx, tz] = unit(TANGENTS[i - 1][0] * (1 - k) + TANGENTS[i][0] * k, TANGENTS[i - 1][1] * (1 - k) + TANGENTS[i][1] * k);
  return { x: LINE[i - 1][0] + (LINE[i][0] - LINE[i - 1][0]) * t, z: LINE[i - 1][1] + (LINE[i][1] - LINE[i - 1][1]) * t, tx, tz };
}
/** World [x, y, z] of station s, v metres towards the cliff. */
export function at(s, v, y) { const f = frameAt(s); return [f.x + f.tz * v, y, f.z - f.tx * v]; }

// Road level at the crown, read on the LiDAR HD surface every 300 m (summit 29.7 m, as published).
const LEVEL = [[0, 20.7], [300, 22.6], [600, 24.4], [900, 25.8], [1200, 27], [1500, 28.1], [1800, 28.9], [2100, 29.4], [2400, 29.75], [2700, 29.85], [3000, 29.7], [3300, 29.3], [3600, 28.7], [3900, 27.8], [4200, 26.75], [4500, 25.4], [4800, 23.85], [5100, 22.2], [5415, 20]];
/** Neither the flat map nor the open terrain has the 20 m high embankments behind the abutments, so the first and last RAMP metres come down to the road. */
export const RAMP = 460, PROUD = .1;
const smooth = (t) => t * t * (3 - 2 * t);
export function deckY(s) {
  const q = Math.max(0, Math.min(LENGTH, s)), down = (d, top) => (d < RAMP ? (top - PROUD) * (1 - smooth(d / RAMP)) : 0);
  return surveyed(q) - down(q, LEVEL[0][1]) - down(LENGTH - q, LEVEL.at(-1)[1]);
}
/** Catmull-Rom through the levels, so the long vertical curve has no kinks. */
export function surveyed(s) {
  let i = 1; while (i < LEVEL.length - 1 && LEVEL[i][0] < s) i++;
  const [s1, y1] = LEVEL[i - 1], [s2, y2] = LEVEL[i], a = LEVEL[Math.max(0, i - 2)], b = LEVEL[Math.min(LEVEL.length - 1, i + 1)];
  const h = s2 - s1, t = (s - s1) / h, m1 = (y2 - a[1]) / (s2 - a[0]) * h, m2 = (b[1] - y1) / (b[0] - s1) * h;
  return (2 * t ** 3 - 3 * t ** 2 + 1) * y1 + (t ** 3 - 2 * t ** 2 + t) * m1 + (-2 * t ** 3 + 3 * t ** 2) * y2 + (t ** 3 - t ** 2) * m2;
}

// AFGC: 7 independent decks of 84.643 + 5 x 120 + 84.643 m, their bearings 4 m apart on the joint piers.
export const START = (LENGTH - 5409) / 2, END = START + 5409;
export const PIERS = [];
{
  let from = START;
  for (let section = 0; section < 7; section++) {
    const first = from + (section ? 2 : 0) + 84.643;
    for (let k = 0; k < 6; k++) PIERS.push({ s: first + k * 120, joint: false });
    from = first + 600 + 84.643 + 2;
    if (section < 6) PIERS.push({ s: from, joint: true });
  }
}
/** Box depth below the crown: 7.3 m on a pier to 3.8 m, 60 m away (power 2.5 law). */
export function depthAt(s) {
  let d = Infinity; for (const p of PIERS) d = Math.min(d, Math.abs(p.s - s));
  return 3.8 + 3.5 * Math.max(0, 1 - d / 60) ** 2.5;
}

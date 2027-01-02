// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Road fitting of the Pont de Cheviré: axis, carriageway and road height (landmarks/street-bridge.js).
import { DECK_M, streetBridge } from '../../street-bridge.js';
import { SPEC, PALETTES } from './config.js';

// The axis runs midway between the two mapped carriageways (OSM ways 293742437, 714716507 and
// 379199964, 28200548, 714763395, 293742439), within 6 m of the surveyed one: [z, x]; north is -z.
const LINE = [[-705, -112.9], [-680, -94.6], [-640, -67.3], [-600, -43.1], [-560, -22.1], [-520, -3.3], [-480, 13.3], [-440, 26.6], [-400, 38.7], [-360, 49.4], [-320, 58.4], [-280, 65.4], [-240, 69.8], [-200, 72.4], [-160, 73.4], [-120, 73.3], [-60, 72.8], [0, 72.1], [40, 71.7], [120, 70.8], [280, 69.8], [440, 68.1], [600, 66.1], [720, 64.9], [790, 63.9]];
// Surveyed road level over the banks: [z, y].
const ROAD = [[-705, 12.4], [-680, 14.8], [-640, 18.4], [-600, 22.4], [-560, 26.2], [-520, 29.8], [-480, 33.2], [-440, 36.6], [-400, 40], [-360, 43.3], [-320, 46.4], [-280, 49.2], [-240, 51.4], [-200, 52.9], [-160, 53.8], [-120, 54.3], [-70, 54.5], [-20, 54.3], [20, 53.8], [60, 53], [120, 50.9], [200, 46.8], [320, 39.6], [480, 30], [640, 20.4], [790, 11.6]];
const cubic = (T) => (z) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < z) i++; const a = T[i], b = T[i + 1], h = b[0] - a[0], f = (z - a[0]) / h, p = T[i - 1] || a, q = T[i + 2] || b, m0 = (b[1] - p[1]) / (b[0] - p[0]), m1 = (q[1] - a[1]) / (q[0] - a[0]), g = f * f, c = g * f; return (2 * c - 3 * g + 1) * a[1] + (c - 2 * g + f) * h * m0 + (3 * g - 2 * c) * b[1] + (c - g) * h * m1; };
export const X = cubic(LINE), Y = cubic(ROAD), N = -705, S = 790;
const POINTS = []; for (let z = N; z < S; z += z < -100 ? 8 : 40) POINTS.push({ x: X(z), z }); POINTS.push({ x: X(S), z: S });
const AT = [0]; POINTS.forEach((p, i) => { if (i) AT.push(AT[i - 1] + Math.hypot(p.x - POINTS[i - 1].x, p.z - POINTS[i - 1].z)); });
const L = AT.at(-1);
const zAt = (s) => { let i = 1; while (i < AT.length - 1 && AT[i] < s) i++; return POINTS[i - 1].z + (POINTS[i].z - POINTS[i - 1].z) * Math.max(0, Math.min(1, (s - AT[i - 1]) / (AT[i] - AT[i - 1]))); };
const authored = (s) => Y(zAt(s)), a0 = authored(0), a1 = authored(L);
// The approach embankments (12 m) are not part of the model, so the road starts at the level of the
// ring road at each end and keeps the real gradients and hump over it. Both feet of the climb are
// eased: a running mean over EASE_M, sliding from behind the station at one end to ahead at the other.
const EASE_M = 90;
const climb = (s) => (s <= 0 || s >= L ? 0 : Math.max(0, authored(s) - a0 - (a1 - a0) * s / L));
const TOP = Array.from({ length: Math.ceil(L / 5) + 1 }, (_, i) => { const s = Math.min(L, i * 5), c = s + EASE_M / 2 * (2 * s / L - 1); let t = 0; for (let j = 0; j < 18; j++) t += climb(c + EASE_M * ((j + .5) / 18 - .5)); return t / 18; });
// Squeezing the climb by that window would take the north ramp past the road's own 8.5 %: held to
// MAX_GRADE, and the far side brought down with the crown it then reaches (two metres).
const MAX_GRADE = .08, CROWN = TOP.indexOf(Math.max(...TOP)), HELD = [TOP[0]];
for (let i = 1; i <= CROWN; i++) HELD.push(HELD[i - 1] + Math.min(MAX_GRADE * 5, TOP[i] - TOP[i - 1]));
for (let i = CROWN + 1; i < TOP.length; i++) HELD.push(TOP[i] * HELD[CROWN] / TOP[CROWN]);
const top = (s) => { const i = Math.min(TOP.length - 2, Math.floor(s / 5)), a = i * 5, b = Math.min(L, a + 5); return DECK_M + HELD[i] + (HELD[i + 1] - HELD[i]) * Math.min(1, (s - a) / (b - a)); };
export const { PROFILE, toStreet, streetShift } = streetBridge(SPEC, PALETTES, {
  line: POINTS, half: 12.7, road: [[-12.3, -.4], [.4, 12.3]], authored, top, rampM: 300, footY: 1.5, sinkM: 14,
});

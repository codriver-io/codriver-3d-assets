// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Roy Thomson Hall, Toronto: a round hall under a flaring net of reflecting glass triangles, on a square concrete deck with a recessed glazed lobby.
import { masonry, rect, circle } from './roy-thomson-hall-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Section of the glass skin: radius, height above the pavement (deck 5.6 m, rim 26.8 m). */
const SKIN = [[35.7, 5.6], [34, 8.2], [32, 11.1], [30.3, 14], [28.6, 17.3], [27.1, 20.8], [25.8, 23.7], [24.9, 25.7]];
const at = (y) => { for (let i = 1; i < SKIN.length; i++) if (y <= SKIN[i][1] + 1e-6) { const [a, b] = [SKIN[i - 1], SKIN[i]], t = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } return SKIN.at(-1)[0]; };
const DRUM = [2.7, -1.2], DECK = { w: 76.6, d: 73.6, x: 3.7, z: -1.2 };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { mesh: 'pane', dark: 'glass', cap: 'concrete' } }), { near } = k;
  k.within({ r: -17.2 * Math.PI / 180 }, () => {
    // ---- Square deck on columns, lobby glass set well back under it.
    const deck = rect(DECK.w, DECK.d, DECK.x, DECK.z), lobby = rect(DECK.w - 9, DECK.d - 9, DECK.x, DECK.z), inner = rect(DECK.w - 2.4, DECK.d - 2.4, DECK.x, DECK.z);
    k.walls('concrete', deck, 3.7, 5.9); k.flat('concrete', deck, 3.7, false); k.flat('concrete', deck, 5.9, true, [[...inner].reverse()]); k.walls('concrete', [...inner].reverse(), 5.5, 5.9, null, { keep: true }); k.flat('roof', inner, 5.5);
    if (near) {
      k.walls('concrete', lobby, 0, .5); k.walls('glass', lobby, .5, 3.7);
      lobby.forEach((p, i) => { const q = lobby[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = 22; k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 0; j <= n; j++) k.block('dark', [j * L / n, 2.1, -.08], [.14, 3.2, .16], { skip: 'sbt' }); k.block('dark', [L / 2, 2.7, -.07], [L, .12, .14], { skip: 's' }); }); });
    } else k.walls('glass', lobby, 0, 3.7);
    const n = 8, hx = DECK.w / 2 - 1.6, hz = DECK.d / 2 - 1.6; // columns just inside the deck edge
    for (let i = 0; i < n; i++) for (const [x, z] of [[-hx + 2 * hx * i / n, -hz], [hx, -hz + 2 * hz * i / n], [hx - 2 * hx * i / n, hz], [-hx, hz - 2 * hz * i / n]]) if (near || i % 2 === 0) k.block('concrete', [DECK.x + x, 1.85, DECK.z + z], [.9, 3.7, .9], { skip: 'bt' });

    // ---- The hall: a net of triangles. Every other ring of nodes is turned by half a panel.
    k.within({ x: DRUM[0], z: DRUM[1] }, () => {
      const R = near ? 11 : 6, S = near ? 60 : 30, y0 = 5.5, y1 = 25.7, node = (i, j, by = 0) => { const y = y0 + (y1 - y0) * i / R, r = at(Math.max(y, 5.6)) + by, t = (j + (i % 2) / 2) / S * Math.PI * 2; return [r * Math.cos(t), y, r * Math.sin(t)]; };
      const out = (p) => [p[0], 6, p[2]], strip = (p, q, by = .13, w = .1) => { // flat bar lying on the glass
        const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], m = [(p[0] + q[0]) / 2, 8, (p[2] + q[2]) / 2], s = [d[1] * m[2] - d[2] * m[1], d[2] * m[0] - d[0] * m[2], d[0] * m[1] - d[1] * m[0]], l = Math.hypot(...s) / w, e = s.map((v) => v / l), o = Math.hypot(...m) / by, h = m.map((v) => v / o);
        k.quad('mesh', ...[[p, 1], [q, 1], [q, -1], [p, -1]].map(([a, f]) => a.map((v, i) => v + e[i] * f + h[i])), m); };
      for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
        const o = i % 2, a = node(i, j), b = node(i, j + 1), c = node(i + 1, j + o), d = node(i + 1, j + 1 + o), tone = (q) => ((q * 7 + i * 5 + ((q * q) % 5)) % 6 < 2 ? 'paneB' : 'pane');
        // up-pointing triangle a, b with its tip above, and the down-pointing one beside it
        k.poly(near ? tone(j) : 'pane', [a, b, c], out(a)); k.poly(near ? tone(j + 3) : 'paneB', [b, d, c], out(b)); // far: an even net
        if (near) { strip(a, c); strip(b, c); if (i % 2 === 0 && i) strip(a, b, .13, .06); }
      }
      const N = near ? 60 : 30, ring = (r) => circle(r, N);
      k.walls('concrete', ring(25.3), 25.4, 26.8); k.flat('concrete', ring(25.3), 25.4, false, [[...ring(24.6)].reverse()]); k.flat('cap', ring(25.3), 26.8, true, [[...ring(24.2)].reverse()]);
      k.walls('concrete', [...ring(24.2)].reverse(), 26.3, 26.8, null, { keep: true }); k.flat('roof', ring(24.2), 26.3);
      if (near) { k.lathe('concrete', 0, 0, [[21.4, 26.3], [21.2, 26.6], [20.9, 26.6]], 48); k.flat('concrete', circle(20.9, 48), 26.6); }
    });
    // ---- Glazed bridge and stair to the sunken garden on the north side.
    if (near) k.block('concrete', [-1, 2.2, -39.2], [48, .35, 2], { skip: '' });
  });
  return k.finish();
}

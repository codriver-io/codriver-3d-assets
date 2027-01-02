// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './pont-jacques-chaban-delmas-parts.js';
import { SPEC, PALETTES } from './config.js';
import { PROFILE as p, L, NORTH, SOUTH, MID, ROAD, half, kerb } from './pont-jacques-chaban-delmas-profile.js';

const TOP = 77, GAP = ROAD + .4, Z = 14, BOX = 9.5; // tower top; inner edge of the open slot; tower axis and edge of the steel box from the centre line
export function create({ detail = 'near' } = {}) {
  const h = p.deckHeight, lift = (x, y, z) => Math.max(0, Math.min(1, y / Math.max(.3, h(p.projectBridge(x, z).s) - 1.4)));
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'white', plinth: 'concrete', steel: 'white' } }, lift), { near } = k;
  const A = p.bridgePoint(0), turn = Math.atan2(A.tz, A.tx), sides = [-1, 1];

  // X runs along the axis from the west bank, Z across it.
  k.within({ x: A.x, z: A.z, r: turn }, () => {
    const W0 = 28, E0 = L - 18, step = near ? 6 : 14; // abutments: beyond them the roads lie on the ground
    const cuts = (a, c) => { const n = Math.max(1, Math.round((c - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (c - a) * i / n); };
    const sheet = (mat, a, c, z0, z1, y0, y1, hint) => cuts(a, c).slice(1).forEach((s, i, all) => { const q = i ? all[i - 1] : a, f = (v, x) => typeof v === 'function' ? v(x) : v; k.quad(mat, [q, Math.max(0, h(q) + y0), f(z0, q)], [s, Math.max(0, h(s) + y0), f(z0, s)], [s, Math.max(.02, h(s) + y1), f(z1, s)], [q, Math.max(.02, h(q) + y1), f(z1, q)], hint); });
    const slotA = [W0 + 46, NORTH - 19], slotB = [NORTH + 17, SOUTH - 17], slotC = [SOUTH + 19, E0 - 48], slots = [slotA, slotB, slotC];
    const wells = [NORTH, SOUTH].map((s) => [s - 9, s + 9]), open = [...slots, ...wells].sort((a, c) => a[0] - c[0]);
    // Carriageways, median and the wide outer footways that swing round the towers.
    sheet('asphalt', 0, L, (x) => -kerb(x), kerb, .02, .02, [0, 1, 0]);
    const M = near ? .5 : .62; if (near) { for (const z of [-7.3, 7.5]) for (let s = 8; s < L - 8; s += 12) sheet('paint', s, s + 3.4, z - .08, z + .08, .05, .05, [0, 1, 0]); }
    for (const [z0, z1, y0, y1, hint] of [[-.35, .35, M, M, [0, 1, 0]], [-.35, -.35, .02, M, [0, 0, -1]], [.35, .35, .02, M, [0, 0, 1]]]) sheet('white', W0, E0, z0, z1, y0, y1, hint);
    for (const s of sides) {
      const at = (d) => (x) => s * d(x), inner = at(kerb), outer = (x) => s * (kerb(x) + .4), edge = (x) => half(x), solid = []; let q = W0; for (const [a, c] of open) { solid.push([q, a]); q = c; } solid.push([q, E0]);
      for (const [a, c] of solid) if (c - a > .5) { sheet('walk', a, c, outer, s * 16.4, .16, .16, [0, 1, 0]); sheet('rib', a, c, s * GAP, s * 16.4, -.6, -.6, [0, -1, 0]); }
      sheet('walk', W0, E0, s * 16.4, at((x) => edge(x)), .16, .16, [0, 1, 0]);
      // White kerb beam beside the road, the outer edge beam and its rail.
      sheet('white', W0, E0, inner, inner, .02, .75, [0, 0, -s]); sheet('white', W0, E0, inner, outer, .75, .75, [0, 1, 0]); sheet('white', W0, E0, outer, outer, .1, .75, [0, 0, s]);
      sheet('white', W0, E0, at((x) => edge(x)), at((x) => edge(x)), -.75, .3, [0, 0, s]); sheet('white', W0, E0, at((x) => edge(x)), at((x) => edge(x) - .5), -.75, -.75, [0, -1, 0]); sheet('white', W0, E0, at((x) => edge(x) - .02), at((x) => edge(x) - .02), 1.1, 1.3, [0, 0, s]); sheet('white', W0, E0, at((x) => edge(x) - .1), at((x) => edge(x) - .1), 1.1, 1.3, [0, 0, -s]); for (const [y, up] of [[1.3, 1], [1.1, -1]]) sheet('white', W0, E0, at((x) => edge(x) - .1), at((x) => edge(x) - .02), y, y, [0, up, 0]); sheet('white', W0, E0, at((x) => edge(x) - .08), at((x) => edge(x)), .3, .3, [0, 1, 0]); sheet('white', W0, E0, at((x) => edge(x) - .08), at((x) => edge(x) - .08), .1, .3, [0, 0, -s]);
      for (let x = W0 + 2; x < E0 - 1; x += near ? 3 : 12) k.block('white', [x, h(x) + .75, s * (edge(x) - .06)], [near ? .1 : .3, .9, .1], { skip: 'bt' });
      // Slot edges.
      for (const [a, c] of open) { sheet('white', a, c, s * GAP, s * GAP, -.6, .16, [0, 0, s]); sheet('white', a, c, s * 16.4, s * 16.4, -.6, .16, [0, 0, -s]); }
      // Steel box under the road, and the ribs that carry the footways out over the slots.
      sheet('white', W0, E0, s * BOX, s * 6.6, -.7, -3.6, [0, -.6, s]); sheet('rib', W0, E0, s * GAP, s * BOX, -.6, -.7, [0, -1, 0]); sheet('rib', W0, E0, s * 16.4, at((x) => edge(x) - .4), -.6, -.6, [0, -1, 0]);
      const pitch = near ? 4.7 : 14.1; for (let x = W0 + 6; x < E0 - 4; x += pitch) { if (wells.some(([a, c]) => x > a - 1 && x < c + 1)) continue; const e = edge(x), y = h(x), w = near ? .35 : .8; if (y < 2.4) continue;
        for (const f of [-1, 1]) k.poly('rib', [[x + f * w / 2, y - .5, s * 8.6], [x + f * w / 2, y - .5, s * (e - .3)], [x + f * w / 2, y - .95, s * (e - .3)], [x + f * w / 2, y - 2.5, s * 8]], [f, 0, 0]); k.quad('rib', [x - w / 2, y - .95, s * (e - .3)], [x + w / 2, y - .95, s * (e - .3)], [x + w / 2, y - 2.5, s * 8], [x - w / 2, y - 2.5, s * 8], [0, -1, s * .3]); k.quad('white', [x - w / 2, y - .02, s * GAP], [x + w / 2, y - .02, s * GAP], [x + w / 2, y - .02, s * 16.4], [x - w / 2, y - .02, s * 16.4], [0, 1, 0]); }
      if (near) for (const [a, c] of slots) for (let x = a + 2.35; x < c - 1; x += 2.35) k.block('white', [x, h(x) - .2, s * 14], [.3, .5, 4.8], { skip: '' });
    }
    sheet('white', W0, E0, -6.6, 6.6, -3.6, -3.6, [0, -1, 0]);
    // Abutments, two slim piers in the side spans, the tower plinths and the round fenders.
    for (const [a, c] of [[W0 - 2, W0 + 24], [E0 - 26, E0 + 2]]) for (const s of sides) { sheet('concrete', a, c, s * 15.8, s * 15.8, -9, -.05, [0, 0, s]); }
    for (const [x, f] of [[W0 + 24, 1], [E0 - 26, -1]]) k.block('concrete', [x - f * .4, (h(x) - .6) / 2, 0], [.8, h(x) - .6, 31.6], { skip: 'b' });
    for (const x of [NORTH - 82, SOUTH + 82]) { const y = h(x) - 3.6; k.block('concrete', [x, y / 2, 0], [2.4, y, 11]); k.block('plinth', [x, .6, 0], [4.4, 1.2, 14]); }
    const n = near ? 10 : 5, stadium = (x, a, b) => { const o = []; for (let i = 0; i <= n; i++) { const t = Math.PI + i / n * Math.PI; o.push([x + Math.cos(t) * a, -b + Math.sin(t) * a]); } for (let i = 0; i <= n; i++) { const t = i / n * Math.PI; o.push([x + Math.cos(t) * a, b + Math.sin(t) * a]); } return o; };
    for (const x of [NORTH, SOUTH]) k.prism('plinth', stadium(x, 7.4, 17.5), 0, 2.7);
    const oct = (x, z, r) => Array.from({ length: near ? 24 : 12 }, (_, i, l = near ? 24 : 12) => [x + Math.cos(i / l * 2 * Math.PI) * r, z + Math.sin(i / l * 2 * Math.PI) * r]);
    for (const [x, z] of [[NORTH, -36], [NORTH, 37], [SOUTH, -37], [SOUTH, 36]]) k.prism('plinth', oct(x, z, 9), 0, 2.6);
    // Four towers: a rounded concrete shaft cut by a sweeping top, glazed stair on the outer nose.
    for (const [x, f] of [[NORTH, -1], [SOUTH, 1]]) for (const s of sides) k.within({ x, z: s * Z }, () => {
      const a = 4.9, b = 2.75, N = near ? 32 : 16, pw = .55, ring = Array.from({ length: N }, (_, i) => { const t = (i + .5) / N * 2 * Math.PI, c = Math.cos(t), z = Math.sin(t); return [Math.sign(c) * Math.abs(c) ** pw * a, Math.sign(z) * Math.abs(z) ** pw * b]; });
      const top = (u) => { const t = (u * f + a) / (2 * a); return TOP - 9.5 * (1 - t) ** 1.6; }, Y = 2.7, glazed = ([u, z]) => u * f > a * .8 && Math.abs(z) < 2.1, g0 = h(x) + 4;
      ring.forEach((q, i) => { const r = ring[(i + 1) % N], m = [(q[0] + r[0]) / 2, 0, (q[1] + r[1]) / 2], hint = [m[0] / a, 0, m[2] / b], skin = glazed(q) && glazed(r); const put = (mat, lo, hq, hr) => k.quad(mat, [q[0], lo, q[1]], [r[0], lo, r[1]], [r[0], hr, r[1]], [q[0], hq, q[1]], hint); if (!skin) put('concrete', Y, top(q[0]), top(r[0])); else { put('concrete', Y, g0, g0); put('glass', g0, top(q[0]), top(r[0])); } });
      // The cut itself, in strips across the shaft so that the curve stays a curve.
      const us = [...new Set(ring.map((q) => +q[0].toFixed(4)))].sort((c, d) => c - d), wide = (u) => Math.max(...ring.filter((q) => Math.abs(q[0] - u) < 1e-3).map((q) => q[1])); us.slice(1).forEach((u, i) => { const v = us[i], w = wide(v), z = wide(u); k.quad(u * f > a * .45 ? 'glass' : 'concrete', [v, top(v), -w], [v, top(v), w], [u, top(u), z], [u, top(u), -z], [-f * .3, 1, 0]); });
      // Stair landings behind the glass, drawn as slim proud rings.
      const nose = a + (near ? .26 : .5); for (let y = g0; y < TOP - 1; y += near ? 4.2 : 12.6) k.block('steel', [f * nose, y, 0], [.3, near ? .28 : .7, 4], { skip: '' }); if (near) for (const z of [-2, 2]) k.block('steel', [f * nose, (g0 + TOP - 1) / 2, z], [.3, TOP - 1 - g0, .22], { skip: '' });
      // Lifting side: the dark guide slot, its cables, the pulley window near the top.
      const F = -f * (a + (near ? .27 : .6)), y1 = TOP - 15.5, face = (mat, w, lo, hi, d) => k.quad(mat, [F - f * d, lo, -w], [F - f * d, lo, w], [F - f * d, hi, w], [F - f * d, hi, -w], [-f, 0, 0]);
      face('void', .75, h(x) + 1, y1, 0); face('void', 1.15, TOP - 14.5, TOP - 10.4, 0); if (near) for (const z of [-.5, -.17, .17, .5]) k.block('steel', [F - f * .25, (h(x) + 1 + y1 + 2) / 2, z], [.09, y1 + 1 - h(x), .09], { skip: '' });
    });
    // Lighting columns with two arms along the median.
    for (let s = W0 + 20; s < E0 - 15; s += near ? 22.6 : 45.2) { const y = h(s); k.lathe('steel', s, 0, [[.17, y + .5], [.09, y + 9.4]], near ? 6 : 3); k.block('steel', [s, y + 9.35, 0], [.14, .14, 4.4], { skip: '' }); for (const z of sides) k.block('lamp', [s, y + 9.25, z * 2.3], [.34, .16, .9], { skip: '' }); }
  });
  return k.finish();
}

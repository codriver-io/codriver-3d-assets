// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, circle, outward, offset } from './gare-montparnasse-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the front, v from the square (north-east, -v) towards the tracks (+v).
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { clock: 'white' }, far: { steel: 'dark', panel: 'hall', clock: 'white' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });

  k.within({ x: 0, z: -30, r: 39.4 * Math.PI / 180 }, () => {
    // ---- Podium with cut corners: shops at street level, a dark glazed storey, a white rim round the roof.
    const TOP = 16, plan = outward([[-58, -31.7], [59, -31.7], [66, -28.3], [119, 9.4], [126, 14.6], [128.7, 21], [128.7, 33.4], [91.5, 34.1], [91.5, 51], [-82.8, 52.4], [-82.8, 57.6], [-100.6, 58], [-110.6, 52.4], [-75, -17.9], [-70.7, -25]]);
    const pit = [[-47, -14.5], [42, -14.5], [42, 5], [-47, 5]], slab = { x0: -78, x1: 88, z0: 7.3, z1: 29.6 };
    k.walls('dark', plan, 0, 13.6, (i, L) => { const front = plan[i][1] === -31.7 && plan[(i + 1) % plan.length][1] === -31.7, n = Math.max(1, Math.round(L / (near ? 4.6 : 9))); if (L < 5) return []; return [...bays(n, .3, L - .3, { w: (L - .6) / n - .7, y0: 0, y1: 4.3, depth: .9 }), ...bays(n, .3, L - .3, { w: (L - .6) / n - .45, y0: 6.4, y1: front ? 12.6 : 9, depth: .4 }), ...(front ? [] : bays(n, .3, L - .3, { w: (L - .6) / n - .45, y0: 10.1, y1: 12.7, depth: .4 }))]; });
    if (near) k.band('concrete', plan, 4.7, 5.9, .35); k.band('steel', plan, 13.6, 15.4, .7, { under: true }); k.band('white', plan, 15.4, TOP + .5, 1.1, { under: true });
    const hole = [slab.x0, slab.z0, slab.x1, slab.z1], inner = plan;
    k.flat('roof', inner, TOP, true, [pit, [[hole[0], hole[1]], [hole[2], hole[1]], [hole[2], hole[3]], [hole[0], hole[3]]]]);
    k.walls('white', offset(outward(plan), -.02).reverse(), TOP, TOP + .5, null, { keep: true });
    // Beige terrace strips in front of the glazed hall roof, and plant on the corners.
    for (let i = 0; i < 11; i++) k.flat('terrace', rect(7.5, 13, -43 + i * 8.12, -23.4), TOP + (near ? .22 : .55));
    for (const [x, z, w, d, h] of [[-62, -8, 9, 7, 2.6], [55, -20, 8, 9, 2.2], [104, 12, 14, 8, 3], [112, 24, 9, 12, 2.4], [-88, 34, 10, 15, 2]]) box(near ? 'steel' : 'roof', x - w / 2, x + w / 2, z - d / 2, z + d / 2, TOP, TOP + h);
    // Sunken glass roof of the great hall with rounded white rooflights.
    const P = outward(pit); k.walls('concrete', [...P].reverse(), 13, TOP, null, { keep: true }); k.flat('panel', P, 13);
    for (let i = 0; i < 11; i++) { const x = -43 + i * 8.05, r = 1.35, n = near ? 6 : 2, at = (t, z) => [x + r * Math.cos(t), 13 + r * 1.1 * Math.sin(t), z]; for (let j = 0; j < n; j++) { const a = j / n * Math.PI, b = (j + 1) / n * Math.PI, m = (a + b) / 2; k.quad('white', at(a, -13.6), at(b, -13.6), at(b, 4.1), at(a, 4.1), [Math.cos(m), Math.sin(m), 0]); } for (const [z, f] of [[-13.6, -1], [4.1, 1]]) k.poly('white', Array.from({ length: n + 1 }, (_, j) => at(j / n * Math.PI, z)), [0, 0, f]); }

    // ---- The slab: glazing behind white fins and floor bands, a heavy ledge, two recessed storeys and a roof frame.
    const { x0, x1, z0, z1 } = slab, S0 = 22, LEDGE = 53.4, F = (LEDGE - S0) / 10, ROOF = 61.6, step = near ? 1 : 2;
    k.walls('dark', rect(x1 - x0 - 2, z1 - z0 - 2, (x0 + x1) / 2, (z0 + z1) / 2), TOP, S0, (i, L) => bays(Math.round(L / (near ? 5.2 : 10.4)), 0, L, { w: near ? 4.2 : 8.6, y0: TOP + .8, y1: S0 - .7, depth: .3 }));
    box('white', x0, x1, z0, z1, S0 - .1, S0 + .8, 't'); k.walls('glass', rect(x1 - x0 - .6, z1 - z0 - .6, (x0 + x1) / 2, (z0 + z1) / 2), S0 + .8, LEDGE);
    box('white', x0 - 1, x1 + 1, z0 - 1.1, z1 + 1.1, LEDGE, LEDGE + .6, ''); k.walls('glass', rect(x1 - x0 - 2.4, z1 - z0 - 2.4, (x0 + x1) / 2, (z0 + z1) / 2), LEDGE + .6, ROOF - .8); box('white', x0 - .3, x1 + .3, z0 - .3, z1 + .3, ROOF - .8, ROOF, 't');
    k.flat('roof', rect(x1 - x0 - 1, z1 - z0 - 1, (x0 + x1) / 2, (z0 + z1) / 2), ROOF - .5); k.flat('white', rect(x1 - x0 + .6, z1 - z0 + .6, (x0 + x1) / 2, (z0 + z1) / 2), ROOF, true, [rect(x1 - x0 - 1, z1 - z0 - 1, (x0 + x1) / 2, (z0 + z1) / 2).reverse()]);
    k.walls('white', [...rect(x1 - x0 - 1, z1 - z0 - 1, (x0 + x1) / 2, (z0 + z1) / 2)].reverse(), ROOF - .5, ROOF, null, { keep: true });
    const GRID = 45; // east of this line the front is a squarer white grid
    const faces = [{ a: x0, b: x1, z: z0 + .3, s: -1 }, { a: x0, b: x1, z: z1 - .3, s: 1 }];
    for (const { a, b, z, s } of faces) {
      const front = (mat, p, q, y0, y1, by, skip) => box(mat, p, q, s < 0 ? z - by : z, s < 0 ? z : z + by, y0, y1, (s < 0 ? 's' : 'n') + (skip || ''));
      for (let i = step; i < 10; i += step) { const y = S0 + i * F; front('white', a + .3, GRID, y - (near ? .28 : .5), y + (near ? .28 : .5), .12, 'we'); front('white', GRID, b - .3, y - .75, y + .75, .3, 'w'); }
      const pitch = near ? 1.95 : 5.85, n = Math.round((GRID - a) / pitch), w = near ? .17 : .4; for (let i = 0; i <= n; i++) { const x = a + .35 + i * (GRID - a - .35) / n; front('white', x - w, x + w, S0 + .8, LEDGE, near ? .62 : .75, 'tb'); if (near || i % 2 === 0) box('white', x - w, x + w, s < 0 ? z0 + .1 : z1 - 1.2, s < 0 ? z0 + 1.2 : z1 - .1, LEDGE + .6, ROOF - .8, 'tb' + (s < 0 ? 's' : 'n')); }
      const m = near ? 22 : 8; for (let i = 0; i <= m; i++) { const x = GRID + .6 + i * (b - GRID - .95) / m; front('white', x - w * 1.4, x + w * 1.4, S0 + .8, LEDGE, .34, 'tb'); if (near || i % 2 === 0) box('white', x - w, x + w, s < 0 ? z0 + .1 : z1 - 1.2, s < 0 ? z0 + 1.2 : z1 - .1, LEDGE + .6, ROOF - .8, 'tb' + (s < 0 ? 's' : 'n')); }
    }
    for (const [x, s] of [[x0 + .3, -1], [x1 - .3, 1]]) { const by = .35, side = (p, q, y0, y1, d, skip) => box('white', s < 0 ? x - d : x, s < 0 ? x : x + d, p, q, y0, y1, (s < 0 ? 'e' : 'w') + (skip || '')); for (let i = step; i < 10; i += step) side(z0 + .3, z1 - .3, S0 + i * F - .7, S0 + i * F + .7, by * .7, ''); const n = near ? 10 : 4; for (let i = 0; i <= n; i++) { const c = z0 + .8 + i * (z1 - z0 - 1.6) / n; side(c - .3, c + .3, S0 + .8, LEDGE, by, 'tb'); if (near || i % 2 === 0) box('white', s < 0 ? x0 + .1 : x1 - 1.2, s < 0 ? x0 + 1.2 : x1 - .1, c - .2, c + .2, LEDGE + .6, ROOF - .8, 'tb' + (s < 0 ? 'e' : 'w')); } }
    for (const [x, w, h] of [[-63, 15, 4.6], [-7, 15, 3.6], [55, 13, 3.2], [-42, 11, 2.6]]) box('white', x - w / 2, x + w / 2, 13, 22, ROOF - .5, ROOF + h);

    // ---- "Porte Océane": arched glass front hung between two concrete lift towers.
    const sz = near ? .3 : .56, A0 = -46, A1 = 40, Z = -37.4, foot = 4.6, rise = 9.4, arc = (x) => { const t = (x - (A0 + A1) / 2) / ((A1 - A0) / 2); return foot + .4 + rise * (1 - t * t); }, n = near ? 20 : 10, xs = Array.from({ length: n + 1 }, (_, i) => A0 + i * (A1 - A0) / n);
    for (const [z, f] of [[Z, -1], [Z + .12, 1]]) k.poly('hall', [[A0, foot, z], [A1, foot, z], ...xs.slice().reverse().map((x) => [x, arc(x), z])], [0, 0, f]);
    for (let i = 0; i < n; i++) { const p = xs[i], q = xs[i + 1]; k.quad('hall', [p, arc(p), Z], [q, arc(q), Z], [q, arc(q) + .3, -31.4], [p, arc(p) + .3, -31.4], [0, 1, 0]); for (const [a, b, h] of [[arc(p) - .25, arc(q) - .25, [0, 0, -1]]]) k.quad('steel', [p, a - .45, Z - sz], [q, b - .45, Z - sz], [q, b + .55, Z - sz], [p, a + .55, Z - sz], h); k.quad('steel', [p, arc(p) + .3, Z - sz], [q, arc(q) + .3, Z - sz], [q, arc(q) + .3, Z], [p, arc(p) + .3, Z], [0, 1, 0]); if (i && i % 2 === 0) box('steel', p - (near ? .2 : .3), p + (near ? .2 : .3), Z - (near ? .28 : .7), Z, foot, arc(p) - .25, 'sbt'); }
    if (near) for (const y of [7.6, 10.6, 12.6]) { const t = Math.sqrt(Math.max(0, 1 - (y - foot - .4) / rise)) * (A1 - A0) / 2, c = (A0 + A1) / 2; box('steel', c - t, c + t, Z - .18, Z, y - .1, y + .1, 'swe'); }
    box('white', A0, A1, Z - 1.6, -31.7, 4, 4.6, ''); for (let i = 0; i <= (near ? 7 : 4); i++) { const x = A0 + 2 + i * (A1 - A0 - 4) / (near ? 7 : 4); if (Math.abs(x + 38) > 5 && Math.abs(x - 34) > 5) box('concrete', x - .55, x + .55, Z - .6, Z + .5, 0, 4, 'bt'); }
    for (const x of [-38, 34]) { box('concrete', x - 4.2, x + 4.2, -43, Z - .4, 0, 18.2); if (near) { box('dark', x - .5, x + .5, -43.16, -43, 1, 17, 's'); box('glass', x - 3.2, x + 3.2, -42.2, Z - 1.2, 18.2, 18.6); } }
    // Station clocks on the rounded corners of the rim.
    if (near) for (const [x, z, r] of [[-64.5, -28.3, -.49], [62.5, -30, .45]]) k.within({ x, z: z - 1.1, r }, () => { k.poly('white', circle(1.15, 14).map(([a, b]) => [a, 11.4 + b, 0]), [0, 0, -1]); k.poly('dark', circle(1.3, 14).map(([a, b]) => [a, 11.4 + b, .12]), [0, 0, -1]); box('dark', -.07, .07, -.3, -.24, 11.4, 12.25, 's'); box('dark', -.6, .07, -.3, -.24, 11.33, 11.47, 's'); });
  });
  return k.finish();
}

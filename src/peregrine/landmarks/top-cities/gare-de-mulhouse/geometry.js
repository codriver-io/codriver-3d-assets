// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays, offset, outward } from './gare-de-mulhouse-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the facade towards the east-north-east (the viewer's left), -Z faces the canal.
// y = 0 is the station forecourt; the platforms behind lie about 3 m lower, so the rear walls go down to -3.
const LOW = -2.9;
// The buffet rotunda's mapped outline and its glazed crown.
const DRUM = [[-37, -9.3], [-35.3, -9.3], [-33.3, -11.5], [-29.3, -13.3], [-25.2, -13], [-22.3, -11.2], [-19, -9.1], [-19, 10], [-37, 10]];
const CROWN = [[-34.4, -5.5], [-34, -7.6], [-33.2, -9.2], [-31.3, -10.7], [-28.6, -11.5], [-26.3, -11.1], [-23.9, -9.5], [-22.3, -6.5], [-22.2, -4.7], [-22.3, 9.6], [-34.8, 9.7]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', metal: 'slate', flat: 'slate', door: 'window' } }), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    const rows = (L, list, pitch, margin = .8) => list.flatMap(([y0, y1, w, arch]) => { const step = near ? pitch : pitch * 1.75, n = Math.floor((L - 2 * margin) / step); return n < 1 ? [] : bays(n, margin, L - margin, { w: near ? w : w * 1.45, y0, y1, arch: arch || false, depth: .35, glass: 'window', mull: 1, bar: .07 }); });
    const block = (ring, y1, lists, opt = {}) => { const r = k.walls('stone', ring, 0, y1, (i, L) => { const d = outward(ring), p = d[i], q = d[(i + 1) % d.length], dx = q[0] - p[0], dz = q[1] - p[1], face = Math.abs(dx) >= Math.abs(dz) ? (dx > 0 ? 'front' : 'back') : (dz > 0 ? 'east' : 'west'); return lists[face] ? lists[face](L) : []; }); if (opt.cap !== false) k.flat(opt.cap || 'flat', r, y1); return r; };
    const skirt = (x0, x1, z) => k.wall('stone', [x1, z], [x0, z], LOW, 0);
    const end = (x, z0, z1, s) => k.wall('stone', [x, s > 0 ? z0 : z1], [x, s > 0 ? z1 : z0], LOW, 0);
    const cornice = (x0, x1, z0, z1, y, h = .55, by = .4) => k.band('trim', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y - h / 2, y + h / 2, near ? by : .6);
    const canopy = (x0, x1, z, y = 4.2, out = 2.4) => { k.block('metal', [(x0 + x1) / 2, y + .18, z - out / 2 - .05], [x1 - x0, .36, out], { skip: '' }); if (near) for (let x = x0 + 1; x < x1 - .5; x += 3.6) k.bar('metal', [x, y + 1.15, z - .1], [x, y + .3, z - out + .3], .08); };
    /** A half-round "eyebrow" dormer sitting on a roof slope that faces -Z. */
    const eyebrow = (x, y, z, r = .8) => {
      const steps = near ? 8 : 4, arc = Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
      k.poly('trim', arc.map(([u, v]) => [u, v, z]), [0, 0, -1]);
      k.poly('window', arc.map(([u, v]) => [x + (u - x) * .68, y + .1 + (v - y) * .68, z - (near ? .13 : .55)]), [0, 0, -1]);
      for (let i = 0; i + 1 < arc.length; i++) { const [p, q] = [arc[i], arc[i + 1]]; k.quad('slate', [p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], z + 2], [p[0], p[1], z + 2], [(p[0] + q[0]) / 2 - x, (p[1] + q[1]) / 2 - y + .1, 0]); }
    };

    // ── The two long wings of the departure side: two storeys of windows over a canopy, slate roofs ──
    const wing = (x0, x1, z0, z1, eave, ridge) => {
      const front = (L) => [...rows(L, [[.2, 3.5, 2.2]], 4.1), ...rows(L, [[5, 9, 2.5], [10.4, 12.3, 2.2]], 4.1)];
      const rear = (L) => rows(L, [[5, 8.6, 1.6], [10.3, 12.2, 1.5]], 4.1);
      block(rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), eave, { front, back: rear, east: (L) => rows(L, [[5, 9.3, 1.6]], 4.4), west: (L) => rows(L, [[5, 9.3, 1.6]], 4.4) }, { cap: false });
      cornice(x0, x1, z0, z1, eave, .65, .5); cornice(x0, x1, z0, z1, 9.85, .25, .18);
      k.roof('slate', x1 - x0, z1 - z0 + .4, eave + .25, ridge - eave - .25, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, gable: 'stone' });
      canopy(x0 + .2, x1 - .2, z0);
      const n = Math.max(1, Math.round((x1 - x0) / (near ? 8.2 : 12)));
      for (let i = 0; i < n; i++) eyebrow(x0 + (i + .5) * (x1 - x0) / n, eave + .9, z0 + 1, .95);
      if (near) for (let i = 0, m = Math.floor((x1 - x0 - 1.6) / 4.1); i <= m; i++) { const x = x0 + .8 + i * (x1 - x0 - 1.6) / m; k.block('trim', [x, 9.1, z0 - .1], [.55, 7.9, .2], { skip: 's' }); }
      skirt(x0, x1, z1);
    };
    wing(-13.8, 31.4, -10.7, 1.6, 13.5, 17.6);
    wing(65.2, 110, -10.4, 2.8, 13.3, 17.4);
    end(110, -10.4, 2.8, 1);

    // ── Stair pavilions flanking the great hall ──
    for (const [x0, x1, s] of [[31.4, 37.2, -1], [59, 65.2, 1]]) {
      const x = (x0 + x1) / 2, ring = [[x0, -11.6], [x0 + 1, -12.8], [x1 - 1, -12.8], [x1, -11.6], [x1, -4], [x0, -4]];
      block(ring, 16.2, { front: (L) => (L < 3 ? [] : [[5.4, 8.6], [10.4, 12.8]].map(([y0, y1]) => ({ u: L / 2, w: 1.1, y0, y1, depth: .45, glass: 'window', mull: 1, bar: .05 }))) }, { cap: 'flat' });
      k.band('trim', ring, 13.2, 13.7, near ? .25 : .55); k.band('trim', ring, 15.9, 16.6, near ? .45 : .65);
      k.mansard('metal', offset(outward(ring), -.7), 16.6, 17.7, 1.6, 'metal');
      canopy(x0 + .2, x1 - .2, -12.8);
    }

    // ── Great departure hall: a sandstone front with three tall glazed bays, a heavy cornice and a stepped attic ──
    const H0 = 37.2, H1 = 59, HX = 48.1, FZ = -14, BZ = 21.8;
    const front = [...[-7.4, -3.7, 0, 3.7, 7.4].map((d) => ({ u: HX - H0 + d, w: 2.5, y0: 0, y1: 3.7, depth: .6, glass: 'door', mull: 1 })), { u: HX - H0, w: 12.2, y0: 5.2, y1: 14.6, depth: .9, glass: null, side: 'trim' }];
    k.wall('stone', [H0, FZ], [H1, FZ], 0, 19, front);
    // The recessed window: three bays of small panes between pale piers.
    const rz = FZ + .9;
    k.quad('glow', [HX - 6.1, 5.2, rz], [HX + 6.1, 5.2, rz], [HX + 6.1, 14.6, rz], [HX - 6.1, 14.6, rz], [0, 0, -1]);
    for (const d of [-6.1, -2.05, 2.05, 6.1]) k.block('trim', [HX + d, 9.9, rz - .35], [Math.abs(d) > 4 ? .5 : 1.15, 9.4, .45], { skip: 'stb' });
    if (near) for (const d of [-4.1, 0, 4.1]) { for (const o of [-.9, 0, .9]) k.bar('metal', [HX + d + o, 5.2, rz - .14], [HX + d + o, 14.6, rz - .14], .07); for (let y = 6.4; y < 14.5; y += 1.2) k.bar('metal', [HX + d - 1.45, y, rz - .16], [HX + d + 1.45, y, rz - .16], .06); }
    // Moulded frame round the window.
    for (const d of [-6.55, 6.55]) k.block('trim', [HX + d, 10.2, FZ - .2], [.7, 10, .4], { skip: 's' });
    k.block('trim', [HX, 15.5, FZ - .25], [14, .7, .5], { skip: 's' });
    // Clock in front of the middle of the window: twelve stone tablets and two hands.
    for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); if (near || i % 3 === 0) k.bar('white', [HX + c * 1.25, 11.6 + s * 1.25, FZ - .15], [HX + c * 1.9, 11.6 + s * 1.9, FZ - .15], near ? .32 : .7, near ? .18 : .7, true); }
    k.bar('metal', [HX, 11.6, FZ - .35], [HX + .9, 11.9, FZ - .35], near ? .16 : .5); k.bar('metal', [HX, 11.6, FZ - .38], [HX - .25, 13.1, FZ - .38], near ? .12 : .5);
    canopy(HX - 9.6, HX + 9.6, FZ, 4.15, 3.4);
    // Sides and back of the hall, the great cornice, the attic and its raised middle.
    const sideRows = (L) => rows(L, [[14.6, 17.4, 2]], 6);
    k.wall('stone', [H0, BZ], [H0, FZ], 0, 19, sideRows(BZ - FZ)); k.wall('stone', [H1, FZ], [H1, BZ], 0, 19, sideRows(BZ - FZ));
    k.wall('stone', [H1, BZ], [H0, BZ], 0, 19, rows(H1 - H0, [[9.5, 16, 2.4, true]], 4.6)); skirt(H0, H1, BZ);
    const hall = rect(H1 - H0, BZ - FZ, (H0 + H1) / 2, (FZ + BZ) / 2);
    k.band('trim', hall, 18.6, 19.6, near ? .8 : .9);
    k.walls('stone', rect(H1 - H0 - .8, BZ - FZ - .8, (H0 + H1) / 2, (FZ + BZ) / 2), 19.6, 21.4);
    k.band('trim', rect(H1 - H0 - .8, BZ - FZ - .8, (H0 + H1) / 2, (FZ + BZ) / 2), 21.2, 21.6, near ? .2 : .55);
    k.flat('flat', rect(H1 - H0 - .8, BZ - FZ - .8, (H0 + H1) / 2, (FZ + BZ) / 2), 21.45);
    k.block('stone', [HX, 22.3, FZ + 1.3], [14, 1.8, 1.6], { skip: 'b' });
    k.block('trim', [HX, 22.1, FZ + .3], [6.2, 1.9, .5], { skip: 's' });
    for (const d of [-10, 10]) k.block('stone', [HX + d, 22, FZ + 1.3], [1.6, 1.2, 1.6]);
    k.bar('metal', [HX, 23.2, FZ + 1.3], [HX, 29, FZ + 1.3], near ? .12 : .4);
    // Glazed roof monitor over the hall.
    const M = rect(12.4, 27, HX, 5.2);
    k.walls('stone', M, 21.45, 23.4, (i, L) => (L > 20 ? bays(near ? 9 : 5, .6, L - .6, { w: near ? 2 : 3.2, y0: 21.9, y1: 23, depth: .2, glass: 'window' }) : []));
    k.within({ x: HX, z: 5.2, r: Math.PI / 2 }, () => k.roof('skylight', 27.4, 12.8, 23.4, 2.1, { gable: 'trim' }));
    if (near) for (let z = -5; z <= 16; z += 3.5) for (const s of [-1, 1]) k.bar('metal', [HX + s * 6.35, 23.5, z], [HX, 25.58, z], .12);

    // ── Low ranges and rooflit sheds on the platform side ──
    block(rect(51, 9.4, 11.7, 6.3), 9, { back: (L) => rows(L, [[.8, 3.6, 2], [5, 7.6, 1.8]], 4.6) });
    block(rect(51, 10.8, 11.7, 16.4), 5.6, { back: (L) => rows(L, [[1, 4.2, 2.6]], 4.4) });
    for (let i = 0, n = near ? 9 : 5; i < n; i++) k.within({ x: -11 + (i + .5) * 45.6 / n, z: 16.4, r: Math.PI / 2 }, () => k.roof('skylight', 9.6, 45.6 / n - .8, 5.6, 1.6, { gable: 'trim' }));
    cornice(-13.8, 37.2, 11, 21.8, 5.5, .35, .2); skirt(-13.8, 37.2, 21.8);
    block(rect(26.2, 9, 78.3, 7.5), 5, { back: (L) => rows(L, [[1, 3.6, 2]], 4.6) }); skirt(65.2, 91.4, 12); end(91.4, 2.8, 12, 1);

    // ── Buffet rotunda: rounded front with half-round windows, attic drum and a shallow glazed cone ──
    k.walls('stone', DRUM, 0, 11, (i, L) => (L > 3 && i < 7 ? [...(L > 3.6 ? [{ u: L / 2, w: Math.min(2.8, L - 1.2), y0: 6.4, y1: 8.6, arch: true, depth: .4, glass: 'glow', mull: 2, bar: .06 }] : []), { u: L / 2, w: Math.min(2.6, L - 1.2), y0: .2, y1: 3.6, depth: .4, glass: 'window' }] : []), { keep: false });
    k.flat('flat', outward(DRUM), 11);
    k.band('trim', DRUM, 10.6, 11.4, near ? .6 : .75); k.band('trim', DRUM, 5.6, 6, near ? .2 : .55);
    for (let i = 0; i < 6; i++) { const [a, b] = [DRUM[i], DRUM[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > 3.6 && near) k.archivolt('trim', a, b, L / 2, 8.6 - Math.min(2.8, L - 1.2) / 2, Math.min(2.8, L - 1.2) / 2, .4, .15, { steps: 8 }); }
    for (let i = 0; i < 7; i++) { const [a, b] = [DRUM[i], DRUM[i + 1]], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = [dz / L, -dx / L]; k.quad('metal', [a[0], 4.6, a[1]], [b[0], 4.6, b[1]], [b[0] + n[0] * 2.2, 4.2, b[1] + n[1] * 2.2], [a[0] + n[0] * 2.2, 4.2, a[1] + n[1] * 2.2], [n[0] * .2, 1, n[1] * .2]); k.quad('metal', [a[0] + n[0] * 2.2, 4.2, a[1] + n[1] * 2.2], [b[0] + n[0] * 2.2, 4.2, b[1] + n[1] * 2.2], [b[0] + n[0] * 2.2, 3.85, b[1] + n[1] * 2.2], [a[0] + n[0] * 2.2, 3.85, a[1] + n[1] * 2.2], [n[0], 0, n[1]]); }
    const crown = outward(CROWN);
    k.walls('stone', crown, 11, 13.4);
    k.band('trim', crown, 13.1, 13.6, near ? .35 : .65);
    k.spire('skylight', offset(crown, .15), 13.6, 16.6, [-28.4, 1]);
    if (near) for (const p of offset(crown, .2)) k.bar('metal', [p[0], 13.72, p[1]], [-28.4, 16.72, 1], .14);
    k.lathe('metal', -28.4, 1, [[.9, 16.3], [.7, 17.1], [0, 17.6]], near ? 10 : 6);
    skirt(-37, -19, 10); end(-37, -8.7, 10, -1);
    // Link between the rotunda and the middle wing.
    block(rect(5.2, 9.4, -16.4, -3.2), 9.4, { front: (L) => rows(L, [[.2, 3.6, 2.2], [5.4, 8, 1.8]], 4.4, .4) });
    cornice(-19, -13.8, -7.9, 1.5, 9.4, .4, .3); canopy(-19, -13.8, -7.9);
    block(rect(5.2, 8.5, -16.4, 5.75), 9, {});

    // ── Low west wing with its little roof lanterns and end pavilion ──
    const W0 = -95.5, W1 = -37;
    block(rect(W1 - W0, 9.2, (W0 + W1) / 2, -4.1), 7.6, { front: (L) => rows(L, [[.2, 3.4, 2], [5, 6.8, 1.9]], 4.1), back: (L) => [] }, { cap: false });
    cornice(W0, W1, -8.7, .5, 7.6, .45, .35);
    k.roof('slate', W1 - W0, 9.6, 7.8, 3, { x: (W0 + W1) / 2, z: -4.1, gable: 'stone' });
    canopy(W0, W1 - .3, -8.7);
    for (let i = 0, n = near ? 9 : 4; i < n; i++) eyebrow(W0 + (i + .5) * (W1 - W0) / n, 8.35, -7.5, .55);
    for (const x of [-49, -70, -91]) { k.block('trim', [x, 11, -4.1], [2.2, 1.6, 2.2], { skip: 'b' }); if (near) for (const s of [-1, 1]) k.quad('window', [x - .7, 10.7, -4.1 + s * 1.21], [x + .7, 10.7, -4.1 + s * 1.21], [x + .7, 11.55, -4.1 + s * 1.21], [x - .7, 11.55, -4.1 + s * 1.21], [0, 0, s]); k.spire('slate', rect(2.8, 2.8, x, -4.1), 11.8, 13.1); }
    block(rect(58.5, 13, -66.25, 7), 4.8, { back: (L) => rows(L, [[1, 3.4, 1.8]], 4.8) }); skirt(W0, W1, 13.5);
    // End pavilion.
    const P = rect(9.2, 12.4, -100.1, -2.5);
    block(P, 10.2, { front: (L) => rows(L, [[.2, 3.6, 1.8], [5.2, 8.4, 1.5]], 3.4, .5), west: (L) => rows(L, [[.8, 3.6, 1.6], [5.2, 8.4, 1.5]], 3.6, .5), back: (L) => rows(L, [[5.2, 8.4, 1.5]], 3.6, .5), east: () => [] }, { cap: false });
    k.band('trim', P, 9.9, 10.6, near ? .45 : .65); k.spire('slate', offset(P, .35), 10.6, 14); skirt(-104.7, -95.5, 3.7); end(-104.7, -8.7, 3.7, -1);
    block(rect(9.2, 9.8, -100.1, 8.6), 4.8, { west: (L) => rows(L, [[1, 3.4, 1.8]], 4.6) }); skirt(-104.7, -95.5, 13.5); end(-104.7, 3.7, 13.5, -1);
  });
  return k.finish();
}

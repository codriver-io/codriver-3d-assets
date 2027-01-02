import { masonry, rect, circle, bays, outward } from './cathedrale-saint-etienne-toulouse-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the choir (east), v to the south, the crossing of the two buildings near u = 0.
const CX = 48.2, CZ = 2, HW = 10.2, PIERS = [20.3, 27.7, 35, 42.3, 48.2];
const SACRISTY = [[48.9, -25.7], [53, -28.3], [57.6, -27.5], [64.6, -24], [67.2, -20], [67, -15], [63.6, -11.5], [48.9, -14]];
const polar = (r, deg) => [CX + r * Math.cos(deg * Math.PI / 180), CZ + r * Math.sin(deg * Math.PI / 180)];
const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .85, pointed: true, depth: .5, ...o });

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { iron: 'dark', clock: 'stone', plaster: 'shade', recess: 'tile' } }), { near } = k, by = near ? .28 : .6;
  /** Toothed corner stones: s = side of the edge the wall lies on; far keeps fewer, taller stones. */
  const quoin = (x, z, s, y0, y1) => { const box = (w, a, b, skip) => k.block('stone', [x + s * (w / 2 - by), (a + b) / 2, z - by + w / 2], [w, b - a, w], { skip }); const h = near ? 1.1 : (y1 - y0) / Math.max(1, Math.round((y1 - y0) / 2.6)); for (let y = y0, i = 0; y < y1 - .01; y += h, i++) box(by + (i % 2 ? .35 : near ? .8 : .75), y, Math.min(y1, y + h), i % 2 ? 'tb' : ''); };
  const strip = (mat, x0, x1, y0, y1, d, z = 0) => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, z - d / 2], [x1 - x0, y1 - y0, d], { skip: y0 < .1 ? 'sb' : 's' });
  const disc = (mat, x, y, r, z, n = near ? 24 : 12) => k.poly(mat, Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI), z]), [0, 0, -1]);
  const hoop = (mat, x, y, r0, r1, z, back, n = near ? 24 : 12) => { for (let i = 0; i < n; i++) { const p = (r, j, d) => { const t = j / n * 2 * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t), d]; }, t = (i + .5) / n * 2 * Math.PI, c = [Math.cos(t), Math.sin(t), 0]; k.quad(mat, p(r0, i, z), p(r1, i, z), p(r1, i + 1, z), p(r0, i + 1, z), [0, 0, -1]); k.quad(mat, p(r1, i, z), p(r1, i, back), p(r1, i + 1, back), p(r1, i + 1, z), c); k.quad(mat, p(r0, i, z), p(r0, i, back), p(r0, i + 1, back), p(r0, i + 1, z), c.map((v) => -v)); } };
  const spike = (mat, x, z, r, y0, y1, y2, n = 4) => { const ring = circle(r, n, x, z, Math.PI / n); k.prism(mat, ring, y0, y1, { top: false }); k.spire(mat, circle(r * 1.15, n, x, z, Math.PI / n), y1, y2); };
  /** Pointed moulding on a -Z face: two arcs from the springing, meeting in a raised tip. */
  const ogee = (mat, x, half, y0, y1, tip, w, d, z) => { const m = near ? 7 : 4, pt = (i, o) => { const t = i / m; return [(half + o) * (1 - t * t * .15 - t * .85), y0 + (y1 - y0 + o) * Math.sin(t * Math.PI / 2) + (tip - y1) * t ** 6]; }; for (const s of [-1, 1]) for (let i = 0; i < m; i++) { const [a, b, c, e] = [pt(i, 0), pt(i, w), pt(i + 1, w), pt(i + 1, 0)], P = ([q, y], f) => [x + s * q, y, f]; k.quad(mat, P(a, z - d), P(b, z - d), P(c, z - d), P(e, z - d), [0, 0, -1]); k.quad(mat, P(b, z - d), P(b, z), P(c, z), P(c, z - d), [s, 1, 0]); k.quad(mat, P(a, z - d), P(a, z), P(e, z), P(e, z - d), [-s, -1, 0]); } };
  /** Recessed portal: orders stepping back to a pale head over two red doors. Centre x, wall face z. */
  const portal = (x, z, w, y1, doorW, doorH, d) => {
    const n = near ? 3 : 2; let half = w / 2, top = y1;
    for (let i = 1; i <= n; i++) { const ww = w - (w - doorW) * i / n, yy = y1 - (y1 - doorH - 2.3) * i / n, zz = z + d * i; if (i < n) k.wall(i % 2 ? 'shade' : 'stone', [x - half - .05, zz], [x + half + .05, zz], 0, top + .1, [{ u: half + .05, w: ww, y0: 0, y1: yy, arch: ww * .72, pointed: true, depth: d, glass: null, side: 'shade' }]); else k.wall('plaster', [x - half - .05, zz], [x + half + .05, zz], 0, top + .1, [-1, 1].map((s) => ({ u: half + .05 + s * doorW * .26, w: doorW * .42, y0: 0, y1: doorH, depth: .3, glass: 'door' }))); half = ww / 2; top = yy; }
  };
  const rail = (x0, x1, y, z, d = .35, blind = false) => { k.block('stone', [(x0 + x1) / 2, y + .95, z], [x1 - x0, .28, d], { skip: '' }); k.block('stone', [(x0 + x1) / 2, y + .12, z], [x1 - x0, .24, d], { skip: '' }); if (near) { if (blind) k.quad('shade', [x0, y + .24, z + .1], [x1, y + .24, z + .1], [x1, y + .81, z + .1], [x0, y + .81, z + .1], [0, 0, -1]); const n = Math.max(1, Math.round((x1 - x0) / 1.1)); for (let i = 0; i <= n; i++) k.block('stone', [x0 + .15 + (x1 - x0 - .3) * i / n, y + .53, z], [.3, .58, d - .1], { skip: 'tb' }); } else k.quad('shade', [x0, y + .24, z], [x1, y + .24, z], [x1, y + .81, z], [x0, y + .81, z], [0, 0, -1]); };
  const along = (a, b, y) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => rail(0, l, y, .3)); };

  k.within({ r: -8.5 * Math.PI / 180 }, () => {
    // ── The old nave: wide and low under one long slope, with a lower bay before the choir.
    const w0 = [-43.5, -.6], w1 = [-45, 24], um = -16.5, ue = -4.5, west = (v) => w0[0] + (w1[0] - w0[0]) * (v - w0[1]) / (w1[1] - w0[1]);
    const A = [[-.9, 23.4], [3, 24.7], [24.4, 17.7]], Bv = [[-.9, 18.1], [9.5, 21.9], [24.4, 17.7]];
    for (let i = 0; i < 2; i++) { const [[a, ya], [b, yb]] = [A[i], A[i + 1]], [[c, yc], [d, yd]] = [Bv[i], Bv[i + 1]]; k.quad('tile', [west(a) + .3, ya, a], [um, ya, a], [um, yb, b], [west(b) + .3, yb, b], [0, 1, 0]); k.quad('tile', [um, yc, c], [ue, yc, c], [ue, yd, d], [um, yd, d], [0, 1, 0]); }
    k.poly('brick', [[um, 18.1, -.9], [um, 23.4, -.9], [um, 24.7, 3], [um, 22.6, 9.5], [um, 21.9, 9.5]], [1, 0, 0]); k.poly('brick', [[um, 22.6, 9.5], [um, 17.7, 24.4], [um, 21.9, 9.5]], [1, 0, 0]);
    k.wall('brick', [-25, -.6], [um, -.6], 0, 23.4);
    k.wall('brick', [um, -.6], [ue, -.6], 0, 18.1, [lancet(6.8, 3, 7.4, 15.4, { mull: 2, side: 'stone' })]);
    for (const u of [-16.6, -10.4 + 3.6]) k.block('brick', [u, 7.4, -1.5], [1.5, 14.8, 1.8], { skip: 'bs', cap: 'tile' });
    k.wall('brick', [ue, 24], [-45, 24], 0, 17.7, [10, 19, 28].map((u) => lancet(u, 2.4, 13.4, 16.9, { mull: near ? 1 : 0 })));
    // Buttress masses that end the front on the south.
    k.prism('brick', [[-46.6, 21.5], [-43, 21.5], [-43, 25], [-46.6, 25]], 0, 19, { top: false }); k.quad('tile', [-46.9, 19, 21.3], [-43, 20, 21.3], [-43, 20, 25.2], [-46.9, 19, 25.2], [0, 1, 0]); k.poly('brick', [[-46.6, 19, 21.5], [-43, 19, 21.5], [-43, 19.9, 21.5]], [0, 0, -1]); k.poly('brick', [[-46.6, 19, 25], [-43, 19, 25], [-43, 19.9, 25]], [0, 0, 1]);
    k.within({ x: -46.6, z: 21.5, r: -Math.PI / 2 }, () => quoin(0, 0, -1, .3, 18.9));
    k.prism('brick', [[-44.8, 25], [-39.5, 25], [-39.5, 28.4], [-44.8, 28.4]], 0, 14.5, { top: false }); k.poly('tile', [[-45.1, 16.4, 24.4], [-39.5, 16.4, 24.4], [-39.5, 14.4, 28.7], [-45.1, 14.4, 28.7]], [0, 1, 0]); for (const [u, s] of [[-44.8, -1], [-39.5, 1]]) k.poly('brick', [[u, 14.5, 25], [u, 16.1, 25], [u, 14.5, 28.4]], [s, 0, 0]);

    // ── West front: a brick gable cut by one great stone arch; rose and portal sit off each other's axis.
    k.within({ x: west(12), z: 12, r: -Math.PI / 2 + .061 }, () => {
      const L = 17, x0 = -9.4, ac = -.65, R = 7, sp = 13.2, pc = -1.9;
      k.wall('brick', [x0, 0], [x0 + L, 0], 0, 20, [{ u: ac - x0, w: 2 * R, y0: 0, y1: sp + R, arch: true, depth: 1.2, glass: null, side: 'shade', steps: near ? 16 : 8 }], { top: [[L, 24.7], [0, 19.1]] });
      k.within({}, () => { k.quad('tile', [x0, 19.1, -.3], [x0 + L, 24.7, -.3], [x0 + L, 24.7, .9], [x0, 19.1, .9], [0, 1, 0]); k.quad('tile', [x0, 18.8, -.3], [x0 + L, 24.4, -.3], [x0 + L, 24.7, -.3], [x0, 19.1, -.3], [0, 0, -1]); k.quad('tile', [x0, 18.8, -.3], [x0 + L, 24.4, -.3], [x0 + L, 24.4, 0], [x0, 18.8, 0], [0, -1, 0]); });
      k.archivolt('stone', [x0, 0], [x0 + L, 0], ac - x0, sp, R, .8, by, { steps: near ? 16 : 8 });
      strip('stone', x0, ac - R, 0, sp + 1.6, by); strip('stone', ac + R, x0 + L, 0, sp + 3.4, by);
      const m = near ? 16 : 8, arc = Array.from({ length: m + 1 }, (_, i) => [R + .1 + (R + .1) * Math.cos(i / m * Math.PI), sp + (R + .1) * Math.sin(i / m * Math.PI)]);
      const side = [5.1, -5.1].map((x) => ({ u: x - ac + R + .1, w: 1, y0: 14, y1: 16.3, arch: true, depth: .5 }));
      k.wall('stone', [ac - R - .1, 1.2], [ac + R + .1, 1.2], 11.9, sp, side, { top: arc });
      if (near) for (const x of [5.1, -5.1]) k.archivolt('shade', [x - 2, 1.2], [x + 2, 1.2], 2, 15.8, .75, .4, .28);
      // Rose: glass wheel behind stone spokes and two rings.
      const rx = .4, ry = 15.9, rz = 1.2; disc('glass', rx, ry, 3, rz - by); hoop('shade', rx, ry, 2.95, 3.65, rz - by - .35, rz); hoop('stone', rx, ry, .5, near ? .75 : .95, rz - by - .25, rz - by); hoop('stone', rx, ry, 1.75, near ? 1.95 : 2.1, rz - by - .25, rz - by, near ? 16 : 12);
      const sp2 = near ? 12 : 6; for (let i = 0; i < sp2; i++) { const t = (i + .5) / sp2 * 2 * Math.PI; for (const [r0, r1, tt, w] of near ? [[.7, 1.8, t, .1], [1.9, 3, t, .11]] : [[.9, 3, t, .16]]) { const c = Math.cos(tt), s = Math.sin(tt), z = rz - by - .25; k.quad('stone', [rx + c * r0 - s * w, ry + s * r0 + c * w, z], [rx + c * r1 - s * w, ry + s * r1 + c * w, z], [rx + c * r1 + s * w, ry + s * r1 - c * w, z], [rx + c * r0 + s * w, ry + s * r0 - c * w, z], [0, 0, -1]); } }
      if (near) for (let i = 0; i < 12; i++) { const t = i / 12 * 2 * Math.PI; hoop('stone', rx + 2.5 * Math.cos(t), ry + 2.5 * Math.sin(t), .36, .48, rz - by - .22, rz - by, 6); }
      // Lower storey with the flamboyant portal, blind bay with its tiled lean-to, balustrade and pinnacles.
      const a = ac - R, b = ac + R, z = -.35; k.wall('stone', [a, z], [b, z], 0, 12, [{ u: pc - a, w: 8.4, y0: 0, y1: 11.4, arch: 5, pointed: true, depth: near ? .5 : .7, glass: null, side: 'shade' }, { u: 4.75 - a, w: 3.2, y0: 7.2, y1: 11.5, arch: true, depth: .6, keepDepth: true, glass: 'plaster', side: 'shade' }]);
      k.quad('stone', [a, 12, z], [b, 12, z], [b, 12, 1.2], [a, 12, 1.2], [0, 1, 0]); rail(a, b, 12, z + .1, .35, true); portal(pc, z, 8.4, 11.4, 4.8, 4.6, near ? .5 : .7);
      ogee('shade', pc, 4.2, 6.4, 11.5, 15.4, .55, by, z); if (near) { k.block('shade', [pc, 15.7, z - .15], [.9, .3, .3], { skip: '' }); for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { const t = i / 6; k.block('shade', [pc + s * 4.9 * (1 - t * .9), 6.8 + 5.1 * Math.sin(t * Math.PI / 2), z - .3], [.32, .32, .5], { skip: '' }); } }
      k.block('stone', [4.85, 3.1, z - .45], [3.3, 6.2, .9], { skip: 'bst' }); k.quad('tile', [3.05, 6.1, z - 1.15], [6.55, 6.1, z - 1.15], [6.55, 7.1, z], [3.05, 7.1, z], [0, 1, -.5]); hoop('shade', 4.85, 3.9, .75, 1.1, z - 1 - by, z - .9, near ? 16 : 8); disc('glass', 4.85, 3.9, .8, z - .9 - (near ? .22 : .55), near ? 16 : 8);
      if (near) k.archivolt('shade', [3.2, z - .9], [6.5, z - .9], 1.65, 3.6, 1.35, .2, .28);
      for (const [x, h] of [[2.55, 12.8], [-7.1, 12.8]]) { k.block('stone', [x, h / 2, z - .45], [.95, h, .9], { skip: 'bs' }); if (near) for (const y of [4.5, 8.8, 13]) k.block('stone', [x, y, z - .5], [1.25, .35, 1.1], { skip: '' }); spike('stone', x, z - .3, .5, h, h + 1.4, h + 4); }
      strip('stone', 6.95, 7.6, 16.6, 18.8, by); 
    });

    // ── Bell tower: a slab, broad to the north and narrow to the west.
    const T0 = rect(19.8, 9.5, -34.5, -1.15), T1 = rect(19, 8.7, -34.5, -1.15), pair = (u, y0, y1, w = .95) => [-.8, .8].map((d) => ({ u: u + d, w, y0, y1, arch: true, depth: .6, glass: 'dark' }));
    k.walls('brick', T0, 0, 31, (i) => (i === 0 ? [{ u: 9.8, w: 7, y0: 10.6, y1: 19.2, arch: 5, pointed: true, depth: 1.3, keepDepth: true, glass: 'recess' }] : i === 3 ? [{ u: 6, w: .9, y0: 27.4, y1: 28.6, depth: .4, glass: 'dark' }] : []));
    k.loft('brick', T0, 31, T1, 31.7); if (near) for (const y of [30.6, 37]) k.band('brick', y < 31 ? T0 : T1, y, y + .4, .28);
    k.walls('brick', T1, 31.7, 43.2, (i) => (i === 3 ? [...pair(5.5, 38, 41.4), { u: 2, w: .8, y0: 38, y1: 41.4, arch: true, depth: .6, glass: 'dark' }, { u: 2, w: .75, y0: 33.6, y1: 35.8, depth: .6, glass: 'dark' }, ...pair(5.5, 32.9, 35.4, 1)] : i === 1 ? [...pair(2.8, 38, 41.4), ...pair(6, 38, 41.4)] : [3.6, 8.2, 13.2].flatMap((u) => [...pair(i ? 19 - u : u, 38, 41.4), ...(u > 4 ? pair(i ? 19 - u : u, 32.9, 35.4, 1) : [])])));
    // Relieving arches over the paired openings.
    const relief = (ring, i, list) => { const p = ring[i], q = ring[(i + 1) % 4]; for (const u of list) k.archivolt('brick', p, q, u, 34.9, 1.9, near ? .35 : .6, by, { rise: 1.75, steps: near ? 8 : 4 }); };
    relief(T1, 0, [8.2, 13.2]); relief(T1, 3, [5.5]); if (near) relief(T1, 2, [10.8, 5.8]);
    k.flat('slate', T1, 43.2); const [tx0, tx1, tz0, tz1] = [-44, -25, -5.5, 3.2];
    for (const [x, z, w, d] of [[-34.5, tz0 + .25, 19, .5], [-34.5, tz1 - .25, 19, .5], [tx1 - .25, -1.15, .5, 7.7], [tx0 + .25, -4.35, .5, 1.3], [tx0 + .25, 2.05, .5, 1.3]]) k.block('stone', [x, 43.65, z], [w, .9, d], { skip: 'b' });
    for (const [x, z] of [[tx0 + .5, tz0 + .5], [tx0 + .5, tz1 - .5], [tx1 - .5, tz0 + .5], [tx1 - .5, tz1 - .5]]) { k.block('brick', [x, 44.1, z], near ? [1.5, 1.8, 1.5] : [2.15, 1.8, 2.15]); k.block('stone', [x, 45.6, z], [.75, 1.2, .75]); if (near) k.spire('stone', rect(.9, .9, x, z), 46.2, 47); }
    k.within({ x: tx0 + .1, z: -1.15, r: -Math.PI / 2 }, () => { // open gable with the great bell
      const o = [{ u: 1.7, w: 1.7, y0: 43.8, y1: 47.2, arch: true, depth: 1.1, glass: null, side: 'stone' }]; k.wall('brick', [-1.7, 0], [1.7, 0], 43.2, 48, o); k.wall('brick', [1.7, 1.1], [-1.7, 1.1], 43.2, 48, o);
      for (const s of [-1, 1]) { k.quad('brick', [s * 1.7, 43.2, 0], [s * 1.7, 43.2, 1.1], [s * 1.7, 48, 1.1], [s * 1.7, 48, 0], [s, 0, 0]); k.poly('stone', [[s * 1.7, 43.6, .2], [s * 3, 43.6, .2], [s * 2.6, 45, .2], [s * 1.7, 46.4, .2]], [0, 0, -1]); k.poly('stone', [[s * 1.7, 43.6, .9], [s * 3, 43.6, .9], [s * 2.6, 45, .9], [s * 1.7, 46.4, .9]], [0, 0, 1]); k.quad('stone', [s * 3, 43.6, .2], [s * 3, 43.6, .9], [s * 2.6, 45, .9], [s * 2.6, 45, .2], [s, .3, 0]); k.quad('stone', [s * 2.6, 45, .2], [s * 2.6, 45, .9], [s * 1.7, 46.4, .9], [s * 1.7, 46.4, .2], [s, 1, 0]); }
      k.block('stone', [0, 48.2, .55], [4.1, .4, 1.7], { skip: '' }); for (const [z, s] of [[-.15, -1], [1.25, 1]]) k.poly('stone', [[-1.9, 48.4, z], [1.9, 48.4, z], [0, 49.4, z]], [0, 0, s]); for (const s of [-1, 1]) k.quad('stone', [s * 1.9, 48.4, -.15], [s * 1.9, 48.4, 1.25], [0, 49.4, 1.25], [0, 49.4, -.15], [s, 2, 0]);
      k.lathe('iron', 0, .55, [[.62, 44.7], [.45, 45.2], [.36, 45.9], [0, 46.1]], near ? 10 : 6); k.block('iron', [0, 46.2, .55], [1.7, .2, .2], { skip: 'ew' }); k.block('stone', [0, 49.9, .55], [.22, 1.2, .22]); k.block('stone', [0, 50, .55], [.8, .22, .22], { skip: '' });
    });
    // Clock turret and the buttress that climbs above it.
    const turret = rect(2.2, 5.4, -45.1, 1.7); k.walls('brick', turret, 0, 25, (i) => (i === 3 ? [[4, 6.2, 7.4], [4, 11.4, 12.6], [4, 17.2, 18.8]].map(([u, y0, y1]) => ({ u, w: .9, y0, y1, depth: .35, glass: 'dark' })) : []), { skip: [1] });
    k.poly('brick', [[-46.2, 25, -1], [-46.2, 25, 4.4], [-46.2, 26.1, 1.7]], [-1, 0, 0]); for (const s of [-1, 1]) { k.quad('tile', [-46.6, 24.85, 1.7 + s * 3], [-43.8, 24.85, 1.7 + s * 3], [-43.8, 26.3, 1.7], [-46.6, 26.3, 1.7], [0, 1, 0]); k.quad('tile', [-46.6, 24.55, 1.7 + s * 3], [-46.6, 24.85, 1.7 + s * 3], [-46.6, 26.3, 1.7], [-46.6, 26, 1.7], [-1, 0, 0]); k.quad('tile', [-46.6, 24.55, 1.7 + s * 3], [-44, 24.55, 1.7 + s * 3], [-44, 26, 1.7], [-46.6, 26, 1.7], [0, -1, 0]); }
    k.within({ x: -46.2, z: 1.7, r: -Math.PI / 2 }, () => { disc('clock', 0, 23.6, 1.45, -by - .1); hoop('stone', 0, 23.6, 1.4, 1.65, -by - .25, 0); const h = -by - (near ? .3 : .55); k.quad('iron', [-.09, 23.5, h], [.09, 23.5, h], [.55, 24.5, h], [.42, 24.55, h], [0, 0, -1]); k.quad('iron', [-.1, 23.65, h], [0, 23.5, h], [.85, 23.05, h], [.9, 23.2, h], [0, 0, -1]);
      if (near) for (let i = 0; i < 12; i++) { const t = i / 6 * Math.PI, c = Math.cos(t), s = Math.sin(t), q = (r, w) => [r * c - s * w, 23.6 + r * s + c * w, -by - .3]; k.quad('iron', q(1.02, -.05), q(1.02, .05), q(1.28, .05), q(1.28, -.05), [0, 0, -1]); }
      k.block('stone', [0, 21.6, -.6], [5.2, .35, 1.2], { skip: 's' }); for (let i = 0; i < 5; i++) k.block('stone', [-2.2 + i * 1.1, 21, -.4], [.35, .9, .8], { skip: 's' }); if (near) { k.block('iron', [0, 22.65, -1.1], [5, .08, .08], { skip: '' }); for (let i = 0; i < 11; i++) k.block('iron', [-2.4 + i * .48, 22.2, -1.1], [.05, .85, .05], { skip: 'tb' }); } });
    k.block('brick', [-45, 29.6, 1.9], [2, 9, 2.7], { skip: 'eb', cap: 'tile' }); k.block('brick', [-44.6, 35.9, 1.5], [1.4, 3.6, 1.2], { skip: 'eb', cap: 'tile' });
    // Low buildings against the north foot of the tower.
    k.walls('brick', rect(8.4, 3.6, -41, -7.6), 0, 6, null, { skip: [2] }); k.quad('tile', [-45.5, 5.9, -9.8], [-36.6, 5.9, -9.8], [-36.6, 7.4, -5.9], [-45.5, 7.4, -5.9], [0, 1, 0]);
    k.walls('brick', rect(7.4, 4.2, -33.1, -7.9), 0, 8.8, (i) => (i === 0 ? [lancet(3.4, 1.8, 3, 6.8, { side: 'stone', mull: 1 })] : []), { skip: [2] }); k.quad('tile', [-37.1, 8.7, -10.3], [-29.1, 8.7, -10.3], [-29.1, 10.6, -5.9], [-37.1, 10.6, -5.9], [0, 1, 0]); for (const [u, s] of [[-36.8, -1], [-29.4, 1]]) k.poly('brick', [[u, 8.8, -10], [u, 8.8, -5.9], [u, 10.4, -5.9]], [s, 0, 0]); for (const [u, s] of [[-45.2, -1]]) k.poly('brick', [[u, 6, -9.4], [u, 6, -5.9], [u, 7.3, -5.9]], [s, 0, 0]);
    k.block('brick', [-25.6, 6.6, -6.4], [2.2, 13.2, 1.8], { cap: 'tile' });

    // ── Chapels along the south side.
    const oct = [[-39.5, 24], [-32, 24], [-32, 29.5], [-33.8, 32.6], [-37.6, 32.6], [-39.5, 29.5]]; k.walls('brick', oct, 0, 9.4, (i, l) => (l < 4.2 && i ? [lancet(l / 2, 1.5, 3, 8, { side: 'stone' })] : [])); k.spire('tile', oct.map(([u, v]) => [u + (u + 35.7) * .08, v + (v - 28) * .05]), 9.4, 11.4, [-35.7, 25]);
    const chapel = (x0, x1, z0, z1, y, h, n) => { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); k.walls('brick', r, 0, y, (i, l) => (i === 2 ? bays(n, 0, l, lancet(0, 1.9, 4, 9, { side: 'stone', mull: near ? 1 : 0 })) : [])); k.roof('tile', x1 - x0 + .6, z1 - z0 + .6, y, h, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, gable: 'brick' }); };
    chapel(-30.5, -2, 24, 36, 11.4, 2, 5); chapel(-2, 14.3, 24.2, 33, 10, 1.6, 3);

    // ── The tall western bay of the choir, with the north front.
    const [a0, a1, b0, b1] = [ue, 14.5, -18.3, 24], um2 = 5, wy = (v) => (v <= 7 ? 30 : 31.6 - (v - 7) * 1.6 / 17);
    k.wall('brick', [a1, b0], [a1, 7], 0, 30); k.wall('brick', [a1, 7], [a1, b1], 0, 31.6, [], { top: [[17, 30], [0, 31.6]] });
    k.wall('brick', [a0, 7], [a0, b0], 0, 30, [lancet(18.5, 2.4, 17, 25.6, { mull: 1, side: 'stone' })]); k.wall('brick', [a0, b1], [a0, 7], 0, 31.6, [], { top: [[17, 31.6], [0, 30]] });
    k.wall('brick', [a1, b1], [a0, b1], 0, 30, [lancet(9.5, 4.4, 17.5, 27.2, { mull: 2, side: 'stone' })]);
    for (const v of [-13.5, -8, -3.5]) { k.block('brick', [a0 - .7, 12.5, v], [1.4, 25, 1.3], { skip: 'eb', cap: 'stone' }); if (near) k.spire('stone', rect(1.4, 1.3, a0 - .7, v), 25, 27); }
    const e = .6, ry = 34.8, P = [um2, ry, 2.5]; k.quad('tile', [a0 - e, 29.75, b0], [a0 - e, 29.75, 7], P, [um2, ry, b0], [-1, 2, 0]); k.quad('tile', [a1 + e, 29.75, b0], [a1 + e, 29.75, 7], P, [um2, ry, b0], [1, 2, 0]);
    k.poly('tile', [[a0 - e, 31.7, 7], [a1 + e, 31.7, 7], P], [0, 1, 1]); k.quad('tile', [a0 - e, 31.7, 7], [a1 + e, 31.7, 7], [a1 + e, 30, b1 + e], [a0 - e, 30, b1 + e], [0, 1, 0]); for (const [u, s] of [[a0 - e, -1], [a1 + e, 1]]) k.poly('tile', [[u, 29.75, 7], [u, 31.7, 7], [um2, ry, 2.5]], [s, 1, 0]);
    // North front: stone portal, balustrades, one tall traceried window, gable between two turrets.
    k.within({ x: um2, z: b0 }, () => {
      const L = 19, o = { u: 9.5, w: 5.6, y0: 14.8, y1: 27.2, arch: 4.6, pointed: true, depth: .9, side: 'stone', mull: 5, bar: .1 }; k.wall('brick', [-9.5, 0], [9.5, 0], 0, 30, [o, ...[4.2, 14.8].map((u) => lancet(u, 1.2, 15.6, 24, { glass: 'brick', side: 'stone', keepDepth: true, depth: .45 }))]);
      ogee('stone', 0, 2.8, 22.6, 27.2, 27.4, .5, by, 0); for (const s of [-1, 1]) strip('stone', s * 3.05 - .25, s * 3.05 + .25, 14.4, 22.6, by);
      if (near) { hoop('stone', 0, 24, 1.15, 1.35, .3, .85, 14); for (const s of [-1, 1]) hoop('stone', s * 1.4, 21.7, .8, .98, .3, .85, 12); } else hoop('stone', 0, 23.8, 1, 1.35, 0 - .3, 0, 8);
      k.poly('brick', [[-7.4, 30, .7], [7.4, 30, .7], [0, 34.7, .7]], [0, 0, -1]); for (const s of [-1, 1]) { k.quad('stone', [s * 7.6, 30, .2], [0, 35, .2], [0, 35, 1.2], [s * 7.6, 30, 1.2], [s, 2, 0]); k.quad('stone', [s * 7.6, 30, .2], [0, 35, .2], [0, 34.3, .2], [s * 6.6, 30, .2], [0, 0, -1]); }
      strip('stone', -9.5, 9.5, 29, 29.5, by); rail(-6.8, 6.8, 30, .1, .35, true); k.quad('slate', [-9.5, 30, 0], [9.5, 30, 0], [9.5, 30, 1.2], [-9.5, 30, 1.2], [0, 1, 0]);
      k.block('iron', [0, 36, .7], [.16, 2, .16]); k.block('iron', [0, 36.3, .7], [1.1, .16, .16], { skip: '' });
      for (const s of [-1, 1]) { const x = s * 7.7; k.prism('stone', circle(near ? 1.15 : 1.5, 8, x, -.1, Math.PI / 8), 27.4, 32, { top: false, bottom: true }); if (near) k.band('stone', circle(1.15, 8, x, -.1, Math.PI / 8), 31.7, 32.1, .25); k.spire('slate', circle(near ? 1.35 : 1.65, 8, x, -.1, Math.PI / 8), 32, 35.6);
        const q = s * 8.3; k.block('brick', [q, 13, -1.3], [2.4, 26, 2.6], { skip: 'bs' }); k.quad('stone', [q - 1.35, 25.9, -2.8], [q + 1.35, 25.9, -2.8], [q + 1.35, 27.4, 0], [q - 1.35, 27.4, 0], [0, 1, -1]); for (const h of [-1, 1]) k.poly('stone', [[q + h * 1.35, 25.9, -2.8], [q + h * 1.35, 25.9, 0], [q + h * 1.35, 27.4, 0]], [h, 0, 0]);
        for (const h of [-1, 1]) quoin(q + h * 1.2, -2.6, -h, 1, 25.8); }
      const z = -1.75; k.wall('stone', [-7.05, z], [7.05, z], 0, 12.8, [{ u: 7.05, w: 9.4, y0: 0, y1: 10.6, arch: 5.4, pointed: true, depth: near ? .36 : .42, glass: null, side: 'shade' }]); k.quad('stone', [-7.05, 12.8, z], [7.05, 12.8, z], [7.05, 12.8, 0], [-7.05, 12.8, 0], [0, 1, 0]); rail(-7.05, 7.05, 12.8, z + .2, .35, true);
      portal(0, z, 9.4, 10.6, 5.2, 3.9, near ? .36 : .42); ogee('shade', 0, 4.7, 5.2, 10.7, 15.8, .55, by, z); for (const s of [-1, 1]) spike('stone', s * 5.9, z - .3, .5, 0, 13.4, 16.6);
    });

    // ── Choir: tall clerestory over a ring of chapels, flying buttresses and high piers all round.
    const apse = [-54, -18, 18, 54].map((d) => polar(HW, d)), high = [[a1, CZ - HW], [CX, CZ - HW], ...apse, [CX, CZ + HW], [a1, CZ + HW]], stops = [a1, ...PIERS], mids = stops.slice(1).map((v, i) => [(v + stops[i]) / 2, v - stops[i]]);
    k.walls('stone', high, 17.2, 29.3, (i, l) => { const g = (u, w) => lancet(u, w, 19.4, 27.9, { mull: 3, bar: .09, depth: .6 }); return i === 0 ? mids.map(([m, w]) => g(m - a1, w > 6.5 ? 4.3 : 3)) : i === 6 ? mids.map(([m, w]) => g(CX - m, w > 6.5 ? 4.3 : 3)) : i === 7 ? [] : [g(l / 2, 3.7)]; }, { skip: [7] });
    k.walls('brick', high, 29.3, 30, null, { skip: [7] });
    const eave = [[a1, CZ - HW - .8], [CX, CZ - HW - .8], ...[-54, -18, 18, 54].map((d) => polar(HW + .8, d)), [CX, CZ + HW + .8], [a1, CZ + HW + .8]], r0 = [8.4, 33.2, CZ], r1 = [CX, 33.2, CZ], E = (p) => [p[0], 29.7, p[1]];
    k.quad('tile', E(eave[0]), E(eave[1]), r1, r0, [0, 1, -1]); k.quad('tile', E(eave[6]), E(eave[7]), r0, r1, [0, 1, 1]); for (let i = 1; i < 6; i++) k.poly('tile', [E(eave[i]), E(eave[i + 1]), r1], [eave[i][0] + eave[i + 1][0] - 2 * CX, 9, eave[i][1] + eave[i + 1][1] - 2 * CZ]);
    for (let i = 0; i < 7; i++) k.quad('dark', E(eave[i]), E(eave[i + 1]), [high[i + 1][0], 29.7, high[i + 1][1]], [high[i][0], 29.7, high[i][1]], [0, -1, 0]);
    k.lathe('slate', 26, CZ, [[.9, 32.4], [.9, 34.6], [1.2, 34.8], [.35, 37], [0, 41.2]], near ? 8 : 6, { crisp: true });
    // Chapel ring.
    const ringA = [-72, -54, -36, -18, 0, 18, 36, 54, 72].map((d) => polar(18.9, d)), low = [[a1, -16.6], [CX, -16.9], ...ringA, [CX, 20.9], [a1, 20.6]], tall = (u, w) => lancet(u, w, 4.6, 15.2, { mull: 2, bar: .09, side: 'stone', depth: .6 });
    k.walls('brick', low, 0, 17.2, (i, l) => (i === 0 ? mids.map(([m, w]) => tall(m - a1, w > 6.5 ? 3 : 2)) : i === 11 ? mids.map(([m, w]) => tall(l - (m - a1), w > 6.5 ? 3 : 2)) : i === 12 ? [] : [tall(l / 2, 2.6)]), { skip: [12] });
    k.flat('slate', low, 17.2, true, [[...high].reverse()]); for (let i = 0; i < 12; i++) { along(low[i], low[i + 1], 17.2); if (near) k.within({ x: low[i][0], z: low[i][1], r: Math.atan2(low[i + 1][1] - low[i][1], low[i + 1][0] - low[i][0]) }, () => { const l = Math.hypot(low[i + 1][1] - low[i][1], low[i + 1][0] - low[i][0]); for (const y of [3.4, 16.5]) strip('stone', 0, l, y, y + .4, .28); }); }
    // A pier stands at local origin with +z towards the choir wall.
    const pier = (x, z, r, d0, len, fly) => k.within({ x, z, r }, () => {
      const w = 1.1; k.walls('brick', [[-w, d0], [w, d0], [w, d0 + len], [-w, d0 + len]], 0, 23.2, null); k.quad('brick', [-w, 23.2, d0], [w, 23.2, d0], [w, 24.2, d0], [-w, 24.2, d0], [0, 0, -1]); k.poly('brick', [[-w, 24.2, d0], [w, 24.2, d0], [0, 26, d0]], [0, 0, -1]); k.poly('brick', [[-w, 23.2, d0 + len], [w, 23.2, d0 + len], [0, 24.6, d0 + len]], [0, 0, 1]);
      for (const s of [-1, 1]) { k.poly('brick', [[s * w, 23.2, d0], [s * w, 24.2, d0], [s * w, 23.2, d0 + len]], [s, 0, 0]); k.quad('slate', [s * (w + .25), 23.9, d0 - .25], [0, 26.2, d0 - .25], [0, 24.75, d0 + len + .2], [s * (w + .25), 22.9, d0 + len + .2], [s, 1, 0]); }
      if (near) { spike('stone', 0, d0 + .1, .22, 25.9, 26.7, 27.4); for (const y of [3.4, 10.4, 17]) k.block('stone', [0, y + .2, d0 + len / 2 - .14], [2 * w + .56, .4, len + .28], { skip: 's' }); }
      for (const s of [-1, 1]) quoin(s * w, d0, -s, .4, 23.2);
      const f = near ? .4 : .55, z0 = d0 + len, z1 = fly, n = near ? 5 : 3, top = (t) => 21.6 + 3.8 * t, bot = (t) => 18.6 + 5.6 * Math.sin(t * Math.PI / 2), zz = (t) => z0 + (z1 - z0) * t; // flying arch
      for (let i = 0; i < n; i++) { const t = i / n, u = (i + 1) / n; for (const s of [-1, 1]) k.quad('stone', [s * f, bot(t), zz(t)], [s * f, bot(u), zz(u)], [s * f, top(u), zz(u)], [s * f, top(t), zz(t)], [s, 0, 0]); k.quad('stone', [-f, bot(t), zz(t)], [f, bot(t), zz(t)], [f, bot(u), zz(u)], [-f, bot(u), zz(u)], [0, -1, .6]); } k.quad('stone', [-f, top(0), z0], [f, top(0), z0], [f, top(1), z1], [-f, top(1), z1], [0, 1, 0]);
    });
    for (const u of PIERS) { pier(u, CZ, 0, -23, 6.1, -HW); pier(u, CZ, Math.PI, -21.8, 5, -HW); }
    for (const d of [-54, -18, 18, 54]) pier(CX, CZ, (d + 90) * Math.PI / 180, -21.8, 5, -HW);
    for (const d of [-36, 0, 36]) k.within({ x: CX, z: CZ, r: (d + 90) * Math.PI / 180 }, () => { k.block('stone', [0, 7.4, -19.6], [1.1, 14.8, 1.6], { skip: 'bs' }); k.quad('stone', [-.55, 14.8, -20.4], [.55, 14.8, -20.4], [.55, 16.6, -18.7], [-.55, 16.6, -18.7], [0, 1, -1]); });
    // Lean-to sheds between the northern piers.
    for (let i = 0; i < 4; i++) { const p = PIERS[i] + 1.1, q = PIERS[i + 1] - 1.1; k.wall('brick', [p, -20.2], [q, -20.2], 0, 6, near ? [{ u: (q - p) * .3, w: .8, y0: 2.4, y1: 3.6, glass: 'dark' }, { u: (q - p) * .72, w: 1, y0: .05, y1: 2.2, glass: 'dark' }] : []); k.quad('tile', [p, 5.9, -20.6], [q, 5.9, -20.6], [q, 8.2, -16.9], [p, 8.2, -16.9], [0, 1, -.5]); }

    // ── Sacristy, low and many-sided, at the north-east.
    const S = outward(SACRISTY); k.walls('brick', S, 0, 9.2, (i, l) => (i < 5 ? bays(l > 7 ? 2 : 1, 0, l, lancet(0, 1.3, 2.8, 7.4, { side: 'stone', mull: 1 })) : [])); k.flat('slate', S, 9.2); for (let i = 0; i < 6; i++) along(S[i], S[i + 1], 9.2);
    if (near) for (let i = 1; i < 6; i++) { const [x, z] = S[i], a = Math.atan2(z + 19, x - 58); for (let y = .4, j = 0; y < 8.6; y += 1.1, j++) k.block('stone', [x, y + .55, z], [.8, 1.1, j % 2 ? .8 : 1.3], { skip: j % 2 ? 'tb' : '', r: a }); }
  });
  return k.finish();
}

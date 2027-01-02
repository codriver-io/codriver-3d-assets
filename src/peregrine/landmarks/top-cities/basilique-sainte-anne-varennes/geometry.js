import { masonry, outward, rect, circle, bays } from './basilique-sainte-anne-varennes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local axes: +z is the front (towards the river road), x across; the middle of the nave is x = 0.
const TURN = .627, MID = -2.2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { copper: 'dark', door: 'dark' } }), { near } = k;
  const arch = (u, w, y0, y1, more = {}) => ({ u, w, y0, y1, arch: true, ...more });
  const cross = (x, y, z, h) => { k.block('dark', [x, y + h / 2, z], [.16, h, .16]); k.block('dark', [x, y + h * .66, z], [h * .5, .16, .16], { skip: '' }); };

  k.within({ x: MID * Math.cos(TURN), z: MID * Math.sin(TURN), r: TURN }, () => {
    // --- nave: aisles, clerestory, silver roof ---------------------------------------------------------------------------
    const F = 17, R = -5.1, W = 12.2, aisle = 11, cl = 7.2, clY = 17.4, ridge = 24.2;
    for (const s of [-1, 1]) {
      const a = s < 0 ? [-W, F] : [W, R], c = s < 0 ? [-W, R] : [W, F], L = F - R;
      k.wall('stone', a, c, 0, aisle, bays(5, .8, L - .8, { w: 1.5, y0: 3.2, y1: 8.4, arch: true, mull: 1 }), { depth: .4 });
      if (near) { k.surround('trim', a, c, bays(5, .8, L - .8, { w: 1.5, y0: 3.2, y1: 8.4, arch: true }), .3, .1); for (let i = 0; i <= 5; i++) k.block('trim', [s * (W + .22), 5, R + .8 + i * (L - 1.6) / 5], [.45, 10, .9]); }
      k.block('metal', [s * (W + .1), aisle + .15, (F + R) / 2], [.6, .5, L], { skip: 'ns' });
      k.quad('metal', [s * W, aisle + .3, R], [s * W, aisle + .3, F], [s * cl, 13.6, F], [s * cl, 13.6, R], [s, 2, 0]);
      const b = s < 0 ? [-cl, F] : [cl, R], d = s < 0 ? [-cl, R] : [cl, F];
      k.wall('metal', b, d, 13.6, clY, bays(5, .6, L - .6, { w: 1.5, y0: 14, y1: 16.9, arch: true, mull: 1 }), { depth: .25 });
      k.quad('metal', [s * (cl + .5), clY - .3, -12.1], [s * (cl + .5), clY - .3, F], [0, ridge, F], [0, ridge, -12.1], [s, 1.2, 0]); // runs on into the crossing
      if (near) for (let i = 0; i < 5; i++) { // little gables breaking the eaves over each clerestory window
        const z = R + .6 + (i + .5) * (L - 1.2) / 5, x = s * (cl + .55), p = [[x, clY - .5, z - 1.35], [x, clY - .5, z + 1.35], [x, clY + 1.5, z]];
        k.poly('metal', p, [s, 0, 0]); for (const e of [-1, 1]) k.quad('metal', [x, clY - .5, z + e * 1.35], [x, clY + 1.5, z], [s * (cl - 1.75), clY + 1.5, z], [s * (cl + .4), clY - .5, z + e * 1.35], [0, 1, e]);
      }
      if (near) for (const z of [2, 11]) { k.block('metal', [s * 3.2, 21.7, z], [.9, .8, 1.6]); }
    }
    if (near) for (const z of [-1, 6, 13]) k.lathe('metal', 0, z, [[.3, ridge - .2], [.3, ridge + .8], [.55, ridge + .9], [0, ridge + 1.3]], 8, { crisp: true });

    // --- front: gabled centre with the great arch and the rose window, between two towers ----------------------------------
    const Z = 23.2, half = 5.1, tw = 7.2, tc = 8.7;
    const front = [{ u: half, w: 2.9, y0: .9, y1: 6.7, arch: true, glass: 'door', depth: 1 }];
    k.wall('stone', [half, Z], [-half, Z], 0, 20.6, front, { keep: true, top: [[2 * half, 20.6], [half + 2.2, 23.6], [half + 2.2, 25.2], [half, 27], [half - 2.2, 25.2], [half - 2.2, 23.6], [0, 20.6]] });
    k.quad('metal', [-half, 20.6, F], [-half, 20.6, Z], [0, ridge, Z], [0, ridge, F], [-1, 1.4, 0]); k.quad('metal', [half, 20.6, F], [half, 20.6, Z], [0, ridge, Z], [0, ridge, F], [1, 1.4, 0]);
    k.wall('metal', [-W, F], [W, F], aisle, clY, [], { keep: true });
    for (const s of [-1, 1]) k.poly('metal', [[s * half, 20.6, F], [0, ridge, F], [s * half, 19.3, F]], [0, 0, -1]); // the front bay's roof stands over the nave's
    k.poly('stone', [[-2.2, 21, Z - .8], [2.2, 21, Z - .8], [2.2, 25.2, Z - .8], [0, 27, Z - .8], [-2.2, 25.2, Z - .8]], [0, 0, -1]); for (const s of [-1, 1]) { k.quad('stone', [s * 2.2, 22.6, Z], [s * 2.2, 25.2, Z], [s * 2.2, 25.2, Z - .8], [s * 2.2, 22.6, Z - .8], [s, 0, 0]); for (const e of [1, -1]) { k.quad('metal', [s * 2.6, 25, Z + .15], [0, 27.2, Z + .15], [0, 27.2, Z - .95], [s * 2.6, 25, Z - .95], [s * e, 1.2 * e, 0]); k.quad('metal', [s * 5.3, 20.6, Z + .2], [s * 2.2, 23.7, Z + .2], [s * 2.2, 23.7, Z - .5], [s * 5.3, 20.6, Z - .5], [s * e, e, 0]); }
      k.poly('stone', [[s * half, 20.6, Z - .45], [s * 2.2, 23.6, Z - .45], [s * 2.2, 20.6, Z - .45]], [0, 0, -1]); }
    k.block('trim', [0, 27.7, Z - .4], [.35, 1.2, .35]); for (const [w, h] of [[1.7, .5], [.5, 1.7]]) k.block('trim', [0, 29.05, Z - .4], [w, h, w > h ? .34 : .3], { skip: '' }); if (near) for (const s of [-1, 1]) { k.block('trim', [s * .7, 29.05, Z - .4], [.34, .8, .42], { skip: '' }); k.block('trim', [0, 29.05 + s * .7, Z - .4], [.8, .34, .42], { skip: '' }); }
    const a = [half, Z], c = [-half, Z]; // seen from outside: u runs right to left, symmetrical
    // white copings on both slopes of the gable, and the great arch carried on piers down to the string course
    for (const s of [-1, 1]) { k.quad('metal', [s * 5.2, 20.7, Z + .25], [s * 2.2, 23.7, Z + .25], [s * 2.2, 23.15, Z + .25], [s * 5.2, 20.15, Z + .25], [0, 0, 1]); k.quad('metal', [s * 2.6, 25, Z + .25], [0, 27.2, Z + .25], [0, 26.6, Z + .25], [s * 2.6, 24.4, Z + .25], [0, 0, 1]); }
    k.archivolt('trim', a, c, half, 14.2, 3.5, .65, .6, { steps: near ? 16 : 8 }); for (const s of [-1, 1]) k.block('trim', [s * 3.83, 12, Z + .3], [.66, 4.4, .6], { skip: 'n' });
    k.block('trim', [0, 9.7, Z + .25], [8.6, .45, .5], { skip: 'n' });
    if (near) {
      k.archivolt('stone', a, c, half, 14.2, 3, .5, .25, { steps: 16 }); for (const s of [-1, 1]) { k.block('stone', [s * 3.25, 12, Z + .13], [.5, 4.4, .26], { skip: 'n' }); k.block('trim', [s * 3.83, 4.75, Z + .22], [.5, 9.5, .44], { skip: 'nb' }); }
      k.archivolt('trim', a, c, half, 5.25, 1.45, .5, .5, { steps: 10 }); k.archivolt('trim', a, c, half, 5.25, 2.1, .55, .28, { steps: 10 }); for (const s of [-1, 1]) for (const [x, w, d] of [[1.7, .5, .5], [2.4, .55, .28]]) k.block('trim', [s * x, 2.6, Z + d / 2], [w, 5.3, d], { skip: 'nb' });
      k.block('door', [0, 3.05, Z - .75], [2.9, .3, .3], { skip: 'n' }); k.block('dark', [0, 2.2, Z - .9], [1.1, 2.6, .12], { skip: 'n' });
    }
    // rose: glazed disc in stone rings, with spokes and petals
    const disc = (mat, r0, r1, y, d, n) => { for (let i = 0; i < n; i++) { const p = (r, j) => { const t = j / n * Math.PI * 2; return [Math.cos(t) * r, y + Math.sin(t) * r, Z + d]; }; if (r0) k.quad(mat, p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1), [0, 0, 1]); else k.poly(mat, [[0, y, Z + d], p(r1, i), p(r1, i + 1)], [0, 0, 1]); } };
    const rs = near ? 24 : 12; if (near) { // pale tracery, a cross between two rings of small round lights
      disc('metal', 0, 2.2, 14.2, .22, rs); disc('trim', 2.2, 2.85, 14.2, .34, rs);
      for (const [n, r, q] of [[20, 1.78, .24], [16, 1.22, .19], [8, .62, .17]]) for (let i = 0; i < n; i++) { const t = (i + .5) / n * Math.PI * 2, x = Math.cos(t) * r, y = 14.2 + Math.sin(t) * r; k.poly('glass', Array.from({ length: 6 }, (_, j) => [x + Math.cos(t + j * Math.PI / 3) * q, y + Math.sin(t + j * Math.PI / 3) * q, Z + .44]), [0, 0, 1]); }
      for (const [w, h] of [[4.3, .2], [.2, 4.3]]) k.quad('metal', [-w / 2, 14.2 - h / 2, Z + .64], [w / 2, 14.2 - h / 2, Z + .64], [w / 2, 14.2 + h / 2, Z + .64], [-w / 2, 14.2 + h / 2, Z + .64], [0, 0, 1]);
    } else { disc('metal', 0, 2.2, 14.2, .5, rs); for (let i = 0; i < 9; i++) { const t = i / 8 * Math.PI * 2, r = i < 8 ? 1.45 : 0, q = i < 8 ? .46 : .5; k.poly('glass', Array.from({ length: 6 }, (_, j) => [Math.cos(t) * r + Math.cos(t + j * Math.PI / 3) * q, 14.2 + Math.sin(t) * r + Math.sin(t + j * Math.PI / 3) * q, Z + 1]), [0, 0, 1]); } disc('trim', 2.2, 2.85, 14.2, .5, rs); }
    // niche with its figure in the gable, and the two on the buttresses beside the centre
    const niche = (x, y, z, h, hood) => { const w = h * .21, spring = y + h - w, head = Array.from({ length: near ? 9 : 5 }, (_, i) => { const t = i / (near ? 8 : 4) * Math.PI; return [x + Math.cos(t) * w, spring + Math.sin(t) * w, z + (near ? .2 : .5)]; }); k.poly('dark', [[x - w, y, z + (near ? .2 : .5)], [x + w, y, z + (near ? .2 : .5)], ...head], [0, 0, 1]); if (near && !hood) { k.archivolt('trim', [x + 5, z], [x - 5, z], 5, spring, w, .3, .34, { steps: 8 }); for (const s of [-1, 1]) k.block('trim', [x + s * (w + .15), (y + spring) / 2, z + .17], [.3, spring - y, .34], { skip: 'n' }); } k.lathe('copper', x, z + .34, [[.32, y + .1], [.36, y + h * .35], [.2, y + h * .7], [.16, y + h * .86], [0, y + h * .92]], near ? 7 : 4); if (near) { k.block('trim', [x, y - .12, z + .3], [h * .5, .24, .6], { skip: 'n' }); if (!hood) return; k.spire('trim', rect(h * .62, .6, x, z + .3), y + h, y + h + .9); k.flat('trim', rect(h * .62, .6, x, z + .3), y + h, false); } };
    niche(0, 21.2, Z, 2.5);

    // --- towers -----------------------------------------------------------------------------------------------------------
    const octo = (r, z0 = 0) => circle(r / Math.cos(Math.PI / 8), 8, 0, z0, Math.PI / 8), T0 = 24;
    for (const s of [-1, 1]) k.within({ x: s * tc, z: Z - tw / 2 }, () => {
      const h = tw / 2, ring = rect(tw, tw), sides = (i, L) => { const front2 = Math.abs(ring[i][1] - h) < .01 && Math.abs(ring[(i + 1) % 4][1] - h) < .01, back = Math.abs(ring[i][1] + h) < .01 && Math.abs(ring[(i + 1) % 4][1] + h) < .01; const upper = arch(L / 2, .95, 17, 21.4, { mull: 1 }); if (back) return [upper]; const twin = [arch(L / 2 - 1, .8, 11, 13.6), arch(L / 2 + 1, .8, 11, 13.6)]; return front2 ? [arch(L / 2, 1.7, .9, 6, { glass: 'door', depth: .7 }), ...twin, upper] : [arch(L / 2, 1.2, 3.2, 8.2, { mull: 1 }), ...twin, upper]; };
      k.walls('stone', ring, 0, T0, sides, { depth: .4 });
      for (const [y, t, by] of [[10.4, .4, .2], [15.4, .35, .2], [23.1, .9, .3]]) if (near || y > 20) k.band(y > 20 ? 'metal' : 'trim', ring, y, y + t, by, { lid: y > 20 });
      if (near) for (const x of [-h, h]) for (const z of [-h, h]) { k.block('trim', [x * .93, 5.2, z * .93], [1.1, 10.4, 1.1]); k.block('trim', [x * .94, 16.7, z * .94], [.9, 12.7, .9]); }
      if (near) { k.archivolt('trim', [h, h], [-h, h], h, 5.15, .95, .45, .3, { steps: 8 }); for (const x of [-1.2, 1.2]) k.block('trim', [x, 2.6, h + .15], [.45, 5.2, .3], { skip: 'nb' }); k.block('trim', [0, 8.6, h + .1], [.8, 1.1, .2], { skip: 'n' }); }
      // silver base, corner pinnacles, balustrade
      const lo = octo(3.5), hi = octo(2.95); k.loft('metal', lo, T0, hi, 28.3); k.flat('metal', octo(3.3), 28.6); k.band('metal', octo(2.95), 28, 28.6, .35, { lid: true, under: true });
      for (const x of [-1, 1]) for (const z of [-1, 1]) { k.block('metal', [x * 3.1, T0 + .8, z * 3.1], [.9, 1.6, .9]); k.spire('metal', rect(.95, .95, x * 3.1, z * 3.1), T0 + 1.6, T0 + 3.9); }
      if (near) { const rail = octo(3.15); rail.forEach((p, i) => { const q = rail[(i + 1) % 8]; k.beam('metal', [p[0], 29.6, p[1]], [q[0], 29.6, q[1]], .14); k.beam('metal', [p[0], 29.1, p[1]], [q[0], 29.1, q[1]], .1); k.block('metal', [p[0], 29.1, p[1]], [.18, 1.1, .18]); }); for (const [x, z, r] of [[0, 3.24, 0], [3.24, 0, Math.PI / 2], [-3.24, 0, -Math.PI / 2]]) k.within({ x, z, r: -r }, () => k.block('dark', [0, 26.4, .05], [.7, .7, .1], { skip: 'n' })); }
      // open bell stage: eight columns carrying arches and gables
      const col = octo(2.55); col.forEach(([x, z]) => k.column('metal', x, z, .27, 28.6, 32.4, { keep: near })); k.lathe('dark', 0, 0, [[1, 29.2], [.85, 30], [.45, 30.9], [0, 31]], near ? 8 : 5); if (near) k.beam('dark', [-2.3, 31.3, 0], [2.3, 31.3, 0], .2);
      const head = outward(octo(2.75)); head.forEach((p, i) => { const q = head[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]); const holes = near ? [{ u: L / 2, w: L - .55, y0: 32.2, y1: 33.2, arch: .95, glass: null, depth: .3, steps: 6 }] : [], gable = { top: [[L, 33.4], [L / 2, 34.7], [0, 33.4]] }; k.wall('metal', p, q, 32.2, 33.4, holes, gable); k.wall('metal', q, p, 32.2, 33.4, holes.map((o) => ({ ...o, depth: 0 })), gable); });
      k.flat('dark', octo(2.7), 33.25, false); k.loft('metal', octo(2.75), 33.4, octo(2.1), 35);
      // spire: a drum with lucarnes, then the tall needle
      k.loft('metal', octo(2.1), 35, octo(1.45), 39.6); if (near) k.band('metal', octo(1.45), 39.5, 39.8, .1, { lid: true, under: true }); k.loft('metal', octo(1.45), 39.6, octo(.62), 45); if (near) k.band('metal', octo(.62), 44.9, 45.3, .08, { lid: true, under: true }); k.spire('metal', octo(.62), 45, 49.2);
      for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 + Math.PI / 4 }, () => { k.block('metal', [0, 36.4, 2], [.7, 2.4, .7], { skip: 'nb' }); k.spire('metal', rect(.8, .8, 0, 2), 37.6, 39.4); if (near) k.block('dark', [0, 36.4, 2.38], [.36, 1.2, .06], { skip: 'n' }); });
      cross(0, 49, 0, 1.9);
      // buttress with statue between tower and centre
      k.within({ x: -s * (tw / 2 + .1) }, () => { k.block('trim', [0, 9.6, h + .45], [1.35, 19.2, .9], { skip: 'nb' }); k.block('metal', [0, 19.4, h + .45], [1.7, .5, 1.3], { skip: '' }); k.spire('metal', rect(1.7, 1.3, 0, h + .45), 19.65, 20.7); niche(0, 11.3, h + .9, 2.9, true); });
    });
    for (const s of [-1, 1]) k.flat('metal', rect(1.2, 6.2, s * 5.4, 20.1), 20.4);
    // steps
    for (let i = 0; i < (near ? 5 : 2); i++) { const n = near ? 5 : 2, y = .9 * (n - i) / n, d = 1.4 + i * (near ? .42 : 1.2); k.block('trim', [0, y / 2, Z + d / 2], [15 + i * .8, y, d], { skip: 'nb' }); }

    // --- transepts with three-sided ends ----------------------------------------------------------------------------------
    const tz = -12.1, wall = 17.2;
    for (const s of [-1, 1]) {
      const pts = [[7.1, -4.9], [15, -4.9], [19, -9.4], [19, -14.8], [15, -19.3], [7.1, -19.3]].map(([x, z]) => [s * x, z]), run = s > 0 ? [...pts].reverse() : pts, apex = [s * 9.5, 24, tz];
      const list = run.slice(0, -1).map((p, i) => [p, run[i + 1]]);
      for (const [p, q] of list) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), one = L < 6.2, us = one ? [L / 2] : [L * .3, L * .7]; k.wall('stone', p, q, 0, wall, us.flatMap((u) => [arch(u, 1.3, 3.2, 8.2, { mull: 1 }), arch(u, 1.3, 10.8, 15.4, { mull: 1 })]), { depth: .35 }); if (near) { const nx = (q[1] - p[1]) / L, nz = -(q[0] - p[0]) / L; k.wall('trim', [p[0] + nx * .14, p[1] + nz * .14], [q[0] + nx * .14, q[1] + nz * .14], 9.4, 9.9); k.wall('trim', [p[0] + nx * .2, p[1] + nz * .2], [q[0] + nx * .2, q[1] + nz * .2], 16.4, 17.2); } }
      const eave = pts.map(([x, z]) => [s * (Math.abs(x) + (Math.abs(x) > 14 ? .4 : 0)), z + Math.sign(z - tz) * .35]), hub = [0, 24, tz];
      k.quad('metal', [0, wall, eave[0][1]], [eave[1][0], wall, eave[1][1]], apex, [0, 24, tz], [0, 1, 1]); k.quad('metal', [0, wall, eave[5][1]], [eave[4][0], wall, eave[4][1]], apex, hub, [0, 1, -1]);
      for (const [i, j] of [[1, 2], [2, 3], [3, 4]]) k.poly('metal', [[eave[i][0], wall, eave[i][1]], [eave[j][0], wall, eave[j][1]], apex], [s, 1, (i === 1 ? 1 : i === 3 ? -1 : 0) * .6]);
      if (near) { k.lathe('metal', s * 9.5, tz, [[.2, 24], [.35, 24.5], [0, 25.6]], 6); }
    }

    // --- crossing: square base, drum with arched windows, dome, lantern -----------------------------------------------------
    k.within({ z: tz }, () => {
      const base = rect(11.6, 11.6); k.walls('metal', base, 19.4, 24.4, null); k.loft('metal', base, 24.4, circle(5, 4, 0, 0, -Math.PI * 3 / 4).map(([x, z]) => [x, z]), 25.4); k.flat('metal', rect(7.3, 7.3), 25.4);
      const n = near ? 16 : 12, ring = outward(circle(4.9, n)); ring.forEach((p, i) => { const q = ring[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('metal', p, q, 24.2, 28.7, [{ u: L / 2, w: L * .56, y0: 25.5, y1: 28, arch: true, steps: 6 }], { depth: .25 }); });
      k.lathe('metal', 0, 0, [[5.1, 28.5], [5.35, 28.7], [5.35, 29.1], [4.9, 29.1]], near ? 24 : 12, { crisp: true }); k.dome('metal', 0, 0, 4.9, 29.1, 3.3, near ? 24 : 12, near ? 5 : 3, {});
      k.lathe('metal', 0, 0, [[1.55, 31.9], [1.3, 32.3], [1.3, 33.6], [1.5, 33.7], [1.2, 34.5], [.4, 35.2], [.3, 35.8], [0, 36]], near ? 12 : 6); if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI * 2; k.within({ x: Math.cos(t) * 1.3, z: Math.sin(t) * 1.3, r: t }, () => k.block('dark', [.04, 32.95, 0], [.08, .9, .4], { skip: 'w' })); }
      cross(0, 35.7, 0, 2.6);
    });

    // --- choir, its round end, the low rear range and the two small apses ---------------------------------------------------
    const cz = -22.4, cr = 8.5, half2 = near ? 14 : 8, apse = (r, y) => Array.from({ length: half2 + 1 }, (_, i) => { const t = Math.PI + Math.PI * i / half2; return [Math.cos(t) * r, cz + Math.sin(t) * r]; });
    const rim = apse(cr), out = apse(cr + .4);
    for (const s of [-1, 1]) { k.wall('stone', s < 0 ? [-cr, -19.3] : [cr, cz], s < 0 ? [-cr, cz] : [cr, -19.3], 0, 17.4); k.quad('metal', [s * (cr + .4), 17.4, tz], [s * (cr + .4), 17.4, cz], [0, 24.1, cz], [0, 24.1, tz], [s, 1.2, 0]); }
    for (let i = 0; i < half2; i++) { const [p, q] = [rim[i], rim[i + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = [p[0] + q[0], 14, p[1] + q[1] - 2 * cz]; k.wall('stone', p, q, 0, 17.4, i % 2 ? [arch(L / 2, Math.min(1.1, L * .6), 11, 15.6)] : [], { depth: .3 }); k.poly('metal', [[out[i][0], 17.4, out[i][1]], [out[i + 1][0], 17.4, out[i + 1][1]], [0, 24.1, cz]], m); }
    const rx0 = -9, rx1 = 6.4, rm = (rx0 + rx1) / 2, rb = -46.9; // rear chapel, a little off the axis as mapped
    k.wall('stone', [rx0, -26], [rx0, rb], 0, 8, bays(3, 9, 20.4, { w: 1.1, y0: 2.6, y1: 6.4, arch: true, mull: 1 }), { depth: .3 }); k.wall('stone', [rx1, rb], [rx1, -26], 0, 8, bays(3, .5, 11.9, { w: 1.1, y0: 2.6, y1: 6.4, arch: true, mull: 1 }), { depth: .3 });
    k.wall('stone', [rx0, rb], [rx1, rb], 0, 8, [arch(3, 1.2, 2.4, 6.2), arch(7.7, 1.6, 6.6, 10.6), arch(12.4, 1.2, 2.4, 6.2)], { depth: .3, top: [[rx1 - rx0, 8], [(rx1 - rx0) / 2, 15], [0, 8]] });
    for (const [x, s] of [[rx0 - .4, -1], [rx1 + .4, 1]]) for (const e of [1, -1]) k.quad('metal', [x, 7.8, rb - .3], [x, 7.8, -26], [rm, 15.2, -26], [rm, 15.2, rb - .3], [s * e, e, 0]);
    for (const [x, s] of [[-12, -1], [9.4, 1]]) { const n = near ? 14 : 8, c2 = circle(3.7, n, x, -39.6), r2 = outward(c2); k.walls('stone', r2, 0, 7.2, near ? (i, L) => i % 2 ? [arch(L / 2, .8, 2.6, 5.8)] : [] : null, { depth: .25 }); k.spire('metal', circle(4.05, n, x, -39.6), 7.2, 10.6); k.block('stone', [x - s * 2.4, 3.6, -39.6], [2.4, 7.2, 5.4]); }
  });
  return k.finish();
}

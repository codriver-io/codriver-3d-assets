import { masonry, rect, circle, bays, offset } from './basilique-saint-epvre-nancy-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -X is the west front with its single tower, the axis is z = 0. Heights over 201.09 m (LiDAR HD);
// the ground falls about three metres along the north side, so the walls start at -2.9 m.
const B = -2.9, E = 26.5, R = 32.2, H = 5.5; // foot, eaves, ridge, half width of nave and choir

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rust: 'copper', wood: 'dark', metal: 'dark' } }), { near } = k;
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .5, glass: 'glass', mull: near && w > 1.5 ? (w > 2.6 ? 3 : 1) : 0, bar: .13, side: 'trim', steps: near ? 6 : 4, ...o });
  const frame = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1])));
  const parapet = (a, c, y, h = 1.1) => frame(a, c, (L) => {
    if (!near) return void k.block('trim', [L / 2, y + h / 2, -.1], [L, h, .3]);
    k.block('trim', [L / 2, y + .05, -.2], [L, .3, .6], { skip: 's' }); k.block('trim', [L / 2, y + h, -.2], [L, .2, .3], { skip: '' }); const n = Math.max(1, Math.round(L / .95)); for (let i = 0; i < n; i++) k.block('trim', [L * (i + .5) / n, y + h / 2 + .05, -.2], [.18, h - .3, .18], { skip: 'bt' });
  });
  const pinnacle = (x, z, y, w, h, mat = 'trim') => { k.block(mat, [x, y + h * .2, z], [w, h * .4, w], { skip: 'bt' }); k.spire(mat, rect(w * 1.25, w * 1.25, x, z), y + h * .4, y + h); if (near) { k.flat(mat, rect(w * 1.25, w * 1.25, x, z), y + h * .4, false); k.block(mat, [x, y + h * .93, z], [w * .45, w * .3, w * .45], { skip: '' }); } };
  const gablet = (u, w, y, h, d = -.12) => { k.poly('trim', [[u - w / 2, y, d], [u + w / 2, y, d], [u, y + h, d]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [u + s * w / 2, y, d], [u, y + h, d], [u, y + h, d + .5], [u + s * w / 2, y, d + .5], [s, 1, 0]); if (near) { k.block('trim', [u, y + h, d + .2], [.3, .7, .3], { skip: 'b' }); k.block('dark', [u, y + h * .36, d - .02], [w * .22, w * .22, .28], { skip: 's' }); } };

  k.within({ x: .56, z: 2.17, r: 66.2 * Math.PI / 180 }, () => {
    // Nave, choir and transept under green copper.
    const T = 8.6, tw = 5.6, x0 = -33, x1 = 25.6, bay = 5.3, clear = (len, n) => bays(n, 0, len, lancet(0, 2.6, 17.4, 24.6));
    for (const s of [-1, 1]) {
      const run = (a, c, n) => { const p = s < 0 ? [a, -H] : [c, H], q = s < 0 ? [c, -H] : [a, H], L = c - a; k.wall('stone', p, q, 14, E, clear(L, n)); parapet(p, q, E, 1); frame(p, q, () => { for (let i = 0; i < n; i++) gablet((i + .5) * L / n, 3, E - .7, 3.2, -.62); }); for (let i = 1; i < n; i++) pinnacle(a + i * L / n, s * (H + .35), E - 1.2, .55, 5); };
      run(x0, T - tw, 7); run(T + tw, x1, 2);
      k.quad('copper', [x0, E + .1, s * H], [T, E + .1, s * H], [T, R, 0], [x0, R, 0], [0, 1, s]); k.quad('copper', [T, E + .1, s * H], [x1, E + .1, s * H], [x1, R, 0], [T, R, 0], [0, 1, s]);
      const zt = s * 19.4; for (const q of [-1, 1]) { k.quad('copper', [T + q * tw, E + .1, zt], [T + q * tw, E + .1, 0], [T, R, 0], [T, R, zt], [q, 1, 0]); const a = [T + q * tw, s * H], b = [T + q * tw, zt], [p, w] = q * s > 0 ? [a, b] : [b, a]; k.wall('stone', p, w, B, E, [lancet(13.9 / 2, 2.8, 16.2, 24)]); parapet(p, w, E, 1); }
      // transept front: portal-less gable with a tall traceried window, two buttresses
      const f = s < 0 ? [[T - tw, zt], [T + tw, zt]] : [[T + tw, zt], [T - tw, zt]]; k.wall('stone', ...f, B, E, [lancet(tw, 5.6, 14.6, 24.8, { depth: .8 }), lancet(tw - 2.5, 1.7, 4, 11), lancet(tw + 2.5, 1.7, 4, 11)], { top: [[2 * tw, E], [tw, R + .9], [0, E]] });
      frame(...f, (L) => { parapet([0, 0], [L, 0], E - .4, 1); for (const q of [-1, 1]) { k.quad('trim', [L / 2 + q * (tw + .1), E, -.15], [L / 2, R + 1.1, -.15], [L / 2, R + 1.1, .8], [L / 2 + q * (tw + .1), E, .8], [q, 1, 0]); k.quad('trim', [L / 2 + q * (tw + .1), E, -.16], [L / 2, R + 1.1, -.16], [L / 2, R + .5, -.16], [L / 2 + q * (tw - .4), E, -.16], [0, 0, -1]); const u = L / 2 + q * (tw - .1); k.block('stone', [u, 9 + B / 2, -.8], [1.7, 18 - B, 1.7], { skip: 'sb' }); k.block('stone', [u, 21.8, -.4], [1.5, 7.8, 1.1], { skip: 'sb' }); pinnacle(u, -.2, 25, 1.2, 8); } pinnacle(L / 2, .3, R + .8, .5, 2.4); if (near) { k.block('trim', [L / 2, 13, -.15], [2 * tw - 1, .35, .35], { skip: 's' }); k.block('dark', [L / 2, E + 2.6, -.2], [1.3, 1.3, .3], { skip: 's' }); } });
    }
    for (const [a, c] of [[[x0, 0], [T - 2.6, 0]], [[T + 2.6, 0], [x1, 0]], [[T, -19], [T, -2.6]], [[T, 2.6], [T, 19]]]) frame(a, c, (L) => { k.block('rust', [L / 2, R + .05, 0], [L, .3, .9], { skip: 'b' }); if (near) { const n = Math.round(L / 1.1); for (let i = 0; i < n; i++) k.block('metal', [L * (i + .5) / n, R + .65, 0], [.13, .95, .1], { skip: 'b' }); k.block('metal', [L / 2, R + .75, 0], [L, .1, .08], { skip: 'b' }); } });

    // Aisles with traceried windows, stepped buttresses, flying arches.
    const Z = 12.2, AT = 13.8, bx = Array.from({ length: 7 }, (_, i) => x0 + (i + 1) * (T - tw - x0) / 7).slice(0, 6), fly = (x, s, zi) => { const n = near ? 5 : 2; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, z = (t) => s * (Z - .6 + (zi - Z + .6) * t), lo = (t) => 15.6 + 5.2 * Math.sin(t * Math.PI / 2), hi = (t) => 18.4 + 4.6 * t; for (const q of [-.3, .3]) k.quad('stone', [x + q, lo(t0), z(t0)], [x + q, lo(t1), z(t1)], [x + q, hi(t1), z(t1)], [x + q, hi(t0), z(t0)], [q, 0, 0]); k.quad('trim', [x - .3, hi(t0), z(t0)], [x + .3, hi(t0), z(t0)], [x + .3, hi(t1), z(t1)], [x - .3, hi(t1), z(t1)], [0, 1, 0]); if (near) k.quad('stone', [x - .3, lo(t0), z(t0)], [x + .3, lo(t0), z(t0)], [x + .3, lo(t1), z(t1)], [x - .3, lo(t1), z(t1)], [0, -1, 0]); } };
    const butt = (x, s) => { k.block('stone', [x, 6.9 + B / 2, s * (Z + .55)], [1.2, 13.8 - B, 1.7], { skip: 'b' }); k.block('stone', [x, 16.2, s * (Z - .1)], [1.1, 5, 1.6], { skip: 'b' }); pinnacle(x, s * (Z - .1), 18.6, .95, 6); };
    for (const s of [-1, 1]) {
      const side = (a, c, n) => { const p = s < 0 ? [a, -Z] : [c, Z], q = s < 0 ? [c, -Z] : [a, Z], L = c - a; k.wall('stone', p, q, B, AT, bays(n, 0, L, lancet(0, 2.7, 3.4, 11.8))); parapet(p, q, AT); k.quad('copper', [a, AT + .1, s * Z], [c, AT + .1, s * Z], [c, 16.2, s * H], [a, 16.2, s * H], [0, 1, s]); if (near) frame(p, q, (l) => k.block('trim', [l / 2, 2.4, -.12], [l, .4, .3], { skip: 's' })); };
      side(x0, T - tw, 7); side(T + tw, 24.6, 2); for (const x of bx) { butt(x, s); fly(x, s, H); } for (const x of [19.4, 24.6]) { butt(x, s); fly(x, s, H); }
      const an = s < 0 ? [[14.2, -18.6], [23.4, -18.6], [23.4, -Z]] : [[23.4, Z], [23.4, 18.9], [14.2, 18.9]]; for (let i = 0; i < 2; i++) k.wall('stone', an[i], an[i + 1], B, 6.6, bays(Math.abs(an[i][0] - an[i + 1][0]) > 1 ? 3 : 2, .3, Math.hypot(an[i][0] - an[i + 1][0], an[i][1] - an[i + 1][1]) - .3, lancet(0, 1.2, 2, 5.2))); k.flat('trim', rect(9.2, 6.6, 18.8, s * 15.5), 6.7); for (let i = 0; i < 2; i++) parapet(an[i], an[i + 1], 6.6, 1); // sacristies
    }

    // Apse and the ring of five chapels.
    const c = [26, 0], pt = (r, d) => [c[0] + r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)], ap = [-90, -54, -18, 18, 54, 90].map((d) => pt(H, d));
    for (let i = 0; i < 5; i++) { const a = ap[i], b = ap[i + 1]; k.wall('stone', a, b, 14, E, [lancet(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 1.9, 17.4, 24.6)]); parapet(a, b, E, 1); frame(a, b, (L) => gablet(L / 2, 2.6, E - .7, 3, -.62)); k.poly('copper', [[a[0], E + .1, a[1]], [b[0], E + .1, b[1]], [x1, R, 0]], [Math.cos((i - 2) * .63), 1, Math.sin((i - 2) * .63)]); }
    k.poly('stone', [[x1, 14, -H], [26, 14, -H], [26, E, -H], [x1, E, -H]], [0, 0, -1]); k.poly('stone', [[x1, 14, H], [26, 14, H], [26, E, H], [x1, E, H]], [0, 0, 1]);
    k.tube('metal', [x1, R, 0], [x1, R + 5, 0], .12, .06, 5); if (near) { k.bar('metal', [x1, R + 3.7, -.9], [x1, R + 3.7, .9], .14, .14); k.bar('metal', [x1 - .9, R + 3.7, 0], [x1 + .9, R + 3.7, 0], .14, .14); }
    for (let i = 0; i < 5; i++) {
      const d = (i - 2) * 36, q = [pt(9.9, d - 18), pt(12.6, d - 13), pt(13.4, d - 7), pt(13.4, d + 7), pt(12.6, d + 13), pt(9.9, d + 18)], inn = [pt(H, d - 18), pt(H, d + 18)], top = pt(8.4, d);
      for (let j = 0; j < 5; j++) { const a = q[j], b = q[j + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('stone', a, b, B, AT, j === 2 ? [lancet(L / 2, 2.2, 3.2, 12)] : L > 2 ? [lancet(L / 2, 1.3, 3.2, 12)] : []); parapet(a, b, AT, 1); k.poly('copper', [[a[0], AT + .1, a[1]], [b[0], AT + .1, b[1]], [top[0], 16.8, top[1]]], [Math.cos(d / 57.3), 2, Math.sin(d / 57.3)]); }
      k.poly('copper', [[q[0][0], AT + .1, q[0][1]], [top[0], 16.8, top[1]], [inn[0][0], 16.4, inn[0][1]]], [0, 1, 0]); k.poly('copper', [[q[5][0], AT + .1, q[5][1]], [top[0], 16.8, top[1]], [inn[1][0], 16.4, inn[1][1]]], [0, 1, 0]); k.poly('copper', [[inn[0][0], 16.4, inn[0][1]], [inn[1][0], 16.4, inn[1][1]], [top[0], 16.8, top[1]]], [0, 1, 0]);
      for (const j of [2, 3]) k.within({ x: q[j][0], z: q[j][1], r: d * Math.PI / 180 }, () => { k.block('stone', [.35, 6.4 + B / 2, 0], [1.3, 12.8 - B, .9], { skip: 'wb' }); pinnacle(.15, 0, 13, .55, 4.4); });
      if (i < 4) { const v = pt(10, d + 18); pinnacle(v[0], v[1], AT, .9, 8.5); }
    }
    for (const [d, s] of [[-90, -1], [90, 1]]) { const a = pt(9.9, d), b = [24.6, s * Z]; k.wall('stone', ...(s < 0 ? [b, a] : [a, b]), B, AT, []); k.poly('copper', [[24.6, AT + .1, s * Z], [a[0], AT + .1, a[1]], [26, 16.2, s * H], [24.6, 16.2, s * H]], [0, 1, 0]); }

    // Copper fleche over the crossing.
    const oct = (r, x = T, z = 0) => circle(r, 8, x, z, Math.PI / 8); k.walls('copper', oct(2.1), 29.5, 34.4); k.band('copper', oct(2.1), 34.2, 34.7, .3); k.walls('copper', oct(1.75), 34.4, 42.4, (i, L) => (near ? [lancet(L / 2, .75, 35.4, 38, { glass: 'dark', mull: 0 }), lancet(L / 2, .75, 38.8, 41.6, { glass: 'dark', mull: 0 })] : [lancet(L / 2, .9, 35.4, 41.6, { glass: 'dark' })])); k.band('copper', oct(1.75), 42.2, 42.6, .25);
    for (const [i, [x, z]] of oct(2).entries()) if (near || i % 2) pinnacle(x, z, 38.6, .32, 5.4, 'copper'); k.spire('copper', oct(1.6), 42.5, 56.2); k.tube('metal', [T, 55.6, 0], [T, 57.8, 0], .08, .05, 4);

    // West front. Two side bays, flat behind their parapet at 26 m.
    const W = -41.6, WX = x0;
    for (const s of [-1, 1]) {
      const za = s * 4.2, zb = s * 12.5, p = s < 0 ? [W + .8, za] : [W + .8, zb], q = s < 0 ? [W + .8, zb] : [W + .8, za];
      const out = s < 0 ? [[W + .8, zb], [WX, zb]] : [[WX, zb], [W + .8, zb]]; k.wall('stone', ...out, B, E - .4, [lancet(3.9, 3.4, 3.2, 12.4), lancet(3.9, 3.4, 15.8, 24.4)]); k.wall('stone', p, q, B, E - .4, [lancet(4.3, 3.2, 15.4, 24.4)]); k.wall('stone', ...(s < 0 ? [[WX, zb], [WX, za]] : [[WX, za], [WX, zb]]), 13, E - .4); k.flat('trim', rect(WX - W - .8, 8.3, (W + .8 + WX) / 2, s * 8.35), E - .4); parapet(...out, E - .4); parapet(p, q, E - .4); frame(...out, (l) => { if (near) k.block('trim', [l / 2, 13.8, -.15], [l, .4, .35], { skip: 's' }); gablet(l / 2, 3.8, E - 1, 4, -.62); });
      for (const [x, z] of [[W + .5, zb], [WX, zb], [W + 4.6, zb]]) { if (x === W + 4.6) continue; k.block('stone', [x + .3, 8 + B / 2, z + s * .5], [1.7, 16 - B, 1.7], { skip: 'b' }); k.block('stone', [x + .3, 20.8, z + s * .1], [1.4, 9.6, 1.4], { skip: 'b' }); if (near) k.block('trim', [x + .3, 15.9, z + s * .5], [1.95, .35, 1.95], { skip: '' }); pinnacle(x + .3, z + s * .1, 25.4, 1.1, 7.4); }
    }
    // Tower: rose, statue gallery, twin belfry openings, then octagon and stone spire.
    const tx = W + 4.3, tq = rect(8.6, 8.4, tx, 0); k.walls('stone', tq, B, 36.8, (i, L) => (i === 3 ? [{ u: L / 2, w: 5, y0: 20, y1: 28.6, arch: 4.3, pointed: true, depth: .7, glass: 'glass', side: 'trim', steps: near ? 7 : 4, mull: near ? 3 : 0, bar: .16 }] : [])); k.walls('stone', tq, 36.8, 50, (i, L) => (near ? [L / 2 - 1.45, L / 2 + 1.45].map((u) => lancet(u, 1.9, 38.2, 47.8, { glass: 'dark', depth: .8 })) : [lancet(L / 2, 4.2, 38.2, 47.8, { glass: 'dark' })]));
    for (const y of [30.2, 36.8, 50]) k.band('trim', tq, y - .25, y + .25, y > 49 ? .6 : .3); k.flat('trim', tq, 50.2);
    if (near) frame(tq[3], tq[0], (L) => { for (let i = 0; i < 5; i++) { const u = L / 2 + (i - 2) * 1.25; k.block('dark', [u, 33.4, .02], [.75, 4.2, .3], { skip: 's' }); k.block('trim', [u, 33, -.2], [.4, 2.8, .3], { skip: 's' }); k.archivolt('trim', [0, 0], [L, 0], u, 35.3, .42, .16, .2, { rise: .7, steps: 4 }); } k.archivolt('trim', [0, 0], [L, 0], L / 2, 24.3, 2.6, .4, .3, { rise: 4.5 }); });
    for (const [x, z] of tq) { const sx = x < tx ? -1 : 1, sz = z < 0 ? -1 : 1; k.block('stone', [x + sx * .1, 13 + B / 2, z + sz * .1], [1.8, 26 - B, 1.8], { skip: 'b' }); if (sx < 0 || near) k.block('stone', [x, 33, z], [1.4, 14, 1.4], { skip: 'b' }); if (sx < 0) pinnacle(x - .5, z + sz * .9, 30, 1, 12); k.block('trim', [x, 45, z], [1.1, 10, 1.1], { skip: 'b' }); if (near) k.block('trim', [x + sx * .7, 49.6, z + sz * .7], [.9, .4, .4], { skip: '', r: Math.atan2(sz, sx) });
      const tt = [x - sx * .75, z - sz * .75]; if (near) { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.bar('trim', [tt[0] + a * .62, 50.2, tt[1] + b * .62], [tt[0] + a * .62, 55.2, tt[1] + b * .62], .3, .3); k.block('trim', [tt[0], 55.3, tt[1]], [1.7, .4, 1.7], { skip: '' }); k.spire('trim', rect(1.45, 1.45, ...tt), 55.4, 62.8); for (const [a, b] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) k.spire('trim', rect(.9, .3, tt[0] + a * .7, tt[1] + b * .7), 55.4, 57.6); } else pinnacle(...tt, 50.2, 1.4, 12.6); }
    for (let i = 0; i < 4; i++) parapet(offset(tq, .35)[i], offset(tq, .35)[(i + 1) % 4], 50.2, 1.2);
    const o1 = oct(3.35, tx); k.walls('stone', o1, 50, 57.4, (i, L) => [lancet(L / 2, 1.35, 51.4, 56.4, { glass: 'dark', mull: 0, depth: .7 })]); for (let i = 0; i < 8; i++) frame(o1[i], o1[(i + 1) % 8], (L) => gablet(L / 2, 2.3, 56.6, 3.4, -.2)); if (near) for (const [x, z] of oct(3.6, tx)) pinnacle(x, z, 54.4, .36, 6.6);
    // Tall spire with crockets on its edges and rows of pierced slots.
    const y0 = 57.2, y1 = 83.6, rad = (y) => 3 + (.28 - 3) * (y - y0) / (y1 - y0), at = (i, y, d = 0) => { const t = Math.PI / 8 + i * Math.PI / 4, r = rad(y) + d; return [tx + Math.cos(t) * r, y, Math.sin(t) * r]; };
    k.loft('stone', oct(rad(y0), tx), y0, oct(rad(y1), tx), y1); if (near) for (let i = 0; i < 8; i++) { k.bar('trim', at(i, y0), at(i, y1), .3, .3); for (let y = 59; y < 83; y += 1.7) k.block('trim', at(i, y, .2), [.32, .36, .32], { skip: '', r: i * Math.PI / 4 + Math.PI / 8 }); for (let j = 0; j < 7; j++) { const y = 60 + j * 2.7, r = rad(y) * .924 + .02, t = (i + 1) * Math.PI / 4; k.block('dark', [tx + Math.cos(t) * r, y, Math.sin(t) * r], [.3, 1.3 - j * .08, .62 - j * .06], { skip: 'w', r: t }); } }
    k.lathe('trim', tx, 0, [[.28, 83.3], [.6, 84], [.2, 84.5]], near ? 8 : 5); k.tube('metal', [tx, 84.3, 0], [tx, 87, 0], .1, .06, 5); if (near) k.bar('metal', [tx, 86, -.75], [tx, 86, .75], .13, .13);

    // Three gabled portals over the steps.
    frame([W + .5, 12.5], [W + .5, -12.5], (L) => {
      const m = L / 2, porch = (u, w, y1, apex, half, d) => {
        k.wall('stone', [u - half, d], [u + half, d], B, y1 - 1.4, [{ u: half, w, y0: B, y1: y1, arch: y1 * .5, pointed: true, depth: 1.5, glass: 'carved', side: 'trim', steps: near ? 7 : 4 }], { top: [[2 * half, y1 - 1.4], [half, apex], [0, y1 - 1.4]] });
        for (const q of [-1, 1]) { k.quad('trim', [u + q * half, y1 - 1.5, d - .1], [u, apex + .1, d - .1], [u, apex + .1, 1.4], [u + q * half, y1 - 1.5, 1.4], [q, 1, 0]); k.quad('trim', [u + q * half, y1 - 1.5, d - .12], [u, apex + .1, d - .12], [u, apex - .7, d - .12], [u + q * (half - .55), y1 - 1.5, d - .12], [0, 0, -1]); k.quad('stone', [u + q * half, B, d], [u + q * half, B, 1.4], [u + q * half, y1 - 1.5, 1.4], [u + q * half, y1 - 1.5, d], [q, 0, 0]); if (near) for (let i = 1; i < 6; i++) k.block('trim', [u + q * half * (1 - i / 6), y1 - 1.3 + (apex - y1 + 1.5) * i / 6, d], [.3, .5, .3], { skip: 'b' }); }
        pinnacle(u, d + .2, apex - .1, .4, 2); const dw = w * .3, g = d + (near ? 1.2 : .7); for (const q of near ? [-1, 1] : [0]) k.poly('wood', [[u + q * dw * .56 - dw / (q ? 2 : .8), .9, g], [u + q * dw * .56 + dw / (q ? 2 : .8), .9, g], [u + q * dw * .56 + dw / (q ? 2 : .8), 5, g], [u + q * dw * .56 - dw / (q ? 2 : .8), 5, g]], [0, 0, -1]);
        if (near) { for (const [r, b] of [[w * .4, .9], [w * .31, .55]]) k.archivolt('trim', [0, d + 1.5], [L, d + 1.5], u, y1 * .5, r, .24, b, { rise: r * y1 / w }); k.block('trim', [u, 5.4, g + .1], [w * .62, .45, .5], { skip: 's' }); for (const q of [-1, 1]) for (let i = 0; i < 2; i++) k.block('trim', [u + q * w * (.38 + i * .07), 4, g - i * .45], [.4, 3.2, .4], { skip: 's' }); k.poly('glass', Array.from({ length: 10 }, (_, i) => [u + Math.cos(i * Math.PI / 5) * w * .11, y1 + (apex - y1) * .3 + Math.sin(i * Math.PI / 5) * w * .11, d - .12]), [0, 0, -1]); }
      };
      porch(m, 6.4, 12.6, 19.2, 4.15, -2.7); for (const s of [-1, 1]) { porch(m + s * 7.7, 4.4, 9.2, 13.8, 2.9, -1.9); k.block('stone', [m + s * 4.6, 5.2 + B / 2, -1.7], [1.1, 10.4 - B, 2.6], { skip: 'sb' }); pinnacle(m + s * 4.6, -2.3, 10.2, .9, 4.4); }
      for (let i = 0; i < (near ? 6 : 2); i++) { const n = near ? 6 : 2, h = .95 * (1 - i / n), dd = 1.4 + 3.2 * (i + 1) / n; k.block('trim', [m, B + (h - B) / 2, -1.8 - dd / 2], [17 + i * .5, h - B, dd], { skip: 'sb' }); }
    });
  });
  return k.finish();
}

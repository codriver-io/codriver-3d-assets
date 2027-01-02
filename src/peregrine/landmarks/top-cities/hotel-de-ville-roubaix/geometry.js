import { masonry, rect, circle, outward, offset } from './hotel-de-ville-roubaix-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out square to the Grand-Place: -Z faces the square, X runs east along the front; the axis is at X = CX.
export const FRAME = { x: 0, z: 0, r: -9.5 * Math.PI / 180 };
const CX = 1.5, len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { relief: 'stone', dark: 'glass', roof: 'lead' } }), { near } = k, G = -1.6;
  const even = (L, pitch, fn) => { const n = Math.max(1, Math.round(L / (near ? pitch : pitch * 2))), b = L / n; return Array.from({ length: n }, (_, i) => fn((i + .5) * b, b, i)).flat(); };
  const on = (a, c, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(len(a, c)));
  // On a wall seen as facing -Z: a course, a pediment, an engaged banded column, a balcony.
  const strip = (mat, u, y0, y1, w, d) => k.block(mat, [u, (y0 + y1) / 2, -d / 2], [w, y1 - y0, d], { skip: 's' });
  const gable = (mat, u, y, w, h, d) => { k.poly(mat, [[u - w / 2, y, -d], [u + w / 2, y, -d], [u, y + h, -d]], [0, 0, -1]); for (const s of [-1, 1]) k.quad(mat, [u + s * w / 2, y, 0], [u, y + h, 0], [u, y + h, -d], [u + s * w / 2, y, -d], [s * h, w / 2, 0]); k.quad(mat, [u - w / 2, y, 0], [u + w / 2, y, 0], [u + w / 2, y, -d], [u - w / 2, y, -d], [0, -1, 0]); };
  const shaft = (u, y0, y1, r) => { k.lathe('stone', u, -r * .55, near ? [[r, y0], [r, y0 + (y1 - y0) * .42], [r * 1.14, y0 + (y1 - y0) * .43], [r * 1.14, y0 + (y1 - y0) * .57], [r * .95, y0 + (y1 - y0) * .58], [r * .86, y1]] : [[r, y0], [r * .86, y1]], near ? 8 : 4, { from: Math.PI, sweep: Math.PI }); if (near) for (const [y, h] of [[y0 - .15, .5], [y1 - .3, .6]]) strip('stone', u, y, y + h, r * 2.5, r * 1.9); };
  const urn = (mat, x, z, y, h) => { if (near) k.lathe(mat, x, z, [[h * .2, y], [h * .14, y + h * .15], [h * .3, y + h * .45], [h * .18, y + h * .7], [0, y + h]], 6); else k.spire(mat, rect(h * .5, h * .5, x, z), y, y + h); };
  k.within(FRAME, () => {
    // Front block: rusticated ground storey, tall main floor behind engaged columns, a carved attic.
    const X0 = -25.2, X1 = 28.2, Z0 = 2.8, Z1 = 18.2, EA = 22.4, bays = [-20.4, -14.7, -9.1, 9.1, 14.7, 20.4];
    const ops = (L, u0) => bays.flatMap((b, i) => { const u = u0 + b, inner = Math.abs(b) < 10; return [
      ...(inner ? [{ u, w: 2.3, y0: 2, y1: 6.4, glass: 'dark', depth: .5 }] : near ? [-1, 1].map((s) => ({ u: u + s * .75, w: 1, y0: 4, y1: 6.2, arch: true, steps: 6, glass: 'glass', depth: .35 })) : [{ u, w: 2.6, y0: 4, y1: 6.2, glass: 'glass', depth: .35 }]),
      ...(inner ? [] : near ? [-1, 1].map((s) => ({ u: u + s * .75, w: 1.05, y0: 8.2, y1: 9.9, glass: 'glass', depth: .35 })) : [{ u, w: 2.6, y0: 8.2, y1: 9.9, glass: 'glass', depth: .35 }]),
      { u, w: near ? 2.2 : 3.2, y0: 11, y1: 14.9, glass: 'glass', depth: .5 }]; });
    const side = (L) => even(L, 5, (u) => [{ u, w: near ? 1.8 : 2.8, y0: 11, y1: 14.9, glass: 'glass', depth: .4 }, { u, w: 1.6, y0: 4, y1: 6.4, glass: 'glass', depth: .35 }]);
    const F = [[X0, Z0], [CX - 6.1, Z0], [CX - 6.1, 1.6], [CX + 6.1, 1.6], [CX + 6.1, Z0], [X1, Z0], [X1, Z1], [X0, Z1]];
    const cw = outward(F); cw.forEach((p, i) => {
      const q = cw[(i + 1) % cw.length], L = len(p, q); if (p[1] > 18 && q[1] > 18) return k.wall('stone', p, q, G, EA, even(L, 5, (u) => (near ? [{ u, w: 1.8, y0: 15.5, y1: 18.5, glass: 'glass', depth: .3 }] : [])));
      if (L > 14 && L < 16) { k.wall('stone', p, q, G, EA, side(L)); return; }
      if (p[1] === 1.6 && q[1] === 1.6) return k.wall('stone', p, q, G, 21.4, [{ u: L / 2, w: 4, y0: 1.6, y1: 8.6, arch: true, steps: 10, glass: 'dark', depth: .8 }, { u: L / 2, w: 7.2, y0: 10.6, y1: 20.7, arch: true, steps: near ? 14 : 6, glass: null, depth: 1.3 }]);
      if (L < 2) return k.wall('stone', p, q, G, EA); k.wall('stone', p, q, G, EA, ops(L, CX - Math.min(p[0], q[0])));
    });
    // Recess of the great arch, its tall window and the clock.
    k.wall('relief', [CX - 3.7, 2.9], [CX + 3.7, 2.9], 10.5, 20.8, [{ u: 3.7, w: 3.7, y0: 10.9, y1: 17.2, arch: true, steps: 10, glass: 'glass', depth: .35, mull: near ? 2 : 0, bar: .1 }]);
    k.poly('dial', circle(.95, near ? 16 : 8).map(([a, b]) => [CX + a, 18.9 + b, 2.62]), [0, 0, -1]); if (near) { k.bar('dark', [CX, 18.9, 2.5], [CX + .5, 19.2, 2.5], .1, .05); k.bar('dark', [CX, 18.9, 2.5], [CX - .2, 18.2, 2.5], .1, .05); k.archivolt('stone', [CX - 6.1, 1.6], [CX + 6.1, 1.6], 6.1, 17.1, 3.6, .7, .3, { steps: 14 }); k.archivolt('stone', [CX - 6.1, 1.6], [CX + 6.1, 1.6], 6.1, 6.6, 2, .55, .3, { steps: 10 }); }
    const fronts = [[[X0, Z0], [CX - 6.1, Z0], CX - X0], [[CX + 6.1, Z0], [X1, Z0], CX - (CX + 6.1)]];
    for (const [a, c, u0] of fronts) on(a, c, (L) => {
      for (const [y0, y1, d] of [[G, 1.6, .7], [7.1, 7.6, .25], [10, 10.5, .4], [16.1, 17, .5], [17, 17.5, 1], [20.4, 21, .8]]) strip('stone', L / 2, y0, y1, L, d);
      bays.forEach((b, i) => { const u = u0 + b; if (u < 0 || u > L) return; const inner = Math.abs(b) < 10;
        if (near) { strip('dark', u, 10.55, 11.4, 2.9, .75); gable('stone', u, 15.15, 3.2, .8, .5); for (const s of [-1, 1]) strip('stone', u + s * 1.4, 10.9, 15.1, .5, .22); strip('relief', u, 17.9, 20.1, 3.9, .22); }
        if (inner) { if (near) { k.poly('dark', circle(.85, 12, 0, 0, 0, .7).map(([x, y]) => [u + x, 8.75 + y, -.14]), [0, 0, -1]); } strip('stone', u, 6.6, 7.1, 3.4, .5); } });
      // Columns stand between the bays, doubled at the ends.
      for (const b of [-23.7, -22.6, -17.6, -11.9, -7.1, 7.1, 11.9, 17.6, 22.6, 23.7]) { const u = u0 + b * (Math.abs(b) > 22 ? 1.0 : 1); if (u < .3 || u > L - .3 || (!near && Math.abs(b) === 22.6)) continue; shaft(u, 10.6, 16.1, .55); strip('stone', u, 1.6, 10, 1.25, .35); if (near) for (const y of [2.6, 4.4, 6.2, 8.2]) strip('stone', u, y, y + .7, 1.5, .55); }
    });
    on([CX - 6.1, 1.6], [CX + 6.1, 1.6], (L) => { for (const [y0, y1, d] of [[G, 1.6, .5], [10, 10.5, .5], [21, 21.6, .7]]) if (y0 !== 10) strip('stone', L / 2, y0, y1, L, d); else for (const u of [1.2, L - 1.2]) strip('stone', u, y0, y1, 2.4, d); strip('stone', L / 2, 9.6, 10.4, 7, 1.1); if (near) { strip('dark', L / 2, 10.4, 11.3, 6, .9); strip('stone', L / 2, 8.7, 9.6, 1.1, .7); } for (const u of [.75, 2, L - 2, L - .75]) { shaft(u, 10.6, 16.1, .55); strip('stone', u, 1.6, 10, 1.1, .35); } for (const u of [1.35, L - 1.35]) { strip('stone', u, 16.1, 17.4, 2.7, .9); strip('stone', u, 17.4, 21, 1.9, .35); } });
    k.band('stone', box(X0, X1, Z0, Z1), 21.9, 22.5, .55, { under: false }); k.flat('slate', box(X0, X1, Z0, Z1), 22.35);
    for (const x of [X0 + 1.4, X1 - 1.4]) { k.block('stone', [x, 23.2, Z0 + .8], [2.7, 1.7, 1.5]); urn('stone', x, Z0 + .8, 24, 1.6); k.block('stone', [x, 22.9, Z1 - 1.2], [1.6, 1.2, 1.6]); }
    if (near) for (const b of [-17.6, -11.9, 11.9, 17.6]) { k.block('stone', [CX + b, 22.9, Z0 + .3], [1.1, .9, 1]); urn('stone', CX + b, Z0 + .3, 23.3, 1.4); }
    // Carved gable over the arch, on scrolled shoulders.
    const gz = 1.75, gb = 4.6; const crest = (w0, y0, w1, y1, z0, z1) => k.block('stone', [CX, (y0 + y1) / 2, (z0 + z1) / 2], [w0, y1 - y0, z1 - z0], { skip: 'b' });
    crest(11.4, 21.4, 0, 24, gz, gb); crest(8.6, 24, 0, 28.6, gz + .1, gb); k.block('relief', [CX, 25.6, gz - .05], [5.4, 4.6, .3], { skip: 's' }); k.block('stone', [CX, 28.6, (gz + gb) / 2 - .1], [9.6, .6, gb - gz + .7], { skip: '' });
    if (near) { for (const s of [-1, 1]) { shaft2(CX + s * 3.55, gz - .1); k.lathe('stone', CX + s * 5.2, gz + 1, [[.9, 24], [1, 24.8], [.5, 25.8], [0, 26.6]], 8); k.block('relief', [CX + s * 1.5, 25, gz - .35], [.8, 3, .5], { skip: 's' }); } k.poly('relief', circle(1.15, 10).map(([a, b]) => [CX + a, 26 + b * 1.25, gz - .42]), [0, 0, -1]); }
    function shaft2(x, z) { k.lathe('stone', x, z, [[.42, 24.2], [.36, 28.2]], 8); }
    const arcTop = Array.from({ length: near ? 9 : 5 }, (_, i) => { const t = Math.PI * i / (near ? 8 : 4); return [CX + 4.4 * Math.cos(t), 28.9 + 2 * Math.sin(t)]; });
    k.poly('stone', arcTop.map(([x, y]) => [x, y, gz - .25]), [0, 0, -1]); k.poly('stone', arcTop.map(([x, y]) => [x, y, gb]), [0, 0, 1]); for (let i = 0; i + 1 < arcTop.length; i++) { const [a, b] = [arcTop[i], arcTop[i + 1]]; k.quad('stone', [a[0], a[1], gz - .25], [b[0], b[1], gz - .25], [b[0], b[1], gb], [a[0], a[1], gb], [(a[0] + b[0]) / 2 - CX, 1.6, 0]); } urn('stone', CX, gz + .8, 30.7, 1.5);
    // Steep slate roof of the front block with dormers and lead finials.
    const e = .5, zr0 = 10.2, zr1 = 11.2, A = [X0 + e, 22.4, Z0 + 1], B = [X1 - e, 22.4, Z0 + 1], C = [X1 - e, 22.4, Z1 - .4], E = [X0 + e, 22.4, Z1 - .4], r0 = [X0 + 5.4, 34, zr0], r1 = [X1 - 5.4, 34, zr0], s0 = [X0 + 5.4, 34, zr1], s1 = [X1 - 5.4, 34, zr1];
    k.quad('slate', A, B, r1, r0, [0, .6, -1]); k.quad('slate', E, C, s1, s0, [0, .6, 1]); k.quad('slate', A, r0, s0, E, [-1, .4, 0]); k.quad('slate', B, r1, s1, C, [1, .4, 0]); k.quad('slate', r0, r1, s1, s0, [0, 1, 0]);
    k.bar('lead', [r0[0], 34.1, 10.7], [r1[0], 34.1, 10.7], 1.3, .4); for (const x of [r0[0], r1[0]]) urn('lead', x, 10.7, 34.2, 2.6);
    const slope = (y) => Z0 + 1 + (y - 22.4) / 11.6 * (zr0 - Z0 - 1);
    for (const b of near ? [-19.4, -14.7, -10, 10, 14.7, 19.4] : [-17, -11, 11, 17]) { const y = 25.6, z = slope(y) - .5; k.block('lead', [CX + b, y + .5, z + .9], [1.9, 2.1, 1.9], { skip: 'bs' }); if (near) k.block('glass', [CX + b, y + .4, z - .1], [1.1, 1.3, .25], { skip: 's' }); k.spire('lead', rect(2.5, 2.7, CX + b, z + 1), y + 1.55, y + 2.9); if (near) k.spire('lead', rect(.4, .4, CX + b, z + 1), y + 2.4, y + 4.1); }
    if (near) for (const b of [-16.9, -12.2, 12.2, 16.9]) { const y = 30, z = slope(y); k.block('lead', [CX + b, y, z + .1], [.8, .7, 1]); k.spire('lead', rect(1, 1.2, CX + b, z + .1), y + .35, y + 1.1); }
    // Campanile: square base, open lantern on columns with corner pinnacles, a second lantern and a lead spire.
    const tz = 9.8, S = (w) => rect(w, w, CX, tz), oc = (r) => circle(r, 8, CX, tz, Math.PI / 8);
    k.prism('lead', S(7.4), 30, 35.2); k.band('lead', S(7.4), 34.7, 35.3, .5, { lid: true }); k.prism('dark', S(2.6), 35.3, 40, { top: false });
    for (let i = 0; i < 4; i++) k.within({ x: CX, z: tz, r: i * Math.PI / 2 }, () => {
      k.wall('lead', [-2.7, -2.75], [2.7, -2.75], 35.3, 40.4, [{ u: 2.7, w: 2.3, y0: 35.3, y1: 39.6, arch: true, steps: 8, glass: near ? null : 'dark', depth: .5 }]);
      for (const s of [-1, 1]) if (near) { k.lathe('lead', s * 1.65, -3.3, [[.27, 35.3], [.24, 39.6]], 6); k.lathe('lead', s * 3.25, -3.3, [[.3, 35.3], [.26, 39.6]], 6); }
      if (near) { strip2(0, 39.6, 40.4, 4.4, -3.55, .9); gable2(0, 40.4, 3.8, 1.3, -3.6); }
      urn('lead', 3.2, -3.2, 40.5, 2.3);
    });
    function strip2(x, y0, y1, w, z, d) { k.block('lead', [x, (y0 + y1) / 2, z + d / 2], [w, y1 - y0, d], { skip: 's' }); }
    function gable2(x, y, w, h, z) { k.poly('lead', [[x - w / 2, y, z], [x + w / 2, y, z], [x, y + h, z]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('lead', [x + s * w / 2, y, z], [x, y + h, z], [x, y + h, z + 1.4], [x + s * w / 2, y, z + 1.4], [s, 1, 0]); }
    k.band('lead', S(6.4), 40, 40.6, .45, { lid: true }); const lo = S(5.6), prof = [[1, 40.6], [.93, 41.9], [.74, 43.2], [.48, 44.1]]; for (let i = 0; i < 3; i++) k.loft('slate', lo.map(([x, z]) => [CX + (x - CX) * prof[i][0], tz + (z - tz) * prof[i][0]]), prof[i][1], lo.map(([x, z]) => [CX + (x - CX) * prof[i + 1][0], tz + (z - tz) * prof[i + 1][0]]), prof[i + 1][1]);
    k.flat('lead', oc(1.9), 44.15); k.walls('lead', oc(1.9), 43.7, 44.15); k.prism('dark', oc(.7), 44.1, 46.6, { top: false }); if (near) oc(1.2).forEach(([x, z]) => k.tube('lead', [[x, 44.1, z], [x, 46.5, z]], .16, 4)); else k.prism('lead', oc(1.1), 44.1, 46.5);
    k.prism('lead', oc(1.65), 46.4, 46.9, { bottom: true }); k.lathe('slate', CX, tz, [[1.45, 46.9], [1.05, 47.9], [.62, 49.2], [.3, 51], [.12, 52.2], [0, 52.6]], near ? 10 : 6); k.tube('lead', [[CX, 52, tz], [CX, 53.2, tz]], .1, 3);

    // Body behind: council hall under a tall roof on the axis, flat roofs either side, a mansarded rear block.
    const mid = [[X0 + 1.4, 18.2], [26.2, 18.2], [26.2, 23.6], [21.2, 24.6], [20.9, 38.2], [-19.2, 37], [-18.8, 23.4], [-23.8, 21.8]];
    const mr = outward(mid); mr.forEach((p, i) => { const q = mr[(i + 1) % mr.length], L = len(p, q); if ((p[1] === 18.2 && q[1] === 18.2) || (p[1] > 36 && q[1] > 36)) return; k.wall('stone', p, q, G, 20.6, L > 8 ? even(L, 4.4, (u) => [[2.4, 5.4], [8.2, 11.4], [14, 17]].map(([a, b]) => ({ u, w: near ? 1.5 : 2.4, y0: a, y1: b, glass: 'glass', depth: .3 }))) : []); });
    k.band('stone', mid, 19.6, 20.6, .3); k.flat('roof', mid, 20.3);
    const H = box(CX - 6.6, CX + 6.6, 18.2, 40); k.walls('stone', H, 20.3, 24.4, (i, L) => (L > 15 ? even(L, 3.6, (u) => [{ u, w: near ? 1.7 : 2.6, y0: 21.3, y1: 23.6, glass: 'glass', depth: .3 }]) : []), { keep: false }); k.band('stone', H, 24, 24.6, .4);
    k.quad('slate', [CX - 6.9, 24.5, 14], [CX - 2.4, 31.6, 14], [CX - 2.4, 31.6, 37], [CX - 6.9, 24.5, 40.3], [-1, .7, 0]); k.quad('slate', [CX + 6.9, 24.5, 14], [CX + 2.4, 31.6, 14], [CX + 2.4, 31.6, 37], [CX + 6.9, 24.5, 40.3], [1, .7, 0]); k.quad('slate', [CX - 6.9, 24.5, 40.3], [CX + 6.9, 24.5, 40.3], [CX + 2.4, 31.6, 37], [CX - 2.4, 31.6, 37], [0, .5, 1]);
    k.quad('glass', [CX - 2.4, 31.6, 14], [CX, 32.6, 14], [CX, 32.6, 37], [CX - 2.4, 31.6, 37], [-.4, 1, 0]); k.quad('glass', [CX + 2.4, 31.6, 14], [CX, 32.6, 14], [CX, 32.6, 37], [CX + 2.4, 31.6, 37], [.4, 1, 0]); k.poly('glass', [[CX - 2.4, 31.6, 37], [CX + 2.4, 31.6, 37], [CX, 32.6, 37]], [0, 0, 1]);
    const R = [[-24.5, 36.9], [26, 38.3], [25.6, 50.3], [20.6, 50.2], [20.6, 54.5], [-19.8, 53.4], [-19.7, 49], [-24.8, 48.9]], rr = outward(R);
    rr.forEach((p, i) => { const q = rr[(i + 1) % rr.length], L = len(p, q); k.wall('stone', p, q, G, 19.8, p[1] < 39 && q[1] < 39 && L > 30 ? [] : L > 4 ? even(L, 4.4, (u) => [[1.4, 4.6], [7.4, 10.8], [13.4, 16.6]].map(([a, b]) => ({ u, w: near ? 1.6 : 2.6, y0: a, y1: b, glass: 'glass', depth: .3 }))) : []); });
    k.band('stone', R, 18.9, 19.8, .5); k.band('stone', R, 6, 6.5, .25); const ra = offset(outward(R), -.3), rb = offset(outward(R), -2.3); k.flat('slate', outward(R), 19.75); k.loft('slate', ra, 19.75, rb, 22.8); k.flat('roof', rb, 22.8);
    if (near) on([20.6, 54.5], [-19.8, 53.4], (L) => { for (let i = 0; i < 9; i++) { const u = (i + .5) * L / 9; k.block('stone', [u, 20.9, 1.1], [1.7, 2.3, 1.7], { skip: 'bs' }); k.block('glass', [u, 20.9, .2], [.95, 1.4, .2], { skip: 's' }); gable('stone', u, 22.05, 2, .8, -.05); } });

    // Two long side wings of the same height, each with a pedimented front on the square.
    const wing = (x0, x1, z0, z1, y0) => {
      const c = (x0 + x1) / 2, w = x1 - x0, ring = box(x0, x1, z0, z1);
      const rows = (L) => even(L, 4.7, (u) => [{ u, w: near ? 2.1 : 3, y0: 1.2, y1: 5.4, arch: near ? true : 1, steps: 6, glass: 'dark', depth: .5 }, { u, w: near ? 1.6 : 2.6, y0: 9, y1: 13, glass: 'glass', depth: .4 }]);
      outward(ring).forEach((p, i, r) => { const q = r[(i + 1) % 4], L = len(p, q); k.wall('wing', p, q, y0, 16, rows(L)); on(p, q, (l) => {
        for (const [a, b, d] of [[y0, .6, .3], [6.9, 7.5, .35], [14.6, 15.4, .4], [15.4, 16, .9]]) strip('wing', l / 2, a, b, l, d); const n = Math.round(l / 4.7), b = l / n;
        for (let j = 0; j <= n; j++) { if (!near && l > 20) break; const u = Math.min(l - .5, Math.max(.5, j * b)); if (l < 20) shaft(u, 7.6, 14.6, .5); else strip('wing', u, 7.5, 14.6, .9, .3); strip('wing', u, .6, 6.9, 1.1, .3); if (near && l < 20) for (const y of [1.6, 3.2, 4.8]) strip('wing', u, y, y + .7, 1.35, .5); }
        if (near) for (let j = 0; j < n; j++) { const u = (j + .5) * b; strip('wing', u, 13.25, 13.7, 2.4, .4); strip('dark', u, 8.9, 9.7, 1.9, .45); }
        if (l > 20) for (let j = 0; j < (near ? n : 5); j++) { const m = near ? n : 5, u = (j + .5) * l / m; k.block('lead', [u, 17.6, 1.4], [1.5, 2.2, 1.9], { skip: 'bs' }); if (near) k.block('glass', [u, 17.7, .4], [.85, 1.3, .2], { skip: 's' }); k.block('lead', [u, 18.85, 1.4], [1.9, .3, 2.2], { skip: 's' }); }
        else { gable('wing', l / 2, 16, 10.4, 2.9, .5); if (near) gable('relief', l / 2, 16.45, 7.2, 1.75, .72); } }); });
      const a = offset(outward(ring), -.35), b = offset(outward(ring), -2.5); k.flat('slate', outward(ring), 15.95); k.loft('slate', a, 15.95, b, 20.6); const zz = b.map((p) => p[1]), za = Math.min(...zz), zb = Math.max(...zz), xa = x0 + 2.5, xb = x1 - 2.5;
      k.quad('slate', [xa, 20.6, za], [c, 22.4, za + 4], [c, 22.4, zb - 4], [xa, 20.6, zb], [-1, 3, 0]); k.quad('slate', [xb, 20.6, za], [c, 22.4, za + 4], [c, 22.4, zb - 4], [xb, 20.6, zb], [1, 3, 0]); k.poly('slate', [[xa, 20.6, za], [xb, 20.6, za], [c, 22.4, za + 4]], [0, 3, -1]); k.poly('slate', [[xa, 20.6, zb], [xb, 20.6, zb], [c, 22.4, zb - 4]], [0, 3, 1]);
      if (near) { k.block('roof', [c, 23, (z0 + z1) / 2], [3, 2.4, 3]); for (const f of [.2, .8]) k.block('wing', [c + 2.8, 22.6, z0 + (z1 - z0) * f], [1, 2.8, 2.2]); }
    };
    wing(-45.2, -30, 7.4, 68.4, -1.9); wing(32.2, 47.2, 9.2, 70.2, -1.9);
    // Steps before the three doors.
    if (near) for (let i = 0; i < 4; i++) k.block('stone', [CX, (G + .05 + i * .45) / 2 - .4 + .4, .9 - (3 - i) * .55 - .4], [26 + (3 - i) * 1.1, .05 + i * .45 - G, 1.2], { skip: 'bs' });
  });
  return k.finish();
}

import { masonry, rect, circle, bays, offset } from './mont-sainte-odile-parts.js';
import { SPEC, PALETTES } from './config.js';

// The convent stands on a sandstone plateau; y = 0 is its courtyard at 765 m. Three groups of wings follow three
// mapped directions: the cloister with the church (C), the long west hotel (B) and the entrance wing (A).
const D = Math.PI / 180;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { door: 'glass', flat: 'zinc', louvre: 'glass', metal: 'statue' } }), { near } = k;
  const row = (n, L, w, y0, y1, o = {}) => bays(n, 1, L - 1, { w: near ? w : w * 1.2, y0, y1, depth: .25, glass: 'glass', side: 'trim', ...o });
  /** One wing: ridge along X, eave `e`, ridge `h`; `hip` lengths at both ends (0 = gable); dormers per side. */
  const wing = ({ x, z, r = 0, L, w, b = 0, e, h, hip = [0, 0], wall = 'stone', roof = 'slate', rows = [], ends = [], dorm = [], bare = false }) => k.within({ x, z, r }, () => {
    const l = L / 2, d = w / 2, o = .45, m = (list, len) => list.flatMap(([n, ww, y0, y1, opt]) => row(Math.max(1, Math.round(n * len / L)), len, ww, y0, y1, opt));
    if (!bare) { k.wall(wall, [-l, -d], [l, -d], b, e, m(rows, L)); k.wall(wall, [l, d], [-l, d], b, e, m(rows, L));
      for (const [i, s] of [[0, -1], [1, 1]]) k.wall(wall, [s * l, s * -d], [s * l, s * d], b, e, m(ends, w), hip[i] ? {} : { top: [[w, e], [d, h - .1], [0, e]] }); }
    const n = [-l - (hip[0] ? o : .2), l + (hip[1] ? o : .2)], t = [-l + hip[0] - (hip[0] ? 0 : .2), l - hip[1] + (hip[1] ? 0 : .2)], y = e - .15;
    for (const s of [-1, 1]) { k.quad(roof, [n[0], y, s * (d + o)], [n[1], y, s * (d + o)], [t[1], h, 0], [t[0], h, 0], [0, 1, s]); k.quad('trim', [n[0], y - .3, s * (d + o)], [n[1], y - .3, s * (d + o)], [n[1], y, s * (d + o)], [n[0], y, s * (d + o)], [0, 0, s]); if (near) k.quad('trim', [n[0], y - .3, s * d], [n[1], y - .3, s * d], [n[1], y - .3, s * (d + o)], [n[0], y - .3, s * (d + o)], [0, -1, 0]); }
    for (const [i, s] of [[0, -1], [1, 1]]) if (hip[i]) { k.poly(roof, [[n[i], y, -d - o], [n[i], y, d + o], [t[i], h, 0]], [s, 1, 0]); k.quad('trim', [n[i], y - .3, -d - o], [n[i], y - .3, d + o], [n[i], y, d + o], [n[i], y, -d - o], [s, 0, 0]); }
    for (const [s, count, up, ww, hh, x0 = -l + hip[0] + 1, x1 = l - hip[1] - 1] of dorm) { const N = near ? count : Math.ceil(count * .7), W = near ? ww : ww * 1.3, sl = (h - e) / d, yb = e + (h - e) * up, zf = d * (1 - up), back = hh / sl;
      for (let i = 0; i < N; i++) { const c = x0 + (x1 - x0) * (i + .5) / N, a = c - W / 2, g = c + W / 2, yt = yb + hh, zz = (v) => s * v, rk = hh * .28;
        k.poly('trim', [[a, yb, zz(zf)], [g, yb, zz(zf)], [g, yt, zz(zf)], [c, yt + rk, zz(zf)], [a, yt, zz(zf)]], [0, 0, s]); const q = near ? .24 : .6; k.quad('glass', [a + W * .2, yb + .25, zz(zf + q)], [g - W * .2, yb + .25, zz(zf + q)], [g - W * .2, yt - .1, zz(zf + q)], [a + W * .2, yt - .1, zz(zf + q)], [0, 0, s]);
        for (const [xx, t2] of [[a, -1], [g, 1]]) { k.poly(roof, [[xx, yb, zz(zf)], [xx, yt, zz(zf)], [xx, yt, zz(zf - back)]], [t2, 0, 0]); k.quad(roof, [xx + t2 * .15, yt - .1, zz(zf + .15)], [c, yt + rk, zz(zf + .15)], [c, yt + rk, zz(zf - back - rk / sl)], [xx, yt, zz(zf - back)], [t2, 1, 0]); } } }
  });

  // C: cloister wings and church, set out on the church axis.
  k.within({ x: 48, z: -22, r: 32 * D }, () => {
    const two = (n) => [[n, 1.15, 1.2, 3.3], [n, 1.1, 5.7, 7.5]];
    wing({ x: 11.5, z: -22.4, L: 32, w: 12.6, b: -2.9, e: 9.5, h: 15.1, hip: [0, 6], rows: two(9), ends: two(4), dorm: [[-1, 6, .08, 1.5, 2], [1, 5, .08, 1.4, 1.8, -10, 4]] });
    wing({ x: 23.3, z: -12.6, r: 90 * D, L: 31.6, w: 9.8, b: -2.9, e: 9.4, h: 14.2, hip: [5, 0], rows: two(9), ends: [], dorm: [[-1, 7, .08, 1.5, 2, -10, 14], [1, 5, .08, 1.4, 1.8, -4, 14]] });
    wing({ x: -5, z: -1.5, r: 90 * D, L: 34, w: 10.6, e: 8.7, h: 13.2, hip: [0, 4], rows: two(9), ends: two(3), dorm: [[-1, 7, .1, 1.4, 1.8, -8, 12], [1, 7, .1, 1.4, 1.8, -8, 12]] });
    wing({ x: -25.6, z: .4, r: 90 * D, L: 31, w: 9.2, b: -2.9, e: 9.3, h: 13.2, hip: [0, 4], rows: two(8), ends: two(3), dorm: [[1, 7, .06, 1.4, 1.9]] });
    wing({ x: -15.6, z: -20.2, r: -21 * D, L: 25, w: 10.4, b: -2.9, e: 9.4, h: 14.1, hip: [4, 0], rows: two(7), ends: two(3), dorm: [[-1, 6, .06, 1.4, 1.9, -9, 11]] });
    k.wall('stone', [-10.2, 14], [-21, 14], 0, 6.4, row(2, 10.8, 1.6, .2, 4, { arch: true })); k.flat('flat', [[-21, -16], [-10.2, -20], [-10.2, 14], [-21, 14]], 6.4);
    for (const [z, w, d, h] of [[-7, 6, 6, 9], [5.5, 7, 9, 9.8]]) { k.walls('stone', rect(w, d, -15.6, z), 6.4, 7.1); k.spire('zinc', offset(rect(w, d, -15.6, z), .3), 7.1, h); }
    k.walls('stone', rect(7, 8, -25.5, 19.6), -2.9, 6.4, (i, L) => (i % 2 ? row(2, L, 1.5, 1, 4, { arch: true }) : [])); k.flat('flat', rect(7, 8, -25.5, 19.6), 6.4);

    // East front between the long wing and the tower: a cross gable with a round window, a lower range with two dormers,
    // and in front of them, on the edge of the rock, a gabled chapel and a round one under a metal dome.
    const gx = 31.9, g0 = -1.7, g1 = 5.7, gm = 2, ge = 9.3, gh = 15.1, disc = (m, x, y, z, R, d, s, n = near ? 14 : 8) => k.poly(m, Array.from({ length: n }, (_, i) => [x + s * d, y + Math.sin(i * 2 * Math.PI / n) * R, z + Math.cos(i * 2 * Math.PI / n) * R]), [s, 0, 0]);
    k.wall('stone', [gx, g0], [gx, g1], -2.9, ge, bays(3, 1.9, 5.5, { w: .7, y0: 5.4, y1: 7, arch: true, depth: .3, glass: 'glass', side: 'trim' }), { top: [[g1 - g0, ge], [gm - g0, gh], [0, ge]] }); k.wall('stone', [27, g0], [gx, g0], -2.9, ge); k.wall('stone', [gx, g1], [27, g1], -2.9, ge);
    for (const [z, s] of [[g0, -1], [g1, 1]]) k.quad('slate', [22, ge - .3, z + s * .35], [gx - .3, ge - .3, z + s * .35], [gx - .3, gh, gm], [22, gh, gm], [0, 1, s]);
    disc('trim', gx, 10.6, gm, 1.45, near ? .22 : .5, 1); disc('glass', gx, 10.6, gm, near ? 1.1 : 1.2, near ? .44 : 1, 1); k.block('trim', [gx - .1, gh + .9, gm], [.3, 1.8, .3], { skip: 'b' }); k.block('trim', [gx - .1, gh + 1.2, gm], [.3, .3, 1.1], { skip: '' });
    const lx = [19.8, 33.2], lz = [g1, 18.2], le = 8.9, lr = [26.6, 13]; k.wall('stone', [lx[1], lz[0]], [lx[1], lz[1]], -2.9, le, row(6, lz[1] - lz[0], .9, 4.6, 7.2, { arch: true })); k.wall('stone', [lx[0], lz[1]], [lx[0], lz[0]], 0, le, [...row(4, lz[1] - lz[0], 1.1, 1.2, 3.3), ...row(4, lz[1] - lz[0], 1.1, 5.7, 7.5)]); k.wall('stone', [27, lz[0]], [lx[1], lz[0]], -2.9, le);
    for (const s of [0, 1]) { const o = s ? .4 : -.4, d = s ? 1 : -1; k.quad('slate', [lx[s] + o, le - .15, lz[0]], [lx[s] + o, le - .15, lz[1]], [lr[0], lr[1], lz[1]], [lr[0], lr[1], lz[0]], [d, 1, 0]); k.quad('trim', [lx[s] + o, le - .45, lz[0]], [lx[s] + o, le - .45, lz[1]], [lx[s] + o, le - .15, lz[1]], [lx[s] + o, le - .15, lz[0]], [d, 0, 0]); }
    for (const z of [8.6, 13.4]) { k.block('trim', [31.4, 10.5, z], [2.2, 2, 1.7], { skip: 'b' }); const x = 32.5 + (near ? .22 : .5); k.quad('glass', [x, 9.8, z - .5], [x, 9.8, z + .5], [x, 11.2, z + .5], [x, 11.2, z - .5], [1, 0, 0]); k.block('zinc', [31.2, 11.6, z], [2.9, .25, 2.1], { skip: '' }); }
    wing({ x: 34.2, z: .4, L: 5, w: 5.4, b: -2.9, e: 4.2, h: 7.2, roof: 'zinc', ends: [[1, 1.2, 1, 3.8, { arch: true }]] });
    k.walls('stone', circle(3.1, near ? 14 : 8, 35, 9), -2.9, 4.2); k.band('trim', circle(3.1, near ? 14 : 8, 35, 9), 4, 4.4, .3); k.dome('zinc', 35, 9, 3, 4.4, 2.1, near ? 14 : 8, near ? 4 : 2);

    // Church: high nave with five tall round-arched windows, choir tower and the round turret that carries Saint Odile.
    const S = [[5, 1.7, 3, 8.8, { arch: true }]]; wing({ x: 15.3, z: 20.8, L: 24.8, w: 14.2, e: 10.6, h: 16.1, hip: [5, 0], rows: S }); k.quad('door', [2.86, .1, 19], [2.86, .1, 22.6], [2.86, 5.2, 22.6], [2.86, 5.2, 19], [-1, 0, 0]);
    if (near) for (let i = 0; i < 6; i++) k.block('trim', [3.6 + i * 4.7, 4.8, 28.15], [.8, 9.6, .5], { skip: 'nb' });
    // The tower rises straight from the rock: wide louvred arches high up, round louvres towards the convent, a steep slate pyramid.
    const tw = rect(7, 7, 31.2, 21.4), louvre = (L) => ({ u: L / 2, w: 3.4, y0: 9.6, y1: 13, arch: true, depth: .5, glass: 'louvre', side: 'trim', mull: 2, bar: .18 });
    k.walls('stone', tw, -2.9, 14.6, (i, L) => (i === 1 ? [...bays(2, .8, 6.2, { w: 1.1, y0: 1.2, y1: 5.6, arch: true, depth: .35, glass: 'glass', side: 'trim' }), louvre(L)] : i === 2 ? [louvre(L)] : [])); k.band('trim', tw, 7.9, 8.3, .2); k.band('trim', tw, 14.2, 14.7, .3); k.spire('slate', offset(tw, .5), 14.7, 21.4);
    k.poly('trim', Array.from({ length: near ? 14 : 8 }, (_, i, n = near ? 14 : 8) => [31.4 + Math.cos(i * 2 * Math.PI / n) * 1.25, 12.2 + Math.sin(i * 2 * Math.PI / n) * 1.25, 17.9 - (near ? .22 : .5)]), [0, 0, -1]); k.poly('louvre', Array.from({ length: near ? 14 : 8 }, (_, i, n = near ? 14 : 8) => [31.4 + Math.cos(i * 2 * Math.PI / n), 12.2 + Math.sin(i * 2 * Math.PI / n), 17.9 - (near ? .44 : 1)]), [0, 0, -1]);
    k.wall('stone', [34.5, 26.8], [28, 26.8], -2.9, 5.2); k.wall('stone', [34.5, 24.9], [34.5, 26.8], -2.9, 5.2, [], { top: [[1.9, 5.2], [0, 7]] }); k.wall('stone', [28, 26.8], [28, 24.9], -2.9, 5.2, [], { top: [[1.9, 7], [0, 5.2]] }); k.quad('slate', [27.8, 5.1, 27], [34.7, 5.1, 27], [34.7, 7.1, 24.85], [27.8, 7.1, 24.85], [0, 1, 1]);
    k.lathe('metal', 31.2, 21.4, [[.22, 21], [.1, 21.9], [.2, 22.1], [.03, 22.3]], 6); k.tube('metal', [31.2, 22.2, 21.4], [31.2, 23, 21.4], .05, .04, 4);
    const N = near ? 14 : 8, c = [35.3, 17.4], C = (r) => circle(r, N, ...c); k.walls('stone', C(1.75), -2.9, 15, null); k.loft('trim', C(1.75), 15, C(2.3), 15.8); k.walls('trim', C(2.3), 15.8, 16.3); k.flat('trim', C(2.3), 16.3); k.walls('stone', C(1.45), 16.3, 17.8); k.loft('trim', C(1.45), 17.8, C(.75), 18.3); k.flat('trim', C(.75), 18.3);
    if (near) for (let i = 0; i < 7; i++) { const t = (i + .5) * 2 * Math.PI / 7; k.within({ x: c[0], z: c[1], r: t }, () => k.block('glass', [1.75, 14, 0], [.24, 1.4, .6], { skip: 'wtb' })); }
    // Saint Odile in a long robe, right hand stretched out in blessing over the plain, crozier in the other.
    k.lathe('statue', c[0], c[1], [[.85, 18.3], [.7, 18.9], [.62, 20], [.68, 21], [.5, 21.5], [.2, 21.75], [.36, 22], [.34, 22.35], [0, 22.65]], near ? 10 : 6);
    k.tube('statue', [c[0] + .1, 21.3, c[1] + .4], [c[0] + .7, 20.9, c[1] + 1.2], .3, .24, 6); k.tube('statue', [c[0] + .7, 20.9, c[1] + 1.2], [c[0] + 1.1, 21.5, c[1] + 1.9], .22, .13, 6); k.tube('statue', [c[0] + .1, 21.3, c[1] - .4], [c[0] + .8, 20.8, c[1] - .8], .3, .2, 6);
    k.tube('metal', [c[0] + .8, 18.4, c[1] - .8], [c[0] + .8, 23, c[1] - .8], .08, .08, 5); if (near) for (let i = 0; i < 5; i++) { const q = (t) => [c[0] + .8, 23.2 + Math.sin(t) * .3, c[1] - .8 + Math.cos(t) * .3]; k.tube('metal', q(i * 1.2), q((i + 1) * 1.2), .06, .06, 4); }
  });

  // B: long hotel on the west edge, with pointed dormers over the court, a gallery in front and low ends.
  k.within({ x: 0, z: 14, r: -57.7 * D }, () => {
    wing({ x: 11.2, z: -7.6, L: 44, w: 10.6, b: -2.9, e: 10, h: 15.8, wall: 'stone', rows: [[13, 1.2, 1.4, 3.6], [13, 1.2, 5.2, 7.2]], ends: [[2, 1.2, 5.2, 7.2]], dorm: [[1, 12, .02, 2, 2.4, -20, 20], [-1, 9, .04, 1.5, 1.8, -20, 20]] });
    const g = rect(44, 3.4, 11.2, -.6); k.walls('stone', g, 0, 4.3, (i, L) => (i === 2 ? row(13, L, 2.1, .2, 3.4, { arch: true }) : [])); k.flat('flat', g, 4.3);
    const t = rect(34, 4, 16, -14.9); k.walls('stone', t, -2.9, 2.4); k.flat('flat', t, 2.4);
    const p = rect(10.4, 10.6, -16, -8.2); k.walls('stone', p, -2.9, 8.4, (i, L) => (i % 2 ? [] : [...row(3, L, 1.2, 1.4, 3.6), ...row(3, L, 1.2, 5.2, 7.2)])); k.band('trim', p, 7.9, 8.6, .3); k.flat('zinc', p, 8.6);
  });

  // A: rendered entrance wing with its arched gate and a tall mansard, front to the car park.
  k.within({ x: -8.6, z: 41.6, r: -128.4 * D }, () => {
    const w = 11.8, L = 31.6, ring = rect(L, w), mid = 9, rows = (L2, n) => [...row(n, L2, 1.25, 1, 2.9), ...row(n, L2, 1.25, 4.2, 5.9)];
    k.wall('render', [-L / 2, -w / 2], [L / 2, -w / 2], -2.6, 6.7, [...rows(L, mid).filter((o) => o.y0 > 3 || Math.abs(o.u - L / 2) > 2.4), { u: L / 2, w: 2.9, y0: -2.6, y1: 2.9, arch: true, depth: .9, glass: 'door', side: 'trim' }]); k.wall('render', [L / 2, w / 2], [-L / 2, w / 2], 0, 6.7, rows(L, mid)); k.wall('render', [L / 2, -w / 2], [L / 2, w / 2], -2.6, 6.7, rows(w, 3)); k.wall('render', [-L / 2, w / 2], [-L / 2, -w / 2], -2.6, 6.7, rows(w, 3));
    k.band('trim', ring, 6.5, 7, .4); const up = offset(ring, -1); k.loft('slate', offset(ring, .1), 7, up, 10.7); k.band('trim', up, 10.6, 10.9, .35);
    for (const s of [-1, 1]) for (let i = 0; i < mid; i++) { const x = -L / 2 + 1 + (L - 2) * (i + .5) / mid, W = near ? 1.5 : 2.3, z = s * (w / 2 + .05); k.block('trim', [x, 8.7, z - s * .55], [W, 2.7, 1.2], { skip: s < 0 ? 's' : 'n' }); const zz = z + s * (near ? .17 : .55); k.quad('glass', [x - W * .32, 7.6, zz], [x + W * .32, 7.6, zz], [x + W * .32, 9.7, zz], [x - W * .32, 9.7, zz], [0, 0, s]); }
    wing({ x: 0, z: 0, L: L - 2, w: w - 2, e: 10.95, h: 14.7, hip: [4.5, 4.5], bare: true, dorm: [[-1, 7, .12, 1, 1.1, -13, 13], [1, 7, .12, 1, 1.1, -13, 13]] });
  });
  // Low pavilion with a pale tent roof beside the court.
  k.within({ x: 18.6, z: 40, r: 33 * D }, () => { const r = rect(11, 11); k.walls('stone', r, -2.9, 3.4, (i, L) => row(3, L, 2, .6, 2.7)); k.spire('zinc', offset(r, .6), 3.4, 6.2); });
  return k.finish();
}

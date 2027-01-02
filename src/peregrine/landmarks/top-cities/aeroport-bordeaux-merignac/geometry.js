// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward } from './aeroport-bordeaux-merignac-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { white: 'pale', louvre: 'metal', cab: 'dark', link: 'roof' } }), { near } = k;
  /** Each edge of a ring in its own frame: x along it, -z out of the building. */
  const edges = (ring, fn, skip = []) => { const r = outward(ring); r.forEach((a, i) => { if (skip.includes(i)) return; const c = r[(i + 1) % r.length]; k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => fn(Math.hypot(c[0] - a[0], c[1] - a[1]), i)); }); };
  /** Stacked bands [material, y0, y1, pitch, bar material]; glazed ones carry vertical bars. */
  const face = (len, bands) => bands.forEach(([m, y0, y1, pitch, bar = 'pale', w = .22]) => {
    k.quad(m, [0, y0, 0], [len, y0, 0], [len, y1, 0], [0, y1, 0], [0, 0, -1]);
    if (!pitch) return; const n = Math.max(1, Math.round(len / (near ? pitch : pitch * 3))), t = near ? w : w * 2.6, d = near ? .3 : .6;
    for (let i = 0; i <= n; i++) k.block(bar, [Math.min(len - t / 2, Math.max(t / 2, i * len / n)), (y0 + y1) / 2, -d / 2], [t, y1 - y0 - .06, d], { skip: 'bts' });
  });
  const volume = (ring, bands, top, cap, skip) => { edges(ring, (len, i) => face(len, typeof bands === 'function' ? bands(i, len) : bands), skip); k.flat(cap, outward(ring), top); };
  /** Parapet or roof edge standing proud of the walls. */
  const rim = (mat, ring, y0, y1, by) => k.band(mat, ring, y0, y1, by, { lid: true });
  const ribbons = (y, floors, h, wall = 'white') => { const b = [[wall, 0, y[0]]]; for (let i = 0; i < floors; i++) { const a = y[0] + i * h; b.push(['dark', a, a + 1.5, 3, wall, .3], [wall, a + 1.5, i === floors - 1 ? y[1] : a + h]); } return b; };

  // u runs south-east along the halls, -v faces the car parks, +v the apron.
  k.within({ r: Math.PI / 4 }, () => {
    // Hall B: a glass box set back under one wide dark roof on concrete piers.
    const B = box(23.6, 119, 24.3, 104), IN = box(27, 116, 29, 101);
    edges(IN, (len, i) => { face(len, i === 1 || i === 3 ? [['pier', 0, 4.6], ['glass', 4.6, 13.4, 4, 'metal']] : [['dark', 0, 4.6], ['glass', 4.6, 13.4, 3, 'metal']]); if (near) for (const y of [7.6, 10.5]) k.block('metal', [len / 2, y, -.18], [len, .22, .36], { skip: 's' }); });
    k.prism('roof', B, 13.4, 15.2, { bottom: true });
    for (const u of [36.5, 53.5, 67.5, 82, 94.5, 107]) k.block('link', [u, 15.65, 64], [1.3, .9, 78], { skip: 'b' });
    if (near) for (const u of [42.5, 53.6 + 7, 74.5, 88.5, 101]) for (const v of [47.5, 59.5, 77.5, 89]) k.block('white', [u, 15.45, v], [2.6, .5, 1.8], { skip: 'b' });
    for (let i = 0; i < 7; i++) for (const v of [25.6, 102.7]) k.block('pier', [25.4 + i * 15.3, 6.7, v], [1.1, 13.4, 1.1], { skip: 'bt' });
    volume(box(119.02, 131.5, 50, 75), [['pier', 0, 3.6], ['glass', 3.6, 7.2, 3], ['pier', 7.2, 8.8]], 8.8, 'link', [3]);
    for (const u of [30.5, 111]) volume(box(u - 2.4, u + 2.4, 104.02, 128), [['dark', 0, 4.2], ['glass', 4.2, 7.3, 3], ['pale', 7.3, 8.4]], 8.4, 'link', [0]);

    // Link between the halls and the glazed triangular lobby of Hall A.
    volume(box(-51, 27, 50, 75.5), [['pier', 0, 3.8], ['glass', 3.8, 7.4, 3], ['pier', 7.4, 8.7]], 8.7, 'link', [1, 3]);
    if (near) { k.block('link', [-12, 9.6, 58.5], [52, 1.8, 2.4]); k.block('link', [4, 9.5, 70], [28, 1.6, 2]); }
    volume([[-51, 22], [-20, 46], [-20, 50], [-51, 50]], [['glass', 0, 7.2, 3, 'metal'], ['pale', 7.2, 8.4]], 8.4, 'link', [2, 3]);

    // Hall A: dark roof with six glazed lanterns.
    const A = box(-92.5, -51, -8, 74.5);
    volume(A, (i) => i === 1 ? [['pale', 0, .8], ['glass', .8, 5, 3, 'metal'], ['pale', 5, 6.4], ['glass', 6.4, 12.4, 3, 'metal'], ['roof', 12.4, 14.4]] : [['pale', 0, 1.2], ['glass', 1.2, 4.4, 3], ['pale', 4.4, 7.6], ['glass', 7.6, 11, 3], ['pale', 11, 14.4]], 14.4, 'roof');
    for (const u of [-77.8, -62.3]) for (const v of [8.8, 31, 53]) { const r = box(u - 4.2, u + 4.2, v - 6.2, v + 6.2); edges(r, (len) => face(len, [['green', 14.4, 19.7, 2.1, 'metal', .16]])); k.prism('metal', box(u - 4.5, u + 4.5, v - 6.5, v + 6.5), 19.7, 20.3, { bottom: true }); }
    // Office slab of the first terminal, in pale render with window ribbons.
    volume(box(-109.5, -92.5, 0, 92), ribbons([1.4, 14.5], 4, 3.3, 'pale'), 14.5, 'link', [1]);
    edges([[-92.5, 74.5], [-92.5, 92], [-93.5, 92], [-93.5, 74.5]], (len, i) => { if (len > 5 && i === 0) face(len, [['pale', 7.6, 14.5]]); });
    volume(box(-105.5, -92.6, 3, 58), [['pale', 14.5, 16], ['glass', 16, 18.6, 2.4], ['pale', 18.6, 19.7]], 19.7, 'metal');
    volume(box(-106.5, -93.5, -36, -.02), ribbons([1.4, 14.4], 4, 3.3, 'pale'), 14.4, 'metal', [2]);
    if (near) { k.block('pale', [-94.4, 15.9, -16], [7, 3, 6.4]); for (const v of [20, 36]) k.block('white', [-98, 20.3, v], [4, 1.2, 5]); }
    volume(box(-106.5, -92.5, 92.02, 136), ribbons([1.4, 15.3], 4, 3.3, 'pale'), 15.3, 'link');
    volume(box(-92.5, -39.5, 74.52, 115), [['pale', 0, 4], ['glass', 4, 6, 3], ['pale', 6, 7.6]], 7.6, 'roof', [0, 3]);
    volume(box(-92.48, -34, 123, 136), ribbons([1.4, 11.6], 3, 3.3, 'pale'), 11.6, 'link', [3]);
    k.block('metal', [-48, 12.6, 129.5], [26, 2, 11]);

    // Boarding hall along the apron: pale flat roof over a dark glazed front.
    const J = box(-137.5, -112.5, -32, 93);
    edges(box(-135.5, -113, -31, 92), (len) => face(len, [['dark', 0, 3], ['glass', 3, 5.8, 4, 'pale']])); k.prism('white', J, 5.8, 6.9, { bottom: true });
    volume(box(-145, -113, -47, -32.6), [['pale', 0, 3.4], ['glass', 3.4, 7, 3], ['pale', 7, 8.3]], 8.3, 'link');
    volume(box(-112.48, -109.52, 40, 56), [['pale', 0, 7.2]], 7.2, 'link', [1, 3]);

    // Technical building: two white ribbed bars with rounded corners around courts.
    const soft = (x0, x1, z0, z1, r) => { const n = near ? 3 : 1, o = []; for (const [cx, cz, a] of [[x1 - r, z0 + r, -90], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, 90], [x0 + r, z0 + r, 180]]) for (let i = 0; i <= n; i++) { const t = (a + 90 * i / n) * Math.PI / 180; o.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); } return o; };
    const skin = (ring, top) => { edges(ring, (len) => { const bands = [['white', 0, 5.6], ['dark', 5.6, 7], ['white', 7, 10], ['dark', 10, 11.4], ['white', 11.4, top - .7]]; bands.forEach(([m, y0, y1]) => k.quad(m, [0, y0, 0], [len, y0, 0], [len, y1, 0], [0, y1, 0], [0, 0, -1])); }); k.loft('white', outward(ring), top - .7, outward(ring).map(([x, z], _, r) => { const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cz = r.reduce((s, p) => s + p[1], 0) / r.length; return [x - Math.sign(x - cx) * .7, z - Math.sign(z - cz) * .7]; }), top); };
    const W = soft(-137.5, -117.3, -114, -52, 3), WI = soft(-136.8, -118, -113.3, -52.7, 3); skin(W, 14.6); k.flat('metal', outward(WI), 14.6); void WI;
    const E = soft(-108.5, -82.8, -114, -41, 3); skin(E, 14.6); const court = box(-101.5, -94.6, -103, -47.5);
    k.flat('metal', outward(soft(-107.8, -83.5, -113.3, -41.7, 3)), 14.6, true, [court]); edges(court, () => {}); const inner = outward(court); inner.forEach((a, i) => { const c = inner[(i + 1) % 4], mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; k.quad('dark', [a[0], 9.6, a[1]], [c[0], 9.6, c[1]], [c[0], 14.6, c[1]], [a[0], 14.6, a[1]], [-98 - mid[0], 0, -75.2 - mid[1]]); }); k.flat('white', inner, 9.6);
    volume(box(-117.28, -108.52, -112, -54), [['white', 0, 4.4]], 4.4, 'metal', [1, 3]);
    for (const [a, c] of [[-111, -106.5], [-74, -70]]) { const r = box(-117.28, -108.52, a, c); edges(r, (len) => face(len, [['white', 4.4, 12]]), [1, 3]); k.flat('white', outward(r), 12); }

    // Car park: long sloping roof of metal blades over louvred walls.
    const slope = (u) => 11.2 - (u + 79) * .147, strip = (u0, u1, v0, v1) => {
      k.quad('metal', [u0, slope(u0), v0], [u1, slope(u1), v0], [u1, slope(u1), v1], [u0, slope(u0), v1], [.147, 1, 0]);
      for (const [v, s] of [[v0, -1], [v1, 1]]) k.quad('louvre', [u0, 0, v], [u1, 0, v], [u1, slope(u1), v], [u0, slope(u0), v], [0, 0, s]);
      for (const [u, s] of [[u0, -1], [u1, 1]]) { const y = slope(u), n = near ? 6 : 1; for (let i = 0; i < n; i++) { const a = 1 + (y - 1) * i / n, b = 1 + (y - 1) * (i + 1) / n, m = near ? a + (b - a) * .62 : b; k.quad('louvre', [u, a, v0], [u, a, v1], [u, m, v1], [u, m, v0], [s, 0, 0]); if (near) k.quad('dark', [u, m, v0], [u, m, v1], [u, b, v1], [u, b, v0], [s, 0, 0]); } k.quad('pier', [u, 0, v0], [u, 0, v1], [u, 1, v1], [u, 1, v0], [s, 0, 0]); }
      if (near) for (let v = v0 + 1.5; v < v1 - 1; v += 3.4) k.quad('white', [u0, slope(u0) + .3, v], [u1, slope(u1) + .3, v], [u1, slope(u1) + .3, v + .8], [u0, slope(u0) + .3, v + .8], [.147, 1, 0]);
    };
    strip(-79, -63.2, -104.5, -17); strip(-62.4, -47, -126, -17);

    // Curved glass canopy over the upper walkway, from Hall A round to Hall B.
    const inn = [[-42, -6], [-33.5, 5], [-25, 14], [-18, 19.2], [-7, 26], [5, 30], [23.5, 32.2]], out = [[-33, -11], [-27, -2], [-17, 7], [-10, 13], [3, 20], [12.5, 22], [23.5, 23.6]];
    inn.slice(1).forEach((q, i) => { const p = inn[i], r = out[i + 1], s = out[i]; k.quad('green', [p[0], 7.4, p[1]], [q[0], 7.4, q[1]], [r[0], 9, r[1]], [s[0], 9, s[1]], [0, 1, 0]); k.quad('metal', [p[0], 7.1, p[1]], [q[0], 7.1, q[1]], [r[0], 8.7, r[1]], [s[0], 8.7, s[1]], [0, -1, 0]); for (const [a, c, y, h] of [[p, q, 7.1, [-1, 0, 1]], [s, r, 8.7, [1, 0, -1]]]) k.quad('metal', [a[0], y, a[1]], [c[0], y, c[1]], [c[0], y + .3, c[1]], [a[0], y + .3, a[1]], h); });
    for (const [i, f] of [[0, 'a'], [6, 'b']]) k.quad('metal', [inn[i][0], 7.1, inn[i][1]], [out[i][0], 8.7, out[i][1]], [out[i][0], 9, out[i][1]], [inn[i][0], 7.4, inn[i][1]], f === 'a' ? [-1, 0, -1] : [1, 0, 0]);
    inn.forEach((p, i) => { const s = out[i], u = p[0] * .65 + s[0] * .35, v = p[1] * .65 + s[1] * .35; k.lathe('metal', u, v, [[.3, 0], [.3, 7.6]], near ? 8 : 4); });

    // Control tower: round shaft, flared head, a tilted ring and the dark cab.
    const n = near ? 28 : 12, X = -130.5, Z = -72, cabX = -132.5, cabZ = -71.2;
    const ringAt = (r, y, cx = X, cz = Z, tilt = 0) => circle(r, n, cx, cz).map(([x, z]) => [x, y + tilt * ((x - cx) - (z - cz) * .3), z]);
    const tube = (mat, a, c, inward = 0) => a.forEach((p, i) => { const j = (i + 1) % n, mx = (p[0] + a[j][0] + c[i][0] + c[j][0]) / 4, mz = (p[2] + a[j][2] + c[i][2] + c[j][2]) / 4, cx = c.reduce((s, q) => s + q[0], 0) / n, cz = c.reduce((s, q) => s + q[2], 0) / n, f = inward ? -1 : 1; k.quad(mat, p, a[j], c[j], c[i], [(mx - cx) * f, 0, (mz - cz) * f]); });
    const disc = (mat, a, c, up) => a.forEach((p, i) => { const j = (i + 1) % n; k.quad(mat, p, a[j], c[j], c[i], [0, up, 0]); });
    const s0 = ringAt(4.1, 0), s1 = ringAt(4, 26), s2 = ringAt(4.6, 31, X + .2), s3 = ringAt(6.4, 36, X + .4, Z, .06), s4 = ringAt(6, 40.6, cabX, cabZ); tube('white', s0, s1); tube('white', s1, s2); tube('white', s2, s3); tube('white', s3, s4);
    // Ring: an open band of blades hung round the head, higher on one side.
    const lo = ringAt(8.2, 35.6, X + .8, Z, .1), hi = ringAt(9.4, 39.8, X + .8, Z, .1), li = ringAt(7.8, 35.6, X + .8, Z, .1), hii = ringAt(9, 39.8, X + .8, Z, .1), mix = (a, b, t) => a.map((p, i) => p.map((v, q) => v + (b[i][q] - v) * t));
    if (near) for (let i = 0; i < 5; i++) { const t = i / 5, a = mix(lo, hi, t), b = mix(lo, hi, t + .13), c = mix(li, hii, t), d = mix(li, hii, t + .13); tube('metal', a, b); tube('metal', c, d, 1); disc('metal', b, d, 1); disc('metal', a, c, -1); } else { tube('metal', lo, hi); tube('metal', li, hii, 1); disc('metal', lo, li, -1); disc('metal', hi, hii, 1); }
    if (near) for (let i = 0; i < n; i += 2) { const p = mix(li, hii, .1)[i], q = mix(li, hii, .75)[i], c = [X + .4, Z], w = [(p[0] - c[0]) * .82 + c[0], p[1] + .3, (p[2] - c[1]) * .82 + c[1]]; k.quad('metal', p, w, [w[0], w[1] + .35, w[2]], q, [-(p[2] - c[1]), 0, p[0] - c[0]]); k.quad('metal', p, w, [w[0], w[1] + .35, w[2]], q, [p[2] - c[1], 0, -(p[0] - c[0])]); }
    const c0 = ringAt(5.6, 40.6, cabX, cabZ), c1 = ringAt(7, 45, cabX, cabZ), c2 = ringAt(7.3, 45, cabX, cabZ), c3 = ringAt(7.3, 45.9, cabX, cabZ), c4 = ringAt(5.6, 46.1, cabX, cabZ);
    disc('white', s4, c0, 1); tube('cab', c0, c1); disc('white', c1, c2, -1); tube('white', c2, c3); disc('white', c3, c4, 1); k.poly('metal', c4, [0, 1, 0]);
    if (near) for (let i = 0; i < n; i += 2) { const a = c0[i], b = c1[i], o = [(b[0] - cabX) / 7, (b[2] - cabZ) / 7], t = [-o[1] * .14, o[0] * .14], g = .3; k.quad('white', [a[0] + o[0] * g - t[0], a[1] + .1, a[2] + o[1] * g - t[1]], [a[0] + o[0] * g + t[0], a[1] + .1, a[2] + o[1] * g + t[1]], [b[0] + o[0] * g + t[0], b[1], b[2] + o[1] * g + t[1]], [b[0] + o[0] * g - t[0], b[1], b[2] + o[1] * g - t[1]], [o[0], 0, o[1]]); }
    const r0 = ringAt(6.3, 47.4, cabX, cabZ), r1 = ringAt(6.3, 47.7, cabX, cabZ), r2 = ringAt(6, 47.4, cabX, cabZ), r3 = ringAt(6, 47.7, cabX, cabZ); tube('metal', r0, r1); tube('metal', r2, r3, 1); disc('metal', r1, r3, 1); disc('metal', r0, r2, -1);
    for (let i = 0; i < n; i += near ? 4 : 3) { const p = r0[i]; k.block('metal', [cabX + (p[0] - cabX) * .97, 46.7, cabZ + (p[2] - cabZ) * .97], [.25, 1.5, .25]); }
  });
  return k.finish();
}

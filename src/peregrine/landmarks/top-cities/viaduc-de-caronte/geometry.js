import { masonry, rect } from './viaduc-de-caronte-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs south along the track, z = 0 between the two tracks, x = 0 on the swing pier; y = 0 is just over sea level.
const TOP = 23.4;
/** Fixed deck trusses: from, to, depth. */
const SPANS = [[-162, -111, 5.7], [-111, -61, 5.7], ...Array.from({ length: 8 }, (_, i) => [60.5 + i * 83.3, 60.5 + (i + 1) * 83.3, 9.9])];
const END = 60.5 + 8 * 83.3;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', rail: 'deck', glass: 'swing' } }), { near } = k;
  /** Flat bar in an upright plane z, from (x, y) to (x, y), w wide, t thick. */
  const bar = (mat, [x0, y0], [x1, y1], z, w, t = .2, edges = false) => { const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2; for (const s of [-1, 1]) { const Z = z + s * t / 2; k.quad(mat, [x0 + nx, y0 + ny, Z], [x1 + nx, y1 + ny, Z], [x1 - nx, y1 - ny, Z], [x0 - nx, y0 - ny, Z], [0, 0, s]); if (edges) k.quad(mat, [x0 + s * nx, y0 + s * ny, z - t / 2], [x1 + s * nx, y1 + s * ny, z - t / 2], [x1 + s * nx, y1 + s * ny, z + t / 2], [x0 + s * nx, y0 + s * ny, z + t / 2], [s * nx, s * ny, 0]); } };
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = '') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const track = (x0, x1, half) => { box('deck', x0, x1, TOP - .5, TOP, -half, half, 'ew'); if (near) for (const z of [-2.75, -1.3, 1.3, 2.75]) box('rail', x0, x1, TOP, TOP + .16, z - .09, z + .09, 'bew'); };
  const railing = (x0, x1, z) => { bar('rail', [x0, TOP + 1.1], [x1, TOP + 1.1], z, .1, .08); if (!near) return; bar('rail', [x0, TOP + .6], [x1, TOP + .6], z, .06, .06); const n = Math.round((x1 - x0) / 5.5); for (let i = 0; i <= n; i++) bar('rail', [x0 + (x1 - x0) * i / n, TOP], [x0 + (x1 - x0) * i / n, TOP + 1.1], z, .1, .08); };
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Fixed spans: four lattice girders under the tracks, the outer two with upright posts.
    for (const [a, c, h] of SPANS) {
      const x0 = a + .3, x1 = c - .3, hi = TOP - .5, lo = TOP - h, n = Math.round((x1 - x0) / (near ? h > 7 ? 5.5 : 4.2 : 10.4)), p = (x1 - x0) / n, planes = near ? [-3.7, -1.3, 1.3, 3.7] : [-3.7, 3.7], mid = (hi + lo) / 2;
      track(a, c, 4.5); for (const z of [-4.35, 4.35]) railing(a, c, z);
      for (const z of planes) { const outer = Math.abs(z) > 2; box('steel', x0, x1, hi - .6, hi, z - .3, z + .3, outer ? 't' : 'tew'); box('steel', x0, x1, lo, lo + .6, z - .3, z + .3, outer ? '' : 'ew'); for (let i = 0; i <= n; i++) { const x = x0 + p * i; if (outer) bar('steel', [x, lo + .5], [x, hi - .5], z + Math.sign(z) * .12, i % 5 ? .42 : .65, .22); if (i === n) break;
        if (near && outer && h > 7) for (const [y0, y1] of [[lo + .5, mid], [mid, hi - .5]]) { bar('steel', [x, y0], [x + p, y1], z, .4, .14); bar('steel', [x, y1], [x + p, y0], z, .4, .14); } else { bar('steel', [x, lo + .5], [x + p, hi - .5], z, .46, .14); if (outer) bar('steel', [x, hi - .5], [x + p, lo + .5], z, .46, .14); } } if (near && outer && h > 7) box('steel', x0, x1, mid - .12, mid + .12, z - .12, z + .12, 'ew'); }
      const m = near ? n : 3; for (let i = 0; i <= m; i++) { const x = x0 + (x1 - x0) * i / m; box('steel', x - .12, x + .12, lo + .1, lo + .4, -3.4, 3.4, near ? 'ns' : 'nst'); if (near && i < m) k.poly('steel', [[x, lo + .3, -3.4], [x + .3, lo + .3, -3.4], [x + p, lo + .3, 3.4], [x + p - .3, lo + .3, 3.4]], [0, -1, 0]); }
      if (near) for (const x of [x0, x1]) k.poly('steel', [[x, hi - .6, -3.4], [x, hi - .6, 3.4], [x, lo + .5, 0]], [x === x0 ? -1 : 1, 0, 0]);
    }
    // Stone piers under the fixed spans.
    const pier = (x, top) => { const hi = k.batter('stone', rect(6.6, 13.4, x, 0), 0, top - 1.1, .85); k.band('trim', hi, top - 1.1, top - .3, .35, { lid: true, under: true, solid: true }); for (const z of [-3.7, 3.7]) box('steel', x - 1.6, x + 1.6, top - .3, top, z - .6, z + .6, 'bt'); };
    pier(-111, TOP - 5.7); for (let i = 1; i < 8; i++) pier(60.5 + i * 83.3, TOP - 9.9);
    // The two tall piers that receive the swing span: a lower shelf for the fixed girders, a tower up to the track.
    for (const s of [-1, 1]) { const low = TOP - (s < 0 ? 5.7 : 9.9); const hi = k.batter('stone', rect(5, 13.6, s * 63.4, 0), 0, low - .9, .5, [s < 0 ? 1 : 3]); k.band('trim', hi, low - .9, low, .3, { lid: true, under: true, solid: true });
      const tw = k.batter('stone', rect(8.6, 15, s * 57, 0), 0, 19.6, .7); k.band('trim', tw, 19.6, 20.5, .45, { lid: true, under: true, solid: true }); box('stone', s < 0 ? -60.4 : 55.6, s < 0 ? -55.6 : 60.4, 20.5, TOP - .5, -6.2, 6.2, 'bt'); track(s < 0 ? -61 : 55.6, s < 0 ? -55.6 : 60.5, 4.5);
      for (const z of [-5.5, 5.5]) { box('stone', s * 58 - 2.4, s * 58 + 2.4, TOP - .5, TOP + .9, z - .7, z + .7, 'b'); box('trim', s * 58 - 2.6, s * 58 + 2.6, TOP + .9, TOP + 1.15, z - .9, z + .9, ''); }
      if (near) for (const y of [5, 10, 15]) for (const z of [0]) { const xw = s * (52.7 + y * .036); k.quad('dark', [xw - s * .1, y, z - .14], [xw - s * .1, y, z + .14], [xw - s * .1, y + .9, z + .14], [xw - s * .1, y + .9, z - .14], [-s, 0, 0]); } }
    // Round swing pier with its flared head, slit windows and door; the roller ring on top.
    const seg = near ? 32 : 14; k.lathe('stone', 0, 0, [[7.3, 0], [6.9, 15.2]], seg); k.lathe('trim', 0, 0, [[6.9, 15.2], [7.2, 15.4], [7.2, 15.8], [7.2, 16], [8.5, 17.6], [8.5, 18.6], [0, 18.6]], seg, { crisp: true }); k.lathe('swing', 0, 0, [[5.9, 18.6], [5.9, 19.5]], near ? 24 : 10);
    if (near) for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const t = (i + r * .5) / 8 * 2 * Math.PI, y = 3.4 + r * 4.2, R = 7.34 - y * .026, q = (d, h) => [R * Math.cos(t) - d * Math.sin(t), h, R * Math.sin(t) + d * Math.cos(t)]; k.quad('dark', q(-.25, y), q(.25, y), q(.25, y + 1.1), q(-.25, y + 1.1), [Math.cos(t), 0, Math.sin(t)]); }
    k.quad('dark', [-1, .02, 7.36], [1, .02, 7.36], [1, 2.5, 7.3], [-1, 2.5, 7.3], [0, 0, 1]);
    // Swing span: two through trusses that rise to the middle, open web, deck between them.
    const H = 57, Z = 4.9, n = near ? 11 : 6, e = 49.8, lowAt = (x) => { const d = Math.abs(x); return d > 22 ? 21.8 : d < 7 ? 19.5 : 19.5 + (d - 7) / 15 * 2.3; }, highAt = (x) => { const d = Math.abs(x); return d < 6 ? 33.4 : 33.4 - (d - 6) / (e - 6) * 3.8 + Math.sin((d - 6) / (e - 6) * Math.PI) * .12; };
    track(-H + 1.4, H - 1.4, 4.4); for (const s of [-1, 1]) for (const z of [-Z, Z]) {
      const xs = Array.from({ length: n }, (_, i) => 6 + (e - 6) * i / (n - 1)); bar('swing', [s * 6, 33.4], [0, 33.4], z, .75, .6, true); bar('swing', [s * H, 22.2], [s * e, highAt(e)], z, .7, .5, true); bar('swing', [s * H, 22.2], [s * 22, 22.2], z, .8, .6, true); bar('swing', [s * 22, 22.2], [s * 7, 19.9], z, .8, .6, true); bar('swing', [s * 7, 19.9], [0, 19.9], z, .8, .6, true);
      for (let i = 0; i < n; i++) { const x = s * xs[i], q = s * (i < n - 1 ? xs[i + 1] : H); if (i < n - 1) { bar('swing', [x, highAt(x)], [q, highAt(q)], z, .75, .6, true); bar('swing', [x, highAt(x) - .3], [q, lowAt(q) + .7], z, .62, .34); } bar('swing', [x, lowAt(x) + .4], [x, highAt(x)], z, i ? .56 : .85, .34); if (near && i < n - 1) bar('swing', [(x + q) / 2, TOP], [(x + q) / 2, (highAt((x + q) / 2) - .3 + lowAt((x + q) / 2) + .7) / 2], z, .25, .2); }
      box('swing', s < 0 ? -H : 6, s < 0 ? -6 : H, TOP - .75, TOP - .1, z - .2, z + .2, 'ew'); if (z > 0) for (let i = 0; i < n; i++) { const x = s * xs[i], y = highAt(x) - .1; box('swing', x - .2, x + .2, y - .35, y + .1, -Z, Z, 'ns'); if (near && i < n - 1) { const q = s * xs[i + 1], w = highAt(q) - .1; for (const m of [-1, 1]) for (const up of [-1, 1]) k.poly('swing', [[x, y, m * Z], [x + s * .3, y, m * Z], [q, w, -m * Z], [q - s * .3, w, -m * Z]], [0, up, 0]); } if (near) box('swing', x - .25, x + .25, lowAt(x), lowAt(x) + .7, -Z, Z, 'ns'); }
      if (z > 0) box('swing', s * H - .5, s * H + .5, 21.3, TOP + .1, -Z - .2, Z + .2); }
    if (near) for (const z of [-5.6, 5.6]) { box('deck', -H + 2, H - 2, TOP - .35, TOP - .2, z - .55, z + .55); railing(-H + 2, H - 2, z + Math.sign(z) * .5); }
    k.walls('glass', rect(4.6, 5.4), 29.8, 32.6); box('swing', -2.6, 2.6, 32.6, 33.9, -3, 3, ''); box('swing', -2.6, 2.6, 29.3, 29.8, -3, 3, ''); box('swing', -6, 6, 18.9, 21.6, -4.2, 4.2, 'bt');
    // Abutments: massive masonry that carries the track to the banks.
    for (const [a, c] of [[-192, -162], [END, END + 30]]) { k.walls('stone', rect(c - a, 10.4, (a + c) / 2, 0), 0, TOP - 1.2); k.band('trim', rect(c - a, 10.4, (a + c) / 2, 0), TOP - 1.2, TOP - .5, .3, { under: true, lid: true, solid: true }); for (const z of [-5, 5]) box('stone', a, c, TOP - .5, TOP + .6, z - .25, z + .25, 'b'); box('deck', a, c, TOP - .5, TOP, -4.75, 4.75, 'bew'); if (near) for (const z of [-2.75, -1.3, 1.3, 2.75]) box('rail', a, c, TOP, TOP + .16, z - .09, z + .09, 'b');
      const bank = a < 0 ? a : c, s = a < 0 ? 1 : -1; for (const z of [-1, 1]) { k.poly('grass', [[bank, 0, z * 17], [bank + s * 27, 0, z * 5.22], [bank, TOP - 3, z * 5.22]], [s * .3, .8, z]); k.poly('grass', [[bank, 0, z * 17], [bank, TOP - 3, z * 5.22], [bank, 0, z * 5.22]], [-s, 0, 0]); } }
  });
  return k.finish();
}

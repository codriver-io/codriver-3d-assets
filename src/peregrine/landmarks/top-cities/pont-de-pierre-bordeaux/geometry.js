import { masonry } from './pont-de-pierre-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';
import { PROFILE as p, PIERS, START, END, HALF } from './pont-de-pierre-bordeaux-profile.js';

const PIER = 4.2, RING = 1.35, SPRING = .25;
/** Seventeen arches between the sixteen piers: [from, to] of each clear opening. */
export const ARCHES = [START, ...PIERS].map((s, i) => [s + (i ? PIER / 2 : .6), (PIERS[i] ?? END) - (i < 16 ? PIER / 2 : .6)]);
const crown = (a, c) => Math.max(.5, p.deckHeight((a + c) / 2) - 1.5);
/** Intrados of an arch [a, c] at parameter t, with the ring `by` metres outside it. */
function arc([a, c], t, by = 0) {
  const top = crown(a, c), foot = top * SPRING, half = (c - a) / 2, rise = top - foot, R = (half * half + rise * rise) / (2 * rise), w = Math.min(Math.PI * .62, 2 * Math.atan2(rise, half)), q = -w + 2 * w * t, k = half / Math.sin(w);
  return [(a + c) / 2 + Math.sin(q) * (rise > half ? half + by : k + by), rise > half ? foot + Math.cos(q) * rise : foot + (Math.cos(q) * (k + by) - Math.cos(w) * k)];
}

export function create({ detail = 'near' } = {}) {
  const lift = (x, y, z) => { const s = p.projectBridge(x, z).s; return Math.max(0, Math.min(1, y / Math.max(.2, p.deckHeight(s) - .6))); };
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', walk: 'stone' } }, lift), { near } = k;
  const h = p.deckHeight, A = p.bridgePoint(0), turn = Math.atan2(A.tz, A.tx);

  // X runs along the axis from the city bank, Z across it (+Z upstream).
  k.within({ x: A.x, z: A.z, r: turn }, () => {
    const N = near ? 16 : 8, sides = [-1, 1];
    // Deck in short lengths that follow its curve: tram bed, two lanes, two pavements.
    const cuts = Array.from({ length: near ? 82 : 41 }, (_, i, l = near ? 81 : 40) => START + (END - START) * i / l);
    const strip = (mat, z0, z1, up, y1 = up) => cuts.slice(1).forEach((s, i) => { const a = cuts[i]; k.quad(mat, [a, h(a) + up, z0], [s, h(s) + up, z0], [s, h(s) + y1, z1], [a, h(a) + y1, z1], up === y1 ? [0, 1, 0] : [0, 0, Math.sign(z0)]); });
    const face = (mat, z, y0, y1, side) => cuts.slice(1).forEach((s, i) => { const a = cuts[i]; k.quad(mat, [a, Math.max(-.2, h(a) + y0), z], [s, Math.max(-.2, h(s) + y0), z], [s, h(s) + y1, z], [a, h(a) + y1, z], [0, 0, side]); });
    const rails = near ? [-2.35, -.9, .9, 2.35] : [], lanes = [-3.3, ...rails.flatMap((z) => [z - .06, z + .06]), 3.3]; for (let i = 0; i < lanes.length; i += 2) strip('track', lanes[i], lanes[i + 1], .02); for (const s of sides) { strip('asphalt', s * 3.3, s * 6.9, 0); strip('walk', s * 6.9, s * (HALF - .3), .2); face('trim', s * 6.9, 0, .2, -s); }
    for (const z of rails) strip('rail', z - .06, z + .06, .02);
    for (const s of sides) {
      // Projecting cornice of 1954 on its row of modillions.
      const z = s * (HALF + .55); face('trim', z, -.35, .3, s); strip('trim', s * (HALF - .3), z, .3);
      cuts.slice(1).forEach((c, i) => { const a = cuts[i]; k.quad('trim', [a, Math.max(-.2, h(a) - .35), z], [c, Math.max(-.2, h(c) - .35), z], [c, Math.max(-.2, h(c) - .35), s * (HALF - .4)], [a, Math.max(-.2, h(a) - .35), s * (HALF - .4)], [0, -1, 0]); });
      if (near) for (let x = START + 14; x < END - 8; x += 1.5) k.block('stone', [x, h(x) - .62, s * (HALF + .12)], [.5, .52, .6], { skip: s > 0 ? 'n' : 's' });
      // Brick spandrels, pale stone rings, and the piers' faces.
      const Z = s * (HALF - .25);
      const rims = ARCHES.map((arch) => Array.from({ length: N + 1 }, (_, j) => arc(arch, j / N, Math.min(RING, crown(...arch) * .22))));
      ARCHES.forEach((arch, i) => {
        const pts = Array.from({ length: N + 1 }, (_, j) => arc(arch, j / N, 0)), out = rims[i];
        for (let j = 0; j < N; j++) {
          const [a, c, d, e] = [pts[j], pts[j + 1], out[j + 1], out[j]], top = (q) => h(q) - .35;
          k.quad('stone', [a[0], a[1], Z + s * .25], [c[0], c[1], Z + s * .25], [d[0], Math.min(top(d[0]), d[1]), Z + s * .25], [e[0], Math.min(top(e[0]), e[1]), Z + s * .25], [0, 0, s]);
          if (top(d[0]) > d[1] || top(e[0]) > e[1]) k.quad('brick', [e[0], Math.min(top(e[0]), e[1]), Z], [d[0], Math.min(top(d[0]), d[1]), Z], [d[0], top(d[0]), Z], [e[0], top(e[0]), Z], [0, 0, s]);
        }
      });
      [START, ...PIERS, END].forEach((x, i) => {
        const a = i ? rims[i - 1][N][0] : START, c = i < 17 ? rims[i][0][0] : END, y = Math.max(.05, Math.min(h(a), h(c)) - .4); if (c - a < .1) return;
        k.poly('brick', [[a, 0, Z], [c, 0, Z], [c, h(c) - .35, Z], [a, h(a) - .35, Z]], [0, 0, s]);
        // White oval medallion in its wreath.
        if (i && i < 17 && y > 4.4) { const m = h(x) - 3.3, oval = (rx, ry, by, mat) => { const n = near ? 14 : 8, at = (t, d) => [x + Math.cos(t) * rx, m + Math.sin(t) * ry, Z + s * d]; k.poly(mat, Array.from({ length: n }, (_, j) => at(j / n * 2 * Math.PI, by)), [0, 0, s]); for (let j = 0; j < n; j++) { const t = j / n * 2 * Math.PI, u = (j + 1) / n * 2 * Math.PI; k.quad(mat, at(t, 0), at(u, 0), at(u, by), at(t, by), [Math.cos((t + u) / 2), Math.sin((t + u) / 2), 0]); } }; oval(1.05, 1.5, near ? .3 : .6, 'stone'); if (near) oval(.72, 1.1, .6, 'white'); }
      });
    }
    // Barrel soffits, one per arch, right through the bridge.
    for (const arch of ARCHES) for (let j = 0; j < N; j++) { const a = arc(arch, j / N), c = arc(arch, (j + 1) / N), m = (a[0] + c[0]) / 2 - (arch[0] + arch[1]) / 2; k.quad('stone', [a[0], a[1], -HALF], [c[0], c[1], -HALF], [c[0], c[1], HALF], [a[0], a[1], HALF], [-m, -8, 0]); }
    // Piers: a stone shaft with round noses, a wider footing and a capstone at the springing.
    PIERS.forEach((x) => {
      const top = Math.max(.5, (crown(x - 15, x - 2) + crown(x + 2, x + 15)) / 2 * SPRING + .35), n = near ? 7 : 4, plan = (r, z) => { const o = []; for (const s of sides) for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + i / n * Math.PI; o.push([x + s * -Math.sin(t) * -r * 1, s * (z + Math.cos(t) * r)]); } return o; };
      const ring = (r, z) => { const o = []; for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + i / n * Math.PI; o.push([x + Math.sin(t) * r, -(z + Math.cos(t) * r)]); } for (let i = 0; i <= n; i++) { const t = Math.PI / 2 - i / n * Math.PI; o.push([x + Math.sin(t) * r, z + Math.cos(t) * r]); } return o; };
      k.prism('base', ring(PIER / 2 + .75, HALF + .3), 0, top * .35, {}); k.prism('stone', ring(PIER / 2 + .2, HALF), top * .35, top, { top: false });
      const lo = ring(PIER / 2 + .2, HALF), hi = ring(PIER / 2 - .6, HALF - .6); k.loft('stone', lo, top, hi, top + 1.1); k.flat('stone', hi, top + 1.1);
    });
    // Parapet: stone pedestals over piers and crowns, black iron panels between them, tall candelabra.
    const stops = [START + .7, ...PIERS.flatMap((x, i) => [(ARCHES[i][0] + ARCHES[i][1]) / 2, x]), (ARCHES[16][0] + ARCHES[16][1]) / 2, END - .7];
    for (const s of sides) {
      const z = s * (HALF + .1);
      stops.forEach((x) => k.block('trim', [x, h(x) + .95, z], [1.5, 1.4, .75]));
      stops.slice(1).forEach((x, i) => {
        const a = stops[i] + .75, c = x - .75, n = near ? Math.round((c - a) / 1.55) : 2, bar = (u, v, y0, y1, w) => { k.quad('iron', [u, h(u) + y0, z + s * w], [v, h(v) + y0, z + s * w], [v, h(v) + y1, z + s * w], [u, h(u) + y1, z + s * w], [0, 0, s]); k.quad('iron', [u, h(u) + y0, z - s * w], [v, h(v) + y0, z - s * w], [v, h(v) + y1, z - s * w], [u, h(u) + y1, z - s * w], [0, 0, -s]); k.quad('iron', [u, h(u) + y1, z - s * w], [v, h(v) + y1, z - s * w], [v, h(v) + y1, z + s * w], [u, h(u) + y1, z + s * w], [0, 1, 0]); };
        for (let j = 0; j < n; j++) { const u = a + (c - a) * j / n, v = a + (c - a) * (j + 1) / n; bar(u, v, 1.3, 1.45, .1); if (!near) { bar(u, v, .55, 1, .08); continue; } bar(u, v, .52, .64, .08); const m = h((u + v) / 2);
          for (const [y0, y1] of [[.64, 1.3], [1.3, .64]]) for (const f of [-1, 1]) k.quad('iron', [u, h(u) + y0 - .05, z], [v, h(v) + y1 - .05, z], [v, h(v) + y1 + .05, z], [u, h(u) + y0 + .05, z], [0, 0, f]); if (j) k.block('iron', [u, h(u) + .87, z], [.09, .9, .09], { skip: 'bt' }); }
      });
      // Two alternating candelabra, drawn a little stout so that they survive at street distance.
      stops.forEach((x, i) => {
        const y = h(x) + 1.65, big = i % 2 === 0, H = big ? 7.4 : 5.4, seg = near ? 6 : 3; if (!near && !big) return;
        k.lathe('iron', x, z, [[.42, y], [.4, y + .9], [.2, y + 1.2], [.13, y + H - .6], [.03, y + H]], seg); const n = big ? 4 : 3, r = big ? .95 : .7, Y = y + H * (big ? .62 : .66);
        for (let j = 0; j < n; j++) { const t = j / n * 2 * Math.PI + .4, X = x + Math.cos(t) * r, Q = z + Math.sin(t) * r; if (near) k.within({ x, z, r: t }, () => k.block('iron', [r / 2, Y - .1, 0], [r, .12, .1], { skip: '' })); k.block('lamp', [X, Y + .38, Q], [.36, .72, .36], { skip: near ? 'b' : 'b' }); if (near) k.within({ x: X, z: Q }, () => k.spire('iron', [[-.27, -.27], [.27, -.27], [.27, .27], [-.27, .27]], Y + .74, Y + 1.15)); }
        if (!near) k.block('iron', [x, Y, z], [2 * r, .2, .2], { skip: '' });
      });
    }
    // Curved wing walls where the city end widens to the quay (mapped outline).
    for (const s of sides) { const w = [[START, HALF], [START - 2.6, HALF + .9], [START - 5, HALF + 3], [START - 6.4, HALF + 6]]; w.slice(1).forEach(([x, z], i) => { const [a, b] = w[i]; for (const f of [-1, 1]) k.quad('trim', [a, 0, s * (b + f * .3)], [x, 0, s * (z + f * .3)], [x, 1.25, s * (z + f * .3)], [a, 1.25, s * (b + f * .3)], [f * .5, 0, s * f]); k.quad('trim', [a, 1.25, s * (b - .3)], [x, 1.25, s * (z - .3)], [x, 1.25, s * (z + .3)], [a, 1.25, s * (b + .3)], [0, 1, 0]); }); }
  });
  return k.finish();
}

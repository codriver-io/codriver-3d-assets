import { masonry, rect, circle } from './butte-du-lion-waterloo-parts.js';
import { SPEC, PALETTES } from './config.js';

const sub = (a, b) => a.map((v, i) => v - b[i]), unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { cornice: 'stone', rail: 'iron' } }), { near } = k;
  /** Closed limb: elliptical sections [x, y, z, half width, half height] along a path. */
  const limb = (mat, path, seg = near ? 10 : 6) => {
    const run = unit(sub(path.at(-1).slice(0, 3), path[0].slice(0, 3))), ref = Math.abs(run[2]) > .8 ? [1, 0, 0] : [0, 0, 1]; // one reference axis per limb keeps its sections from twisting
    const rings = path.map(([x, y, z, a, b = a], i) => {
      const p = path[Math.max(0, i - 1)], q = path[Math.min(path.length - 1, i + 1)], d = unit(sub(q.slice(0, 3), p.slice(0, 3)));
      const dot = d.reduce((v, c, n) => v + c * ref[n], 0), side = unit(ref.map((v, n) => v - d[n] * dot)), up = unit(cross(side, d));
      return Array.from({ length: seg }, (_, j) => { const t = (j / seg) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return { p: [x, y, z].map((v, n) => v + side[n] * c * a + up[n] * s * b), n: [0, 1, 2].map((n) => side[n] * c / a + up[n] * s / b) }; });
    });
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) { const m = (j + 1) % seg, v = [rings[i][j], rings[i][m], rings[i + 1][m], rings[i + 1][j]]; k.smooth(mat, v.map((q) => q.p), v.map((q) => q.n)); }
    const cap = (r, d) => k.poly(mat, r.map((q) => q.p), d); cap(rings[0], sub(path[0].slice(0, 3), path[1].slice(0, 3))); cap(rings.at(-1), sub(path.at(-1).slice(0, 3), path.at(-2).slice(0, 3)));
  };

  // ---- The mound: a regular cone of earth, cut flat for the lookout.
  const { toe, top, y: H } = SPEC.mound, seg = near ? 72 : 36, rings = near ? 4 : 1;
  const ring = (t) => circle(toe[2] + (top[2] - toe[2]) * t, seg, toe[0] + (top[0] - toe[0]) * t, toe[1] + (top[1] - toe[1]) * t), slope = (toe[2] - top[2]) / H;
  for (let i = 0; i < rings; i++) { const a = ring(i / rings), c = ring((i + 1) / rings), y0 = H * i / rings, y1 = H * (i + 1) / rings; for (let j = 0; j < seg; j++) { const m = (j + 1) % seg, n = (q) => { const t = (q / seg) * Math.PI * 2; return [Math.cos(t), slope, Math.sin(t)]; }; k.smooth('grass', [[a[j][0], y0, a[j][1]], [a[m][0], y0, a[m][1]], [c[m][0], y1, c[m][1]], [c[j][0], y1, c[j][1]]], [n(j), n(m), n(m), n(j)]); } }
  /** Height of the slope under a point. */
  const ground = (x, z) => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2, r = toe[2] + (top[2] - toe[2]) * t; if (Math.hypot(x - toe[0] - (top[0] - toe[0]) * t, z - toe[1] - (top[1] - toe[1]) * t) < r) lo = t; else hi = t; } return lo * H; };

  // ---- Lookout: a paved terrace with cut corners and its railing.
  const deck = [[4.4, -20.2], [11.2, -20.2], [13.3, -18.4], [13.3, -8.2], [11.4, -6.2], [4.4, -6.2], [2.7, -7.8], [2.7, -18.4]], DECK = H + .35;
  k.flat('grass', ring(1), H, true, [[...deck].reverse()]); k.prism('step', deck, H - 1.4, DECK);
  const post = (x, y, z, h = 1.05) => k.block('rail', [x, y + h / 2, z], [.09, h, .09]);
  const bar = (a, c, w = .045) => limb('rail', [[...a, w], [...c, w]], 4);
  if (near) post(11.13, DECK, -20.06);
  if (near) deck.forEach((p, i) => { if (i === 1) return; const q = deck[(i + 1) % 8], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.7)), at = (t, y) => [p[0] + (q[0] - p[0]) * t + (7.9 - p[0] - (q[0] - p[0]) * t) * .02, DECK + y, p[1] + (q[1] - p[1]) * t + (-13.2 - p[1] - (q[1] - p[1]) * t) * .02]; for (let j = 0; j < n; j++) post(...at(j / n, 0)); for (const y of [.55, 1.05]) bar(at(0, y), at(1, y)); });

  // ---- The 226 steps, straight up the slope from the north-east.
  const S0 = [51.6, -83.4], S1 = [12.3, -19.6], L = Math.hypot(S1[0] - S0[0], S1[1] - S0[1]), ux = (S1[0] - S0[0]) / L, uz = (S1[1] - S0[1]) / L, W = 2.1;
  const at = (u, v) => [S0[0] + ux * u - uz * v, S0[1] + uz * u + ux * v], tread = (u) => Math.max(.12, Math.min(DECK, ground(...at(u, 0)) + .55));
  const steps = near ? 113 : 1, foot = 0;
  const marks = near ? Array.from({ length: steps + 1 }, (_, i) => foot + (i / steps) * (L - foot)) : [0, L * .06, L * .5, L * .93, L];
  for (let i = 0; i < marks.length - 1; i++) {
    const u0 = marks[i], u1 = marks[i + 1], y0 = near ? tread(u0) : tread(u0), y1 = tread(u1), a = at(u0, -W), b = at(u0, W), c = at(u1, W), d = at(u1, -W), g = (p) => Math.max(0, ground(...p) - .5);
    if (near) { k.quad('step', [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], [0, 1, 0]); k.quad('step', [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [-ux, 0, -uz]); }
    else k.quad('step', [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], [0, 1, 0]);
    const e0 = near ? y1 : y0; k.quad('step', [a[0], g(a), a[1]], [d[0], g(d), d[1]], [d[0], y1, d[1]], [a[0], e0, a[1]], [uz, 0, -ux]); k.quad('step', [b[0], g(b), b[1]], [c[0], g(c), c[1]], [c[0], y1, c[1]], [b[0], e0, b[1]], [-uz, 0, ux]);
  }
  k.quad('step', ...[[-W, 0], [W, 0], [W, tread(0)], [-W, tread(0)]].map(([v, y]) => { const p = at(0, v); return [p[0], y, p[1]]; }), [-ux, 0, -uz]);
  if (near) for (const v of [-W + .15, 0, W - .15]) { const n = 24, end = at(L - 1, v); post(end[0], tread(L - 1), end[1], 1.1); for (let i = 0; i < n; i++) { const u0 = 1 + (i / n) * (L - 2), u1 = 1 + ((i + 1) / n) * (L - 2), p = at(u0, v), q = at(u1, v); post(p[0], tread(u0), p[1], 1.1); for (const y of v ? [.6, 1.08] : [1.08]) bar([p[0], tread(u0) + y, p[1]], [q[0], tread(u1) + y, q[1]]); } }
  else for (const v of [-W, W]) { const p = at(1, v), q = at(L - 1, v), m = at(L / 2, v); for (const [s, e, us, ue] of [[p, m, 1, L / 2], [m, q, L / 2, L - 1]]) k.quad('rail', [s[0], tread(us) + .75, s[1]], [e[0], tread(ue) + .75, e[1]], [e[0], tread(ue) + 1.15, e[1]], [s[0], tread(us) + 1.15, s[1]], [uz * -Math.sign(v), 0, ux * Math.sign(v)]); }

  // ---- Pedestal of blue stone: stepped foot, moulded base, plain die and a heavy cornice. X runs forward, to the south.
  k.within({ x: 7.55, y: DECK, z: -13, r: Math.PI / 2 }, () => {
    const P = SPEC.plinth + .24, body = rect(7.9, 5);
    k.prism('stone', rect(9.6, 6.6), 0, .5); k.prism('stone', rect(8.9, 6), .5, 1.75, { cap: 'cornice' });
    if (near) { k.band('cornice', body, 1.75, 2.02, .3); k.loft('cornice', rect(8.4, 5.5), 2.02, rect(7.96, 5.06), 2.3); }
    k.walls('stone', body, 1.75, P - 1.42);
    k.band('cornice', body, P - 1.62, P - 1.42, .12, { lid: true, under: true }); k.loft('cornice', rect(7.9, 5), P - 1.42, rect(8.7, 5.8), P - .95); k.prism('cornice', rect(9.4, 6.5), P - .95, P - .42, { bottom: true, top: false }); k.flat('cornice', rect(9.4, 6.5), P - .42, true, [[...rect(8.3, 5.2)].reverse()]); k.prism('stone', rect(8.3, 5.2), P - .42, P, { cap: 'stone' });
    // ---- The lion, 4.45 m of cast iron and nearly eight from paw to tail, facing south with its right paw on the globe. Measured on photos 1 and 4 against the die.
    k.within({ y: P - .24 }, () => {
      const m = 'iron';
      k.block(m, [-.25, .33, 0], [6.5, .38, 2.7]);
      limb(m, [[-2.55, 2.2, 0, .42, .46], [-2.2, 2.2, 0, .78, .76], [-1.5, 2.16, 0, .82, .74], [-.6, 2.1, 0, .76, .72], [.3, 2.04, 0, .84, .8], [1.2, 2, 0, .98, .92], [2.1, 1.96, 0, .92, .94], [2.6, 1.9, 0, .6, .7]]); // trunk, with the belly rising to the flank
      limb(m, [[2.55, .8, 0, .34, .3], [2.4, 1.3, 0, .84, .74], [2.25, 1.95, 0, 1.1, 1.1], [2.15, 2.6, 0, 1.17, 1.24], [2.25, 3.2, 0, 1.12, 1.14], [2.4, 3.75, 0, .94, .94], [2.5, 4.15, 0, .66, .66], [2.55, 4.4, 0, .3, .32]]); // mane, from the crown to between the forelegs
      limb(m, [[.35, 2.35, 0, .4, .3], [.9, 2.45, 0, .82, .66], [1.45, 2.7, 0, 1.02, .92], [2, 3, 0, 1, 1]]); // and back over the withers
      limb(m, [[2.7, 3.6, 0, .66, .66], [3.1, 3.55, 0, .58, .56], [3.42, 3.42, 0, .4, .4], [3.68, 3.36, 0, .29, .3]]); // head and muzzle
      if (near) {
        limb(m, [[3.05, 3, 0, .32, .2], [3.42, 2.92, 0, .22, .13]], 6);
        for (const s of [-1, 1]) {
          limb(m, [[2.95, 3.98, s * .3, .13, .12], [3.3, 3.8, s * .28, .14, .1]], 5); // brow
          for (const [x, y, z, dx, dy] of [[2.9, 3.9, .62, -.25, -.95], [2.45, 3.95, .82, -.45, -.95], [2, 3.7, .92, -.65, -.85], [2.95, 2.9, .82, -.15, -1], [2.45, 2.95, 1.1, -.35, -1], [1.95, 2.9, 1.12, -.6, -.85], [1.4, 2.75, .98, -.6, -.6], [2.95, 1.95, .75, -.25, -.85], [2.4, 1.95, 1.02, -.3, -.75]]) limb(m, [[x, y, s * z, .13, .1], [x + dx * .5, y + dy * .5, s * (z + .1), .22, .15], [x + dx, y + dy, s * (z + .02), .06, .05]], 5); // locks
        }
      }
      // forelegs: the left one stands, the right one reaches out over the ball
      limb(m, [[1.6, 2.1, -.6, .34, .44], [1.55, 1.5, -.72, .36, .46], [1.48, .95, -.74, .27, .3], [1.5, .6, -.74, .29, .24]]); limb(m, [[1.35, .62, -.74, .27, .14], [2, .6, -.74, .3, .13]]);
      limb(m, [[1.8, 1.9, .62, .36, .44], [2.3, 1.45, .74, .34, .36], [2.9, 1.36, .76, .27, .24], [3.55, 1.45, .76, .29, .2], [4, 1.3, .76, .24, .14]]);
      k.lathe(m, 3.45, .76, Array.from({ length: near ? 9 : 5 }, (_, i) => { const t = -Math.PI / 2 + (i / (near ? 8 : 4)) * Math.PI; return [Math.max(0, .62 * Math.cos(t)), .72 + .62 * Math.sin(t)]; }), near ? 14 : 6);
      // hind legs: the left one trails, the right one is under the body
      for (const [s, dx] of [[-1, 0], [1, 1.25]]) { limb(m, [[-2 + dx * .3, 2.2, s * .42, .3, .5], [-2.05 + dx * .4, 1.75, s * .56, .44, .72], [-2.05 + dx * .8, 1.3, s * .68, .36, .46], [-2.6 + dx, .98, s * .72, .24, .27], [-2.95 + dx, .72, s * .72, .2, .2], [-2.95 + dx, .6, s * .72, .24, .16]]); limb(m, [[-3.15 + dx, .62, s * .72, .24, .14], [-2.4 + dx, .6, s * .72, .28, .13]]); }
      // tail: out from the croup, round and back to the hock
      limb(m, [[-2.45, 2.6, 0, .2], [-3, 2.74, 0, .18], [-3.45, 2.52, 0, .17], [-3.66, 1.95, 0, .17], [-3.6, 1.5, 0, .16], [-3.3, 1.15, 0, .16], [-2.85, 1, .1, .17], [-2.5, .9, .2, .13]], near ? 8 : 4);
    });
  });
  return k.finish();
}

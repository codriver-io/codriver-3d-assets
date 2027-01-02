import { masonry, rect, bays, circle } from './gare-saint-lazare-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the street front (east), v towards the Cour de Rome; the front stands near v = -5.
const BACK = -16;
/** Shed roof section along t = u - 0.33 (v + 90): [t, height] ridges and valleys read off the LiDAR. */
const KNOTS = [[-112, 17], [-86, 26], [-68, 20], [-48, 29], [-16, 15.5], [-2, 21.5], [14, 13.5], [30, 17], [43, 12.5], [57, 16.5], [70, 12.5], [84, 17], [96, 12.5], [108, 17.5], [127, 12], [170, 14]];
const SHED = [[-86, -62], [136, -62], [112, -148], [80, -219], [-97, -162], [-92, -105]];
const tOf = ([u, v]) => u - .33 * (v + 90);
/** Keep the part of a polygon where d(p) >= 0, d linear. */
const clip = (ring, d) => ring.flatMap((a, i) => { const b = ring[(i + 1) % ring.length], da = d(a), db = d(b); const out = da >= 0 ? [a] : []; if (da * db < 0) out.push([a[0] + (b[0] - a[0]) * da / (da - db), a[1] + (b[1] - a[1]) * da / (da - db)]); return out; });
const hAt = (t) => { const i = Math.max(1, KNOTS.findIndex(([k]) => k >= t)), [a, ha] = KNOTS[i - 1], [b, hb] = KNOTS[i]; return ha + (hb - ha) * (t - a) / (b - a); };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', zinc: 'slate', skylight: 'shed', void: 'glass' } }), { near } = k;
  /** South-facing wall between x0 and x1; openings carry x (metres in the frame) instead of u. */
  const south = (mat, x0, x1, z, y0, y1, list = [], opt = {}) => k.wall(mat, [x1, z], [x0, z], y0, y1, list.map((o) => ({ ...o, u: o.x - x0 })), { left: true, ...opt });
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const disc = (mat, x, y, z, r) => k.poly(mat, circle(r, near ? 16 : 8).map(([a, b]) => [x + a, y + b, z]), [0, 0, 1]);
  const oculus = (x, y, z, r) => { if (!near) return; box('trim', x - r - .25, x + r + .25, z - 1.6, z, y - r - .25, y + r + .25, 'n'); disc('glass', x, y, z + .12, r); };
  const chimney = (x, z, y0, y1) => { box('stone', x - .7, x + .7, z - 1.1, z + 1.1, y0, y1); if (near) box('trim', x - .85, x + .85, z - 1.25, z + 1.25, y1, y1 + .35, ''); };
  const finial = (x, z, y0, y1) => { k.lathe('zinc', x, z, [[near ? .45 : .5, y0], [.3, y0 + 1], [near ? .09 : .16, y0 + 1.4], [near ? .06 : .14, y1]], near ? 6 : 3); };
  /** Mansard over x0..x1, v from zb to zf; insets per side (0 = a vertical closing face). */
  const mansard = (x0, x1, zf, zb, y0, y1, iF, iB, iL, iR) => {
    const lo = [[x0, y0, zf], [x1, y0, zf], [x1, y0, zb], [x0, y0, zb]], hi = [[x0 + iL, y1, zf - iF], [x1 - iR, y1, zf - iF], [x1 - iR, y1, zb + iB], [x0 + iL, y1, zb + iB]];
    [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]].forEach((h, i) => { const j = (i + 1) % 4; k.quad('slate', lo[i], lo[j], hi[j], hi[i], [h[0], .4, h[2]]); });
    k.quad('zinc', hi[0], hi[1], hi[2], hi[3], [0, 1, 0]);
  };
  const course = (x0, x1, z, y0, y1, by) => box('trim', x0 - .02, x1 + .02, z - .3, z + by, y0, y1, 'n');

  /** A tall pavilion of the Lisch front: arcaded ground floor, one giant arched window, attic, high slate roof. */
  const pavilion = (x0, x1, z, top) => {
    const c = (x0 + x1) / 2, w = x1 - x0, side = w / 2 - 1.9;
    south('stone', x0, x1, z, 8.4, 22.4, [
      { x: c, w: 6.4, y0: 9.4, y1: 16.8, arch: true, depth: .7, mull: near ? 2 : 0, keepDepth: true, steps: near ? 14 : 6 },
      ...[-1, 1].flatMap((s) => [{ x: c + s * side, w: 1.3, y0: 9.6, y1: 12.4, depth: .35 }, { x: c + s * side, w: 1.3, y0: 13.4, y1: 16.4, depth: .35 }]),
      ...[-2.4, 0, 2.4].map((d) => ({ x: c + d, w: 1.3, y0: 19.1, y1: 21.2, depth: .35 })),
      ...(near ? [-1, 1].map((s) => ({ x: c + s * side, w: 1.2, y0: 19.1, y1: 21.2, depth: .35 })) : []),
    ]);
    south('trim', x0, x1, z, 0, 8.4, [{ x: c, w: 3.6, y0: 0, y1: 6.6, arch: true, depth: .7 }, ...[-1, 1].flatMap((s) => [{ x: c + s * (side - .4), w: 1.6, y0: .9, y1: 3.6, depth: .35 }, { x: c + s * (side - .4), w: 1.6, y0: 4.6, y1: 6.8, depth: .35 }])]);
    course(x0, x1, z, 8, 8.7, .55); course(x0, x1, z, 17.7, 18.7, .6); course(x0, x1, z, 22.4, 23.2, .9);
    if (near) { for (const d of [-w / 2 + .5, -3.9, 3.9, w / 2 - .5]) box('trim', c + d - .4, c + d + .4, z, z + .4, 8.7, 17.7, 'nbt'); k.archivolt('trim', [x1, z], [x0, z], x1 - c, 13.6, 3.2, .6, .3, { steps: 14 }); box('trim', c - 3.4, c + 3.4, z, z + .35, 12.6, 13.2, 'n'); }
    mansard(x0, x1, z, BACK, 23.2, top, 2.4, 2.4, 2.4, 2.4);
    const roofZ = (y) => z - 2.4 * (y - 23.2) / (top - 23.2);
    // The great stone oculus dormer on the roof.
    box('trim', c - 2, c + 2, roofZ(26.6) - .5, z - .05, 23.2, 26.2, 'b');
    k.poly('trim', [[c - 2.2, 26.2, z - .05], [c + 2.2, 26.2, z - .05], [c + 1.3, 27.4, z - .05], [c, 27.8, z - .05], [c - 1.3, 27.4, z - .05]], [0, 0, 1]);
    k.poly('trim', [[c - 2.2, 26.2, z - 1.4], [c + 2.2, 26.2, z - 1.4], [c + 1.3, 27.4, z - 1.4], [c, 27.8, z - 1.4], [c - 1.3, 27.4, z - 1.4]], [0, 0, -1]);
    for (const [a, b] of [[[-2.2, 26.2], [-1.3, 27.4]], [[-1.3, 27.4], [0, 27.8]], [[0, 27.8], [1.3, 27.4]], [[1.3, 27.4], [2.2, 26.2]]]) k.quad('trim', [c + a[0], a[1], z - .05], [c + b[0], b[1], z - .05], [c + b[0], b[1], z - 1.4], [c + a[0], a[1], z - 1.4], [a[0] + b[0], 1, 0]);
    disc('glass', c, 25, z + .07, 1.25);
    for (const d of [-2.6, 0, 2.6]) oculus(c + d, top - 2.6, roofZ(top - 2.6) + .5, .45);
    box('zinc', c - w / 2 + 2.3, c + w / 2 - 2.3, BACK + 2.3, z - 2.3, top, top + .35, 'b'); finial(c, (z + BACK) / 2, top + .35, top + 5.5);
    for (const s of [-1, 1]) chimney(c + s * (w / 2 - 1), z - 4, 23.2, top + .2);
  };

  /** The main range between two pavilions: seven (or n) tall arched bays between giant pilasters. */
  const range = (x0, x1, n, z, clock) => {
    const L = x1 - x0, at = (i) => x0 + (i + .5) * L / n, xs = Array.from({ length: n }, (_, i) => at(i));
    south('stone', x0, x1, z, 8.4, 22.4, xs.flatMap((x) => [{ x, w: 3.2, y0: 9.4, y1: 16.6, arch: true, depth: .7, mull: near ? 1 : 0, keepDepth: true, steps: near ? 12 : 5 }, ...[-.85, .85].map((d) => ({ x: x + d, w: 1.1, y0: 19.1, y1: 21.2, depth: .3 }))]));
    south('trim', x0, x1, z, 0, 8.4, xs.map((x) => ({ x, w: 4.1, y0: 0, y1: 6.9, arch: true, depth: .9, keepDepth: true, steps: near ? 12 : 5 })));
    course(x0, x1, z, 8, 8.7, .55); course(x0, x1, z, 17.7, 18.7, .6); course(x0, x1, z, 22.4, 23.2, .9);
    for (let i = 0; i <= n; i++) { const x = x0 + i * L / n, a = Math.max(x0, x - .45), b = Math.min(x1, x + .45); if (near) { box('trim', a, b, z, z + .45, 8.7, 17.7, 'nbt'); box('trim', a, b, z, z + .3, 18.7, 22.4, 'nbt'); } }
    if (near) for (const x of xs) { box('trim', x - 1.6, x + 1.6, z, z + .3, 12.4, 12.9, 'n'); box('trim', x - 1.7, x + 1.7, z, z + .4, 8.7, 9.5, 'nb'); }
    mansard(x0, x1, z, BACK, 23.2, 28, 2.4, 2.4, 0, 0);
    for (const x of xs) if (!clock || Math.abs(x - clock) > 4.5) oculus(x, 25.4, z - .5, .5);
    for (let i = 1; i < n; i += 2) chimney(x0 + i * L / n, z - 6, 27, 30);
    if (clock) {
      const f = z + 1.15, arc = circle(1, 4).length && Array.from({ length: 9 }, (_, i) => { const t = Math.PI * i / 8; return [clock + 3.2 * Math.cos(t), 25.8 + 2.4 * Math.sin(t)]; });
      box('trim', clock - 3.4, clock + 3.4, z - 2.2, f, 18.7, 25.8, '');
      k.poly('trim', arc.map(([x, y]) => [x, y, f]), [0, 0, 1]); k.poly('trim', arc.map(([x, y]) => [x, y, z - 2.2]), [0, 0, -1]);
      for (let i = 0; i < 8; i++) k.quad('trim', [...arc[i], f], [...arc[i + 1], f], [...arc[i + 1], z - 2.2], [...arc[i], z - 2.2], [arc[i][0] + arc[i + 1][0] - 2 * clock, 1, 0]);
      disc('zinc', clock, 22.2, f + (near ? .15 : .5), 1.95); disc('clock', clock, 22.2, f + (near ? .28 : 1.05), 1.65);
      box('glass', clock - .07, clock + .07, f + (near ? .32 : 1.1), f + (near ? .38 : 1.16), 22.2, 23.4, 'n'); box('glass', clock, clock + .9, f + (near ? .32 : 1.1), f + (near ? .38 : 1.16), 22.13, 22.27, 'n');
      if (near) for (const s of [-1, 1]) { box('trim', clock + s * 2.6 - .4, clock + s * 2.6 + .4, f, f + .3, 18.7, 25.8, 'nbt'); k.lathe('trim', clock + s * 3, z - .2, [[.45, 25.8], [.2, 26.4], [.4, 27], [0, 27.6]], 6); }
      finial(clock, z - .6, 28.1, 37);
    }
  };

  /** A whole front block: pavilion, range, pavilion, with its ends and back. */
  const block = (a, b, c, d, n, top, clock) => {
    pavilion(a, b, -4.5, top); range(b, c, n, -6, clock); pavilion(c, d, -4.5, top);
    for (const x of [b, c]) k.wall('stone', x === b ? [x, -6] : [x, -4.5], x === b ? [x, -4.5] : [x, -6], 0, 22.4);
    const flank = (L) => bays(3, .6, L - .6, { w: 1.8, y0: 10, y1: 15.5, arch: true, depth: .3 }).concat(bays(3, .6, L - .6, { w: 1.6, y0: 1, y1: 6, depth: .3 }), bays(3, .6, L - .6, { w: 1.4, y0: 19.1, y1: 21.2, depth: .3 }));
    k.wall('stone', [a, -4.5], [a, BACK], 0, 23.2, flank(-4.5 - BACK)); k.wall('stone', [d, BACK], [d, -4.5], 0, 23.2, flank(-4.5 - BACK));
    k.wall('stone', [a, BACK], [d, BACK], 0, 23.2, near ? bays(Math.round((d - a) / 5), 0, d - a, { w: 2, y0: 15.6, y1: 20.5, depth: .3 }) : []);
  };

  k.within({ x: 0, z: 30, r: -11 * Math.PI / 180 }, () => {
    block(-79, -65, -29, -15, 7, 31.6, -47);       // Cour de Rome
    block(76, 90, 120, 135, 5, 30.4, 0);           // Cour du Havre

    // ---- The lower range behind the station hotel, with its glass canopy.
    { const x0 = -15, x1 = 76, z = -8, n = 17, L = x1 - x0, xs = Array.from({ length: n }, (_, i) => x0 + (i + .5) * L / n);
      south('stone', x0, x1, z, 7, 16.6, xs.flatMap((x) => [{ x, w: 2.6, y0: 7.8, y1: 12.8, arch: true, depth: .5, mull: near ? 1 : 0 }, { x, w: 1.3, y0: 13.7, y1: 15.6, depth: .3 }]));
      south('trim', x0, x1, z, 0, 7, xs.map((x) => ({ x, w: 2.8, y0: 0, y1: 4.4, depth: .5 })));
      course(x0, x1, z, 6.6, 7.3, .4); course(x0, x1, z, 16.6, 17.3, .7);
      if (near) for (let i = 1; i < n; i++) box('trim', x0 + i * L / n - .3, x0 + i * L / n + .3, z, z + .3, 7.3, 16.6, 'nbt');
      mansard(x0, x1, z, BACK, 17.3, 21.6, 2, 2, 0, 0);
      for (let i = 0; i < n; i += 2) oculus(xs[i], 19.3, z - .5, .5);
      for (let i = 2; i < n; i += 3) chimney(x0 + i * L / n, z - 4, 20.5, 23.4);
      k.wall('stone', [x0, BACK], [x1, BACK], 0, 17.3);
      box('skylight', -9, 67, z, -3.8, 4.9, 5.35, 'n');
      for (let i = 0; i <= 8; i++) { const x = -8.6 + i * 9.4; box('steel', x - .12, x + .12, -4.2, -3.96, 0, 4.9, 'bt'); } }

    // ---- Concourse roof behind the front, with glazed lanterns.
    const wu = (v) => -80 - (-16 - v) * .15;
    k.flat('zinc', [[wu(-16), -16], [135, -16], [135, -34], [wu(-34), -34]], 14.4);
    k.wall('stone', [wu(-16), -16], [wu(-34), -34], 0, 14.4, bays(4, 0, 18, { w: 2.4, y0: 7, y1: 12, arch: true, depth: .3 })); k.wall('stone', [135, -34], [135, -16], 0, 14.4, bays(4, 0, 18, { w: 2.4, y0: 7, y1: 12, arch: true, depth: .3 }));
    for (let i = 0; i < 9; i++) { const x = -70 + i * 23; k.roof('skylight', 14, 9, 14.4 + (near ? .15 : .4), 2.4, { x, z: -25, hip: true }); }
    // ---- The long transverse hall.
    { const x0 = -83, x1 = 135, z0 = -48, z1 = -34, win = (L) => bays(near ? 36 : 18, 1, L - 1, { w: near ? 3.2 : 5.4, y0: 16.6, y1: 21.6, arch: near, depth: .35 });
      south('stone', x0, x1, z1, 14.4, 23, bays(near ? 36 : 18, x0 + 1, x1 - 1, { w: near ? 3.2 : 5.4, y0: 16.6, y1: 21.6, arch: near, depth: .35 }).map((o) => ({ ...o, x: o.u }))); 
      k.wall('stone', [x0, z0], [x1, z0], 14, 23, win(x1 - x0));
      k.wall('stone', [x0, z1], [x0, z0], 0, 23, [], { top: [[14, 23], [7, 27.4], [0, 23]] }); k.wall('stone', [x1, z0], [x1, z1], 0, 23, [], { top: [[14, 23], [7, 27.4], [0, 23]] });
      course(x0, x1, z1, 22.8, 23.4, .5);
      k.quad('zinc', [x0, 23.4, z1 + .4], [x1, 23.4, z1 + .4], [x1, 27.4, -41], [x0, 27.4, -41], [0, 2, 1]); k.quad('zinc', [x0, 23, z0], [x1, 23, z0], [x1, 27.4, -41], [x0, 27.4, -41], [0, 2, -1]);
      box('skylight', x0 + 8, x1 - 8, -42.2, -39.8, 26.8, 28.2, 'b'); }
    // ---- Ribbed glass roof between the hall and the sheds.
    k.flat('zinc', [[-83, -48], [135, -48], [136, -62], [-86, -62]], 14);
    k.wall('steel', [-83, -48], [-86, -62], 0, 14); k.wall('steel', [136, -62], [135, -48], 0, 14);
    for (let i = 0; i < (near ? 30 : 8); i++) { const n = near ? 30 : 8, p = 210 / n, x = -80 + i * p, h = 15.8, y = near ? 14.15 : 14.4;
      for (const s of [0, 1]) k.quad('skylight', [x + s * p * .84, y, -60], [x + p * .42, h, -60], [x + p * .42, h, -50], [x + s * p * .84, y, -50], [s ? 1 : -1, 1, 0]);
      for (const [z, f] of [[-60, -1], [-50, 1]]) k.poly('skylight', [[x, y, z], [x + p * .84, y, z], [x + p * .42, h, z]], [0, 0, f]); }

    // ---- The narrow range closing the east side towards the Rue d'Amsterdam.
    for (const [p, q, n] of [[[154, -92], [146, -57], 6], [[146, -57], [137, -14.5], 7], [[137, -14.5], [134.9, -14.5], 0], [[144, -94], [154, -92], 1], [[136, -62], [144, -94], 5]]) {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('stone', p, q, 0, 20, n ? [...bays(n, 0, L, { w: 2.4, y0: 1, y1: 5, depth: .3 }), ...bays(n, 0, L, { w: 2.2, y0: 8, y1: 13, arch: true, depth: .3 }), ...bays(n, 0, L, { w: 1.8, y0: 15, y1: 17.8, depth: .3 })] : []); }
    k.flat('zinc', [[134.9, -14.5], [137, -14.5], [146, -57], [154, -92], [144, -94], [136, -62], [134.9, -48]], 20);

    // ---- Iron and glass train sheds: one folded roof of gables running slightly askew.
    const P = (p, y) => [p[0], y ?? hAt(tOf(p)), p[1]];
    for (let i = 1; i < KNOTS.length; i++) {
      const [a, ha] = KNOTS[i - 1], [b, hb] = KNOTS[i], band = clip(clip(SHED, (p) => tOf(p) - a), (p) => b - tOf(p));
      if (band.length > 2) k.poly('shed', band.map((p) => P(p)), [0, 1, 0]);
      // Glazed strip high on each slope.
      const hi = hb > ha ? [a + (b - a) * .45, a + (b - a) * .78] : [a + (b - a) * .22, a + (b - a) * .55];
      const strip = clip(clip(clip(clip(SHED, (p) => tOf(p) - hi[0]), (p) => hi[1] - tOf(p)), (p) => -66 - p[1]), (p) => p[1] + 150 + (p[0] + 90) * .3);
      if (strip.length > 2) k.poly('skylight', strip.map((p) => P(p, hAt(tOf(p)) + (near ? .6 : .65))), [0, 1, 0]);
    }
    // Perimeter walls under the folds, cut at every ridge and valley.
    SHED.forEach((p, i) => {
      const q = SHED[(i + 1) % SHED.length], tp = tOf(p), tq = tOf(q);
      const cuts = [0, 1, ...KNOTS.map(([t]) => (t - tp) / (tq - tp)).filter((s) => s > 0 && s < 1)].sort((x, y) => x - y);
      // The polygon runs with the outside on the right, so each panel is drawn from its far end.
      const pt = (s) => [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s];
      const south0 = i === 0, west = i === 4 || i === 5, north = i === 3;
      const out = [q[1] - p[1], p[0] - q[0]], hint = [out[0], 0, out[1]];
      const mid = [(p[0] + q[0]) / 2 - 8, (p[1] + q[1]) / 2 + 123], d = near ? .3 : .6; if (out[0] * mid[0] + out[1] * mid[1] < 0) { hint[0] *= -1; hint[2] *= -1; }
      const len = Math.hypot(hint[0], hint[2]), nx = hint[0] / len, nz = hint[2] / len, off = (s, y, d) => { const [x, z] = pt(s); return [x + nx * d, y, z + nz * d]; };
      const base = south0 ? 13.9 : west ? 7 : north ? 8 : 0;
      for (let j = 1; j < cuts.length; j++) { const s = cuts[j - 1], e = cuts[j]; if (north) { const f = Math.min(e, .98); k.quad('slate', off(s, hAt(tOf(pt(s))) - 1.2, .6), off(f, hAt(tOf(pt(f))) - 1.2, .6), off(f, hAt(tOf(pt(f))) - .1, .6), off(s, hAt(tOf(pt(s))) - .1, .6), hint); } k.quad(north ? 'shed' : south0 || west ? 'steel' : 'stone', off(s, base, 0), off(e, base, 0), off(e, hAt(tOf(pt(e))), 0), off(s, hAt(tOf(pt(s))), 0), hint); }
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (north) { k.quad('void', off(0, 0, -2), off(1, 0, -2), off(1, 8, -2), off(0, 8, -2), hint); k.quad('void', off(0, 8, -2), off(1, 8, -2), off(1, 8, 0), off(0, 8, 0), [0, -1, 0]);
        const n = near ? 24 : 9; for (let j = 0; j <= n; j++) { const [x, z] = pt(.004 + j / n * .992); box('steel', x - .3, x + .3, z - .3, z + .3, 0, 8, 'bt'); }
        if (near) for (let j = 0; j < 60; j++) { const s = (j + .5) / 60, e = s + .2 / L, top = Math.min(hAt(tOf(pt(s))), hAt(tOf(pt(e)))) - 1.3; if (top > 9.8) k.quad('steel', off(s, 9, d), off(e, 9, d), off(e, top, d), off(s, top, d), hint); } }
      if (west) {
        k.quad('stone', off(0, 0, 0), off(1, 0, 0), off(1, 7, 0), off(0, 7, 0), hint);
        const n = Math.max(2, Math.round(L / (near ? 8 : 12)));
        for (let j = 0; j < n; j++) { const s = (j + .1) / n, e = (j + .9) / n, m = (s + e) / 2, top = Math.min(hAt(tOf(pt(s))), hAt(tOf(pt(m))), hAt(tOf(pt(e)))) - 1.6, r = (e - s) * L / 2, sp = Math.max(9.5, top - r * .7);
          const arc = Array.from({ length: near ? 9 : 3 }, (_, a) => { const t = Math.PI * a / (near ? 8 : 2); return [m - (e - s) / 2 * Math.cos(t), sp + (top - sp) * Math.sin(t)]; });
          k.poly('glass', [off(s, 8, d), off(e, 8, d), ...arc.reverse().map(([a, y]) => off(a, y, d))], hint);
          for (const f of [.35, .65]) if (near) { const x = s + (e - s) * f; k.quad('slate', off(x - .12 / L, 8, d + .22), off(x + .12 / L, 8, d + .22), off(x + .12 / L, sp + .4, d + .22), off(x - .12 / L, sp + .4, d + .22), hint); }
          const w = s + (e - s) * .2, x = s + (e - s) * .6; k.quad('glass', off(w, 1.6, d), off(x, 1.6, d), off(x, 5.2, d), off(w, 5.2, d), hint); }
        for (let j = i === 4 ? 1 : 0; j <= n; j++) { const s = Math.min(.995, Math.max(.005, j / n)), y = hAt(tOf(pt(s))) - .3, w = .45 / L; k.quad('trim', off(s - w, 7.4, d + .2), off(s + w, 7.4, d + .2), off(s + w, y, d + .2), off(s - w, y, d + .2), hint); }
        const s0 = i === 4 ? .05 : 0; k.quad('trim', off(s0, 6.4, d + .4), off(1, 6.4, d + .4), off(1, 7.4, d + .4), off(s0, 7.4, d + .4), hint); k.quad('trim', off(s0, 7.4, d + .4), off(1, 7.4, d + .4), off(1, 7.4, 0), off(s0, 7.4, 0), [0, 1, 0]);
      }
    });

    // ---- The octagonal iron turret at the corner of the sheds on the Rue de Rome.
    { const x = -94, z = -159, oct = (r) => circle(r, 8, x, z, Math.PI / 8);
      k.prism('stone', oct(5.2), 0, 7.6, { top: false }); k.band('trim', oct(5.2), 7.6, 8.4, .5, { lid: true });
      const face = (r, y0, y1, o, mat) => { const ring = oct(r); ring.forEach((a, i) => { const b = ring[(i + 1) % 8], mx = (a[0] + b[0]) / 2 - x, mz = (a[1] + b[1]) / 2 - z, out = Math.hypot(mx, mz), hint = [mx / out, 0, mz / out], L = Math.hypot(b[0] - a[0], b[1] - a[1]), q = (s, y, d) => [a[0] + (b[0] - a[0]) * s + hint[0] * d, y, a[1] + (b[1] - a[1]) * s + hint[2] * d], e = .5 - o / L / 2, f = 1 - e, g = near ? .2 : .55;
        k.quad(mat, q(0, y0, 0), q(1, y0, 0), q(1, y1, 0), q(0, y1, 0), hint);
        k.poly('glass', [q(e, y0 + .8, g), q(f, y0 + .8, g), q(f, y1 - 1.8, g), q(.5, y1 - .8, g), q(e, y1 - 1.8, g)], hint); }); };
      face(4.8, 8.4, 20.6, 1.8, 'trim'); k.prism('trim', oct(5.2), 20.6, 22, { bottom: true });
      if (near) { for (const [a, b] of oct(5)) box('steel', a - .08, a + .08, b - .08, b + .08, 22, 23.2, 'bt'); k.band('steel', oct(5), 23.1, 23.35, .1); }
      face(3.4, 22, 27.4, 1.6, 'steel'); k.prism('trim', oct(4), 27.4, 28.2, { bottom: true });
      k.lathe('slate', x, z, [[3.7, 28.2], [3.5, 29.8], [2.6, 31.2], [1.1, 32.1], [.4, 32.4], [.4, 33.2], [0, 33.4]], near ? 16 : 8, { from: Math.PI / 8 });
      finial(x, z, 33.2, 35.8); }
  });
  return k.finish();
}

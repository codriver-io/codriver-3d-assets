import { masonry, rect, circle, bays, offset, outward } from './castillet-perpignan-parts.js';
import { SPEC, PALETTES } from './config.js';

// Outer line of the battlements, measured on LiDAR: x east, z south. The two towers are curves, the rest straight.
const NE = [[-.7, -9.8], [.3, -10.8], [1.9, -10.9], [4.2, -10.4], [6.6, -9.9], [8.8, -8.7], [10.3, -6.8], [11.2, -4.4], [11.4, -2], [10.6, .3]];
const SW = [[-8.5, 14], [-11, 13.9], [-13.4, 12.5], [-15.3, 10.2], [-16.4, 7], [-16.6, 3.6], [-16.3, .9], [-15.2, -.4], [-13, -.6], [-10.9, 0], [-8.7, .2]];
const FOOT = -.9;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  const curve = (pts) => (near ? pts.flatMap((p, i) => { if (i === pts.length - 1) return [p]; const a = pts[Math.max(0, i - 1)], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], m = [0, 1].map((j) => (-a[j] + 9 * p[j] + 9 * c[j] - d[j]) / 16); return [p, m]; }) : pts);
  const frame = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return { L, u, n: [u[1], -u[0]], at: (s, d, y) => [p[0] + u[0] * s + u[1] * d, y, p[1] + u[1] * s - u[0] * d] }; };
  const each = (ring, fn) => ring.forEach((p, i) => fn(p, ring[(i + 1) % ring.length], i));

  /** Corbelled gallery round a ring: ribs that lean out by `by`, small arches between them, and the parapet wall above. */
  function gallery(out, by, y0, y1, top, pitch, { w = .3, foot = .22, stone = false, openings = null, edges = null } = {}) {
    const inner = offset(out, -by), h = y1 - y0, ys = y1 - (pitch - w) / 2;
    each(out, (p, q, i) => {
      if (edges && !edges.includes(i)) return;
      const f = frame(p, q), n = Math.max(1, Math.round(f.L / pitch / (near ? 1 : 1.9))), step = f.L / n, extra = openings ? openings(i, f.L) : [];
      k.wall('brick', p, q, near ? ys : y1, top, near ? [...bays(n, 0, f.L, { w: step - w, y0: ys, y1, arch: true, glass: null, depth: Math.min(.3, by), steps: 4 }), ...extra] : extra);
      const g = frame(inner[i], inner[(i + 1) % inner.length]), rw = near ? w : w * 1.5;
      for (let j = 0; j < n; j++) {
        const s = j * step, a = f.at(s, 0, 0), o = [a[0] - f.n[0] * by, a[2] - f.n[1] * by], at = (t, d, y) => [o[0] + f.u[0] * t + f.n[0] * d, y, o[1] + f.u[1] * t + f.n[1] * d], end = near ? ys : y1;
        const prof = stone ? [[.05, y0], [by * .45, y0 + .1], [by * .5, y0 + h * .4], [by, y0 + h * .5], [by, end]] : near ? [[.12, y0], [by * .3, y0 + h * .3], [by * .62, y0 + h * .62], [by, end]] : [[.12, y0], [by, end]];
        const m = stone ? 'stone' : 'brick', N = [f.n[0], -.4, f.n[1]];
        for (const e of [-1, 1]) k.poly(m, [at(e * rw / 2, -.1, y0), ...prof.map(([d, y]) => at(e * rw / 2, d, y)), at(e * rw / 2, -.1, end)], [f.u[0] * e, 0, f.u[1] * e]);
        prof.slice(1).forEach(([d, y], l) => { const [d0, b] = prof[l]; k.quad(m, at(-rw / 2, d0, b), at(rw / 2, d0, b), at(rw / 2, d, y), at(-rw / 2, d, y), d === d0 ? [N[0], 0, N[2]] : N); });
        k.quad(m, at(-rw / 2, -.1, y0), at(rw / 2, -.1, y0), at(rw / 2, prof[0][0], y0), at(-rw / 2, prof[0][0], y0), [0, -1, 0]);
        if (foot && near) k.within({ x: o[0], z: o[1], r: Math.atan2(f.u[1], f.u[0]) }, () => k.block('stone', [0, y0 + .02, -.14], [rw + .06, .26, .36], { skip: 's-' }));
      }
      const c = [p, q, inner[(i + 1) % inner.length], inner[i]]; k.poly('brick', c.map(([x, z]) => [x, y1, z]), [0, -1, 0], [[0, 1, 2], [0, 2, 3]]); void g;
    });
    return inner;
  }
  /** Parapet walk: solid wall up to `sole`, then wide merlons up to `top`. */
  function battlement(out, t, floor, sole, top, pitch, gap) {
    const inner = offset(out, -t); k.walls('brick', [...inner].reverse(), floor, sole, null, { keep: true }); k.flat('brick', out, sole, true, [[...inner].reverse()]);
    const cum = [0]; each(out, (p, q) => cum.push(cum.at(-1) + Math.hypot(q[0] - p[0], q[1] - p[1])));
    const P = cum.at(-1), n = Math.round(P / pitch), on = (r, s) => { const i = Math.max(0, cum.findIndex((c) => c > s) - 1), f = (s - cum[i]) / (cum[i + 1] - cum[i]), a = r[i], b = r[(i + 1) % r.length]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
    for (let j = 0; j < n; j++) { const a = j * P / n + gap / 2, b = (j + 1) * P / n - gap / 2, mid = cum.map((c, i) => [c, i]).filter(([c]) => c > a + .1 && c < b - .1).map(([, i]) => i); k.prism('brick', [on(out, a), ...mid.map((i) => out[i % out.length]), on(out, b), on(inner, b), ...[...mid].reverse().map((i) => inner[i % out.length]), on(inner, a)], sole, top); }
  }

  const GATE = { x: 14.85, z: -7.15, r: -20.5 * Math.PI / 180 };

  // ---- Main body.
  const OUT = outward([...curve(NE), ...curve(SW), [-4.7, -2.5], [-1.4, -4.5]]), WALL = offset(OUT, -.8);
  const se = (s) => [-8.5 + s * .8125, 14 - s * .5829];
  const wins = [[...se(3.5), .8, 9.8, 11], [...se(6.2), .5, 11.6, 12.8], [...se(11), .85, 9.8, 11.2], [...se(16), .8, 9.9, 11.1], [...se(8), .6, 7, 7.9], [...se(13), 1, 6, 7.5], [...se(4.6), .9, 5, 6.4], [...se(18), .7, 6.5, 7.6], [...se(10), .6, 3, 4], [...se(20), .7, 3.2, 4.4],
    [-16.3, 5, .7, 11.8, 12.8], [-16.3, 5, .7, 8.8, 10], [-15.6, 8.8, .8, 4.8, 6.2], [-12.6, 12.8, .7, 8.4, 9.6], [-14.4, -.4, .7, 11.4, 12.5], [-11.6, -.2, .7, 8, 9.2], [-14.6, -.4, .7, 5, 6.2],
    [-.8, -8.6, .8, 11.4, 12.6], [-1, -7, .8, 8.6, 9.8], [-.9, -7.8, .9, 5.4, 6.8], [3.2, -10.6, .7, 10.4, 11.6], [3, -10.6, .7, 6, 7.2], [7.4, -9.4, .7, 11.6, 12.7]];
  const list = WALL.map(() => []), gateEdge = WALL.findIndex((p, i) => { const q = WALL[(i + 1) % WALL.length]; return Math.hypot((p[0] + q[0]) / 2 + 3.4, (p[1] + q[1]) / 2 + 2.6) < 1.2; });
  // Windows where the Notre-Dame gate meets the tower are left out.
  const inGate = (x, z) => { const c = Math.cos(GATE.r), s = Math.sin(GATE.r), dx = x - GATE.x, dz = z - GATE.z; return c * dx + s * dz > -9.5 && Math.abs(c * dz - s * dx) < 5.8; };
  for (const [x, z, w, y0, y1] of wins) { let best = [9]; each(WALL, (p, q, i) => { const f = frame(p, q), s = Math.min(f.L - w / 2 - .06, Math.max(w / 2 + .06, (x - p[0]) * f.u[0] + (z - p[1]) * f.u[1])), a = f.at(s, 0, 0), d = Math.hypot(a[0] - x, a[2] - z); if (f.L > w + .15 && d < best[0] && !list[i].some((o) => y0 < o.y1 + .3 && y1 > o.y0 - .3)) best = [d, i, s, inGate(a[0], a[2])]; }); if (best.length > 1 && !(y0 < 14 && best[3])) list[best[1]].push({ u: best[2], w, y0, y1, depth: .45, side: 'stone' }); }
  // The first gate, walled up, in the recess between the towers, with its tall windows in a stone field.
  const gl = Math.hypot(WALL[(gateEdge + 1) % WALL.length][0] - WALL[gateEdge][0], WALL[(gateEdge + 1) % WALL.length][1] - WALL[gateEdge][1]);
  const old = [{ u: gl / 2, w: Math.min(2.4, gl - .5), y0: FOOT, y1: 2.6, arch: true, depth: .8, side: 'stone' }, ...[[4.4, 6.6], [8, 9.8], [11.2, 12.8]].map(([y0, y1]) => ({ u: gl / 2, w: 1.3, y0, y1, depth: .5, side: 'stone' }))]; list[gateEdge] = old;
  // White quoins on the two sharp corners of the south front: panels cut into the wall.
  const quoin = (x, z) => each(WALL, (p, q, i) => { const f = frame(p, q); for (const [c, u] of [[p, 0], [q, f.L]]) if (Math.hypot(c[0] - x, c[1] - z) < 1.1 && f.L > 1.1) for (let y = .2, j = i; y < 12; y += 1.7, j++) { const w = j % 2 ? .45 : .8; if (!list[i].some((o) => y < o.y1 + .1 && y + 1.55 > o.y0 - .1 && Math.abs(o.u - (u ? f.L - .1 - w / 2 : .1 + w / 2)) < (o.w + w) / 2 + .35)) list[i].push({ u: u ? f.L - .1 - w / 2 : .1 + w / 2, w, y0: y, y1: y + 1.55, depth: .05, glass: 'stone' }); } });
  quoin(-8.5, 13.1); quoin(9.8, -.1);
  each(WALL, (p, q, i) => { k.wall('brick', p, q, FOOT, 16.3, list[i]); k.surround('stone', p, q, list[i].filter((o) => o.glass !== 'stone' && o.y0 > 0 && (near || o.w >= .8)), near ? .17 : .25, near ? .2 : .55, { jambs: true }); });
  if (near) k.archivolt('stone', WALL[gateEdge], WALL[(gateEdge + 1) % WALL.length], gl / 2, 2.6 - old[0].w / 2, old[0].w / 2, .5, .22);
  gallery(OUT, .8, 13.7, 16.3, 18, .8);
  battlement(OUT, .55, 17.4, 18, 19.3, 2.9, .75); k.flat('roof', offset(OUT, -.55), 17.4);

  // ---- Six-sided turret with its small dome, and the stair hut beside it.
  const hex = outward([[-6, 4.6], [-8.1, 6], [-8.1, 9], [-5.2, 9.7], [-3, 8.2], [-3, 5.6]]), hout = offset(hex, .42), wide = offset(hex, -.1);
  k.walls('brick', wide, 17.4, 25.1, (i, len) => [{ u: len / 2, w: .5, y0: 21.4, y1: 22.4, depth: .3, side: 'stone' }]);
  gallery(hout, .52, 23.8, 25.1, 25.75, .62, { w: .24 }); k.band('brick', offset(hout, -.1), 25.75, 25.95, .22, { under: true, lid: true });
  k.lathe('brick', -5.5, 7.1, [[1.85, 25.95], [1.85, 27], [1.95, 27.05], [1.95, 27.2], [1.8, 27.2]], near ? 20 : 10, { crisp: true }); k.dome('lead', -5.5, 7.1, 1.8, 27.2, 1.6, near ? 20 : 10, near ? 6 : 3); k.lathe('brick', -5.5, 7.1, [[.55, 28.6], [.55, 29.3], [.68, 29.36], [.68, 29.5], [0, 29.8]], near ? 8 : 5, { crisp: true });
  k.block('brick', [-9.5, 18.5, 7.6], [2.1, 2.2, 2.3]); k.quad('tile', [-10.8, 19.55, 6.2], [-10.8, 19.55, 9], [-8.1, 20.5, 9], [-8.1, 20.5, 6.2], [-.35, 1, 0]); k.quad('tile', [-10.8, 19.4, 6.2], [-10.8, 19.4, 9], [-8.1, 20.35, 9], [-8.1, 20.35, 6.2], [.35, -1, 0]); k.quad('tile', [-10.8, 19.4, 6.2], [-10.8, 19.4, 9], [-10.8, 19.55, 9], [-10.8, 19.55, 6.2], [-1, 0, 0]); for (const [z, s] of [[6.2, -1], [9, 1]]) k.quad('tile', [-10.8, 19.4, z], [-10.8, 19.55, z], [-8.1, 20.5, z], [-8.1, 20.35, z], [0, 0, s]);
  for (const [z, s] of [[6.45, -1], [8.75, 1]]) k.poly('brick', [[-10.55, 19.55, z], [-8.45, 19.55, z], [-8.45, 20.25, z]], [0, 0, s]);

  // ---- Notre-Dame gate: vaulted passage, stone-corbelled parapet pierced by arched openings.
  k.within(GATE, () => {
    // Both long sides run on into the main tower.
    const X1 = 5.2, Z = 4.95, out = [[-8.2, -Z], [X1, -Z], [X1, Z], [-8.2, Z]], by = .6, wall = offset(out, -by), u = (x) => x - wall[0][0], v = (x) => X1 - by - x;
    const pass = { w: 2.9, y0: FOOT, y1: 4.5, arch: true, glass: null, side: 'brick', steps: near ? 12 : 6 }, dark = (at, x, w, y0, y1) => ({ u: at(x), w, y0, y1, depth: .5 }), slab = (at, x, w, y0, y1) => ({ u: at(x), w, y0, y1, depth: .05, glass: 'stone' });
    // Toothed stone blocks either side of the arch, standing out of the brick like the arch ring.
    const jagged = (s, o) => { for (let j = 0; j < 7; j++) { const w = s < 0 ? (j % 2 ? .65 : 1.1) : j % 2 ? .35 : .65; k.block('stone', [s * (2.16 + w / 2), .8 + j * 1.4, -o / 2], [w, 1.4, o], { skip: j % 2 ? 'stb' : 's' }); } };
    k.walls('brick', wall, FOOT, 11.6, (i) => (i === 0 ? [{ ...pass, u: u(0), depth: 2 * (Z - by) }, dark(u, -1.65, .45, 5.1, 9.9), dark(u, 1.65, .45, 5.1, 9.9), slab(u, 0, 2.6, 5.1, 9.9), dark(u, 3.9, .5, 7.4, 8.3)]
      : i === 2 ? [{ ...pass, u: v(0), depth: 0 }, slab(v, 0, 1.2, 5.75, 9.8), dark(v, -3.6, .75, 5.6, 6.9), dark(v, -3.6, .6, 9.3, 10.1), dark(v, -3.6, .7, 1.2, 2.2), dark(v, 3.3, .7, 7.2, 8.4)] : []), { skip: [3] });
    for (const r of [0, Math.PI]) k.within({ z: r ? Z - by : -(Z - by), r }, () => { const o = near ? .22 : .55; k.archivolt('stone', [-5, 0], [5, 0], 5, 4.5 - 1.45, 1.45, .7, o, { steps: near ? 10 : 6 }); if (!r) for (const s of [-1, 1]) jagged(s, o); if (r) for (const s of [-1, 1]) k.block('stone', [s * 1.8, (FOOT + 3.05) / 2, -o / 2], [.7, 3.05 - FOOT, o], { skip: 'sb' });
      if (r && !near) k.block('stone', [0, 7.4, -.3], [.6, 2, .6], { skip: 's' });
      if (r && near) { k.block('stone', [0, 6.15, -.3], [.8, .35, .6], { skip: 's' }); k.lathe('stone', 0, -.36, [[.3, 6.3], [.2, 7.3], [.27, 7.5], [.12, 7.75], [.15, 7.95], [0, 8.15]], 7); k.block('stone', [0, 8.7, -.28], [.95, .5, .56], { skip: 's-' }); k.spire('stone', rect(.8, .5, 0, -.28), 8.95, 9.7, [0, -.1]); }
      if (!r && near) k.block('stone', [0, 6.75, -.12], [2.3, 1.3, .24], { skip: 's-' }); });
    const holes = (n) => bays(n, 0, 1, {}).map((o) => o.u), high = (l, hs) => hs.map((t) => ({ u: l * t, w: .85, y0: 12.35, y1: 13.3, arch: .2, glass: null, depth: .5, steps: 2 }));
    const H = holes(4); gallery(out, by, 10, 11.4, 13.7, 1.1, { w: .36, foot: 0, stone: true, edges: [0, 1, 2], openings: (i, l) => high(l, H) });
    const inn = outward(offset(out, -.5)); k.walls('brick', [...inn].reverse(), 11.7, 13.7, (i, l) => { const L0 = l + 1; return high(l, H.map((t) => (t * L0 - .5) / l)).map((o) => ({ ...o, depth: 0 })); }, { keep: true }); k.flat('tile', out, 13.7, true, [[...inn].reverse()]); k.flat('roof', inn, 11.7);
  });
  // Corner turret of the gate.
  const c = circle(2.75, 6, 19.2, -8.7, .2); k.walls('brick', offset(c, -.55), FOOT, 16.6, (i, len) => (i % 2 ? [{ u: len / 2, w: .45, y0: 14.2, y1: 15, depth: .3 }] : []));
  gallery(outward(c), .55, 15.2, 16.6, 18.4, .85, { w: .3, foot: .22 }); battlement(outward(c), .45, 17.6, 18.4, 19.4, 2.75, .7); k.flat('roof', offset(outward(c), -.45), 17.6);
  return k.finish();
}

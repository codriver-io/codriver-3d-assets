import { masonry, rect, circle, offset } from './tour-de-constance-aigues-mortes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local metres of the town: +X east, +Z south, y = 0 at the lawns. Lines run clockwise with the outside on their left.
const GATES = [[-121.74, -171.36, 35.4, 13.5], [63.35, -38.05, 34.3, 14.6], [140.6, 184.56, 129.3, 14], [-96.77, 229.42, -146.3, 12.7], [-236.04, 138.14, -147.3, 13]];
const POSTERNS = [[199.3, 121.2, 130.2], [-43.3, 269.7, -147.5], [-149.3, 199.6, -147.6], [-297.3, 102.7, -146], [-325.4, -67, -62]];
const ROUNDS = [[-31.4, -108.6, 5.9, 18.8, 36], [152.2, 20.4, 5.9, 16.4, 36], [232.2, 80.3, 6.4, 15.8, 85], [30.9, 319.1, 6.7, 16.7, 170], [-385.7, 43, 5.6, 15, -105]];
const CURTAINS = [
  [[-200.4, -193.8], [-131.5, -181.4]], [[-109, -167.2], [-35.4, -113]], [[-27.3, -107.1], [52, -49.5]], [[76.6, -33], [147.6, 18.3]], [[155, 24.1], [227.4, 77.2]],
  [[233.2, 86.6], [201.6, 118.5]], [[197.1, 123.9], [151.3, 176.4]], [[134.7, 196.6], [35.3, 315.3]], [[26.2, 315.6], [-39.8, 271.9]], [[-46.8, 267.5], [-87.4, 240]], [[-108.7, 226.3], [-145.8, 201.8]], [[-152.8, 197.4], [-226.8, 149.6]], [[-248.8, 135.3], [-293.9, 105.1]], [[-300.7, 100.4], [-380.8, 47]], [[-383.4, 38.7], [-327.1, -63.8]],
  [[-323.7, -70.2], [-303.1, -108], [-259, -205.4]],
];
const MOAT = [[-259, -205.4], [-255.2, -198.9], [-247.6, -191.3], [-239.6, -186.7], [-232.1, -184.6], [-224.5, -184], [-216.7, -185], [-208.2, -188.4], [-200.4, -193.8]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { wood: 'iron', dark: 'iron' } }), { near } = k;
  const turn = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const along = (a, b, fn) => k.within({ x: a[0], z: a[1], r: turn(a, b) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const mitre = (line, by) => line.map((p, i) => { const a = line[i - 1] || p, b = line[i + 1] || p, r1 = a === p ? turn(p, b) : turn(a, p), r2 = b === p ? r1 : turn(p, b), m = (r1 + r2) / 2, d = by / Math.cos((r2 - r1) / 2); return [p[0] - Math.sin(m) * d, p[1] + Math.cos(m) * d]; });
  const slit = (u, y, w, h, z = -.12, mat = 'dark') => k.quad(mat, [u - w / 2, y, z], [u + w / 2, y, z], [u + w / 2, y + h, z], [u - w / 2, y + h, z], [0, 0, -1]);
  /** Merlons along an edge whose outside is -Z. */
  const teeth = (L, y0, y1, pitch, fill, t) => { const n = Math.max(1, Math.round(L / pitch)), w = L / n; for (let i = 0; i < n; i++) k.block('stone', [(i + .5) * w, (y0 + y1) / 2, t / 2 + .01], [w * fill, y1 - y0, t - .02]); };
  /** Curtain wall: battered parapet with narrow crenels, wall walk, and blind arches towards the town. */
  const curtain = (line, walk, sill, top, o = {}) => {
    const mid = mitre(line, .6), inn = mitre(line, 2.8);
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b, ma, mb, ia, ib] = [line[i], line[i + 1], mid[i], mid[i + 1], inn[i], inn[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      k.wall('stone', a, b, 0, sill); k.quad('trim', [a[0], sill, a[1]], [b[0], sill, b[1]], [mb[0], sill, mb[1]], [ma[0], sill, ma[1]], [0, 1, 0]);
      k.wall('stone', mb, ma, walk, sill); k.quad('trim', [ma[0], walk, ma[1]], [mb[0], walk, mb[1]], [ib[0], walk, ib[1]], [ia[0], walk, ia[1]], [0, 1, 0]);
      const list = []; if (!o.plain) { const n = Math.floor(L / (near ? 10 : 20)); for (let j = 0; j < n; j++) list.push({ u: (j + .5) * L / n, w: near ? 1.8 : 2.4, y0: .1, y1: 3.4, arch: true, depth: .6, side: 'stone', glass: 'shade', steps: near ? 4 : 2 }); }
      k.wall('stone', ib, ia, 0, walk, list);
      along(a, b, (len) => {
        teeth(len, sill, top, near ? 2.7 : 5.4, near ? .8 : .8, .6);
        if (!o.plain) { const n = Math.floor(len / (near ? 9 : 27)); for (let j = 0; j < n; j++) slit((j + .5) * len / n, 5.2, near ? .22 : .45, near ? 1.7 : 2); }
      });
    }
  };
  /** Platform with crenellated parapet closing a tower whose outline is walked clockwise. */
  const crown = (ring, walk, sill, top, t = .7, pitch = 2.6) => {
    const inner = offset(ring, -t); k.flat('trim', inner, walk); k.flat('trim', ring, sill, true, [inner]);
    ring.forEach((a, i) => { const j = (i + 1) % ring.length, b = ring[j]; k.wall('stone', inner[j], inner[i], walk, sill); if (near || Math.hypot(b[0] - a[0], b[1] - a[1]) > 1.5) along(a, b, (L) => teeth(L, sill, top, near ? pitch : pitch * 1.7, .72, t)); });
  };
  const arc = (cx, cz, r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const a = from + (to - from) * i / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });

  // Town walls, with the lower wall round the moat of the great tower.
  for (const c of CURTAINS) curtain(c, 9.2, 9.8, 10.7);
  curtain(MOAT, 6.5, 7.2, 8.2, { plain: true });

  // Round corner and wall towers with their raised stair head on the town side.
  for (const [x, z, r, p, back] of ROUNDS) {
    const ring = circle(r, near ? 16 : 10, x, z), th = back * Math.PI / 180 - 0; ring.forEach((a, i) => k.wall('stone', a, ring[(i + 1) % ring.length], 0, p + .8)); crown(ring, p, p + .8, p + 1.9);
    const b = (back + 90) * Math.PI / 180; k.within({ x: x + Math.cos(b) * (r - 2.4), z: z + Math.sin(b) * (r - 2.4), r: th }, () => { k.block('stone', [0, p + 1.7, 0], [3.4, 3.4, 3]); if (near) for (let i = -1; i <= 1; i += 2) k.block('stone', [i * 1.2, p + 3.7, -1.2], [.9, .7, .5]); });
    if (near) for (const a of [-2.4, -1.57, -.75]) { const q = a + th; k.within({ x: x + Math.cos(q) * r * .985, z: z + Math.sin(q) * r * .985, r: q + Math.PI / 2 }, () => { slit(0, 5, .24, 1.8, -.16); slit(0, 11.4, .6, .8, -.16); }); }
    if (near) k.within({ x: x + Math.cos(th - 1.18) * (r + .4), z: z + Math.sin(th - 1.18) * (r + .4), r: th - 1.18 + Math.PI / 2 }, () => k.block('stone', [0, 12.6, 0], [1.4, 2.6, 1.3], { skip: '' }));
  }

  // The five great gates: two round-fronted towers, open archway, turrets behind.
  for (const [x, z, deg, hw] of GATES) k.within({ x, z, r: deg * Math.PI / 180 }, () => {
    const R = (hw - 3.3) / 2, c = hw - R, n = near ? 8 : 5, ring = [[-hw, 0], ...arc(-c, -5, R, Math.PI, 2 * Math.PI, n), ...arc(c, -5, R, Math.PI, 2 * Math.PI, n), [hw, 0]], P = 17.4, S = 18.3, door = { w: 3.4, y0: 0, y1: 5.8, arch: true, pointed: true, side: 'shade', glass: null, steps: near ? 5 : 3, keepDepth: true };
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), gate = i === n + 1, rear = i === ring.length - 1; k.wall('stone', a, b, 0, S, gate ? [{ ...door, u: L / 2, depth: 4.98 }] : rear ? [{ ...door, u: L / 2, depth: .02 }] : []); });
    crown(ring, P, S, 19.4);
    for (const s of [-1, 1]) { k.block('stone', [s * (hw - 2.2), 19.2, -2.6], [4, 3.8, 4.4]); if (near) for (const u of [-1.4, 1.4]) k.block('stone', [s * (hw - 2.2) + u, 21.4, -4.5], [1.1, .7, .6]); for (const y of [4.4, 11.6]) k.within({ x: s * c, z: -5 - R * .985 }, () => slit(0, y, y > 9 ? near ? .8 : 1.1 : near ? .24 : .5, y > 9 ? near ? 1 : 1.4 : 2, near ? -.16 : -.25)); }
    k.block('stone', [0, 17.2, -5.5], [2.2, 3.4, 1], { skip: '' }); slit(0, 10.6, near ? .7 : 1, near ? .9 : 1.3, -5.14); if (near) { for (let i = -2; i <= 2; i++) k.block('iron', [i * .6, 4.5, -4.2], [.12, 2.6, .12], { skip: '' }); for (const y of [3.5, 4.4]) k.block('iron', [0, y, -4.2], [3, .12, .12], { skip: '' }); }
  });

  // Posterns: a square tower with a tall recess and a projecting turret above it.
  for (const [x, z, deg] of POSTERNS) k.within({ x, z, r: deg * Math.PI / 180 }, () => {
    const door = { u: 4.1, w: 2.6, y0: 0, y1: 5.6, arch: true, pointed: true, side: 'shade', glass: null, steps: near ? 5 : 3, keepDepth: true }, up = [[-4.1, -.2], [4.1, -.2], [4.1, 4.3], [-4.1, 4.3]];
    k.wall('stone', [-4.1, -1.4], [4.1, -1.4], 0, 10.4, [{ ...door, depth: 5.68 }]); k.wall('stone', [4.1, 4.3], [-4.1, 4.3], 0, 10.4, [{ ...door, depth: .02 }]); k.wall('stone', [4.1, -1.4], [4.1, 4.3], 0, 10.4); k.wall('stone', [-4.1, 4.3], [-4.1, -1.4], 0, 10.4); k.flat('trim', rect(8.2, 5.7, 0, 1.45), 10.4);
    up.forEach((a, i) => k.wall('stone', a, up[(i + 1) % 4], 10.4, 15.4)); crown(up, 14.6, 15.4, 16.5, .6, 2.2);
    const bay = [[-2.3, -.2], [-1.4, -1.7], [1.4, -1.7], [2.3, -.2], [2.3, 1.6], [-2.3, 1.6]]; k.prism('stone', bay, 9.4, 17.9, { cap: 'trim', bottom: true }); if (near) { k.within({ z: -1.7 }, () => { slit(0, 12, .5, .8); slit(0, 15.2, .2, 1.3); }); for (const s of [-1, 1]) slit(s * 3, 12.4, .5, .7, -.34); } else slit(0, 12.6, .8, 2.4, -1.85);
  });

  // Tour de Constance: one drum with a sloping parapet, its watch turret and the bridge over the moat.
  const [TX, TZ] = [-225.5, -220.5], seg = near ? 36 : 18;
  k.lathe('pale', TX, TZ, [[12.3, 0], [11.7, 2.6], [11.6, 26.4], [11.1, 27.4]], seg, { crisp: true });
  // Sloping parapet with four wide gaps, as the worn rim shows them.
  for (let i = 0; i < 18; i++) { const w = Math.PI / 9, f = i * w, gap = [2, 6, 11, 15].includes(i); k.lathe('pale', TX, TZ, gap ? [[11.1, 27.4], [9.5, 27.4], [9.5, 27.1]] : [[11.1, 27.4], [10.3, 28.5], [9.6, 28.5], [9.5, 27.1]], seg / 18, { crisp: true, from: f, sweep: w }); if (gap) for (const [t, s] of [[f, 1], [f + w, -1]]) k.poly('pale', [[11.1, 27.4], [10.3, 28.5], [9.6, 28.5], [9.52, 27.4]].map(([r, y]) => [TX + r * Math.cos(t), y, TZ + r * Math.sin(t)]), [-Math.sin(t) * s, 0, Math.cos(t) * s]); } k.flat('trim', circle(9.5, seg, TX, TZ), 27.1);
  if (near) for (const [a, y, w, h] of [[-2.7, 14, .9, 1.1], [-1.9, 17, .24, 2.2], [-1.1, 14, .9, 1.1], [-.4, 8, .24, 2.4], [.5, 17, .24, 2.2], [1.1, 9, .24, 2.4], [2.6, 17, .24, 2.2], [3.3, 8, .24, 2.4]]) k.within({ x: TX + Math.cos(a) * 11.55, z: TZ + Math.sin(a) * 11.55, r: a + Math.PI / 2 }, () => slit(0, y, w, h, -.22));
  else for (const a of [-2.7, -1.1, .5]) k.within({ x: TX + Math.cos(a) * 11.45, z: TZ + Math.sin(a) * 11.45, r: a + Math.PI / 2 }, () => slit(0, 14, 1, 1.3, -.4));
  const lx = TX - 8, lz = TZ + 4.4, s2 = near ? 14 : 8;
  k.lathe('pale', lx, lz, [[2.3, 26.8], [2.15, 33.2], [2.15, 33.6], [2.75, 34.2], [2.75, 35.1], [2.3, 35.1], [2.3, 35.6], [0, 35.6]], s2, { crisp: true });
  if (near) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; k.block('iron', [lx + Math.cos(a) * 1.5, 37.2, lz + Math.sin(a) * 1.5], [.14, 3.2, .14], { skip: 'tb' }); } for (const y of [36.4, 37.6]) k.lathe('iron', lx, lz, [[1.42, y], [1.6, y], [1.6, y + .14], [1.42, y + .14], [1.42, y]], 8, { crisp: true }); k.lathe('pale', lx, lz, [[.5, 35.6], [.5, 38.8]], 8, {}); }
  else k.lathe('iron', lx, lz, [[1.1, 35.6], [1.1, 38.8]], 6, {});
  k.lathe('cap', lx, lz, [[0, 38.7], [1.9, 38.7], [1.75, 39.3], [.9, 40.4], [.35, 42.4], [.12, 43.6], [0, 43.6]], near ? 10 : 6, { crisp: true });
  k.block('iron', [lx, 44.2, lz], [.12, 1.4, .12]); if (near) { k.block('iron', [lx + .35, 44.5, lz], [.9, .3, .1], { skip: '' }); }
  k.within({ x: -231, z: -186.4, r: -1.42 }, () => {
    const L = 24, list = [6, 12, 18].map((u) => ({ u, w: 3.6, y0: 0, y1: 2.5, arch: 1.1, depth: 1.2, side: 'stone', glass: 'shade', steps: near ? 5 : 3 }));
    for (const q of [0, 1]) k.within(q ? { x: L, z: 3.6, r: Math.PI } : {}, () => k.wall('stone', [0, 0], [L, 0], 0, 4.2, list)); for (const [z0, z1] of [[0, .5], [3.1, 3.6]]) k.flat('trim', rect(L, z1 - z0, L / 2, (z0 + z1) / 2), 4.2); k.flat('trim', rect(L, 2.6, L / 2, 1.8), 3.2); k.wall('stone', [L, .5], [0, .5], 3.2, 4.2); k.wall('stone', [0, 3.1], [L, 3.1], 3.2, 4.2);
  });
  return k.finish();
}

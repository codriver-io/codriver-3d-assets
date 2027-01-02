import { masonry, rect } from './gare-windsor-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u along the rue Peel façade from the La Gauchetière corner (X), v inwards
// to the south-west (Z), about ORIGIN_UV. All façades stand on one flat y = 0.
export const ORIGIN_UV = { x: -29.7, z: -62.4, r: 34.14 * Math.PI / 180 };
const EAVE = 22, RIDGE = 29;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', base: 'stone', door: 'glass', deck: 'slate' } }), { near } = k;

  /** Run fn in the frame of a façade from a to c (outside on the left of the walk, -Z inside fn). */
  const face = (a, c, fn) => { const dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); k.within({ x: a[0], z: a[1], r: Math.atan2(dz, dx) }, () => fn(L)); };
  const W = (mat, L, y0, y1, o = []) => k.wall(mat, [0, 0], [L, 0], y0, y1, o, { depth: .55 });
  /** Proud horizontal strip across a façade. */
  const strip = (mat, L, y0, y1, by) => k.block(mat, [L / 2, (y0 + y1) / 2, -by / 2], [L, y1 - y0, by], { skip: 's' });
  /** A separate flat pane proud of the face; `arch` adds a half-round head. */
  const pane = (u, w, y0, y1, arch = false, by = near ? .12 : .3, mat = 'glass') => {
    if (!arch) { k.poly(mat, [[u - w / 2, y0, -by], [u + w / 2, y0, -by], [u + w / 2, y1, -by], [u - w / 2, y1, -by]], [0, 0, -1]); return; }
    const r = w / 2, s = y1 - r, n = near ? 6 : 3, pts = [[u - r, y0, -by], [u + r, y0, -by]];
    for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI; pts.push([u + Math.cos(t) * r, s + Math.sin(t) * r, -by]); }
    k.poly(mat, pts, [0, 0, -1]);
  };

  /**
   * The station's one elevation, bay by bay: rusticated base with doors, three storeys under a
   * giant arch, a small arcade, a copper string course, attic windows and a cornice.
   */
  function facade(L, n, { base = true, doors = 4, door0 = 1, wide = false, plain = false } = {}) {
    const bw = L / n, us = Array.from({ length: n }, (_, i) => (i + .5) * bw), gw = Math.min(bw * .62, 4.4), aw = wide ? Math.min(1.35, bw / 4) : Math.min(1.15, bw / 3);
    const ground = [], mid = [], up = [];
    us.forEach((u, i) => {
      const door = base && doors && (i % doors === door0);
      if (door) ground.push({ u, w: Math.min(2.8, bw * .6), y0: 0, y1: 4.3, arch: true, glass: 'door', depth: .7, steps: 6 });
      else for (const s of [-1, 1]) ground.push({ u: u + s * bw * .18, w: bw * .22, y0: 1.2, y1: 2.9 }, { u: u + s * bw * .18, w: bw * .22, y0: 3.6, y1: 4.8 });
      mid.push({ u, w: gw, y0: 6.2, y1: 8.5, mull: 1 }, { u, w: gw, y0: 9.2, y1: 11.3, mull: 1 }, { u, w: gw, y0: 11.9, y1: 14.7, arch: true, mull: 1, steps: 8 });
      const small = wide ? 3 : 2;
      for (let j = 0; j < small; j++) up.push({ u: u + (j - (small - 1) / 2) * (bw * .86 / small), w: aw, y0: 15.7, y1: 18.2, arch: true, depth: .45, steps: 4 });
      for (const s of [-1, 1]) up.push({ u: u + s * bw * .2, w: bw * .24, y0: 19.2, y1: 21, depth: .35 });
    });
    if (near && !plain) {
      W('base', L, 0, 5.4, ground);
      W('stone', L, 5.4, EAVE, [...mid, ...up]);
      us.forEach((u) => k.archivolt('trim', [0, 0], [L, 0], u, 14.7 - gw / 2, gw / 2, .42, .28, { steps: 8 }));
      for (let i = 0; i <= n; i++) { const u = Math.max(.3, Math.min(L - .3, i * bw)); k.block('trim', [u, 10.2, -.2], [.55, 9.6, .4], { skip: 's' }); k.block('trim', [u, 17, -.14], [.3, 2.8, .28], { skip: 's' }); }
      for (const o of ground) if (o.arch) k.archivolt('trim', [0, 0], [L, 0], o.u, o.y1 - o.w / 2, o.w / 2, .45, .22, { steps: 6 });
    } else {
      W('base', L, 0, 5.4); W('stone', L, 5.4, EAVE);
      us.forEach((u, i) => {
        if (base && doors && i % doors === door0) pane(u, Math.min(2.8, bw * .6), 0, 4.3, true, undefined, 'door'); else { pane(u, bw * .5, 1.2, 2.9); pane(u, bw * .5, 3.6, 4.8); }
        pane(u, gw, 6.2, 11.3); pane(u, gw, 11.9, 14.7, true);
        pane(u, bw * .66, 15.7, 18.2); pane(u, bw * .58, 19.2, 21);
      });
    }
    strip('trim', L, 5.4, 5.9, .3); strip('trim', L, 14.95, 15.35, .25); strip('copper', L, 18.45, 18.85, .34); strip('trim', L, 21.35, 22, .55);
  }

  /** Wall gable standing on the eaves with its own small slate roof running back into the main one. */
  function gable(u, w, { y0 = EAVE, spring = 24.8, peak = 28.6, back = 8, rows = 1 } = {}) {
    const h = w / 2, z = -.18;
    k.poly('stone', [[u - h, y0, z], [u + h, y0, z], [u + h, spring, z], [u, peak, z], [u - h, spring, z]], [0, 0, -1]);
    for (const s of [-1, 1]) {
      k.quad('stone', [u + s * h, y0, z], [u + s * h, y0, back], [u + s * h, spring, back], [u + s * h, spring, z], [s, 0, 0]);
      k.quad('slate', [u + s * h, spring, z], [u + s * h, spring, back], [u, peak, back], [u, peak, z], [s, 1, 0]);
      k.beam('copper', [u + s * (h + .15), spring - .05, z - .12], [u, peak + .15, z - .12], .28, .42);
    }
    const n = w > 7 ? 3 : 2;
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) pane(u + (i - (n - 1) / 2) * (w * .66 / n), w * .46 / n, y0 + .7 + j * 2.3, y0 + 2.3 + j * 2.3, rows === 1 && near, near ? .3 : .45);
    k.poly('slate', [[u - h, y0, back], [u + h, y0, back], [u + h, spring, back], [u, peak, back], [u - h, spring, back]], [0, 0, 1]);
    if (near) k.block('copper', [u, peak + .55, z], [.34, 1, .34], { skip: '' });
  }

  /** Round stair turret corbelled out of a corner, with a green conical cap. */
  function turret(u, v, r = 1.7, y0 = 15, y1 = 25.6, tip = 30.4) {
    const s = near ? 8 : 6;
    k.lathe('stone', u, v, [[.2, y0 - 2], [r, y0], [r, y1]], s, { facet: true, crisp: true, from: Math.PI / 8 });
    k.lathe('trim', u, v, [[r, y1 - .5], [r + .28, y1 - .2], [r + .28, y1]], s, { facet: true, crisp: true, from: Math.PI / 8 });
    k.lathe('copper', u, v, [[r + .3, y1], [0, tip]], s, { facet: true, crisp: true, from: Math.PI / 8 });
    for (let i = 0; i < 4; i++) k.within({ x: u, z: v, r: i * Math.PI / 2 }, () => k.block('glass', [0, y1 - 2.2, -r - .02], [r * .34, 1.7, near ? .16 : .34], { skip: 'sbt' }));
  }

  k.within(ORIGIN_UV, () => {
    // ---- rue Peel: the long range, the corner to the tower, and the last bays beyond it.
    face([0, 0], [104, 0], (L) => {
      facade(L, 22, { doors: 4 });
      for (const u of [8.5, 20, 29, 54, 63.5, 73, 82.5, 92, 100]) gable(u, 5.6);
    });
    face([127, 0], [145, 0], (L) => { facade(L, 4, { doors: 4, door0: 2 }); gable(9, 6.4); });
    face([145, 0], [150, 7], (L) => facade(L, 1, { doors: 1, door0: 0, wide: true }));
    // ---- rue Saint-Antoine end, and the back of its wing.
    face([150, 7], [143.4, 53], (L) => { facade(L, 10, { doors: 3 }); for (const u of [7, 23, 39.5]) gable(u, 6); });
    face([143.4, 53], [126, 51], (L) => facade(L, 4, { base: false, doors: 0, plain: true }));
    face([126, 51], [126, 23.5], (L) => { W('stone', L, 8, EAVE); for (let i = 0; i < 6; i++) for (const y of [10, 14, 18]) pane((i + .5) * L / 6, L / 12, y, y + 2.2); });

    // ---- La Gauchetière front: two corner pavilions and the set-back range with its porte-cochère.
    const pavilion = (L) => {
      facade(L, 3, { doors: 3, door0: 1, wide: true });
      gable(L / 2, 9.6, { spring: 27, peak: 31.4, rows: 2, back: 9 });
    };
    face([-.1, 21.8], [0, 0], pavilion);
    face([-8.6, 96.7], [-5.6, 75], pavilion);
    face([3.6, 21.9], [-.1, 21.8], (L) => facade(L, 1, { doors: 0, plain: true }));
    face([-5.6, 75], [-1.7, 75], (L) => facade(L, 1, { doors: 0, plain: true }));
    face([-1.7, 75], [3.6, 21.9], (L) => {
      facade(L, 12, { doors: 2, door0: 0 });
      for (const u of [6, 16.5, 27, 37.5, 47.5]) gable(u, 5.4);
    });
    // South-west end of the La Gauchetière wing, and its back towards the platforms.
    face([18.4, 99.6], [-8.6, 96.7], (L) => { facade(L, 6, { doors: 3 }); gable(L / 2, 7.4, { spring: 25.6, peak: 30, rows: 1 }); });
    face([18.1, 50.9], [18.4, 99.6], (L) => { W('base', L, 0, 5.4); W('stone', L, 5.4, EAVE); for (let i = 0; i < 11; i++) { const u = (i + .5) * L / 11; pane(u, 2, 1.6, 3.8); pane(u, 2.4, 7, 10); pane(u, 2.4, 11.2, 14.2, true); pane(u, 2.4, 16, 18.2); pane(u, 2, 19.2, 21); } strip('trim', L, 21.35, 22, .4); });

    porteCochere();
    concourse();
    towerWing();
    squareTower();

    // ---- Roofs. Peel range, Saint-Antoine wing, the two pavilions and the La Gauchetière range.
    k.roof('slate', 104, 22.5, EAVE, RIDGE - EAVE, { x: 52, z: 11.25, hip: 9, gable: 'stone' });
    k.within({ x: 0, z: 0 }, () => {
      k.within({ x: 137, z: 26.5, r: Math.PI / 2 }, () => k.roof('slate', 53, 21.6, EAVE, 7.4, { hip: 9 }));
      k.flat('deck', [[126, 0], [145, 0], [150, 7], [143.4, 53], [126, 51]], EAVE);
    });
    k.within({ x: 8.6, z: 11, r: Math.PI / 2 }, () => k.roof('slate', 22.6, 17.6, EAVE, 9.6, { hip: 8 }));
    k.flat('deck', [[-.1, 0], [18, 0], [18, 22], [-.1, 22]], EAVE);
    // Set-back range: its eaves follow the slightly skewed front.
    const A = [3.6, EAVE, 21.9], B = [-1.7, EAVE, 75], C = [18.2, EAVE, 75], D = [18.1, EAVE, 21.9], R0 = [11.6, RIDGE, 20], R1 = [8.6, RIDGE, 77];
    k.quad('slate', A, B, R1, R0, [-1, 1, 0]); k.quad('slate', D, C, R1, R0, [1, 1, 0]);
    k.poly('slate', [B, C, R1], [0, 1, 1]); k.poly('slate', [A, D, R0], [0, 1, -1]);
    // South-west pavilion: a steep hipped roof of its own.
    const E = [-5.6, EAVE, 74.6], F = [-8.6, EAVE, 96.7], G = [18.4, EAVE, 99.6], H = [18.2, EAVE, 74.6], P = [4, 31.4, 84], Q = [5, 31.4, 89];
    k.quad('slate', E, F, Q, P, [-1, .7, 0]); k.quad('slate', H, G, Q, P, [1, .7, 0]); k.poly('slate', [F, G, Q], [0, .7, 1]); k.poly('slate', [E, H, P], [0, .7, -1]);
    // Chimneys on the ridges.
    for (const [u, v] of [[24, 11], [69, 11], [87, 11], [9, 47], [9.6, 64]]) k.block('stone', [u, RIDGE + .6, v], [2.2, 3.4, 1.2], { cap: 'deck' });

    for (const [u, v] of [[.3, .3], [.2, 21.8], [-5.4, 75.4], [-8.2, 96.4], [18, 99.2], [144.8, .4], [149.6, 7], [143.2, 52.6]]) turret(u, v);
    turret(127.6, .2, 1.4);
  });

  /** Four stone arches carrying a balustraded terrace, three of them under gables. */
  function porteCochere() {
    face([-6.6, 73], [-2.6, 23], (L) => {
      const bw = L / 4, T = .9, D = 5.6, top = 6.7;
      const arches = [0, 1, 2, 3].map((i) => ({ u: (i + .5) * bw, w: bw - 2.6, y0: 0, y1: 5.4, arch: 3.2, glass: null, depth: T, steps: near ? 10 : 5, keepDepth: true }));
      k.wall('stone', [0, 0], [L, 0], 0, top, arches);
      k.wall('stone', [L, T], [0, T], 0, top, arches.map((o) => ({ ...o, u: L - o.u, depth: 0 })));
      if (near) for (const o of arches) k.archivolt('trim', [0, 0], [L, 0], o.u, o.y1 - 3.2, o.w / 2, .7, .22, { rise: 3.2, steps: 10 });
      // Side arches closing the ends back to the station wall.
      for (const [a, c] of [[[0, D], [0, T]], [[L, T], [L, D]]]) { const hole = { u: (D - T) / 2, w: D - T - 1.4, y0: 0, y1: 4.6, arch: true, glass: null, depth: .5, steps: near ? 8 : 4 }; k.wall('stone', a, c, 0, top, [hole]); k.wall('stone', c, a, 0, top, [{ ...hole, depth: 0 }]); }
      // Terrace slab: top, soffit and front lip.
      const roof = [[-.3, -.3], [L + .3, -.3], [L + .3, D + .2], [-.3, D + .2]];
      k.prism('trim', roof, top, top + .45, { cap: 'deck', bottom: true });
      // Balustrade.
      const rail = (u0, u1) => { k.block('trim', [(u0 + u1) / 2, top + 1.45, -.1], [u1 - u0, .22, .34], { skip: '' }); const n = near ? Math.max(1, Math.round((u1 - u0) / .9)) : Math.max(1, Math.round((u1 - u0) / 3)); for (let i = 0; i <= n; i++) k.block('trim', [u0 + (u1 - u0) * i / n, top + .9, -.1], [.26, .9, .26], { skip: 'bt' }); };
      rail(0, bw - .2);
      for (let i = 1; i < 4; i++) {
        const u = (i + .5) * bw, h = bw / 2 - .25, peak = 11;
        k.poly('stone', [[u - h, top + .45, -.34], [u + h, top + .45, -.34], [u, peak, -.34]], [0, 0, -1]);
        k.poly('stone', [[u - h, top + .45, .4], [u + h, top + .45, .4], [u, peak, .4]], [0, 0, 1]);
        for (const s of [-1, 1]) k.beam('copper', [u + s * (h + .25), top + .45, -.1], [u, peak + .15, -.1], .9, .3, { caps: true });
        k.poly('trim', [[u - 1.2, top + 1, -.5], [u + 1.2, top + 1, -.5], [u + .9, top + 2.3, -.5], [u - .9, top + 2.3, -.5]], [0, 0, -1]);
      }
    });
  }

  /** The concourse (salle des pas perdus): low walls, flat margins and the long glazed roof. */
  function concourse() {
    face([126, 51], [18.1, 50.9], (L) => {
      W('stone', L, 0, 8);
      const n = near ? 24 : 12;
      for (let i = 0; i < n; i++) { const u = (i + .5) * L / n; pane(u, L / n * .5, 1.6, 6.2, true); }
      strip('trim', L, 7.4, 8.2, .35);
    });
    k.flat('deck', [[18, 22.5], [126, 22.5], [126, 51], [18.1, 50.9]], 8);
    // Rear of the La Gauchetière range and of the Peel range above the concourse roof.
    face([18, 22.5], [18.1, 50.9], (L) => { W('stone', L, 8, EAVE); for (let i = 0; i < 6; i++) { const u = (i + .5) * L / 6; pane(u, 2, 10, 12.6); pane(u, 2, 14, 17, true); pane(u, 2, 18.6, 20.6); } strip('trim', L, 21.35, 22, .4); });
    face([104, 22.5], [18, 22.5], (L) => { W('stone', L, 8, EAVE); const n = near ? 22 : 11; for (let i = 0; i < n; i++) { const u = (i + .5) * L / n; pane(u, L / n * .4, 10, 12.6); pane(u, L / n * .4, 14, 17, true); pane(u, L / n * .4, 18.6, 20.6); } strip('trim', L, 21.35, 22, .4); });
    const u0 = 24, u1 = 101, v0 = 27, v1 = 46, vm = (v0 + v1) / 2, e = 9.2, top = 13.2;
    for (const [a, c] of [[[u0, v0], [u1, v0]], [[u1, v1], [u0, v1]]]) face(a, c, (L) => { W('trim', L, 8, e); if (near) for (let i = 0; i < 26; i++) pane((i + .5) * L / 26, L / 26 * .7, 8.3, 9); });
    for (const [u, s] of [[u0, -1], [u1, 1]]) k.poly('skylight', [[u, 8, v0], [u, 8, v1], [u, e, v1], [u, top, vm], [u, e, v0]], [s, 0, 0]);
    k.quad('skylight', [u0, e, v0], [u1, e, v0], [u1, top, vm], [u0, top, vm], [0, 1, -.4]);
    k.quad('skylight', [u0, e, v1], [u1, e, v1], [u1, top, vm], [u0, top, vm], [0, 1, .4]);
    const ribs = near ? 16 : 8;
    for (let i = 0; i <= ribs; i++) { const u = u0 + .15 + (u1 - u0 - .3) * i / ribs; for (const v of [v0, v1]) k.beam('trim', [u, e + .12, v], [u, top + .12, vm], near ? .28 : .5, .22); }
    k.beam('trim', [u0, top + .2, vm], [u1, top + .2, vm], .5, .35, { caps: true });
  }

  /** The tower wing of the last enlargement: fifteen storeys, turrets and two steep copper pavilion roofs. */
  function towerWing() {
    const u0 = 104, u1 = 127, v0 = -.35, v1 = 23.5, E = 52;
    const faces = [[[u0, v0], [u1, v0], 0, true], [[u1, v0], [u1, v1], EAVE, false], [[u1, v1], [u0, v1], 8, false], [[u0, v1], [u0, v0], EAVE, false]];
    faces.forEach(([a, c, from, front], fi) => face(a, c, (L) => {
      if (front) facade(L, 5, { doors: 5, door0: 2 });
      const lo = front ? EAVE : from, n = 5, bw = L / n, open = [];
      const main = fi === 0 || fi === 2;
      for (let i = 0; i < n; i++) {
        const u = (i + .5) * bw, mid = i === 2;
        for (const y of [10, 14, 18]) if (y > from + .3 && !front) open.push({ u, w: bw * .42, y0: y, y1: y + 2.3 });
        for (const y of [23.4, 27.2, 31, 34.8]) if (y > from) open.push({ u, w: bw * .42, y0: y, y1: y + 2.4, mull: main ? 1 : 0 });
        if (mid && main) continue;
        open.push({ u, w: bw * .46, y0: 39.6, y1: 42, mull: 1 }, { u, w: bw * .46, y0: 43.4, y1: 47, arch: true, mull: 1, steps: 6 });
      }
      if (main) open.push({ u: L / 2, w: bw * .86, y0: 39.6, y1: 48, arch: true, mull: 2, bar: .1, side: 'copper', steps: 10 });
      for (let i = 0; i < n * 2; i++) open.push({ u: (i + .5) * L / (n * 2), w: L / (n * 2) * .42, y0: 49.2, y1: 50.9, depth: .3 });
      if (near) {
        W('stone', L, lo, E, open);
        if (main) { k.archivolt('trim', [0, 0], [L, 0], L / 2, 48 - bw * .43, bw * .43, .5, .3); for (const y of [42.3, 45]) k.block('copper', [L / 2, y, .12], [bw * .86, .5, .3], { skip: 's' }); }
      } else {
        W('stone', L, lo, E);
        for (let i = 0; i < n; i++) { const u = (i + .5) * bw, mid = i === 2 && main; if (from < 20) pane(u, bw * .5, Math.max(from + 1, 10), 20.4); pane(u, bw * .46, 23.4, 29.6); pane(u, bw * .46, 31, 37.2); if (!mid) { pane(u, bw * .48, 39.6, 42); pane(u, bw * .48, 43.4, 47, true); } pane(u, bw * .5, 49.2, 50.9); }
        if (main) pane(L / 2, bw * .86, 39.6, 48, true);
      }
      for (let i = 1; i < n; i++) k.block('trim', [i * bw, (30 + 47.4) / 2, -.18], [.55, 17.4, .36], { skip: 's' });
      strip('trim', L, 38.4, 39.2, .5); strip('trim', L, 48.2, 48.8, .4); strip('trim', L, E - .7, E + .2, .8);
      if (front) strip('trim', L, 22, 22.5, .4);
    }));
    k.flat('deck', rect(u1 - u0, v1 - v0, (u0 + u1) / 2, (v0 + v1) / 2), E);
    // Corner turrets, and a smaller pair on the two long faces.
    for (const [u, v] of [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]) turret(u, v, 2.2, 43.5, 54.2, 59.2);
    for (const v of [v0 + .1, v1 - .1]) for (const u of [u0 + 7.6, u1 - 7.6]) turret(u, v, 1.35, 48.5, 54, 57.8);
    // Gabled stone dormers over the middle of each long face.
    for (const [a, c] of [[[u0, v0], [u1, v0]], [[u1, v1], [u0, v1]]]) face(a, c, (L) => gable(L / 2, 6.4, { y0: E, spring: 54.6, peak: 58, back: 5 }));
    // Two steep pavilion roofs at the ends with a lower ridge between them.
    for (const u of [u0 + 4.6, u1 - 4.6]) k.within({ x: u, z: (v0 + v1) / 2, r: Math.PI / 2 }, () => k.roof('copper', v1 - v0 - .6, 9.2, E, 11, { hip: 5.6, eave: true }));
    k.roof('copper', 9.6, 17, E, 6.4, { x: (u0 + u1) / 2, z: (v0 + v1) / 2 });
  }

  /** The square tower of the first station, corbelled out under a machicolated parapet. */
  function squareTower() {
    const x0 = 36, x1 = 47.2, z0 = -.5, z1 = 10.7, c = 1.7;
    const ring = [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]];
    const n = ring.length, T = 34.2;
    for (let i = 0; i < n; i++) face(ring[i], ring[(i + 1) % n], (L) => {
      const wide = L > 4, open = [];
      if (wide) { for (const s of [-1, 1]) open.push({ u: L / 2 + s * 1.5, w: 1.7, y0: 23.2, y1: 26.8, arch: true, steps: 6, mull: 1 }); open.push({ u: L / 2, w: 2, y0: 27.8, y1: 29.8, arch: 1, steps: 8 }); for (const s of [-1, 0, 1]) open.push({ u: L / 2 + s * 1.7, w: 1.05, y0: 30.8, y1: 33.4, arch: true, steps: 4 }); } else open.push({ u: L / 2, w: .8, y0: 29, y1: 32.4 });
      if (near) W('stone', L, EAVE, T, open); else { W('stone', L, EAVE, T); for (const o of open) pane(o.u, o.w, o.y0, o.y1, !!o.arch); }
      if (i === 0) { const d = 0; if (near) W('stone', L, 0, EAVE, []); for (const y of [7, 11.6, 16.2]) pane(L / 2, 2.4, y, y + 2.6, true, .35 + d); }
    });
    k.band('trim', ring, T, T + .7, .35, { under: true });
    const big = ring.map(([x, z]) => [x + Math.sign(x - (x0 + x1) / 2) * .6, z + Math.sign(z - (z0 + z1) / 2) * .6]);
    k.loft('stone', ring, T + .7, big, T + 1.6);
    k.walls('stone', big, T + 1.6, T + 3.2); k.walls('stone', [...big].reverse().map(([x, z]) => [x, z]), T + 1.6, T + 3.2, null, { keep: true });
    k.flat('deck', big, T + 1.7);
    // Little blind arches of the machicolation and the merlons.
    for (let i = 0; i < n; i++) face(big[i], big[(i + 1) % n], (L) => {
      const m = Math.max(1, Math.floor(L / 1.25));
      if (near) for (let j = 0; j < m; j++) pane((j + .5) * L / m, .62, T + 1.75, T + 2.8, true, .12);
      else pane(L / 2, L * .8, T + 1.9, T + 2.6);
      const q = Math.max(1, Math.round(L / 2.2));
      for (let j = 0; j < q; j++) k.block('trim', [(j + .5) * L / q, T + 3.65, .25], [L / q * .55, .95, .5], {});
    });
  }

  return k.finish();
}

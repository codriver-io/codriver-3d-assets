import { masonry, rect, circle, offset, bays } from './palais-de-justice-bruxelles-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: centre of the dome; front (Place Poelaert) is local -Z, the rue aux Laines side +X, the Marolles side -X.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'column', base: 'stone', door: 'glass', bronze: 'dome' } }), { near } = k, T = Math.PI / 2, R2 = Math.SQRT1_2;
  const { foot: Y0, head: Y1, cornice: Y2, roof: Y3, rail: Y4 } = SPEC.order;

  // --- Small parts.
  const sub = (a, b) => a.map((v, i) => v - b[i]), unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  /** Tube swept along points with one radius each. */
  function tube(mat, pts, r, seg = near ? 6 : 4) {
    let side = null;
    const rings = pts.map((p, i) => {
      const t = unit(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])); let u = side || (Math.abs(t[0]) < .8 ? [1, 0, 0] : [0, 1, 0]);
      const d = u[0] * t[0] + u[1] * t[1] + u[2] * t[2]; u = unit(u.map((v, j) => v - t[j] * d)); side = u; const w = cross(t, u);
      return Array.from({ length: seg }, (_, s) => { const a = s / seg * 2 * Math.PI, n = [0, 1, 2].map((j) => u[j] * Math.cos(a) + w[j] * Math.sin(a)); return [p.map((v, j) => v + n[j] * r[i]), n]; });
    });
    for (let i = 0; i < rings.length - 1; i++) for (let s = 0; s < seg; s++) { const e = (s + 1) % seg, q = [rings[i][s], rings[i][e], rings[i + 1][e], rings[i + 1][s]]; k.smooth(mat, q.map((v) => v[0]), q.map((v) => v[1])); }
    if (near) k.poly(mat, rings[0].map((v) => v[0]), sub(pts[0], pts[1])); if (near) k.poly(mat, rings.at(-1).map((v) => v[0]), sub(pts.at(-1), pts.at(-2)));
  }
  /** Seated bronze figure of height h facing -Z. */
  const seated = (h) => {
    k.block('bronze', [0, .2 * h, .16 * h], [.5 * h, .4 * h, .42 * h]); if (near) k.block('bronze', [0, .52 * h, .34 * h], [.46 * h, .3 * h, .07 * h]);
    k.lathe('bronze', 0, .08 * h, [[.17, .38], [.16, .5], [.18, .68], [.1, .78], [.045, .82]].map(([a, b]) => [a * h, b * h]), near ? 8 : 5); k.lathe('bronze', 0, .05 * h, [[.03, .82], [.085, .88], [.075, .95], [0, 1]].map(([a, b]) => [a * h, b * h]), near ? 7 : 4);
    for (const s of [-1, 1]) { tube('bronze', [[s * .1, .44, .06], [s * .13, .43, -.2], [s * .13, .2, -.27], [s * .13, 0, -.28]].map((p) => p.map((v) => v * h)), [.11, .11, .1, .1].map((v) => v * h), near ? 6 : 4); if (near) tube('bronze', [[s * .17, .7, .06], [s * .3, .54, .02], [s * .24, .48, -.18]].map((p) => p.map((v) => v * h)), [.06, .055, .04].map((v) => v * h), 5); }
  };
  /** Column: moulded base, tapered shaft, capital block. */
  const column = (x, z, r, y0, y1, turn = 0, mat = 'column') => k.within({ x, z, r: turn }, () => {
    if (near) { k.block('trim', [0, y0 + r * .25, 0], [r * 2.6, r * .5, r * 2.6]); k.lathe(mat, 0, 0, r > .8 ? [[r * 1.2, y0 + r * .5], [r * 1.15, y0 + r * .9], [r, y0 + r * 1.1], [r * .86, y1 - r * 1.2], [r * 1.05, y1 - r * .7]] : [[r * 1.18, y0 + r * .5], [r, y0 + r * 1.1], [r * .86, y1 - r * .7]], r > .7 ? 10 : r > .5 ? 8 : 6); k.block('trim', [0, y1 - r * .35, 0], [r * 2.6, r * .7, r * 2.3], { skip: 't' }); }
    else k.lathe(mat, 0, 0, [[r, y0], [r * .9, y1]], r > .8 ? 5 : 4);
  });
  const urn = (x, y, z, s = 1) => k.lathe('trim', x, z, (near ? [[.38, 0], [.3, .35], [.62, .8], [.72, 1.3], [.5, 1.6], [.36, 1.75], [.4, 2], [0, 2.35]] : [[.3, 0], [.72, 1.2], [0, 2.35]]).map(([r, h]) => [r * s, y + h * s]), near ? 8 : 4);
  /** Round shield on a -Z face. */
  const disc = (x, y, z, r, by) => { const n = 12, p = (R, i, d) => [x + R * Math.cos(i / n * 2 * Math.PI), y + R * Math.sin(i / n * 2 * Math.PI), z - d]; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 * Math.PI; k.quad('trim', p(r, i, 0), p(r, i + 1, 0), p(r * .9, i + 1, by), p(r * .9, i, by), [Math.cos(a), Math.sin(a), -.3]); } k.poly('trim', Array.from({ length: n }, (_, i) => p(r * .9, i, by)), [0, 0, -1]); };
  /** Triangular pediment on a -Z face: tympanum, two raking cornices; `d` = depth behind the face, `by` = how far the cornice stands out. */
  function pediment(x, y, z, w, h, d, by = .5) {
    const X = w / 2, t = Math.min(.7, h * .28), a = Math.atan2(h, X);
    k.poly('stone', [[x - X + .2, y, z], [x + X - .2, y, z], [x, y + h - t * .4, z]], [0, 0, -1]);
    for (const s of [-1, 1]) {
      const p = [x + s * X, y], q = [x, y + h], v = (P, e, Z) => [P[0], P[1] + e, Z], up = [s * Math.sin(a), Math.cos(a), 0];
      k.quad('roof', v(p, t, z - by), v(q, t, z - by), v(q, t, z + d), v(p, t, z + d), up); k.quad('trim', v(p, 0, z - by), v(q, 0, z - by), v(q, t, z - by), v(p, t, z - by), [0, 0, -1]); k.quad('trim', v(p, 0, z - by), v(q, 0, z - by), v(q, 0, z), v(p, 0, z), up.map((c) => -c));
      k.quad('trim', v(p, 0, z - by), v(p, t, z - by), v(p, t, z + d), v(p, 0, z + d), [s, 0, 0]);
    }
  }
  /** Walls of a set-back block with a window row, cornice and optional parapet. */
  function storey(ring, y0, y1, win, { by = .7, parapet = 0, skip, top = 'roof' } = {}) {
    const r = k.walls('stone', ring, y0, y1 + parapet, win, { skip });
    k.band('trim', r, y1 - .8, y1, by, { under: near }); if (parapet) k.band('trim', r, y1 + parapet - .4, y1 + parapet, .25, { under: near });
    if (top) k.flat(top, r, y1 + parapet); return r;
  }
  const row = (pitch, w, y0, y1, edge = 1.2) => (i, L) => { const n = Math.floor((L - 2 * edge) / (near ? pitch : pitch * 1.6)); return n > 0 ? bays(n, edge, L - edge, { w: near ? w : w * 1.4, y0, y1, depth: .35 }) : []; };

  // --- One side of the outer order. Local frame of a side: outside is -Z, X runs from 0 to L.
  const sash = (u, d = 0) => { // lower and upper window of a bay, with frames and a small pediment
    if (!near) return; for (const [y0, y1] of [[4, 7.6], [10.6, 14.6]]) { for (const s of [-1, 1]) k.block('trim', [u + s * 1.18, (y0 + y1) / 2, d - .09], [.34, y1 - y0, .18], { skip: 'stb' }); k.block('trim', [u, y0 - .2, d - .16], [3, .4, .32], { skip: 'sb' }); k.block('trim', [u, y1 + .24, d - .16], [3, .46, .32], { skip: 's' }); }
    k.poly('trim', [[u - 1.5, 8.07, d - .32], [u + 1.5, 8.07, d - .32], [u, 8.95, d - .32]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [u + s * 1.5, 8.07, d - .32], [u, 8.95, d - .32], [u, 8.95, d], [u + s * 1.5, 8.07, d], [s, 1.7, 0]);
  };
  const two = (u) => [{ u, w: 2, y0: 4, y1: 7.6, depth: .4, mull: 1, bar: .07 }, { u, w: 2, y0: 10.6, y1: 14.6, depth: .4, mull: 1, bar: .07 }];
  const pier = (u, w = 2.4) => { k.block('trim', [u, 10, -.16], [w, 15, .32], { skip: 'stb' }); if (near) { k.block('trim', [u, 3, -.28], [w + .3, 1, .56], { skip: 'sb' }); k.block('trim', [u, 16.9, -.28], [w + .3, 1.2, .56], { skip: 's' }); } };
  /** parts: ['wall', u0, u1, windowCentres] or ['bays', u0, u1, n, depth] or ['door', u0, u1]. */
  function side(parts) {
    for (const [kind, p, q, a, dep = 1.7] of parts) {
      if (kind === 'wall') { const list = (a || []).flatMap((u) => two(u - p)); k.wall('stone', [p, 0], [q, 0], Y0, Y1, list); for (const u of a || []) sash(u); continue; }
      // Recess: jambs, floor, ceiling, back wall with its windows, columns between the bays.
      for (const [u, s] of [[p, 1], [q, -1]]) k.quad('stone', [u, Y0, 0], [u, Y0, dep], [u, Y1, dep], [u, Y1, 0], [s, 0, 0]);
      const f = [[p, 0], [q, 0], [q, dep], [p, dep]]; k.flat('base', f, Y0); k.flat('stone', f, Y1, false);
      if (kind === 'bays') { const n = a, w = (q - p) / n, c = Array.from({ length: n }, (_, i) => p + (i + .5) * w); k.wall('stone', [p, dep], [q, dep], Y0, Y1, c.flatMap((u) => two(u - p))); c.forEach((u, i) => { sash(u, dep); if (i) column(p + i * w, .85, .78, Y0, Y1); }); for (const u of [p + .55, q - .55]) if (w > 3.2 && near) k.block('trim', [u, 10, dep - .15], [1, 15, .3], { skip: 'stb' }); }
      if (kind === 'door') { // tall window between paired columns over an aedicule door
        const m = (p + q) / 2, W = q - p; k.wall('stone', [p, dep], [q, dep], Y0, Y1, [{ u: W / 2, w: 3.2, y0: 9.6, y1: 16, depth: .4, mull: 1, bar: .1 }]); if (near) k.surround('trim', [p, dep], [q, dep], [{ u: W / 2, w: 3.2, y0: 9.6, y1: 16 }], .5, .2, { jambs: true });
        for (const s of [-1, 1]) { column(m + s * 2.9, .85, .6, Y0, Y1); if (W > 7.6) column(m + s * (W / 2 - .75), .85, .6, Y0, Y1); }
        const X = 2.6, Z = -1.1; k.wall('stone', [m - X, Z], [m + X, Z], 0, 8, [{ u: X, w: 2.6, y0: 0, y1: 5.8, depth: .5, glass: 'door' }]);
        for (const s of [-1, 1]) { k.quad('stone', [m + s * X, 0, Z], [m + s * X, 0, 0], [m + s * X, 8, 0], [m + s * X, 8, Z], [s, 0, 0]); k.quad('stone', [m + s * X, Y0, 0], [m + s * X, Y0, dep], [m + s * X, 8, dep], [m + s * X, 8, 0], [s, 0, 0]); k.block('trim', [m + s * 2.05, 3.3, Z - .15], [.7, 6.6, .3], { skip: 'sb' }); }
        k.block('trim', [m, 7.1, Z - .3], [2 * X + .7, .8, .6], { skip: 's' }); k.flat('trim', [[m - X, Z], [m + X, Z], [m + X, dep], [m - X, dep]], 8); pediment(m, 8, Z, 2 * X + .6, 1.35, .9, .35);
      }
    }
  }
  const flip = (L, parts) => parts.map(([kind, p, q, a, d]) => [kind, L - q, L - p, Array.isArray(a) ? a.map((u) => L - u) : a, d]);
  const pavilion = (L) => { const m = L / 2; return [['wall', 0, m - 4.6, [5.2]], ['door', m - 4.6, m + 4.6], ['wall', m + 4.6, L, [L - 5.2]]]; };
  const flankA = [['wall', 0, 7.2, [4.9]], ['door', 7.2, 15.4], ['wall', 15.4, 20.4], ['bays', 20.4, 43.4, 6], ['wall', 43.4, 45.5]], flankB = [['wall', 0, 7.4], ['bays', 7.4, 20.6, 3], ['wall', 20.6, 22.2]];
  const pylon = [['wall', 0, 2], ['bays', 2, 8.9, 2], ['wall', 8.9, 10.9]], mid = [['wall', 0, 1.4], ['door', 1.4, 16.1, null, 1.7], ['wall', 16.1, 17.5]];
  const O = SPEC.outline, N = O.length, EL = O.map((p, i) => Math.hypot(O[(i + 1) % N][0] - p[0], O[(i + 1) % N][1] - p[1]));
  const plan = { 0: pavilion(EL[0]), 1: pavilion(EL[1]), 7: pavilion(EL[7]), 8: pavilion(EL[8]), 9: flankA, 11: flankB, 13: pylon, 15: mid, 17: pylon, 19: flip(22, [['wall', 0, 1.4], ['bays', 1.4, 14.6, 3], ['wall', 14.6, 22]].map((q) => [q[0], 22 - q[2], 22 - q[1], q[3]])),
    21: flip(EL[21], [['wall', 0, 7.2, [4.9]], ['door', 7.2, 15.4], ['wall', 15.4, 18.6], ['bays', 18.6, 38, 5], ['wall', 38, EL[21]]]), 22: [['wall', 0, 6.2, [3.4]], ['bays', 6.2, 17.7, 3], ['wall', 17.7, 23.9, [20.5]]], 23: [['wall', 0, 3.6], ['bays', 3.6, 12.6, 2], ['wall', 12.6, EL[23]]],
    24: [['wall', 0, 1.8], ['bays', 1.8, 5.5, 1], ['wall', 5.5, EL[24]]], 26: [['wall', 0, 2], ['bays', 2, 25.1, 6], ['wall', 25.1, EL[26]]], 28: [['wall', 0, 5.6, [2.9]], ['bays', 5.6, 17.1, 3], ['wall', 17.1, EL[28], [19.8]]] };
  // The Marolles side repeats the rue aux Laines side, mirrored.
  for (const [i, j] of [[47, 9], [45, 11], [43, 13], [41, 15], [39, 17], [37, 19], [35, 21], [34, 22], [33, 23], [32, 24], [30, 26]]) { const L = EL[i], s = L / EL[j]; plan[i] = flip(EL[j], plan[j]).map(([a, p, q, w, d]) => [a, p * s, q * s, Array.isArray(w) ? w.map((u) => u * s) : w, d]); }
  for (const i of [12, 18, 38, 44]) plan[i] = [['wall', 0, EL[i], [EL[i] / 2]]];
  const inner = [2, 3, 4, 5, 6]; // colonnades and portico, built apart

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const on = (i, fn) => { const p = O[i], q = O[(i + 1) % N]; k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => fn(EL[i])); };
    // --- Outer order: plinth, storeys, entablature, balustrade.
    O.forEach((p, i) => {
      if (inner.includes(i)) return;
      on(i, (L) => {
        side(plan[i] || [['wall', 0, L]]);
        if (plan[i]) { const w = plan[i].filter((q) => q[0] === 'wall'); if (i < 9) { for (const [, a, b] of w) for (const u of [a + 1.5, b - 1.5]) pier(u); } else for (const [, a, b] of w) if (b - a > 1.9 && b - a < 6) pier((a + b) / 2, Math.min(2.4, b - a - .3)); }
      });
    });
    k.walls('base', O, 0, Y0, null, { skip: inner }); if (near) k.band('base', O, 0, 1.6, .5); // no lids on the whole outline: the courtyards are open to the sky
    k.walls('stone', O, Y1, Y3); if (near) k.band('trim', O, Y1, Y1 + .9, .4, { under: true }); k.band('trim', O, Y2 - .7, Y2, 1.3, { under: true });
    if (near) O.forEach((p, i) => on(i, (L) => { const n = Math.round(L / 1.9); for (let j = 0; j < n; j++) if (L > 3) k.block('trim', [(j + .5) * L / n, Y2 - 1.35, -.4], [.6, 1.2, .8], { skip: 'st' }); }));
    const corner = offset(O, -.55);
    corner.forEach(([x, z], i) => { if (i > 2 && i < 7 || (!near && i > 10 && i < 47 && i % 3)) return; k.block('trim', [x, (Y3 + Y4) / 2 + .2, z], [1.15, Y4 - Y3 + .4, 1.15]); if (i < 11 || i === 47 || (near && (i > 21 && i < 25 || i > 32 && i < 36))) urn(x, Y4 + .4, z, .95); });
    O.forEach((p, i) => { if (i > 2 && i < 6) return; on(i, (L0) => {
      const a = i === 6 ? 5.6 : 1.13, b = i === 2 ? L0 - 5.6 : L0 - 1.13, L = b - a; if (L < .6) return; const n = Math.max(1, Math.round(L / 4.6)), g = .58;
      if (near) { k.block('trim', [a + L / 2, Y3 + .25, g], [L, .5, .55], { skip: 'ewb' }); k.block('trim', [a + L / 2, Y4 - .2, g], [L, .4, .6], { skip: 'ew' }); }
      else k.block('trim', [a + L / 2, (Y3 + Y4) / 2, g], [L, Y4 - Y3, .5], { skip: 'ewb' });
      for (let j = 0; j < n; j++) { if (j && near) { const u = a + j * L / n; k.block('trim', [u, (Y3 + Y4) / 2 + .1, g], [.9, Y4 - Y3 + .2, .85]); if (i < 11 && j % 2 && near) urn(u, Y4 + .2, g, .75); } if (near) for (let m = 0; m < 4; m++) k.block('trim', [a + (j + .2 + m * .2) * L / n, (Y3 + Y4) / 2 + .05, g], [.36, Y4 - Y3 - .9, .34], { skip: 'tb' }); }
    }); });

    // --- Roof terrace with the eight courtyards, their walls and paving, and the low zinc roofs of the ranges.
    const mir = (l) => [...l, ...l.map(([a, b, c, d, ...e]) => [-c, b, -a, d, ...e])], box = ([a, b, c, d]) => rect(c - a, d - b, (a + c) / 2, (b + d) / 2), courts = mir(SPEC.courts).map(box);
    k.flat('roof', O, Y3, true, courts);
    for (const c of courts) { const inw = [...c].reverse(); k.walls('stone', inw, .12, Y3, (i, L) => (near ? [[4, 9], [13, 18]] : [[8, 17]]).flatMap(([y0, y1]) => bays(Math.max(1, Math.round((L - 2) / (near ? 5.2 : 12))), 1, L - 1, { w: near ? 1.9 : 3.6, y0, y1, depth: .25 })), { keep: true }); k.flat('base', c, .12); }
    for (const [a, b, c, d, y, h] of mir([[14.5, -57, 39, -38, 26.6, 3.7], [15, -36, 27, -24.5, 30, 1], [56, 44.5, 68.5, 80.5, 23.6, 2.6], [11, 62, 53, 70, 23.6, 2], [34.5, 72.5, 45, 95.5, 23.6, 2.4], [30, 27, 69, 40, 23.6, 2.6], [29, -34.5, 69, -24.5, 23.6, 1.6]])) {
      const w = c - a, e = d - b, alongX = w >= e; k.walls('stone', box([a, b, c, d]), Y3, y); k.within({ x: (a + c) / 2, z: (b + d) / 2, r: alongX ? 0 : T }, () => k.roof('roof', Math.max(w, e) + .7, Math.min(w, e) + .7, y, h, { hip: Math.min(w, e) * .45, eave: true }));
    }
    k.walls('stone', rect(15, 52, 0, 70.5), Y3, 25); k.within({ z: 70.5, r: T }, () => k.roof('roof', 52.7, 15.7, 25, 2.8, { hip: 5, eave: true }));
    k.walls('stone', rect(76, 9, 0, 91), Y3 + 0, 23.5, null, {}); k.within({ x: 0, z: 91 }, () => { for (const s of [-1, 1]) k.within({ x: s * 23 }, () => k.roof('roof', 30, 9.6, 23.5, 2.2, { hip: 3, eave: true })); });

    // --- Front corner pavilions: attic with parapet, long hall behind, upper aedicule.
    for (const s of [-1, 1]) {
      storey(rect(13.6, 15, s * 54, -73.8), Y3, 32.2, row(3.4, 1.5, 27, 29.6), { by: 1, parapet: 3.6 });
      const h = rect(15.4, 31.5, s * 54.6, -50.6); storey(h, Y3, 30, row(3.6, 1.7, 26, 28.4), { top: null }); k.within({ x: s * 54.6, z: -50.6, r: T }, () => k.roof('roof', 32.2, 16.1, 30, 3, { hip: 6, eave: true }));
      const x = s * 55.1, z = -85.2; k.wall('stone', [x - 4.4, z + 1.6], [x + 4.4, z + 1.6], Y3, 28, [{ u: 4.4, w: 2.8, y0: 23.4, y1: 27.2, depth: .4, mull: 1, bar: .1 }]); for (const e of [-1, 1]) { k.quad('stone', [x + e * 4.4, Y3, z + 1.6], [x + e * 4.4, Y3, -81.3], [x + e * 4.4, 28, -81.3], [x + e * 4.4, 28, z + 1.6], [e, 0, 0]); for (const u of [2.2, 3.9]) column(x + e * u, z + .7, .42, Y3, 28); }
      k.block('trim', [x, 28.45, -83.4], [10, .9, 4.6], { skip: 't' }); pediment(x, 28.9, z - .2, 10, 2.4, 3.9, .3);
    }

    // --- Flank pavilions: pylons, pedimented upper storey, gabled hall.
    for (const [s, c, d, e] of [[1, 74.9, 78.9, 54.5], [-1, 83.1, 87.15, 63]]) k.within({ r: s > 0 ? T : -T }, () => { // outside is -Z, at distance c
      for (const z of [-13.45, 15]) { const x = s * z; storey(rect(9.6, d - c + 2.6, x, -(c + d) / 2 + 1.7), Y3, 32.2, null, { by: .9, parapet: 1.6 }); if (near) { const F = -(c + d) / 2 + 1.7 - (d - c + 2.6) / 2; k.block('trim', [x, 28.2, F - .11], [6.4, 4.4, .22], { skip: 's' }); disc(x, 28.2, F - .22, 1.5, .3); for (const e of [-1, 1]) k.boss('trim', x + e * 2.35, 28.2, F - .22, .5, 1.5, .25, e, 7); } }
      const x = s * .8, z = -c + 1.4, W = 17.4; k.wall('stone', [x - W / 2, z + 1.5], [x + W / 2, z + 1.5], Y3, 28.6, bays(3, 2.2, W - 2.2, { w: 2.2, y0: 23.6, y1: 27.4, depth: .4 })); for (const u of [-6.6, -2.2, 2.2, 6.6]) column(x + u, z + .6, .55, Y3, 28.6);
      k.block('trim', [x, 29.1, z + .85], [W + .2, 1, 2.1], { skip: 't' }); pediment(x, 29.6, z, W + .6, 4.6, 2, .4);
      const D = c - e; k.walls('stone', rect(27, D - 3, x, -c + 3 + (D - 3) / 2), Y3, 30.6, row(4, 1.7, 26, 28.2)); k.within({ x, z: -c + 3 + (D - 3) / 2, r: T }, () => k.roof('roof', D - 2.4, 27.8, 30.6, 3.9, { hip: 0, gable: 'stone', eave: true }));
    });

    // --- Lateral colonnades either side of the portico: steps, open porch, back wall, ceiling.
    const F = 2.4;
    for (let i = 0; i < 6; i++) { const y0 = i * .4, z = -72 + i * 1.5; k.quad('base', [-40.3, y0, z], [40, y0, z], [40, y0 + .4, z], [-40.3, y0 + .4, z], [0, 0, -1]); k.quad('base', [-40.3, y0 + .4, z], [40, y0 + .4, z], [40, y0 + .4, i < 5 ? z + 1.5 : -50], [-40.3, y0 + .4, i < 5 ? z + 1.5 : -50], [0, 1, 0]); }
    for (const s of [-1, 1]) {
      const a = s < 0 ? -40.8 : 9, b = s < 0 ? -9 : 40.5, zb = -52; k.flat('stone', [[a, -61.1], [b, -61.1], [b, zb], [a, zb]], Y1, false); // porch ceiling
      k.wall('stone', [a, zb], [b, zb], F, Y1, [[3.4, 7.8], [10.6, 15]].flatMap(([y0, y1]) => Array.from({ length: 7 }, (_, i) => ({ u: (s < 0 ? -1 : 1) * (s * (16.1 + i * 3.75) - a), w: 2.3, y0, y1, depth: .4 }))).map((q) => ({ ...q, u: Math.abs(q.u) })));
      const o = s * 40.6; k.quad('stone', [o, F, -61.1], [o, F, zb], [o, Y1, zb], [o, Y1, -61.1], [-s, 0, 0]); k.quad('stone', [s * 9, F, zb], [s * 9, F, -50], [s * 9, Y1, -50], [s * 9, Y1, zb], [-s, 0, 0]);
      for (let i = 0; i < 6; i++) column(s * (18 + i * 3.75), -60, .92, F, Y1); k.block('trim', [s * 39.9, 9.95, -60], [1.3, 15.1, 2], { skip: 'tb' });
      column(s * 10.1, -60, .92, F, Y1); column(s * 10.1, -53.3, .92, F, Y1);
    }
    // --- The great portico: two pairs of piers, open to the top, pediment, attic, long hall behind.
    const PZ = -63.7, PX = 14.4, HI = 26.4;
    k.wall('stone', [-PX, PZ], [PX, PZ], F, 30, [{ u: PX, w: 14.6, y0: F, y1: HI, glass: null, depth: 2.6 }]);
    for (const s of [-1, 1]) {
      k.quad('stone', [s * PX, F, PZ], [s * PX, F, -61.1], [s * PX, 30, -61.1], [s * PX, 30, PZ], [s, 0, 0]); k.quad('stone', [s * PX, Y1, -61.1], [s * PX, Y1, -42], [s * PX, 30, -42], [s * PX, 30, -61.1], [s, 0, 0]);
      { const p = s * 7.3, q = s * PX; k.quad('stone', [p, F, -61.1], [q, F, -61.1], [q, Y1, -61.1], [p, Y1, -61.1], [0, 0, 1]); }
      k.block('stone', [s * 10.85, 14.4, -64.85], [5, 24, 2.3], { skip: 'sbt' }); k.block('trim', [s * 10.85, 2.6, -65], [5.8, 5.2, 3], { skip: 'sb' }); if (near) k.block('trim', [s * 10.85, 5.7, -65], [5.4, 1, 2.8], { skip: 'sb' });
      k.block('trim', [s * 10.85, 25.2, -65], [5.6, 2.2, 2.9], { skip: 's' }); if (near) for (const y of [8.4, 9.4]) k.block('trim', [s * 10.85, y, -64.95], [5.2, .35, 2.5], { skip: 's' });
      k.quad('shade', [s * 9, Y3, -61.1], [s * 9, Y3, -50], [s * 9, HI, -50], [s * 9, HI, -61.1], [-s, 0, 0]);
    }
    k.quad('shade', [-9, Y3, -50], [9, Y3, -50], [9, HI, -50], [-9, HI, -50], [0, 0, -1]); k.quad('shade', [-9, HI, -61.1], [9, HI, -61.1], [9, HI, -50], [-9, HI, -50], [0, -1, 0]); for (const s of [-1, 1]) k.quad('stone', [s * 7.3, Y1, -61.1], [s * 9, Y1, -61.1], [s * 9, HI, -61.1], [s * 7.3, HI, -61.1], [0, 0, 1]);
    // Entrance wall: high door in its frame between columns.
    k.wall('shade', [-9, -50], [9, -50], F, Y1, [{ u: 9, w: 4, y0: F, y1: 11, depth: .7, glass: 'door' }]); k.within({ z: -50 }, () => { for (const s of [-1, 1]) { k.block('trim', [s * 2.6, 7.2, -.3], [1.2, 9.6, .6], { skip: 'sb' }); column(s * 5, -1, .85, F, Y1); } k.block('trim', [0, 12.4, -.45], [7, .8, .9], { skip: 's' }); pediment(0, 12.8, -.1, 7.4, 1.9, .1, .8); });
    // Entablature, pediment, set-back attic with figures.
    const body = [[-PX, PZ], [-13.7, PZ], [-13.7, -66.1], [13.7, -66.1], [13.7, PZ], [PX, PZ], [PX, -42], [-PX, -42]];
    k.quad('stone', [-8.35, HI, -66.1], [8.35, HI, -66.1], [8.35, HI, PZ], [-8.35, HI, PZ], [0, -1, 0]); k.quad('stone', [-13.7, HI, -66.1], [13.7, HI, -66.1], [13.7, 30, -66.1], [-13.7, 30, -66.1], [0, 0, -1]); for (const s of [-1, 1]) k.quad('stone', [s * 13.7, HI, -66.1], [s * 13.7, HI, PZ], [s * 13.7, 30, PZ], [s * 13.7, 30, -66.1], [s, 0, 0]);
    for (const s of [-1, 1]) k.quad('stone', [s * 13.35, HI, -66.1], [s * 13.7, HI, -66.1], [s * 13.7, HI, PZ], [s * 13.35, HI, PZ], [0, -1, 0]);
    k.band('trim', body, HI + .9, HI + 1.3, .2, { lid: true, under: true }); k.band('trim', body, 29.2, 30, 1.3, { under: true }); if (near) for (let i = 0; i < 15; i++) k.block('trim', [-13 + i * 1.86, 28.7, -66.5], [.6, 1, .8], { skip: 'st' });
    k.flat('roof', body, 30); pediment(0, 30, -66.3, 29.8, 5, 6, 1.1); if (near) { disc(0, 32.1, -66.3, 1.2, .3); for (const e of [-1, 1]) { k.boss('trim', e * 3.2, 31.7, -66.3, 1.5, .8, .3, e, 9); k.boss('trim', e * 6.2, 31.2, -66.3, 1.2, .45, .25, e, 7); } }
    k.block('trim', [0, 41.1, -59.4], [2.6, 1.6, 2]); k.block('trim', [0, 42.1, -59.4], [1.7, .6, 1.5]); k.lathe('trim', 0, -59.4, [[.85, 42.4], [1.3, 43.3], [.5, 43.9], [.8, 44.5], [.86, 45.2], [.45, 45.9], [0, 46.3]], near ? 9 : 5); // helmeted bust over the portico
    if (near) k.block('trim', [0, 35.7, -66.3], [1.2, 1, 1.6]);
    const A = rect(26.4, 20, 0, -50.6); storey(A, 30, 38.6, (i, L) => (i % 2 ? bays(5, 1.6, L - 1.6, { w: 1.9, y0: 31.8, y1: 36.4, depth: .5 }) : i ? [] : [{ u: 4.4, w: 2.4, y0: 37.1, y1: 37.6, depth: .3 }].slice(1)), { by: .9, parapet: 1.9 });
    for (const s of [-1, 1]) for (const z of [-60, -41.6]) { k.block('trim', [s * 12.6, 41.3, z], [1.6, 1.6, 1.6]); urn(s * 12.6, 42.1, z, .8); }
    if (near) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.block('trim', [s * 6.8 + (i - 2.5) * 1.1, 37, -60.75], [.55, 1.6, .3], { skip: 's' });
    const H = rect(26.4, 15.4, 0, -33.1); storey(H, Y3, 39.4, row(3, 1.6, 32, 36.4), { top: null }); k.within({ z: -33.1, r: T }, () => k.roof('roof', 16.3, 27.2, 39.4, 4.8, { hipW: 6, eave: true }));

    // --- The stepped mass: four corner blocks, side arms with pediments, cruciform attic.
    storey(rect(48, 53, 0, 2.5), Y3, 35.6, row(4, 1.7, 29, 32.6), { by: .8 });
    for (const s of [-1, 1]) k.within({ r: s * T }, () => { const z = -31; storey(rect(26, 22, 0, -20), Y3, 41, (i, L) => (L > 25 ? bays(3, 5, L - 5, { w: 2.6, y0: 33.6, y1: 38, depth: .5 }) : row(3.4, 1.5, 33.6, 37)(i, L)), { by: .8, top: null }); k.within({ z: -20, r: T }, () => k.roof('roof', 22.6, 26.6, 41, 3.2, { hip: 0, gable: 'stone' })); pediment(0, 41, z - .1, 27, 3.2, .4, .7); for (const u of [-11, 11]) { k.block('trim', [u, 42, z + 1], [2, 2, 2]); if (near) urn(u, 43, z + 1, .9); } });
    const X = 12.6, U = 18.2, Q = [[-U, -17], [U, -17], [U, 18], [X, 18], [X, 29.5], [-X, 29.5], [-X, 18], [-U, 18]];
    storey(rect(2 * X, 8.6, 0, -21.3), 35.6, 49.4, row(2.7, 1.3, 45.4, 47.4), { by: .7 }); storey(Q, 35.6, 51.8, row(2.7, 1.3, 47.4, 49.8), { by: .9, parapet: 1.2 });
    k.walls('stone', rect(24, 18, 0, 37.6), Y3, 34, row(4, 1.7, 28, 31.4)); k.within({ z: 37.6, r: T }, () => k.roof('roof', 18.6, 24.7, 34, 3.4, { gable: 'stone', eave: true }));

    // --- Tower: steps, pedestal, square colonnade, seated bronzes, round colonnade, attic.
    [[16.6, 53, 54.2], [15.7, 54.2, 55.4], [14.8, 55.4, 56.6]].forEach(([h, a, b]) => k.prism('trim', rect(2 * h, 2 * h), a, b));
    const cor = (h, g, w) => { const q = [[-g, -h], [-w, -h], [-w, -g], [w, -g], [w, -h], [g, -h], [h, -g]], o = []; void q; for (let i = 0; i < 4; i++) { const c = Math.round(Math.cos(i * T)), s = Math.round(Math.sin(i * T)); for (const [x, z] of [[-h, -h], [-w, -h], [-w, -g], [w, -g], [w, -h]]) o.push([x * c - z * s, x * s + z * c]); } return o; }; // square with corners standing out
    const Pd = cor(14, 12.9, 9.2); k.walls('stone', Pd, 56.6, 60.4, (i, L) => (L > 15 ? [{ u: L / 2, w: 1.5, y0: 57.7, y1: 59.4, depth: .4 }] : [])); k.band('trim', Pd, 56.6, 57.5, .35, { lid: true }); k.band('trim', Pd, 59.8, 60.4, .3, { lid: true, under: true }); k.flat('trim', Pd, 60.4);
    const CI = 9; k.walls('base', rect(2 * CI, 2 * CI), 60.4, 70.6, (i, L) => bays(5, L / 2 - 7, L / 2 + 7, { w: 2.1, y0: 60.9, y1: 69.4, depth: 1.5, glass: 'door', side: 'base', keepDepth: true })); k.flat('stone', offset(Pd, -.35), 70.6, false);
    for (let i = 0; i < 4; i++) k.within({ r: i * T }, () => {
      for (const u of near ? [-1.4, 1.4, -4.2, 4.2, -7, 7, -8.75, 8.75] : [-1.4, 1.4, -4.2, 4.2, -7, 7]) column(u, -12.05, .68, 60.4, 70.6); k.block('stone', [11.2, 65.5, -11.2], [2.6, 10.2, 2.6], { skip: 'tb' }); for (const [x, z] of [[10.1, -13.1], [13.1, -13.1], [13.1, -10.1]]) column(x, z, .66, 60.4, 70.6);
      k.block('trim', [0, 59.7, -13.4], [3.2, .5, .7], { skip: 's' });
      // Corner pedestals with the four seated bronzes looking outward.
      k.within({ x: 11.1, z: -11.1, r: T / 2 }, () => { k.lathe('trim', 0, 0, [[2.5, 73.3], [2.3, 74], [2.2, 76], [2.5, 76.4], [0, 76.4]], near ? 12 : 8, { crisp: true }); k.within({ y: 76.35 }, () => seated(4.4)); });
    });
    k.walls('stone', offset(Pd, -.35), 70.6, 73.3); k.band('trim', offset(Pd, -.35), 72.4, 73.3, .9, { lid: true, under: true }); k.flat('trim', offset(Pd, -.35), 73.3);
    k.prism('stone', rect(22.6, 22.6), 73.3, 75.6, { cap: 'trim' }); if (near) { k.band('trim', rect(22.6, 22.6), 75.1, 75.6, .25, { lid: true, under: true }); for (let i = 0; i < 4; i++) k.within({ r: i * T }, () => { for (const u of [-5.4, 0, 5.4]) k.block('trim', [u, 74.2, -11.4], [3.6, 1.1, .24], { skip: 's' }); }); } const c = (r, n = near ? 32 : 16) => circle(r, n);
    k.lathe('stone', 0, 0, [[10.7, 75.6], [10.7, 79.2]], near ? 32 : 16, { crisp: true }); k.band('trim', c(10.7), 79.2, 79.8, .3, { lid: true, under: true }); k.flat('trim', c(10.7), 79.8);
    const n = 24, wall = circle(8.7, n, 0, 0, Math.PI / n); k.walls('stone', wall, 79.8, 85, (i, L) => [{ u: L / 2, w: 1.25, y0: 80.2, y1: 84.2, arch: near, depth: .5, glass: 'door', steps: 6 }]);
    for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, dg = i % 6; if (dg === 3) { k.within({ r: t + T }, () => { for (const s of [-1, 1]) column(s * 1.25, -10.4, .42, 79.8, 85); k.block('trim', [0, 85.55, -10.2], [4, 1.1, 2.4], { skip: '' }); pediment(0, 86.1, -11.2, 4.2, 1.5, 2, .3); }); } else column(Math.cos(t) * 9.95, Math.sin(t) * 9.95, .44, 79.8, 85, t); }
    k.lathe('stone', 0, 0, [[10.4, 85], [10.4, 86.1]], near ? 32 : 16, { crisp: true }); k.flat('stone', c(10.4), 85, false); k.band('trim', c(10.4), 86.1, 86.7, .5, { lid: true, under: true }); k.flat('trim', c(10.4), 86.7);
    k.walls('stone', circle(9.5, n, 0, 0, Math.PI / n), 86.7, 88.4, near ? (i, L) => [{ u: L / 2, w: 1.5, y0: 87.1, y1: 87.9, depth: .25 }] : null); k.band('trim', c(9.5), 88.4, 88.9, .6, { lid: true, under: true });

    // --- Dome: dark shell, gilded ribs and garland, lantern, crown and finial.
    const DS = near ? 32 : 16, RB = 24, prof = [[9.9, 88.9], [9.9, 89.9], [9.75, 91.2], [9.1, 92.9], [7.9, 94.5], [6.2, 95.9], [4.3, 96.9], [2.7, 97.4]];
    k.lathe('dome', 0, 0, near ? prof : prof.filter((_, i) => i !== 1 && i !== 3 && i !== 5), DS); k.lathe('gold', 0, 0, [[10, 88.9], [10.25, 89.1], [10.1, 89.35], [9.9, 89.4]], DS);
    for (let i = 0; i < RB; i++) { const t = (i + .5) / RB * 2 * Math.PI, pt = (r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; if (near) tube('gold', prof.slice(2).map(([r, y]) => pt(r, y)), prof.slice(2).map(([r]) => .1 + r * .013), 4); else tube('gold', [prof[2], prof[4], prof[7]].map(([r, y]) => pt(r + .12, y + .1)), [.24, .24, .14], 3);
      if (near) k.within({ r: t + T }, () => { k.boss('gold', 0, 90.75, -9.7, .62, .62, .42, 0, 8); const e = 1.28; tube('gold', [[-e, 91.4, -9.72], [-e * .5, 90.35, -10], [0, 90, -10.05], [e * .5, 90.35, -10], [e, 91.4, -9.72]], [.14, .17, .2, .17, .14], 4); k.lathe('gold', e, -9.75, [[.2, 90.9], [.24, 91.4], [0, 92.2]], 5); }); }
    if (!near) k.lathe('gold', 0, 0, [[9.95, 90.1], [10.15, 90.4], [10.1, 91.2], [9.7, 91.5]], DS);
    k.lathe('gold', 0, 0, [[2.75, 97.3], [2.95, 97.6], [2.6, 97.9], [2.3, 97.95]], near ? 16 : 8); k.lathe('dome', 0, 0, [[2.15, 97.9], [2.15, 100]], near ? 16 : 8); if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * 2 * Math.PI; k.block('gold', [Math.cos(t) * 2.2, 98.95, Math.sin(t) * 2.2], [.3, 2.1, .42], { skip: 'tb', r: t }); }
    k.lathe('gold', 0, 0, [[2.2, 99.95], [2.7, 100.2], [2.75, 100.7], [2.5, 100.8]], near ? 16 : 8);
    k.lathe('dome', 0, 0, [[2.5, 100.8], [2.7, 101.5], [2.35, 102.2], [1.2, 102.45], [.35, 102.4]], near ? 16 : 8); for (let i = 0; i < 8; i += near ? 1 : 2) { const t = i / 8 * 2 * Math.PI; tube('gold', [[2.62, 100.7], [2.95, 101.5], [2.5, 102.35], [1.2, 102.65], [.3, 102.5]].map(([r, y]) => [Math.cos(t) * r, y, Math.sin(t) * r]), [.32, .34, .2, .14, .1], near ? 5 : 3); }
    k.lathe('gold', 0, 0, [[.35, 102.4], [.3, 102.9], [.62, 103.1], [.3, 103.35], [.24, 103.75], [.48, 104], [.5, 104.3], [.3, 104.75], [0, 105]], near ? 8 : 5);
  });
  return k.finish();
}

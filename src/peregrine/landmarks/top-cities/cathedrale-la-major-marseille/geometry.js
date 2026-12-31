import { masonry, rect, circle, bays, outward, offset } from './cathedrale-la-major-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: the main dome stands on (0, 0), the nave and west towers run to +Z, the choir to -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { step: 'trim', plain: 'pale', bronze: 'dark', door: 'tiles' } }), { near } = k, T = Math.PI / 2;
  const PITCH = near ? 1.7 : 3.4, rows = { pitch: PITCH, h: near ? .72 : 1.35, rim: near ? .5 : .7, by: near ? .1 : .16 };
  const oct = (r, x = 0, z = 0) => outward(circle(r, 8, x, z, Math.PI / 8));
  const arch = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .6, side: 'pale', ...o });
  /** Striped wall between two corners, dressed with arch rings near. */
  const wall = (a, c, y0, y1, list = [], o = {}) => { k.wall('pale', a, c, y0, y1, list, { top: o.top }); k.courses('dark', a, c, y0, o.to || y1, list, { ...rows, from: .5, ...o }); if (near && !o.plain) for (const q of list) if (q.arch) k.archivolt('trim', a, c, q.u, q.y1 - q.w / 2, q.w / 2 + .02, .42, .2, { steps: 8 }); };
  const ring = (r, y0, y1, fn, o = {}) => { const R = outward(r); R.forEach((p, i) => { const q = R[(i + 1) % R.length]; if (!o.skip?.includes(i)) wall(p, q, y0, y1, fn ? fn(i, Math.hypot(q[0] - p[0], q[1] - p[1])) : [], o); }); };
  const cornice = (r, y, by = .45, h = .6) => k.band('trim', r, y - h, y, by, { lid: false });
  const cross = (x, z, y, h) => { k.block('bronze', [x, y + h / 2, z], [.22, h, .22], { skip: 'b' }); k.block('bronze', [x, y + h * .68, z], [h * .5, .22, .22], { skip: '' }); };
  /** Domed octagon: striped drum with one arch a side, cornice, ribbed dome, lantern. */
  const domed = (x, z, R, y0, y1, h, win, lan) => k.within({ x, z }, () => {
    ring(oct(R), y0, y1, (i, L) => [arch(L / 2, L * win.w, win.y0, win.y1)]); cornice(oct(R), y1 + .5, .4, .7); k.flat('trim', oct(R + .4), y1 + .5);
    const r = R * .94, seg = near ? 16 : 8, prof = Array.from({ length: near ? 7 : 5 }, (_, i, n = near ? 6 : 4) => [r * Math.cos(i / n * 1.38), y1 + .5 + h * Math.sin(i / n * 1.38) / Math.sin(1.38)]);
    k.lathe('dome', 0, 0, prof, seg, { from: Math.PI / 8 });
    if (near) for (let i = 0; i < 8; i++) k.within({ r: Math.PI / 8 + i * Math.PI / 4 }, () => { for (let j = 0; j < 6; j++) { const [a, b] = prof[j], [c, d] = prof[j + 1], t = .13; k.quad('trim', [a + t, b, -.22], [a + t, b, .22], [c + t, d + t, .22], [c + t, d + t, -.22], [1, .6, 0]); for (const s of [-1, 1]) k.quad('trim', [a, b, s * .22], [a + t, b, s * .22], [c + t, d + t, s * .22], [c, d, s * .22], [0, 0, s]); } });
    const y = prof.at(-1)[1] - .1, q = prof.at(-1)[0] + .1;
    if (lan) { k.prism('trim', oct(q * 1.25), y - .2, y + .35); k.walls('pale', oct(q), y + .35, y + lan * .6, (i, L) => [{ u: L / 2, w: L * .55, y0: y + .6, y1: y + lan * .52, arch: true, depth: .3 }]); k.prism('trim', oct(q * 1.2), y + lan * .6, y + lan * .66, { bottom: true }); k.lathe('dome', 0, 0, [[q, y + lan * .66], [q * .75, y + lan * .84], [q * .3, y + lan * .96], [0, y + lan]], near ? 8 : 6); cross(0, 0, y + lan - .1, lan * .3); for (let i = 0; i < 8; i++) k.within({ r: i * Math.PI / 4 }, () => k.within({ z: -R * Math.cos(Math.PI / 8) }, () => gable(0, y1 - .5, R * .3, 1.7, near ? .6 : .9, 1.4, .4))); }
    else k.lathe('trim', 0, 0, [[q, y], [q * .8, y + .5], [q * .9, y + .9], [.25, y + 1.7], [0, y + 2.1]], near ? 8 : 6);
  });
  /** Pointed gable standing over a parapet in a -Z facing frame: plain field, moulded rakes, `back` metres deep. */
  const gable = (x, y, w, rise, by, back, rim = .5) => k.within({ x, y }, () => {
    const l = Math.hypot(w, rise), W = w + rim * l / rise, H = rise + rim * l / w, z = -by - .16; k.poly('pale', [[-w, 0, -by], [w, 0, -by], [0, rise, -by]], [0, 0, -1]); k.quad('trim', [-W, 0, z], [W, 0, z], [W, 0, back], [-W, 0, back], [0, -1, 0]);
    for (const s of [-1, 1]) { k.quad('trim', [s * w, 0, z], [s * W, 0, z], [0, H, z], [0, rise, z], [0, 0, -1]); k.quad('trim', [s * W, 0, z], [0, H, z], [0, H, back], [s * W, 0, back], [s * rise, w, 0]); if (near) k.quad('trim', [s * w, 0, z], [0, rise, z], [0, rise, -by], [s * w, 0, -by], [-s * rise, -w, 0]); }
  });
  /** Small tabernacle turret. */
  const turret = (x, z, r, y0, y1, h) => { k.lathe('pale', x, z, [[r, y0], [r, y1]], near ? 8 : 6, { facet: true, from: Math.PI / 8 }); if (near) k.lathe('trim', x, z, [[r, y1 - .5], [r + .22, y1 - .25], [r + .22, y1], [r, y1]], 8, { facet: true, from: Math.PI / 8 }); k.lathe('dome', x, z, [[r + .1, y1], [r * .9, y1 + h * .4], [r * .45, y1 + h * .8], [0, y1 + h]], near ? 8 : 6, { facet: true, from: Math.PI / 8 }); };
  /** Round apse opening to -Z: striped faces, windows, half-cone roof. */
  const apse = (x, z, R, n, y0, y1, rise, win, sweep = Math.PI, turn = 0) => k.within({ x, z, r: turn }, () => {
    const p = Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 - sweep / 2 + sweep * i / n; return [R * Math.cos(t), R * Math.sin(t)]; });
    for (let i = 0; i < n; i++) { const a = p[i], c = p[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); wall(a, c, y0, y1, win && (!win.every || i % win.every === win.at) ? [arch(L / 2, win.w, win.y0, win.y1)] : []);
      const o = 1 + .45 / R, m = [(a[0] + c[0]), (a[1] + c[1])]; k.quad('trim', [a[0] * o, y1 - .55, a[1] * o], [c[0] * o, y1 - .55, c[1] * o], [c[0] * o, y1, c[1] * o], [a[0] * o, y1, a[1] * o], [m[0], 0, m[1]]); k.quad('trim', [a[0], y1 - .55, a[1]], [c[0], y1 - .55, c[1]], [c[0] * o, y1 - .55, c[1] * o], [a[0] * o, y1 - .55, a[1] * o], [0, -1, 0]);
      k.poly('roof', [[a[0] * o, y1, a[1] * o], [c[0] * o, y1, c[1] * o], [0, y1 + rise, 0]], [m[0], R, m[1]]); }
  });

  k.within({ x: SPEC.dome[0], z: SPEC.dome[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Nave: aisles with paired windows between buttresses, clerestory, slate-grey roof.
    const Z0 = 12, Z1 = 61.5, A = 14.4, C = 8.8, n = 4, step = (Z1 - Z0) / n;
    for (const s of [-1, 1]) k.within({ x: 0, z: (Z0 + Z1) / 2, r: s * T }, () => { // outward -Z, along X
      const L = Z1 - Z0, a = [-L / 2, -A], c = [L / 2, -A], list = [];
      for (let i = 0; i < n; i++) { const u = (i + .5) * step; for (const d of [-1, 1]) { list.push(arch(u + d * 2.3, 2.1, 3.2, 8.2)); list.push(arch(u + d * 1.9, 2.2, 12.5, 18.4)); } }
      wall(a, c, 0, 23.4, list, { plain: !near }); k.block('trim', [0, 23.7, -A - .1], [L, .7, .8], { skip: 'ew' }); k.block('trim', [0, 10.4, -A - .12], [L, .45, .5], { skip: 'sew' });
      k.quad('roof', [-L / 2, 24, -A], [L / 2, 24, -A], [L / 2, 26, -C], [-L / 2, 26, -C], [0, 1, -1]);
      wall([-L / 2, -C], [L / 2, -C], 26, 30.2, bays(n * 2, 1, L - 1, arch(0, 2, 26.7, 29.2)), { plain: true }); k.block('trim', [0, 30.4, -C - .1], [L, .5, .7], { skip: 'sew' });
      for (let i = 0; i <= n; i++) { const x = -L / 2 + i * step; if (i > 0 && i < n) { k.block('pale', [x, near ? 12.2 : 12.8, -A - .75], [2, near ? 24.4 : 25.6, 1.5], { skip: 'bs' }); k.courses('dark', [x - 1, -A - 1.5], [x + 1, -A - 1.5], 0, 24, [], { ...rows, from: .5 }); if (near) for (const e of [-1, 1]) k.quad('trim', [x - 1.15, 24.4, -A - .75 + e * .9], [x + 1.15, 24.4, -A - .75 + e * .9], [x + 1.15, 25.8, -A - .75], [x - 1.15, 25.8, -A - .75], [0, 1, e]); } }
      for (let i = 0; i < n; i++) { const u = (i + .5) * step; if (near) k.archivolt('trim', a, c, u, 14.6, 4.2, .7, .36, { steps: 10 }); k.within({ x: u - L / 2, z: -A }, () => gable(0, 21.6, 4.7, 4.6, near ? .78 : 1.05, 5)); }
      k.quad('roof', [-L / 2, 30.6, -C - .4], [L / 2, 30.6, -C - .4], [L / 2, 34, 0], [-L / 2, 34, 0], [0, 2, -1]);
    });
    k.poly('pale', [[-C, 30.2, Z1], [C, 30.2, Z1], [0, 34, Z1]], [0, 0, 1]);

    // West front: twin towers, giant porch arch, gallery and parapet between them.
    const TZ = 66.5, H = 5.2, X = 11.2, FZ = TZ + H;
    for (const s of [-1, 1]) k.within({ x: s * X, z: TZ }, () => {
      const door = arch(H, 3.3, 1.5, 8.4, { depth: 1.8, glass: 'void', keepDepth: true }), slit = [arch(H - 1.3, 1.5, 12, 16), arch(H + 1.3, 1.5, 12, 16)];
      const sq = rect(2 * H, 2 * H), R = outward(sq);
      R.forEach((p, i) => { const q = R[(i + 1) % 4], nx = q[1] - p[1], nz = p[0] - q[0], out = nz > 1 ? 'S' : nz < -1 ? 'N' : nx * s > 0 ? 'O' : 'I'; wall(p, q, 0, 33, out === 'S' || out === 'O' ? [door, ...slit, arch(H, 1.7, 26, 30)] : [], { to: 31.5 }); });
      for (const y of [10.6, 24.4, 31.6]) k.band('trim', sq, y - .6, y, .4); k.band('trim', sq, 32.4, 33.2, .7); k.flat('trim', offset(sq, .7), 33.2);
      for (const a of [-1, 1]) for (const b of [-1, 1]) { if (near) k.block('pale', [a * (H - .55), 16.4, b * (H - .55)], [1.9, 30, 1.9], { skip: 'b' }) }
      // Belfry: chamfered square, one great arch a side holding twin lancets and an oculus, gabled hoods and corner pinnacles.
      const h = 4.6, e = h - .75, B = outward([[-e, -h], [e, -h], [h, -e], [h, e], [e, h], [-e, h], [-h, e], [-h, -e]]), big = (L) => (L > 3 ? [arch(L / 2, 5.3, 34.6, 44.3, { depth: .8, glass: 'pale', keepDepth: true, steps: near ? 10 : 6 })] : []);
      ring(B, 33.2, 45.4, (i, L) => big(L)); if (near) for (const [x, z] of B) k.lathe('trim', x * 1.01, z * 1.01, [[.34, 33.2], [.27, 34], [.27, 43.6], [.42, 44.2]], 6);
      for (let q = 0; q < 4; q++) k.within({ r: q * T }, () => {
        const back = -h + .74, lancet = (x, w, y0, y1) => k.poly('void', [[x - w, y0], [x + w, y0], [x + w, y1], [x + w * .7, y1 + w * .72], [x, y1 + w], [x - w * .7, y1 + w * .72], [x - w, y1]].map(([a, c]) => [a, c, back]), [0, 0, -1]);
        for (const x of [-1.2, 1.2]) lancet(x, .88, 35.4, 39.6); k.poly('void', circle(.72, near ? 12 : 8, 0, 41.9).map(([a, c]) => [a, c, back]), [0, 0, -1]);
        if (near) for (const x of [-2.3, 0, 2.3]) k.lathe('trim', x, back - .1, [[.2, 34.8], [.16, 35.4], [.16, 39.2], [.3, 39.7]], 6);
        k.within({ z: -h }, () => gable(0, 44.9, 3, 2.3, .75, 1.6, .42));
      });
      for (const a of [-1, 1]) for (const b of [-1, 1]) turret(a * 4.15, b * 4.15, .62, 46, 48, 1.7);
      k.band('trim', B, 45.2, 46, .5); k.flat('trim', offset(B, .5), 46); ring(oct(4), 46, 49.6, (i, L) => (i % 2 ? [{ u: L / 2, w: .9, y0: 47.9, y1: 48.8, depth: .3 }] : []), { plain: true }); k.band('trim', oct(4), 49.3, 49.8, .3, { lid: true });
      k.lathe('dome', 0, 0, [[4.1, 49.8], [3.95, 51.4], [3.3, 53], [2.1, 54.2], [.7, 54.8], [0, 54.9]], near ? 16 : 8, { from: Math.PI / 8 }); k.lathe('trim', 0, 0, [[.5, 54.6], [.42, 55.2], [0, 55.4]], near ? 8 : 5); cross(0, 0, 55.2, 3);
    });
    k.within({ x: 0, z: FZ - .9, r: Math.PI }, () => {
      const w = X - H, big = arch(w, 9.4, 1.5, 21.8, { depth: 8, glass: 'pale', side: 'pale', keepDepth: true });
      k.wall('pale', [-w, 0], [w, 0], 0, 31, [big]); k.courses('dark', [-w, 0], [w, 0], 0, 23.6, [big], { ...rows, from: .5, rim: 1.1 });
      k.archivolt('trim', [-w, 0], [w, 0], w, 17.1, 4.72, .6, .3, { steps: near ? 14 : 8 }); if (near) k.archivolt('dark', [-w, 0], [w, 0], w, 17.1, 5.32, .5, .16, { steps: 14 });
      // Recess: portal with its tympanum, tribune and rose.
      k.within({ z: 7.86 }, () => { k.poly('door', [[-1.7, 1.5, 0], [1.7, 1.5, 0], [1.7, 6.2, 0], [-1.7, 6.2, 0]], [0, 0, -1]); if (near) { k.archivolt('dark', [-w, 0], [w, 0], w, 6.6, 2.1, .9, .5, { steps: 10 }); k.block('trim', [0, 11.2, -.5], [9.3, .7, 1.1], { skip: 's' }); } for (const x of [-2.6, 0, 2.6]) k.poly('void', [[x - .8, 12.4, 0], [x + .8, 12.4, 0], [x + .8, 15.4, 0], [x + .5, 16, 0], [x - .5, 16, 0], [x - .8, 15.4, 0]], [0, 0, -1]); k.poly('void', circle(1.35, near ? 14 : 8, 0, 18.7).map(([x, y]) => [x, y, 0]), [0, 0, -1]); });
      if (near) for (let y = 2.4; y < 16.5; y += PITCH) for (const s of [-1, 1]) k.quad('dark', [s * 4.6, y, .3], [s * 4.6, y, 7.7], [s * 4.6, y + .72, 7.7], [s * 4.6, y + .72, .3], [-s, 0, 0]);
      const gal = bays(near ? 8 : 6, .5, 2 * w - .5, { w: near ? .82 : 1.1, y0: 25.4, y1: 28.2, arch: true, depth: .3, glass: 'void', keepDepth: true });
      k.within({ z: -.35 }, () => { k.wall('pale', [-w, 0], [w, 0], 24.4, 29.4, gal); k.block('trim', [0, 24.1, .1], [2 * w, .6, 1], { skip: 's' }); k.block('trim', [0, 29.7, .1], [2 * w, .6, 1.1], { skip: 's' }); k.block('pale', [0, 30.7, .4], [2 * w, 1.4, .5], { skip: 'b' }); });
      k.quad('roof', [-w, 31, 0], [w, 31, 0], [w, 31, 10], [-w, 31, 10], [0, 1, 0]);
    });
    k.quad('pale', [-(X - H), 20, TZ - H], [X - H, 20, TZ - H], [X - H, 31, TZ - H], [-(X - H), 31, TZ - H], [0, 0, -1]);
    // Stairs, and the two low chapels beside the towers.
    for (let i = 0; i < 5; i++) k.block('step', [0, 1.5 - .15 - i * .3, FZ + 2.4 + i * .45 - 1], [30 + i * 1, .3, 4.8 + i * .9 - 2], { skip: 'b' });
    for (const s of [-1, 1]) k.within({ x: s * 16.2, z: 57.4 }, () => { ring(oct(4.2), 0, 9.6, (i, L) => [arch(L / 2, 1.3, 4, 7.6)]); cornice(oct(4.2), 10.1, .35, .6); k.spire('dome', oct(4.55), 10.1, 13.8); k.lathe('trim', 0, 0, [[.4, 13.4], [.5, 14.2], [0, 15.2]], 6); });

    // Crossing: square base with corner turrets, transepts under their own domes, then the choir.
    const S = 12.2, base = rect(2 * S, 2 * S); ring(base, 0, 36, null, { from: 24.5, plain: true }); cornice(base, 36.6, .5, .8); k.flat('roof', offset(base, .5), 36.6);
    for (const a of [-1, 1]) for (const b of [-1, 1]) turret(a * 10.6, b * 10.6, 1.25, 36.6, 41.6, 3.2);
    domed(0, 0, 11, 36.6, 45, 11.2, { w: .42, y0: 38.6, y1: 43.8 }, 10);
    for (const s of [-1, 1]) {
      k.within({ x: s * 20, z: -.6 }, () => { const q = rect(16, 19); const R = outward(q); R.forEach((p, i) => { const c = R[(i + 1) % 4], L = Math.hypot(c[0] - p[0], c[1] - p[1]), nx = (c[1] - p[1]) / L; if (nx * s < -.5) return; const face = nx * s > .5; wall(p, c, 0, 27.4, face ? [arch(L / 2, 3, 1, 7), ...[-1, 0, 1].map((e) => arch(L / 2 + e * 2.9, 1.7, 11.5, 16.4)), arch(L / 2, 3.2, 19.6, 25)] : [arch(L * (s * (p[1] < 0 ? 1 : -1) > 0 ? .7 : .3), 2, 12, 17.6)]); if (face) k.within({ x: p[0], z: p[1], r: Math.atan2(c[1] - p[1], c[0] - p[0]) }, () => gable(L / 2, 25.9, 5, 4.4, near ? .82 : 1.05, 2.6)); });
        cornice(q, 28, .5, .7); k.flat('roof', offset(q, .5), 28); for (const b of [-1, 1]) turret(s * 7, b * 8.5, 1.05, 28, 32.4, 2.6); });
      domed(s * 19.5, -.6, 7.1, 28, 35.4, 6.8, { w: .44, y0: 29.6, y1: 34.2 }, 0);
      // Low choir aisle with its rounded end.
      k.within({ x: s * 18.6, z: -23.4 }, () => { const R = outward(rect(12.6, 27)); R.forEach((p, i) => { const c = R[(i + 1) % 4], L = Math.hypot(c[0] - p[0], c[1] - p[1]), nx = (c[1] - p[1]) / L, nz = (p[0] - c[0]) / L; if (nx * s < -.5 || nz > .5) return; wall(p, c, 0, 14.4, nx * s > .5 ? bays(5, 1.5, L - 1.5, arch(0, 1.8, 5.2, 10.8)) : []); }); cornice(rect(12.6, 27), 15, .4, .6); k.quad('roof', [s * 6.7, 15, -13.9], [s * 6.7, 15, 13.5], [-s * 6.3, 17.6, 13.5], [-s * 6.3, 17.6, -13.9], [0, 1, 0]); for (const z of [-13.9, 13.5]) k.poly('pale', [[s * 6.3, 15, z], [-s * 6.3, 15, z], [-s * 6.3, 17.6, z]], [0, 0, z]); });
      apse(s * 18.6, -36.8, 5, near ? 6 : 4, 0, 12.6, 3, { w: 1.4, y0: 5, y1: 10 });
    }
    k.within({ z: -23.7 }, () => { ring(rect(2 * S, 23.6), 0, 27.4, (i, L) => (L > 24.5 ? bays(3, 6, L - 2, arch(0, 2, 19.6, 25)) : []), { from: 15.8 }); const top = rect(2 * S, 23.1, 0, .25); cornice(top, 28, .5, .7); k.flat('roof', offset(top, .5), 28); }); // its cornice stops against the apse roof
    domed(0, -20.4, 7.1, 28, 35.4, 6.8, { w: .44, y0: 29.6, y1: 34.2 }, 0); for (const s of [-1, 1]) turret(s * 10.8, -33, 1.25, 28, 33, 2.8);
    // Great apse with its high arcade, ambulatory, radiating chapels, axial chapel.
    apse(0, -35.5, 11.4, near ? 12 : 8, 14, 27.4, 3.4, { w: near ? 1.7 : 2.4, y0: 21, y1: 25.6 }); apse(0, -36, 16, near ? 12 : 8, 0, 14.4, 4.6, null);
    for (const t of [-72, -36, 36, 72]) { const r = t * Math.PI / 180; apse(16.2 * Math.sin(r), -36 - 16.2 * Math.cos(r), 4.3, near ? 5 : 3, 0, 11.4, 2.4, { w: 1.3, y0: 4.6, y1: 9, every: near ? 2 : 1, at: near ? 1 - 1 : 0 }, 3.5, r); }
    k.within({ z: -58.5 }, () => { const q = rect(10.4, 15); ring(q, 0, 13, (i, L) => (L > 11 ? bays(2, 2.4, L - 1, arch(0, 1.7, 4.6, 9.8)) : [])); cornice(q, 13.6, .4, .6); k.flat('roof', offset(q, .4), 13.6); for (const a of [-1, 1]) for (const b of [-1, 1]) turret(a * 4.7, b * 7, .8, 13.6, 16, 1.6); });
    apse(0, -66, 4.2, near ? 5 : 3, 0, 10.4, 2, { w: 1.2, y0: 4.4, y1: 8.4 }); domed(0, -60, 4.4, 13.6, 19, 4.2, { w: .42, y0: 15, y1: 18 }, 0);
    // Low sacristy court, tiled.
    k.within({ x: 34, z: -16 }, () => { k.prism('plain', rect(9, 26), 0, 7, { top: false }); k.within({ r: T }, () => k.roof('tiles', 26.6, 9.6, 7, 1.8, { hip: 4 })); });
  });
  return k.finish();
}

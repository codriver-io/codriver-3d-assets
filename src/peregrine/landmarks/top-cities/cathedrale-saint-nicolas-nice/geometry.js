import { masonry, rect, circle, outward, offset } from './cathedrale-saint-nicolas-nice-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { roof: 'brick', void: 'glass', mosaic: 'tent' } }), { near } = k, PI = Math.PI;
  // Keel arch (kokoshnik) outline, foot left over the point to foot right.
  const keel = (w, h, y, x = 0) => [[-.5, 0], [-.5, .34], [-.45, .52], [-.31, .7], [-.12, .84], [0, 1], [.12, .84], [.31, .7], [.45, .52], [.5, .34], [.5, 0]].map(([a, b]) => [x + a * w, y + b * h]);
  // Keel-shaped body standing on a face that looks to -Z, from z0 (front) back to z1.
  const body = (mat, pts, z0, z1, back = false) => {
    const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]), n = pts.length;
    for (let i = 0; i + 1 < n; i++) { const a = pts[i], b = pts[i + 1]; k.poly(mat, [[a[0], a[1], z0], [b[0], b[1], z0], [c[0], pts[0][1], z0]], [0, 0, -1]); if (back) k.poly(mat, [[a[0], a[1], z1], [b[0], b[1], z1], [c[0], pts[0][1], z1]], [0, 0, 1]); k.quad(mat, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [a[1] - b[1], b[0] - a[0], 0]); }
  };
  // White keel-shaped frame round an arched opening (inner width w, crown y1), on a face that looks to -Z.
  const frame = (mat, x, y0, w, y1, t, by) => {
    const s = y1 - w / 2, inn = [[-w / 2, y0], ...Array.from({ length: 9 }, (_, i) => { const a = PI - i * PI / 8; return [w / 2 * Math.cos(a), s + w / 2 * Math.sin(a)]; }), [w / 2, y0]], W = w + 2 * t, out = keel(W, y1 - y0 + t * 2.1, y0); out[1][1] = s; out[9][1] = s; out[2] = [-W * .47, s + w * .3]; out[8] = [W * .47, s + w * .3]; out[3] = [-W * .33, y1 + t * .25]; out[7] = [W * .33, y1 + t * .25]; out[4] = [-W * .12, y1 + t * 1.05]; out[6] = [W * .12, y1 + t * 1.05];
    for (let i = 0; i < 10; i++) { const [a, b, c, d] = [inn[i], inn[i + 1], out[i + 1], out[i]].map((p) => [p[0] + x, p[1]]); k.quad(mat, [a[0], a[1], -by], [b[0], b[1], -by], [c[0], c[1], -by], [d[0], d[1], -by], [0, 0, -1]); k.quad(mat, [d[0], d[1], -by], [c[0], c[1], -by], [c[0], c[1], 0], [d[0], d[1], 0], [d[1] - c[1], c[0] - d[0], 0]); if (near) k.quad(mat, [a[0], a[1], -by], [b[0], b[1], -by], [b[0], b[1], 0], [a[0], a[1], 0], [b[1] - a[1], a[0] - b[0], 0]); }
  };
  const sides = [[0, -1, 0], [1, 0, PI / 2], [0, 1, PI], [-1, 0, -PI / 2]], by = near ? .26 : .56;
  const cross = (y, h) => { const t = near ? .13 : .26; k.block('gold', [0, y + h / 2, 0], [t, h, t]); k.block('gold', [0, y + h * .68, 0], [t, t, h * .55], { skip: '' }); if (near) k.block('gold', [0, y + h * .85, 0], [t, t, h * .28], { skip: '' }); };
  // Onion dome: green glazed scales wound in a spiral, a gilded tip, a cross.
  const onion = (mat, alt, r, y0, h, tall) => {
    const P = [[.74, 0], [.9, .1], [1, .24], [.99, .36], [.88, .48], [.66, .59], [.42, .68], [.24, .76]].map(([a, b]) => [a * r, y0 + b * h]), n = near ? (r > 3 ? 24 : 16) : r > 3 ? 12 : 8;
    if (!near || !alt) k.lathe(mat, 0, 0, P, n);
    else for (let j = 0; j + 1 < P.length; j++) for (let i = 0; i < n; i++) {
      const at = (q, m) => { const t = (i + q) / n * 2 * PI + (j + m) * .22, [R, y] = P[j + m]; return [R * Math.cos(t), y, R * Math.sin(t)]; }, no = (q, m) => { const t = (i + q) / n * 2 * PI + (j + m) * .22, a = P[Math.max(0, j + m - 1)], b = P[Math.min(P.length - 1, j + m + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L * Math.cos(t), (a[0] - b[0]) / L, (b[1] - a[1]) / L * Math.sin(t)]; };
      k.smooth(i % 2 ? alt : mat, [at(0, 0), at(0, 1), at(1, 1), at(1, 0)], [no(0, 0), no(0, 1), no(1, 1), no(1, 0)]);
    }
    k.lathe('gold', 0, 0, [[.24 * r, y0 + .76 * h], [.12 * r, y0 + .86 * h], [.05 * r + .03, y0 + h]], near ? 10 : 6); cross(y0 + h - .1, tall);
  };
  const drum = (r, n, y0, y1, w, every) => { const c = outward(circle(r, n, 0, 0, PI / n)); k.walls('white', c, y0, y1, (i, L) => (i % every ? [] : [{ u: L / 2, w, y0: y0 + (y1 - y0) * .42, y1: y1 - .75, arch: true, depth: .28, side: 'brick' }]), { keep: true }); if (near) k.band('white', c, y1 - .4, y1, .28, { under: true }); if (near) c.forEach((p, i) => { if (i % every) { const q = c[(i + 1) % n], t = Math.atan2(p[1] + q[1], p[0] + q[0]), R = Math.hypot(p[0] + q[0], p[1] + q[1]) / 2; k.block('brick', [Math.cos(t) * (R + .02), (y0 + y1) / 2 + .6, Math.sin(t) * (R + .02)], [.5, (y1 - y0) * .42, w], { r: t, skip: '' }); } }); };

  k.within({ r: -29.8 * PI / 180 }, () => {
    // ---- Nave block: white base, brick, a green majolica frieze under a white cornice, tiled skirt roof.
    const B = rect(21.9, 20.4, 10.05, .5), cube = [11.3, 1.1];
    const win = { w: 1.15, y0: 2.6, y1: 5.2, arch: true, depth: .3, side: 'white' }, us = [3.2, 6.9, 14.9, 18.6], door = { u: 10.95, w: 2.1, y0: 1.2, y1: 5.3, arch: true, depth: .5, glass: 'void', side: 'white' };
    k.walls('white', B, 0, 2.5, (i) => (i % 2 ? [] : [{ ...door, y1: 2.5, arch: false }])); k.walls('brick', B, 2.5, 8.7, (i) => (i % 2 ? [] : [...us.map((u) => ({ ...win, u })), { ...door, y0: 2.5 }])); k.walls('white', B, 8.7, 11.7);
    k.band('white', B, 2.05, 2.5, near ? .25 : .56); k.band('white', B, 8.7, 9.15, by + .02, { under: true }); k.band('tile', B, 9.35, 10.2, by, { under: true }); k.band('white', B, 10.6, 11.9, .6, { under: true });
    for (const [z, r] of [[-9.7, 0], [10.7, PI]]) k.within({ x: 10.05, z, r }, () => {
      const m = r ? -1 : 1; for (const u of us) frame('white', m * (u - 10.95), 2.45, 1.15, 5.2, near ? .42 : .5, by); frame('white', 0, 1.9, 2.1, 5.3, .65, by + .1); for (let i = 0; i < 4; i++) k.block('white', [0, .15 + i * .3, -.35 - (3 - i) * .4], [3.4 + (3 - i) * .5, .3, .7 + (near ? 0 : 0)], { skip: 'bs' });
      body('white', keel(5.6, 2.9, 11.6), -.62, 1.1, true); body('tile', keel(3.4, 1.7, 12), near ? -.9 : -1.2, -.62);
    });
    k.within({ x: 21, z: .5, r: PI / 2 }, () => body('white', keel(5, 2.7, 11.6), -.62, 1.1, true));
    k.loft('roof', B, 11.7, rect(13.4, 13.4, ...cube), 13.9);
    // ---- Low sanctuary at the east end.
    const S = [[21, -8.3], [25.7, -8.3], [25.7, -2.6], [25.1, -2.6], [25.1, 4.1], [25.5, 4.1], [25.5, 9.8], [21, 9.8]];
    S.slice(0, -1).forEach((a, i) => { const c = S[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]), o = (i === 1 || i === 5 ? [L / 2] : i === 3 ? [1.2, 3.35, 5.5] : i % 6 ? [] : [L / 2]).map((u) => ({ u, w: 1, y0: 2.5, y1: 4.4, arch: true, depth: .3, side: 'white' })); k.wall('white', a, c, 0, 1.9); k.wall('brick', a, c, 1.9, 5.2, o); k.wall('white', a, c, 5.2, 6.1); });
    k.flat('white', S, 6.1); for (const z of [-5.6, 7]) k.block('roof', [23.1, 6.4, z], [4, .6, 4.4]);

    // ---- The main cube: chamfered corners, triple windows, frieze, cornice.
    k.within({ x: cube[0], z: cube[1] }, () => {
      const h = 6.35, q = 1.15, C = outward([[-h + q, -h], [h - q, -h], [h, -h + q], [h, h - q], [h - q, h], [-h + q, h], [-h, h - q], [-h, -h + q]]), Y = 22.7;
      const three = [-1.55, 0, 1.55];
      k.walls('brick', C, 12.2, 20.6, (i, L) => (L < 3 ? [] : three.map((d) => ({ u: L / 2 + d, w: .9, y0: 16.4, y1: 19, arch: true, depth: .3, side: 'white' })))); k.walls('white', C, 20.6, Y);
      k.band('white', C, 13.3, 14.7, near ? .35 : .6, { under: true }); k.band('white', C, near ? 20.6 : 20.48, 20.95, by, { under: true }); k.band('tile', C, 21.05, 21.85, by, { under: true }); k.band('white', C, 21.95, Y, .6, { under: true }); k.flat('white', C, Y);
      for (const [x, z, r] of sides) k.within({ x: x * h, z: z * h, r }, () => {
        for (const d of three) frame('white', d, 16.2, .9, 19, .3, by); k.block('white', [0, 15.95, -by / 2], [5.4, .5, by], { skip: 's' });
        // Kokoshniks between the corner domes.
        for (const d of near ? [-1.5, 1.5] : [0]) { body('white', keel(near ? 2.9 : 5.4, near ? 2.2 : 2.5, Y - .05, d), .15, 1.6, true); body('tile', near ? keel(1.7, 1.3, Y + .1, d) : keel(3.2, 1.5, Y + .1, d), near ? -.12 : -.45, .15); }
      });
      // Main drum on a ring of kokoshniks, four corner drums.
      k.lathe('white', 0, 0, [[4.3, Y], [3.9, 24.2], [3, 25.4]], near ? 16 : 8); if (near) for (let i = 0; i < 8; i++) { const t = (i + .5) * PI / 4; k.within({ x: Math.cos(t) * 3.75, z: Math.sin(t) * 3.75, r: t + PI / 2 }, () => { body('white', keel(2.4, 1.7, 23.9), -.1, 1, true); body('tile', keel(1.4, 1, 24.05), -.36, -.1); }); }
      drum(2.95, 16, 24.6, 32.4, .55, 2); onion('dome', 'tile', 3.6, 32.3, 8.5, 2.2);
      for (const x of [-4.05, 4.05]) for (const z of [-4.05, 4.05]) k.within({ x, z }, () => { k.lathe('white', 0, 0, [[2.05, Y], [1.95, 23.7], [1.4, 24.6]], near ? 12 : 8); if (near) for (let i = 0; i < 4; i++) { const t = (i + .5) * PI / 2; k.within({ x: Math.cos(t) * 1.75, z: Math.sin(t) * 1.75, r: t + PI / 2 }, () => body('tile', keel(1.2, .9, 23.1), -.35, .2)); } drum(1.38, 8, 24.3, 29.3, .5, near ? 2 : 2); onion('dome', 'tile', 2, 29.2, 4.4, 1.7); });
    });

    // ---- West front: the icon niche in a keel arch, and the open belfry over it.
    const F = rect(6, 10.85, -2.55, .47), fx = -5.55;
    k.walls('white', F, 0, 5.2, (i, L) => (i !== 3 ? [] : [-3.1, 3.1].map((d) => ({ u: L / 2 + d, w: .8, y0: 2.4, y1: 4.8, arch: true, depth: .3, side: 'white' })))); k.walls('brick', F, 5.2, 14.4, (i, L) => (i !== 3 ? [] : [...(near ? [{ u: L / 2, w: 3.9, y0: 5.2, y1: 12.6, arch: true, depth: .85, glass: 'mosaic', side: 'white' }] : [{ u: L / 2, w: 3.6, y0: 9.4, y1: 12.6, arch: true, glass: 'mosaic' }, ...[-1.2, 0, 1.2].map((d) => ({ u: L / 2 + d, w: .8, y0: 5.5, y1: d ? 8.2 : 8.8, arch: true }))])]));
    k.band('white', F, 1.5, 1.9, near ? .25 : .56); k.band('white', F, 13.9, 14.6, near ? .4 : .6, { under: true });
    k.within({ x: fx, z: .47, r: -PI / 2 }, () => {
      frame('white', 0, 4.8, 3.9, 12.6, near ? .45 : .6, .6); if (near) frame('gold', 0, 9.6, 5, 13.05, .12, .9); for (const d of [-3.1, 3.1]) frame('white', d, 2.2, .8, 4.8, .3, by);
      if (near) { body('tile', keel(3.8, 5.6, 5), .55, .85); for (const d of [-1.15, 0, 1.15]) { body('white', keel(1.02, d ? 3.7 : 4.3, 5.4, d), .28, .55); body('glass', keel(.62, d ? 3 : 3.6, 5.6, d), .02, .28); } } k.block('white', [0, 4.6, -.35], [5, .5, .7], { skip: 's' });
    });
    const T0 = rect(5.9, 7.9, -2.55, .6); k.loft('white', F, 14.6, T0, 15.8); k.walls('brick', T0, 15.8, 21.4, (i, L) => [{ u: L / 2, w: i % 2 ? 3.2 : 2.6, y0: 16.7, y1: 20.6, arch: true, depth: near ? 1 : .3, glass: 'void', side: 'white' }]);
    k.band('white', T0, 15.8, 16.5, near ? .3 : .56, { under: true });
    k.within({ x: -2.55, z: .6 }, () => {
      for (const [x, z, r] of sides) k.within({ x: x * 2.95, z: z * 3.95, r }, () => { const w = x ? 3.2 : 2.6, W = x ? 7.4 : 5.4; frame('white', 0, 16.5, w, 20.6, .55, by + .04); if (near) { k.block('white', [0, 17, -.1], [w, .8, .24], { skip: 's' }); k.lathe('gold', 0, .6, [[.62, 18.3], [.4, 18.8], [.3, 19.5], [0, 19.8]], 8); } for (const s of [-1, 1]) k.block('white', [s * (W / 2 - .2), 18.95, -by / 2], [.9, 4.9, by], { skip: 'sb' }); });
      // Two crossing keel vaults close the belfry.
      k.block('white', [0, 21.5, 0], [6.3, .3, 8.3], { skip: '' }); body('white', keel(5.6, 2.5, 21.6), -4.25, 4.25, true); k.within({ r: PI / 2 }, () => body('white', keel(7.4, 2.5, 21.6), -3.2, 3.2, true));
      if (near) for (const [x, z, r] of sides) k.within({ x: x * 3.2, z: z * 4.25, r }, () => body('tile', keel(x ? 5 : 3.8, 1.75, 21.75), -.27, 0));
      k.within({ x: -.1, z: .1 }, () => { k.lathe('white', 0, 0, [[2.5, 22.4], [2.35, 23.6], [1.35, 24.7]], near ? 12 : 8); if (near) for (let i = 0; i < 8; i++) { const t = (i + .5) * PI / 4; k.within({ x: Math.cos(t) * 2.1, z: Math.sin(t) * 2.1, r: t + PI / 2 }, () => body('tile', keel(1.1, .8, 23.3), -.35, .2)); } drum(1.25, 8, 24.3, 28, .45, 2); onion('bulb', null, 1.75, 27.9, 3.9, 1.7); });
    });

    // ---- Two porches turned by 45 degrees: stout columns, open arches, blue tiled tents with a gilded eagle.
    for (const [x, z, r] of [[-5.1, -9.55, -PI / 4], [-5.4, 10.25, -3 * PI / 4]]) k.within({ x, z, r }, () => {
      const H = 3.12, R = rect(2 * H, 2 * H), I = rect(2 * H - 1.7, 2 * H - 1.7), arch = (w) => (i, L) => (i === 2 ? [] : [{ u: L / 2, w: 3.3, y0: 5, y1: 6.9, arch: true, depth: w, glass: null, side: 'white' }]);
      k.prism('white', R, 0, 1.4); for (const d of [0, 1, 2, 3]) k.block('white', [0, .175 + d * .35, -H - .2 - (3 - d) * .4], [4.6, .35, .4 + .0], { skip: 'bs' });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { k.lathe('white', sx * 2.3, sz * 2.3, [[1.02, 1.4], [.98, 2.2], [.74, 2.5], [.7, 4.4], [.86, 4.7]], near ? 12 : 6); k.block('white', [sx * 2.3, 4.85, sz > 0 ? 2.05 : -2.3], [1.7, .3, sz > 0 ? 1.2 : 1.7], { skip: '' }); }
      k.walls('brick', R, 5, 9.4, arch(.85)); I.forEach((a, i) => { const c = I[(i + 1) % 4], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('white', c, a, 5, 8, i === 2 ? [] : [{ u: L / 2, w: 3.3, y0: 5, y1: 6.9, arch: true, depth: .02, glass: null }]); }); k.flat('white', I, 8, false); k.flat('white', R, 5, false, [[...I].reverse()]);
      k.wall('brick', [H, H - .05], [-H, H - .05], 1.4, 5, [{ u: H, w: 2, y0: 1.4, y1: 4.6, arch: true, depth: .3, glass: 'void' }]); k.quad('white', [-H, 1.4, H - .5], [H, 1.4, H - .5], [H, 5, H - .5], [-H, 5, H - .5], [0, 0, -1]);
      for (const [sx, sz, t] of sides) if (sz < 1) k.within({ x: sx * H, z: sz * H, r: t }, () => { const n = near ? 10 : 6; for (let i = 0; i < n; i++) { const p = (m, R) => { const a = PI - m * PI / n; return [R * Math.cos(a), 5.25 + R * Math.sin(a)]; }, a = p(i, 1.66), b = p(i + 1, 1.66), c = p(i + 1, 2.25), d = p(i, 2.25); k.quad('white', [...a, -by], [...b, -by], [...c, -by], [...d, -by], [0, 0, -1]); k.quad('white', [...d, -by], [...c, -by], [...c, 0], [...d, 0], [d[1] - c[1], c[0] - d[0], 0]); if (near) k.quad('white', [...a, -by], [...b, -by], [...b, 0], [...a, 0], [b[1] - a[1], a[0] - b[0], 0]); } if (near) body('mosaic', keel(.9, 1.1, 7.9), -.27, 0); });
      k.walls('white', R, 9.4, 10.2); k.band('white', R, 9.3, 10.1, near ? .45 : .6, { under: true }); k.band('gold', R, 10.1, 10.4, near ? .7 : .75, { under: true, lid: true });
      k.lathe('white', 0, 0, [[3.45, 10.4], [2.75, 11.3], [2.5, 12.2]], 8, { from: PI / 8, facet: true }); for (const [sx, sz, t] of sides) k.within({ x: sx * 2.75, z: sz * 2.75, r: t }, () => { body('white', keel(1.2, 1.9, 11), -.1, .9, true); if (near) body('void', keel(.6, .9, 11.25), -.36, -.1); });
      const e = (i, q, y) => { const t = PI / 8 + (i + q) * PI / 4, s = (y - 12.2) / 8.2, R = 2.4 + (.26 - 2.4) * s; return [R * Math.cos(t), y, R * Math.sin(t)]; };
      for (let i = 0; i < 8; i++) { const m = PI / 4 * (i + 1); k.quad('tent', e(i, 0, 12.2), e(i, 1, 12.2), e(i, 1, 20.4), e(i, 0, 20.4), [Math.cos(m), .25, Math.sin(m)]); if (near) { const t = PI / 8 + i * PI / 4, out = (p, o, w) => [p[0] + Math.cos(t) * o - Math.sin(t) * w, p[1], p[2] + Math.sin(t) * o + Math.cos(t) * w]; const a = e(i, 0, 12.2), b = e(i, 0, 20.4); for (const s of [-1, 1]) k.quad('white', out(a, -.04, s * .16), out(a, .2, 0), out(b, .14, 0), out(b, -.02, s * .07), [Math.cos(t) - s * Math.sin(t), .2, Math.sin(t) + s * Math.cos(t)]); } }
      k.lathe('gold', 0, 0, [[.3, 20.3], [.42, 20.6], [.2, 20.95], [.26, 21.3], [.12, 21.9], [0, 22.1]], near ? 8 : 5); k.block('gold', [0, 21.45, 0], [near ? 1.3 : 1.5, .5, near ? .14 : .3], { skip: '', r: PI / 4 });
    });
  });
  void offset; return k.finish();
}

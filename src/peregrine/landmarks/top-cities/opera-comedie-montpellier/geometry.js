import { masonry, rect, bays } from './opera-comedie-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: -Z is the front on place de la Comédie, y = 0 the square. The plan widens towards the back.
const half = (z) => 16.8 + (z + 37) / 74 * 6.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rough: 'stone', zinc2: 'zinc' } }), { near } = k;
  const FZ = -37, BZ = 37, FM = -37.7, PY = 18.6;
  /** Two-storey elevation: rusticated base with round arches, piano nobile with pediments, small attic openings. */
  const elevation = (a, c, list, { y = 17.4, big = true } = {}) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]);
    k.wall('stone', a, c, 0, y, list.flatMap((u) => [...(big ? [{ u, w: 2.8, y0: 2.6, y1: 7.4, arch: true, depth: .35, glass: 'dark' }] : [{ u, w: 1.8, y0: .3, y1: 4.8, depth: .4, glass: 'door' }]), { u, w: 1.45, y0: 9.8, y1: 12.5, depth: .3, mull: 1, bar: .06 }, ...(near ? [{ u, w: 1.5, y0: 14.4, y1: 14.9, depth: .2, glass: 'dark' }] : [])]));
    k.face(a, c, () => { k.slab('trim', 0, L, 0, 1.9, .2, 'b'); k.slab('trim', 0, L, 8.4, 9.1, .3); k.slab('trim', 0, L, y - 1, y - .5, .35); k.slab('trim', 0, L, y - .5, y + .1, .85); if (near) for (const h of [3.1, 4.2, 5.3, 6.4, 7.5]) { let from = 0; for (const u of [...list, L + 2]) { const to = Math.min(L, u - (big ? 1.75 : 1.4)); if (to - from > .4) k.slab('rough', from, to, h, h + .5, .12); from = u + (big ? 1.75 : 1.4); } }
      for (const u of list) { k.slab('trim', u - 1.05, u - .75, 9.7, 12.6, .15); k.slab('trim', u + .75, u + 1.05, 9.7, 12.6, .15); if (near) { k.hood('trim', u, 2.5, 12.6, 'tri', .8, .35); if (big) k.archivolt('trim', [0, 0], [L, 0], u, 6, 1.4, .4, .2); k.slab('trim', u - .3, u + .3, 7.2, 8.4, .3); } } });
  };
  const roofRing = (ring, y, mat = 'zinc') => k.flat(mat, ring, y);
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Front: rusticated corner pavilions, a projecting middle with three great arches between Corinthian columns.
    const w = half(FZ), M = 12.3, y = 20.4; for (const s of [-1, 1]) { const a = s < 0 ? [-w, FZ] : [M, FZ], c = s < 0 ? [-M, FZ] : [w, FZ], u = s < 0 ? w - 14.4 : 14.4 - M; k.wall('stone', a, c, 0, y, [{ u, w: 1.8, y0: .3, y1: 4.6, depth: .4, glass: 'door' }, { u, w: 1.4, y0: 9.9, y1: 13.3, depth: .35, mull: 1, bar: .06 }]); k.face(a, c, (L) => { k.slab('trim', 0, L, 8.6, 9.3, .35); k.hood('trim', u, 2.9, 13.5, 'tri', 1, .4); for (const d of [-1.05, 1.05]) k.slab('trim', u + d - .2, u + d + .2, 9.8, 13.5, .2); if (near) for (let i = 0; i < 9; i++) for (const e of [0, L - .7]) k.slab('rough', e, e + (i % 2 ? .7 : .45), 9.7 + i * .95, 10.2 + i * .95, .12); if (near) for (const h of [1.6, 2.7, 3.8, 4.9, 6, 7.1]) for (const [p, q] of h < 4.6 ? [[0, u - 1.05], [u + 1.05, L]] : [[0, L]]) k.slab('rough', p, q, h, h + .55, .1); k.slab('trim', u - 1.2, u + 1.2, 15.4, 16.4, .1); k.slab('trim', 0, L, y - 1, y - .5, .4); k.slab('trim', 0, L, y - .5, y + .2, 1); k.slab('trim', 0, L, y + .2, y + .9, .1, '', -.3); }); }
    for (const s of [-1, 1]) k.wall('stone', ...(s < 0 ? [[-M, FZ], [-M, FM]] : [[M, FM], [M, FZ]]), 0, y);
    k.wall('stone', [-M, FM], [M, FM], 0, y, [-6.1, 0, 6.1].flatMap((d) => [{ u: M + d, w: 2.9, y0: 1.3, y1: 6.9, depth: .6, glass: 'door' }, { u: M + d, w: 3.3, y0: 9.4, y1: 16.9, arch: true, steps: 8, depth: .9, mull: 2, bar: .09 }]));
    k.face([-M, FM], [M, FM], (L) => { k.slab('trim', 0, L, 8.4, 9.3, .8); if (near) for (const h of [1.8, 2.9, 4, 5.1, 6.2, 7.3]) for (const [p, q] of [[0, 4.4], [8, 10.5], [14.1, 16.6], [20.2, L]]) k.slab('rough', p, q, h, h + .55, .1);
      for (const x of [-11.2, -9.2, -3.05, 3.05, 9.2, 11.2]) { if (near) k.column('trim', M + x, -.35, .52, 9.3, 18.3, { seg: 10 }); else k.slab('trim', M + x - .46, M + x + .46, 9.3, 18.3, .75); }
      for (const d of [-6.1, 0, 6.1]) { k.archivolt('trim', [0, 0], [L, 0], M + d, 15.25, 1.65, .5, .22, { steps: 8 }); for (const s of [-1, 1]) { k.lathe('trim', M + d + s * 2.15, -.3, [[.26, 9.4], [.22, 14.6]], near ? 7 : 4); k.slab('trim', M + d + s * 2.15 - .4, M + d + s * 2.15 + .4, 14.6, 15.2, .6); } k.balustrade('trim', M + d - 2, M + d + 2, 9.3, .95, { z: -.65, pitch: .42 }); k.slab('trim', M + d - 1.8, M + d + 1.8, 6.9, 7.3, .3); if (near) k.boss('trim', M + d, 7.8, -.05, .5, .55, .3, 0, 7); }
      k.slab('trim', 0, L, 18.3, 18.8, .55); k.slab('trim', M - 3, M + 3, 18.95, 19.5, .12); k.slab('trim', 0, L, y - .7, y - .2, .8); k.slab('trim', 0, L, y - .2, y + .5, 1.35); });
    // Attic with balustrade, small gables, urns, and the winged group round the clock.
    k.within({ x: 0, z: FM + .9 }, () => { for (const [p, q] of [[-12, -8.4], [8.4, 12]]) k.block('trim', [(p + q) / 2, y + 1.1, 0], [q - p, 1.6, 1.2]); k.block('trim', [0, y + .7, .1], [17, .9, .9]); for (const [p, q] of [[-8.4, -3.2], [3.2, 8.4]]) k.balustrade('trim', p, q, y + 1.1, .95, { z: .1, pitch: .42 }); k.block('trim', [0, y + 1.2, 0], [6.4, 1.8, 1.4]);
      for (const x of [-9.4, -11.4, 9.4, 11.4]) k.lathe('trim', x, 0, [[.18, y + 1.9], [.3, y + 2.3], [.34, y + 2.8], [.12, y + 3.1], [0, y + 3.4]], near ? 7 : 4);
      // Clock in a cartouche between two winged figures, a crown above and a bust at either end.
      { const by = (s, l) => l.map((r) => r.map(([u, v]) => [s * u, y + 1.8 + v])), n = near ? 14 : 8, oval = Array.from({ length: n }, (_, i) => [1.75 * Math.cos(i / n * 2 * Math.PI), 1.75 + 1.85 * Math.sin(i / n * 2 * Math.PI)]); k.relief('trim', by(1, [oval, [[-1, 3.3], [1, 3.3], [.75, 4.5], [0, 4.9], [-.75, 4.5]]]), -.75, .55, { back: true });
        for (const s of [-1, 1]) k.relief('trim', by(s, [[[1.4, 0], [2.7, 0], [2.6, 1.6], [2.1, 2.6], [1.5, 2.3]], [[1.75, 2.5], [2.3, 2.45], [2.3, 3.05], [2, 3.25], [1.7, 3]], [[2.2, 2.2], [3.1, 2], [4.2, 3.5], [3.9, 3.9], [2.9, 3.4]], [[2.8, 0], [3.8, 0], [3.7, 1.1], [3.3, 1.6], [2.9, 1.2]]]), -.5, .4, { back: true });
        k.disc('trim', 0, y + 3.55, -.89, 1.3); k.disc('dark', 0, y + 3.55, -1.01, .7); if (near) { k.block('trim', [0, y + 3.8, -1.05], [.09, .46, .05], { skip: 's' }); k.block('trim', [.2, y + 3.55, -1.05], [.36, .09, .05], { skip: 's' }); } } });
    for (const s of [-1, 1]) k.lathe('trim', s * (w - .9), FZ + .8, [[.55, y + .8], [.35, y + 1.2], [.65, y + 1.9], [.5, y + 2.5], [.15, y + 2.8], [0, y + 3.3]], near ? 8 : 5);
    // Steps in front.
    const st = near ? 6 : 2; for (let i = 0; i < st; i++) { const h = 1.25 * (i + 1) / st, z0 = FM - 4 + i * 2.2 / st; k.block('trim', [0, h / 2, (z0 + FM) / 2], [23 - i * .02, h, FM - z0], { skip: 'bs' }); }
    // Sides of the front block, then the long sides and the back.
    const F2 = -28.4, B2 = 31.6, L = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]); for (const s of [-1, 1]) {
      const p = [s * half(FZ), FZ], q = [s * half(F2), F2], r = [s * half(B2), B2], t = [s * half(BZ), BZ], go = (a, c) => (s > 0 ? [a, c] : [c, a]);
      elevation(...go(p, q), [4.3], { y, big: false }); k.face(...go(p, q), (l) => k.slab('trim', 0, l, y + .2, y + .9, .1, '', -.3)); k.wall('stone', ...(s > 0 ? [q, [s * 12.5, F2]] : [[s * 12.5, F2], q]), 17.4, y);
      const n = 12, l = L(q, r); elevation(...go(q, r), Array.from({ length: n }, (_, i) => l * (i + .5) / n)); elevation(...go(r, t), [2.7], { y: PY, big: false }); }
    const b = half(BZ), pav = 6.2; elevation([b, BZ], [b - pav, BZ], [3.1], { y: PY, big: false }); elevation([b - pav, BZ], [-b + pav, BZ], bays(7, .3, 2 * (b - pav) - .3, {}).map((o) => o.u)); elevation([-b + pav, BZ], [-b, BZ], [3.1], { y: PY, big: false });
    // The two rear pavilions stand a little higher than the wall between them, under their own flat roofs.
    for (const s of [-1, 1]) { const q = [[s * half(B2), B2], [s * b, BZ], [s * (b - pav), BZ], [s * (b - pav), B2]]; k.walls('stone', q, 17.2, PY); k.flat('zinc', q, PY + .02); }
    // Roofs of the front block and of the lower ring round the hall.
    roofRing([[-M, FM], [M, FM], [M, FZ], [-M, FZ]], y + .1, 'deck'); roofRing([[-w, FZ], [w, FZ], [half(F2), F2], [-half(F2), F2]], y + .1, 'deck'); k.wall('stone', [-12.4, -30.4], [12.4, -30.4], y, 26, [-7.4, 7.4].flatMap((d) => [-1.6, 0, 1.6].map((e) => ({ u: 12.4 + d + e, w: 1, y0: 22.4, y1: 24.3, depth: .25 })))); k.face([-12.4, -30.4], [12.4, -30.4], (l) => { for (const d of [-7.4, 7.4]) { k.pediment('trim', 'stone', l / 2 + d - 2.7, l / 2 + d + 2.7, 25.75, 1.1, { t: .35, by: .55, over: .15, back: .8 }); if (near) for (const e of [-2.4, -.8, .8, 2.4]) k.slab('trim', l / 2 + d + e - .15, l / 2 + d + e + .15, 22.2, 24.7, .14); } });
    const hx = (z) => 11.9 + (z + 17) / 42 * 4.9, E = 25; for (const s of [-1, 1]) { const a = [s * half(F2), 17.4, F2], c = [s * half(BZ - .1), 17.4, BZ - .1], d = [s * hx(E), 20.3, E], e = [s * 12.4, 19.8, F2]; k.quad('zinc', a, [s * half(E), 17.4, E], d, e, [s * .3, 1, 0]); k.poly('zinc', [[s * half(E), 17.4, E], c, d], [s * .3, 1, .2]); const g = [s * 12.4, 19.85, -17]; k.poly('zinc', [e, g, d], [0, 1, 0]); k.poly('zinc', [g, [s * hx(-17), 19.85, -17], d], [0, 1, 0]); }
    k.quad('zinc', [-half(BZ - .1), 17.4, BZ - .1], [half(BZ - .1), 17.4, BZ - .1], [hx(E), 20.3, E], [-hx(E), 20.3, E], [0, 1, .3]);
    // Foyer roof, hall and stage house.
    k.walls('stone', rect(24.8, 13.4, 0, -23.7), 19.6, 26, null, { skip: [0] }); k.band('trim', rect(24.8, 13.4, 0, -23.7), 25.5, 26.1, .35, { under: true }); k.within({ x: 0, z: -23.7 }, () => k.roof('zinc', 25.4, 14, 26.1, 2.8, { hip: 5 }));
    const h0 = -17, h1 = 8, A = hx(h0), B = hx(h1), G = hx(E), y1 = 23.4, y2 = 24; for (const s of [-1, 1]) { const go = (a, c) => (s > 0 ? [a, c] : [c, a]); k.wall('stone', ...go([s * A, h0], [s * B, h1]), 19.4, y1); k.wall('stone', ...go([s * B, h1], [s * G, E]), 19.8, y2); k.face(...go([s * A, h0], [s * G, E]), (l) => k.slab('trim', 0, l, 22.9, 23.4, .3));
      k.quad('zinc', [s * A, y1, h0], [s * B, y1, h1], [0, 28.8, h1], [0, 28.2, -7], [s * .3, 1, 0]); k.quad('zinc', [s * B, y2, h1], [s * G, y2, E], [0, 30.5, E], [0, 30.5, h1], [s * .4, 1, 0]); if (near) k.quad('zinc2', [s * 2.6, 29.62, 12], [s * 2.6, 29.62, 21], [s * 7.4, 27.6, 21], [s * 7.2, 27.6, 12], [s * .4, 1, 0]); }
    k.poly('zinc', [[-A, y1, h0], [A, y1, h0], [0, 28.2, -7]], [0, 1, -.4]); k.poly('stone', [[-B, y1, h1], [B, y1, h1], [B, y2, h1], [0, 30.5, h1], [-B, y2, h1]], [0, 0, -1]);
    k.wall('stone', [G, E], [-G, E], 19.8, y2); k.poly('stone', [[-G, y2, E], [G, y2, E], [0, 30.6, E]], [0, 0, 1]); k.face([G, E], [-G, E], (l) => { k.slab('trim', 0, l, y2 - .4, y2 + .1, .3); { const n = near ? 10 : 6, arc = (r, z) => Array.from({ length: n + 1 }, (_, i) => [l / 2 + r * Math.cos(i / n * Math.PI), 25.6 + r * Math.sin(i / n * Math.PI), z]); k.poly('trim', arc(2.1, -.14), [0, 0, -1]); k.poly('dark', arc(1.65, -.3), [0, 0, -1]); k.slab('trim', l / 2 - 2.2, l / 2 + 2.2, 25.35, 25.65, .4); } for (const s of [-1, 1]) k.quad('trim', [l / 2, 30.9, -.35], [l / 2 + s * (G + .4), y2 + .25, -.35], [l / 2 + s * (G + .4), y2 + .25, .25], [l / 2, 30.9, .25], [s * .3, 1, 0]); for (const s of [-1, 1]) for (const [zz, d] of [[-.35, -1], [.25, 1]]) k.quad('trim', [l / 2, 30.9, zz], [l / 2 + s * (G + .4), y2 + .25, zz], [l / 2 + s * (G + .4), y2 - .35, zz], [l / 2, 30.1, zz], [0, 0, d]); });
    k.walls('stone', rect(5, 5.2, -.1, -2.3), 26.5, 30.9, (i, l) => [{ u: l / 2, w: 3.2, y0: 28.6, y1: 30.2, depth: .2, glass: 'dark' }]); k.band('trim', rect(5, 5.2, -.1, -2.3), 30.6, 31, .3, { under: true }); k.spire('zinc', rect(5.6, 5.8, -.1, -2.3), 31, 32.7);
  });
  return k.finish();
}

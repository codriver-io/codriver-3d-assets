import { masonry, rect, bays, outward } from './palais-de-la-bourse-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the front on La Canebière. y = 0 is its pavement.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  const X = 23.8, B = -35, S = 30, F = 33.5, P = 16.3, FLOOR = 12, CORN = 21.8, TOP = 24.3, ATT = 26.4;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Long sides and back: arched ground floor, tall hooded windows between flat pilasters, attic above the cornice.
    const run = (a, c, n) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), at = bays(n, 1.2, L - 1.2, {}).map((o) => o.u);
      k.wall('stone', a, c, 0, TOP, at.flatMap((u) => [{ u, w: 2.7, y0: 1.6, y1: 8.6, arch: true, depth: .5, mull: near ? 1 : 0, bar: .07 }, { u, w: 1.9, y0: 13.2, y1: 17.6, depth: .4, mull: 1, bar: .06 }]));
      k.face(a, c, () => { for (const u of at) { k.hood('trim', u, 3, 18, 'tri', .8, .4); if (near) { k.archivolt('trim', [0, 0], [L, 0], u, 7.25, 1.35, .4, .15); for (const s of [-1, 1]) k.slab('trim', u + s * 1.15 - .17, u + s * 1.15 + .17, 13, 18, .14); k.slab('trim', u - 1.4, u + 1.4, 22.8, 23.7, .1); } } const g = (L - 2.4) / n; for (let i = 0; i <= n; i++) { const u = Math.min(L - .55, Math.max(.55, 1.2 + i * g)); k.slab('stone', u - .5, u + .5, FLOOR + .4, CORN - 1.5, .28); if (near) k.slab('trim', u - .6, u + .6, CORN - 2.2, CORN - 1.4, .38); } }); };
    run([X, B], [X, S], 13); run([-X, S], [-X, B], 13); run([-X, B], [X, B], 9);
    // Side bays of the front: a relief panel below, a statue in a pedimented niche above.
    for (const s of [-1, 1]) { const a = s > 0 ? [X, S] : [-P, S], c = s > 0 ? [P, S] : [-X, S], u = (X - P) / 2;
      k.wall('stone', a, c, 0, TOP, [{ u, w: 2.6, y0: 2.4, y1: 7.6, depth: .5, glass: 'stone', keepDepth: true }, { u, w: 1.7, y0: 12.9, y1: 16.9, arch: true, depth: .6, glass: 'stone', keepDepth: true }]);
      k.face(a, c, (L) => { for (const [dx, h] of near ? [[-.6, 4], [.1, 4.6], [.75, 3.7]] : [[0, 4.4]]) k.figure('trim', u + dx, 2.4, .1, h); k.figure('trim', u, 13, .15, 3.3); k.pediment('trim', 'stone', u - 1.7, u + 1.7, 18.1, 1.1, { t: .4, by: .5, over: .25 }); for (const e of [-1, 1]) k.slab('trim', u + e * 1.35 - .25, u + e * 1.35 + .25, 12.6, 17.7, .3); for (const x of [.6, L - .6]) k.slab('stone', x - .55, x + .55, FLOOR + .4, CORN - 1.4, .28); if (near) k.slab('trim', u - 1.8, u + 1.8, 22.8, 23.7, .1); }); }
    // Rusticated ground floor of the centre with its five arches.
    const L = 2 * P; k.wall('stone', [P, S], [P, F], 0, ATT); k.wall('stone', [-P, F], [-P, S], 0, ATT);
    const five = bays(5, 2.3, L - 2.3, { w: 3.5, y0: .9, y1: 8.8, arch: true, depth: .8, mull: 1, bar: .08 }); five[2].y0 = .3; five[2].glass = 'iron';
    k.wall('stone', [P, F], [-P, F], 0, FLOOR, five);
    k.face([P, F], [-P, F], () => { for (const o of five) { k.archivolt('trim', [0, 0], [L, 0], o.u, 7.05, 1.75, .55, .2); k.boss('trim', o.u, 9.7, 0, .7, .8, .5, o.u); if (near) for (const s of [-1, 1]) k.slab('trim', o.u + s * 2.2 - .3, o.u + s * 2.2 + .3, 6.6, 7.1, .25); } for (const u of bays(6, -.65, L + .65, {}).map((o) => o.u)) if (near) k.boss('trim', Math.min(L - .8, Math.max(.8, u)), 9.3, 0, .45, .9, .4, u, 6); });
    if (near) k.courses('trim', [P, F], [-P, F], 1.6, 10.6, five, { pitch: 1.1, h: .55, by: .1, rim: .7 });
    // Loggia: ten Corinthian columns in front of a recessed wall of windows.
    const R = F - 3.8, Q = 13.2, ROOF = 21.1;
    k.wall('stone', [P, F], [Q, F], FLOOR, ROOF); k.wall('stone', [-Q, F], [-P, F], FLOOR, ROOF);
    k.wall('stone', [Q, F], [Q, R], FLOOR, ROOF); k.wall('stone', [-Q, R], [-Q, F], FLOOR, ROOF);
    k.wall('shade', [Q, R], [-Q, R], FLOOR, ROOF, bays(9, .8, 2 * Q - .8, { w: 2, y0: 12.4, y1: 17, depth: .35, mull: 1, bar: .06 }));
    k.flat('stone', [[-Q, R], [Q, R], [Q, F], [-Q, F]], FLOOR + .02); k.flat('stone', [[-Q, R], [Q, R], [Q, F], [-Q, F]], ROOF, false);
    for (let i = 0; i < 10; i++) { const x = (i - 4.5) * 2.62, z = F - .9; k.lathe('trim', x, z, [[.72, 12.02], [.72, 12.4], [.58, 12.6], [.56, 15], [.49, 19.6], [.75, 20.7]], near ? 12 : 6); k.block('trim', [x, 20.9, z], [1.5, .4, 1.4], { skip: 't' }); if (near) k.block('trim', [x, 12.2, z], [1.6, .36, 1.6]); }
    k.face([P, F], [-P, F], () => { for (const u of [1.55, L - 1.55]) { k.slab('stone', u - .8, u + .8, FLOOR + .4, 19.5, .25); k.slab('trim', u - .95, u + .95, 19.5, 20.9, .4); } if (near) k.balustrade('iron', P - Q + .3, P + Q - .3, 12.05, .9, { z: 1.7, t: .1, w: .05, pitch: .4 }); });
    // Entablature, attic with roundels and the clock, then the arms between two sea figures.
    k.wall('stone', [P, F], [-P, F], ROOF, ATT);
    k.face([P, F], [-P, F], () => { k.slab('trim', -.3, L + .3, 22.6, 23.3, .9); k.slab('trim', -.2, L + .2, ATT - .5, ATT + .1, .5); if (near) for (let u = .4; u < L; u += .8) k.slab('trim', u - .16, u + .16, 22.25, 22.6, .55);
      for (let i = 0; i < 11; i++) { const u = L / 2 + (i - 5) * 2.72; if (i !== 5) { if (near) k.disc('trim', u, 24.6, -.12, .8); } else { k.disc('trim', u, 24.65, -.24, 1.2); k.disc('clock', u, 24.65, -.36, .92); if (near) { for (const [a, r] of [[2.62, .5], [.52, .74]]) { const c = Math.cos(a), s = Math.sin(a), w = .045; k.poly('iron', [[u - s * w, 24.65 + c * w, -.5], [u + s * w, 24.65 - c * w, -.5], [u + c * r + s * w, 24.65 + s * r - c * w, -.5], [u + c * r - s * w, 24.65 + s * r + c * w, -.5]], [0, 0, -1]); } } } if (near && i < 10) k.slab('trim', u + 1.36 - .2, u + 1.36 + .2, 23.4, 25.8, .16); }
      const c = L / 2; k.block('trim', [c, 26.9, .6], [9, .8, 1.6]); k.hood('trim', c, 8, 26.4, 'seg', 1.1, .9); const arms = [[[-.8, .5], [0, 0], [.8, .5], [1, 1.9], [.85, 2.9], [-.85, 2.9], [-1, 1.9]], [[-.6, 2.9], [.6, 2.9], [.8, 3.5], [-.8, 3.5]]], lying = [[[.85, 0], [2, 0], [1.9, 1.3], [1.45, 2.05], [.9, 2.1]], [[1.05, 2.05], [1.5, 2], [1.6, 2.5], [1.3, 2.75], [1, 2.5]], [[1.9, 0], [3.4, 0], [3.3, .5], [2.7, 1], [1.85, 1.15]]], put = (l, s) => l.map((r) => r.map(([u, y]) => [c + s * u, 27.25 + y]));
      k.relief('trim', put(arms, 1), -.25, .75, { back: true }); for (const s of [-1, 1]) k.relief('trim', put(lying, s), 0, 1, { back: true });
      for (const u of [1, L - 1]) { k.block('trim', [u, 26.9, .6], [1.2, .8, 1.2]); k.figure('trim', u, 27.3, .6, 1.7); } });
    // Cornices of the main block.
    const ring = [[-X, B], [X, B], [X, S], [-X, S]]; k.band('trim', ring, CORN - .55, CORN, .8, { under: true }); k.band('trim', ring, TOP - .4, TOP + .05, .4); k.band('trim', ring, FLOOR - .1, FLOOR + .4, .3); k.face([P, F], [-P, F], () => k.slab('trim', -.2, L + .2, 11.1, 11.9, .4));
    if (near) k.band('trim', ring, .02, 1.4, .24); k.block('trim', [0, .15, F + 1], [2 * P - 2, .3, 2]);
    // Roofs: flat behind the parapet, hipped zinc over the great hall, and its long glazed lantern.
    k.flat('roof', [[-X, B], [X, B], [X, S], [-X, S]], TOP - .4); k.wall('stone', [-P, S - .1], [P, S - .1], TOP - .4, ATT); k.flat('roof', [[-P, S - .1], [P, S - .1], [P, F], [-P, F]], ATT - .3);
    k.walls('stone', [...outward(ring)].reverse(), TOP - .4, TOP, null, { keep: true }); k.walls('stone', [...outward([[-P, S - .1], [P, S - .1], [P, F], [-P, F]])].reverse(), ATT - .3, ATT, null, { keep: true });
    const lo = rect(39, 52, 0, -4), hi = rect(17, 32, .5, -1.5); k.loft('roof', lo, TOP - .4, hi, 29.4); k.flat('roof', hi, 29.4);
    k.walls('stone', rect(9.4, 24, .5, -2.5), 29.4, 30.3); k.within({ x: .5, z: -2.5, r: Math.PI / 2 }, () => { k.barrel('skylight', -12, 12, -4.7, 4.7, 30.3, 2.9, near ? 10 : 5, { flat: true, ends: 'skylight' }); if (near) for (let x = -12; x <= 12; x += 3) k.barrel('trim', x - .12, x + .12, -4.8, 4.8, 30.4, 2.95, 8, { flat: true }); });
    for (const s of [-1, 1]) for (const z of [-28, -17, -6, 6, 18]) k.block('stone', [s * 21, 25.2, z], [.8, 2.6, 1.1]);
  });
  return k.finish();
}

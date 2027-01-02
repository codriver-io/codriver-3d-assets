// Palais Rohan, Bordeaux's town hall: a main block between court and garden, two low
// wings and an arcaded screen that closes the court towards Place Pey-Berland.
// Local frame: +X from the garden to the square, +Z south, turned -8 degrees.
import { masonry, rect, bays } from './palais-rohan-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', frame: 'glass' } }), { near } = k;
  const N = -33, S = 25, MID = (N + S) / 2, G = -29.4, Q = -12.2, TOP = 17.6, HALF = (S - N) / 2, PITCH = 2 * HALF / 15;
  // Main front, drawn facing -Z with x along it: 15 bays, giant pilasters over a rusticated ground floor.
  function palace(arched) {
    const at = (i) => HALF + (i - 7) * PITCH, list = [];
    for (let i = 0; i < 15; i++) {
      const mid = Math.abs(i - 7) < 2;
      list.push({ u: at(i), w: mid ? 2 : 1.55, y0: .5, y1: mid ? 5.2 : 4.6, arch: mid ? true : undefined, depth: .45, mull: 1, bar: .08 });
      list.push({ u: at(i), w: 1.6, y0: 7.5, y1: 11.3, depth: .45, mull: 1, bar: .08 }, { u: at(i), w: 1.5, y0: 13.3, y1: 15.5, depth: .4, mull: 1, bar: .08 });
    }
    const wing = HALF - 1.5 * PITCH - .1, cx = 1.5 * PITCH + .1;
    k.wall('stone', [-HALF, 0], [-cx, 0], 0, TOP, list.filter((o) => o.u < wing));
    k.wall('stone', [cx, 0], [HALF, 0], 0, TOP, list.filter((o) => o.u > HALF + cx).map((o) => ({ ...o, u: o.u - HALF - cx })));
    k.wall('stone', [-cx, -.9], [cx, -.9], 0, TOP, list.filter((o) => Math.abs(o.u - HALF) < cx).map((o) => ({ ...o, u: o.u - HALF + cx })));
    for (const s of [-1, 1]) k.quad('stone', [s * cx, 0, -.9], [s * cx, 0, 0], [s * cx, TOP, 0], [s * cx, TOP, -.9], [s, 0, 0]);
    const z = (x) => (Math.abs(x) < cx + .05 ? -.9 : 0);
    // Rustication, floor band, giant order, entablature.
    for (const [x0, x1, d] of [[-HALF, -cx, 0], [-cx, cx, -.9], [cx, HALF, 0]]) {
      if (near) k.courses('trim', [x0, d], [x1, d], .35, 6.1, list.filter((o) => o.y0 < 1 && o.u - HALF > x0 && o.u - HALF < x1).map((o) => ({ ...o, u: o.u - HALF - x0 })), { pitch: .62, h: .52, by: .1, rim: .12 });
      const m = (x0 + x1) / 2, w = x1 - x0;
      k.block('trim', [m, 6.45, d - .18], [w + .1, .5, .36], { skip: 's' });
      k.block('trim', [m, 16.6, d - .22], [w + .2, .75, .44], { skip: 's' });
      k.block('trim', [m, 17.4, d - .45], [w + .5, .4, .9], { skip: 's' });
    }
    for (let i = 0; i <= 15; i++) { const x = (i - 7.5) * PITCH, e = Math.min(HALF - .55, Math.max(-HALF + .55, x)); k.pilaster('trim', e, z(e), .95, 6.7, 16.25, .26, { base: .35, cap: .8 }); }
    if (near) for (const o of list) { const x = o.u - HALF, d = z(x); if (o.y0 > 7 && o.y0 < 8) { k.block('trim', [x, 7.2, d - .2], [2.3, .28, .4], { skip: 's' }); k.block('trim', [x, 11.75, d - .16], [2.3, .3, .32], { skip: 's' }); for (let j = -3; j <= 3; j++) k.block('trim', [x + j * .28, 7.55, d - .24], [.13, .55, .13], { skip: 'b' }); } if (o.y0 > 13) k.block('trim', [x, 13.12, d - .12], [2, .22, .24], { skip: 's' }); }
    // Balustrade on the wings, pediment in the middle: triangular on the garden, curved with a clock on the court.
    for (const s of [-1, 1]) k.balustrade('trim', s < 0 ? [-HALF, .15] : [cx, .15], s < 0 ? [-cx, .15] : [HALF, .15], TOP, 1.45, { pitch: .75, post: PITCH, solid: !near });
    if (arched) {
      const n = near ? 14 : 6, W = cx + .3, pts = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [t * W, TOP + .4 + 3.6 * Math.sqrt(Math.max(0, 1 - t * t * .86)) - 3.6 * Math.sqrt(.14)]; });
      k.poly('stone', [[-W, TOP, -1], [W, TOP, -1], ...[...pts].reverse().map(([x, y]) => [x, y, -1])], [0, 0, -1]);
      for (let i = 0; i < n; i++) { const [a, c] = [pts[i], pts[i + 1]], up = [0, 1, 0]; k.quad('trim', [a[0], a[1] + .45, -1.45], [c[0], c[1] + .45, -1.45], [c[0], c[1] + .45, 1.4], [a[0], a[1] + .45, 1.4], up); k.quad('trim', [a[0], a[1], -1.45], [c[0], c[1], -1.45], [c[0], c[1] + .45, -1.45], [a[0], a[1] + .45, -1.45], [0, 0, -1]); k.quad('trim', [a[0], a[1], -1.45], [c[0], c[1], -1.45], [c[0], c[1], -1], [a[0], a[1], -1], [0, -1, 0]); }
      const clock = (r, d, mat) => k.poly(mat, Array.from({ length: near ? 20 : 8 }, (_, i) => { const t = i / (near ? 20 : 8) * Math.PI * 2; return [Math.cos(t) * r, TOP + 1.7 + Math.sin(t) * r, d]; }), [0, 0, -1]);
      clock(1.05, -1.12, 'trim'); clock(.82, -1.24, 'dial');
      if (near) { k.block('void', [0, TOP + 1.95, -1.34], [.1, .55, .06], { skip: '' }); k.block('void', [.2, TOP + 1.7, -1.34], [.42, .1, .06], { skip: '' }); }
      k.tube('trim', [0, TOP + 3.2, .3], [0, TOP + 9, .3], near ? .09 : .16);
    } else k.pediment('stone', 0, -.9, 2 * cx + .2, TOP, 3.1, .12, { edge: .5, over: .45, back: 2 });
  }
  // One-storey range with round-headed windows between pilasters, facing -Z.
  function range(L, n, o = {}) {
    const w = L / n; k.wall('stone', [0, 0], [L, 0], 0, 7.7, bays(n, 0, L, { w: 1.9, y0: .5, y1: 5.7, arch: true, depth: .4, mull: 1, bar: .08, ...o }));
    k.block('trim', [L / 2, 7.9, -.22], [L, .42, .44], { skip: 's' });
    if (near) { for (let i = 0; i <= n; i++) k.pilaster('trim', Math.min(L - .4, Math.max(.4, i * w)), 0, .7, 0, 7.5, .2, { base: .35, cap: .5 }); bays(n, 0, L, {}).forEach(({ u }) => k.archivolt('trim', [0, 0], [L, 0], u, 4.75, .95, .28, .12, { steps: 6 })); }
    k.balustrade('trim', [0, .15], [L, .15], 8.1, 1, { pitch: .75, solid: !near });
  }

  k.within({ r: -8 * Math.PI / 180 }, () => {
    k.within({ x: Q, z: MID, r: Math.PI / 2 }, () => palace(true));
    k.within({ x: G, z: MID, r: -Math.PI / 2 }, () => palace(false));
    k.wall('stone', [G, N], [Q, N], 0, TOP, bays(4, 1, Q - G - 1, { w: 1.5, y0: 12.8, y1: 15.4, depth: .35 })); k.wall('stone', [Q, S], [G, S], 0, TOP, bays(4, 1, Q - G - 1, { w: 1.5, y0: 12.8, y1: 15.4, depth: .35 }));
    for (const [a, c] of [[[G, N + .15], [Q, N + .15]], [[Q, S - .15], [G, S - .15]]]) k.balustrade('trim', a, c, TOP, 1.45, { pitch: .75, solid: !near });
    // Low tiled roofs behind the parapet, lead over the middle, chimneys.
    const W = Q - G - 1.4;
    k.flat('lead', rect(Q - G, S - N, (G + Q) / 2, MID), TOP + .1);
    for (const s of [-1, 1]) k.within({ x: (G + Q) / 2, z: MID + s * (HALF / 2 + 2.6), r: Math.PI / 2 }, () => k.roof('tile', HALF - 6.6, W, TOP + .35, 3.1, { hip: 0, gable: 'stone' }));
    k.block('lead', [(G + Q) / 2 + 1, TOP + 1.7, MID], [W - 3.5, 3.2, 8.6]);
    for (const [x, z] of [[-24.5, -25], [-17, -20], [-24, 15], [-17.4, 19], [-19, -4]]) k.block('stone', [x, TOP + 2.7, z], [1.1, 5.2, 2.2]);
    // Side pavilions of the palace under hipped slate roofs.
    for (const [z0, z1] of [[-55.5, N], [S, 52]]) {
      const x0 = -27.4, x1 = -15.8, L = z1 - z0, o = { w: 1.4, depth: .35 };
      const w = (len, m) => [...bays(m, .8, len - .8, { ...o, y0: 1, y1: 3.7 }), ...bays(m, .8, len - .8, { ...o, y0: 5.4, y1: 7.7 })];
      k.wall('stone', [x0, z1], [x0, z0], 0, 9, w(L, 6)); k.wall('stone', [x1, z0], [x1, z1], 0, 9, w(L, 6));
      if (z0 < N) k.wall('stone', [x0, z0], [x1, z0], 0, 9, w(x1 - x0, 3)); else k.wall('stone', [x1, z1], [x0, z1], 0, 9, w(x1 - x0, 3));
      k.band('trim', rect(x1 - x0, L, (x0 + x1) / 2, (z0 + z1) / 2), 8.7, 9.1, .3, {});
      k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => k.roof('slate', L + .5, x1 - x0 + .5, 9.05, 3.4, { hip: 5 }));
    }
    // Wings either side of the court.
    const E = 40.6, RN = -24.2, RS = 17.2;
    k.within({ x: E - 5, z: RN, r: Math.PI }, () => range(E - 5 - Q, 11));
    k.within({ x: Q, z: RS }, () => range(E - 5 - Q, 11));
    k.within({ x: Q, z: N + 1.6 }, () => range(E - Q, 12));
    k.within({ x: E, z: S - .4, r: Math.PI }, () => range(E - Q, 12));
    for (const [z0, z1] of [[N + 1.6, RN], [RS, S - .4]]) k.within({ x: (E + Q) / 2, z: (z0 + z1) / 2 }, () => { k.flat('lead', rect(E - Q, z1 - z0), 8.1); k.roof('slate', E - Q - 1.6, z1 - z0 - 1.2, 8.3, 2, { hipE: 3, hipW: 0, gable: 'stone' }); });
    // Arcaded screen on the square: open arches in front, a flat-roofed gallery behind.
    const Z0 = N + 1.6, Z1 = S - .4, L = Z1 - Z0, c = L / 2, step = 4.35, portal = 4.7;
    const arches = (len, off) => [-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => ({ u: c + s * (portal + 3.1 + i * step) - off, w: 2.3, y0: .55, y1: 6, arch: true, depth: .7, glass: null, side: 'trim' }))).filter((o) => o.u > 1.4 && o.u < len - 1.4);
    k.within({ x: E, z: Z0, r: Math.PI / 2 }, () => {
      const door = { u: c, w: 3.6, y0: 0, y1: 6.1, depth: 1.7, glass: null, side: 'trim' };
      const ends = [1.9, L - 1.9].map((u) => ({ u, w: 1.8, y0: .8, y1: 5.7, arch: true, depth: .4 }));
      k.wall('stone', [0, 0], [L, 0], 0, 7.7, [...arches(L, 0), door, ...ends]);
      k.block('trim', [c, 7.95, -.3], [L + .6, .5, .6], { skip: 's' });
      for (let i = 0; i <= 4; i++) for (const s of [-1, 1]) for (const d of [-.45, .45]) k.column('trim', c + s * (portal + .92 + i * step) + d, -.42, .3, .3, 7.55, { seg: 8 });
      if (near) for (const o of arches(L, 0)) { k.archivolt('trim', [0, 0], [L, 0], o.u, 4.85, 1.15, .3, .14, { steps: 7 }); k.block('trim', [o.u, .8, .35], [2.3, .5, .3], { skip: 'b' }); }
      // Portal: paired columns, statues in niches, coat of arms block over the balustrade.
      for (const s of [-1, 1]) {
        for (const x of [2.35, 4.35]) k.column('trim', c + s * x, -.75, .42, .3, 7.55, { seg: 10, keep: true });
        k.block('trim', [c + s * 3.35, .4, -.75], [3, .8, 1.5], { skip: 'sb' }); k.lathe('trim', c + s * 3.35, -.5, [[.42, 1.9], [.46, 3], [.34, 4], [.2, 4.2], [.24, 4.6], [0, 4.85]], near ? 8 : 4);
      }
      k.block('stone', [c, 7.95, -.95], [10.4, .7, 1.3], { skip: 's' });
      k.block('stone', [c, 9.6, -.55], [3.4, 2.6, .8], { skip: 's' }); k.block('trim', [c, 10.95, -.55], [3.9, .35, 1.1], { skip: '' });
      if (near) k.boss('trim', c, 9.6, -.95, 1.1, 1, .25, .2, 8);
      for (const s of [-1, 1]) k.balustrade('trim', s < 0 ? [0, .1] : [c + 1.7, .1], s < 0 ? [c - 1.7, .1] : [L, .1], 8.2, 1.15, { pitch: .7, post: step, solid: !near });
      k.tube('trim', [c, 11, -.4], [c, 17.4, -.4], near ? .08 : .15);
    });
    k.within({ x: E - 5, z: RS, r: -Math.PI / 2 }, () => { const len = RS - RN, off = L - (RN - Z0) - len; k.wall('stone', [0, 0], [len, 0], 0, 7.7, [...arches(len, off), { u: c - off, w: 3.6, y0: 0, y1: 6.1, depth: 1, glass: null, side: 'trim' }]); k.block('trim', [len / 2, 7.95, -.2], [len, .4, .4], { skip: 's' }); k.balustrade('trim', [0, .15], [len, .15], 8.15, 1, { pitch: .75, solid: !near }); });
    k.flat('lead', [[E - 5, RN], [E, RN], [E, RS], [E - 5, RS]], 8.1); k.flat('stone', [[E - 5, RN], [E, RN], [E, RS], [E - 5, RS]], 7.3, false);
    for (const z of [RN, RS]) k.quad('stone', [E - 5, 0, z], [E, 0, z], [E, 7.3, z], [E - 5, 7.3, z], [0, 0, z < 0 ? 1 : -1]);
    // Steps on the garden and court sides.
    if (near) { k.within({ x: Q, z: MID, r: Math.PI / 2 }, () => k.stairs('trim', 0, -1, 14, 0, .5, 3, .42)); k.within({ x: G, z: MID, r: -Math.PI / 2 }, () => k.stairs('trim', 0, -1, 24, 0, .5, 3, .42)); }
  });
  return k.finish();
}

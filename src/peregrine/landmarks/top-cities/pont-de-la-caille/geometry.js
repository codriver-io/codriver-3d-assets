// Pont de la Caille: four crenellated round towers, cables slung over 193 m and a light timber deck above the gorge.
import { masonry, rect } from './pont-de-la-caille-parts.js';
import { PALETTES, SPEC } from './config.js';

// Local frame: +X runs along the deck to the north, tower axes at ±U and ±W.
const TURN = -78.95 * Math.PI / 180, U = 96.5, W = 5.25, EDGE = 3.3, SAG = 1.9;
const deckY = (u) => .35 + .65 * (1 - (u / U) ** 2);
const cableY = (u) => SAG + (21.7 - SAG) * (u / U) ** 2;
const cableW = (u) => EDGE + .35 + (W - EDGE - .35) * Math.abs(u / U) ** 1.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { red: 'dark', truss: 'dark', rock: 'band' } }), { near } = k;
  const tube = (mat, p, q, t) => { const d = q.map((v, i) => v - p[i]), L = Math.hypot(...d), e = d.map((v) => v / L), a = Math.abs(e[1]) > .8 ? [0, 0, 1] : [0, 1, 0], x = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], l = Math.hypot(...x), X = x.map((v) => v / l * t), Y = [e[1] * X[2] - e[2] * X[1], e[2] * X[0] - e[0] * X[2], e[0] * X[1] - e[1] * X[0]], C = [X, Y, X.map((v) => -v), Y.map((v) => -v)]; C.forEach((s, i) => { const v = C[(i + 1) % 4]; k.quad(mat, p.map((z, j) => z + s[j]), p.map((z, j) => z + v[j]), q.map((z, j) => z + v[j]), q.map((z, j) => z + s[j]), s.map((z, j) => z + v[j])); }); };
  k.within({ r: TURN }, () => {
    // Deck: timber floor between low steel trusses, hung a hand above the ground at both gates.
    const n = near ? 26 : 12, at = (i) => -U + i * 2 * U / n;
    for (let i = 0; i < n; i++) {
      const a = at(i), b = at(i + 1), ya = deckY(a), yb = deckY(b);
      k.quad('deck', [a, ya, -EDGE], [b, yb, -EDGE], [b, yb, EDGE], [a, ya, EDGE], [0, 1, 0]); k.quad('truss', [a, ya - .5, -EDGE], [b, yb - .5, -EDGE], [b, yb - .5, EDGE], [a, ya - .5, EDGE], [0, -1, 0]);
      for (const s of [-1, 1]) { k.quad('red', [a, ya - .5, s * EDGE], [b, yb - .5, s * EDGE], [b, yb + (near ? .21 : .51), s * EDGE], [a, ya + (near ? .21 : .51), s * EDGE], [0, 0, s]); k.quad('red', [a, ya - .5, s * (EDGE - .3)], [b, yb - .5, s * (EDGE - .3)], [b, yb + (near ? .21 : .51), s * (EDGE - .3)], [a, ya + (near ? .21 : .51), s * (EDGE - .3)], [0, 0, -s]); k.quad('red', [a, ya + (near ? .21 : .51), s * (EDGE - .3)], [b, yb + (near ? .21 : .51), s * (EDGE - .3)], [b, yb + (near ? .21 : .51), s * EDGE], [a, ya + (near ? .21 : .51), s * EDGE], [0, 1, 0]); }
    }
    // White lattice parapets.
    const m = near ? 78 : 16, pt = (i) => -U + 2.2 + i * (2 * U - 4.4) / m;
    for (const s of [-1, 1]) {
      const w = s * (EDGE - .15);
      for (let i = 0; i < m; i++) {
        const a = pt(i), b = pt(i + 1), ya = deckY(a), yb = deckY(b);
        tube('rail', [a, ya + 1.35, w], [b, yb + 1.35, w], near ? .12 : .16); tube('rail', [a, ya + .3, w], [b, yb + .3, w], near ? .09 : .14);
        if (near) { tube('rail', [a, ya + 1.08, w], [b, yb + 1.08, w], .045); tube('rail', [a, ya + .3, w], [b, yb + 1.08, w], .035); tube('rail', [a, ya + 1.08, w], [b, yb + .3, w], .035); }
        k.block('rail', [a, ya + .72, w], [near ? .14 : .24, 1.3, near ? .14 : .24], { skip: 'tb' });
      }
      // Cables: a bundle of wire ropes on each side, drawn as three, and the hangers down to the truss.
      const c = near ? 40 : 18, cu = (i) => -U + i * 2 * U / c;
      for (const [dy, dw] of near ? [[0, 0], [.42, .16], [-.42, -.16]] : [[0, 0]]) for (let i = 0; i < c; i++) { const a = cu(i), b = cu(i + 1), f = (u) => [u, cableY(u) + dy * (.45 + .55 * Math.abs(u / U)), s * (cableW(u) + dw)]; tube('cable', f(a), f(b), near ? .1 : .24); }
      const h = near ? 74 : 20; for (let i = 1; i < h; i++) { const u = -U + i * 2 * U / h; tube('cable', [u, deckY(u) - .6, s * (EDGE + .12)], [u, cableY(u), s * cableW(u)], near ? .045 : .09); }
      // Back stays: into the two stone blocks on the north side, into the rock face across the road on the south side.
      for (const dy of near ? [-.42, 0, .42] : [0]) { tube('cable', [U, 21.7 + dy, s * W], [131.5, 2 + dy * .8, s * 4.9], near ? .1 : .24); tube('cable', [-U, 21.7 + dy, s * W], [-126, 8.1 + dy * .8, s * W], near ? .1 : .24); }
    }
    // The two gates: a pair of round towers joined by a crenellated wall over an arch.
    for (const [g, stair] of [[1, -1], [-1, 1]]) k.within({ x: g * U, r: g > 0 ? 0 : Math.PI }, () => {
      const seg = near ? 20 : 10, rAt = (y) => 2.45 - y * .013;
      for (const s of [-1, 1]) {
        const z = s * W;
        k.lathe('stone', 0, z, [[2.7, -.6], [2.7, .6], [rAt(.8), .8], [rAt(20.4), 20.4]], seg);
        for (const y of near ? [3.6, 6.4, 9.2, 12, 14.8, 17.6] : []) k.lathe('band', 0, z, [[rAt(y), y], [rAt(y) + .1, y], [rAt(y) + .1, y + .5], [rAt(y), y + .5]], seg, { crisp: true });
        // Saddle chamber open to both sides of the gate, then the corbelled crown.
        for (const a of [Math.PI / 2, -Math.PI / 2]) k.lathe('stone', 0, z, [[2.19, 20.4], [2.17, 22.9]], near ? 8 : 4, { from: a - .98, sweep: 1.96 });
        k.block('dark', [0, 21.65, z], [2.5, 2.5, 3.5], { skip: 'b' }); if (near) for (const e of [-1, 1]) for (const q of [-1, 1]) k.poly('stone', [[e * 1.6, 22.9, z + q * 1.6], [e * 1.6, 22.9, z + q * .5], [e * 1.6, 22.1, z + q * 1.6]], [e, 0, 0]);
        k.lathe('stone', 0, z, [[1.2, 20.4], [2.19, 20.4]], seg, { crisp: true });
        k.lathe('stone', 0, z, [[0, 22.9], [2.17, 22.9], [2.17, 23.2], [2.75, 23.8], [2.75, 24.8], [2.35, 24.8], [2.35, 24.2], [0, 24.2]], seg, { crisp: true });
        const mer = near ? 12 : 8; for (let i = 0; i < mer; i++) { const a = (i + .5) / mer * Math.PI * 2; k.block('stone', [Math.cos(a) * 2.55, 25.2, z + Math.sin(a) * 2.55], [.42, .85, near ? .78 : 1.1], { r: a }); if (near) k.block('band', [Math.cos(a) * 2.42, 23.35, z + Math.sin(a) * 2.42], [.55, .5, .32], { r: a, skip: 't' }); }
      }
      // Joining wall, seen from both sides; the arch is open.
      const arch = { u: 3.4, w: 5.5, y0: -.6, y1: 10.6, arch: true, glass: null, depth: 1.2, side: near ? 'band' : 'stone', steps: near ? 12 : 8, keepDepth: true };
      k.wall('stone', [-1.2, 3.4], [-1.2, -3.4], -.6, 16.4, [arch]); k.wall('stone', [1.2, -3.4], [1.2, 3.4], -.6, 16.4, [arch]);
      k.archivolt('band', [-1.2, 3.4], [-1.2, -3.4], 3.4, 7.85, 2.75, .75, .16, { steps: near ? 12 : 8 }); k.archivolt('band', [1.2, -3.4], [1.2, 3.4], 3.4, 7.85, 2.75, .75, .16, { steps: near ? 12 : 8 });
      k.block('stone', [0, 16.8, 0], [3.1, .8, 6.8], { skip: 'ns' }); k.quad('stone', [-1.55, 16.4, -3.4], [1.55, 16.4, -3.4], [1.55, 16.4, 3.4], [-1.55, 16.4, 3.4], [0, -1, 0]);
      for (const x of [-1.35, 1.35]) for (let i = 0; i < 5; i++) k.block('stone', [x, 17.55, -2.5 + i * 1.25], [.4, .75, .7]);
      if (near) for (const x of [-1.36, 1.36]) for (let i = 0; i < 9; i++) k.block('band', [x, 16.1, -2.8 + i * .7], [.34, .6, .3], { skip: 't' });
      // Iron stair winding up the outside of one tower.
      const z = stair * W * g, sg = near ? 22 : 8, H = 11.5, f = (i, r, dy) => { const a = Math.PI * .9 + (i / sg) * Math.PI * 1.55 * -Math.sign(z); return [Math.cos(a) * r, .1 + H * i / sg + dy, z + Math.sin(a) * r]; };
      for (let i = 0; i < sg; i++) { k.quad('rail', f(i, 2.5, 0), f(i, 3.4, 0), f(i + 1, 3.4, 0), f(i + 1, 2.5, 0), [0, 1, 0]); k.quad('rail', f(i, 2.5, -.12), f(i, 3.4, -.12), f(i + 1, 3.4, -.12), f(i + 1, 2.5, -.12), [0, -1, 0]); tube('rail', f(i, 3.4, 0), f(i + 1, 3.4, 0), near ? .1 : .16); if (near) { tube('rail', f(i, 3.4, 1.05), f(i + 1, 3.4, 1.05), .05); tube('rail', f(i, 3.4, 0), f(i, 3.4, 1.05), .035); } }
    });
    // North anchor blocks: battered ashlar with a corbelled cornice, and the low plinth where the cables go in.
    for (const w of [-5.2, 4.6]) {
      const lo = rect(5.4, 5, 136.6, w), hi = rect(4.7, 4.3, 136.6, w);
      k.loft('stone', lo, -.6, hi, 5); k.band('band', hi, 5, 5.5, .45, { lid: true, under: true, solid: true }); k.prism('stone', rect(4.5, 4.1, 136.6, w), 5.5, 6.4, { cap: 'band' });
      k.block('stone', [131.6, .7, w], [5.2, 2.6, 4.4], { cap: 'band' });
      if (near) { for (let i = 0; i < 6; i++) for (const e of [-1, 1]) { k.block('stone', [136.6 - 2 + i * .8, 4.75, w + e * 2.25], [.34, .5, .4], { skip: 't' }); k.block('stone', [136.6 + e * 2.45, 4.75, w - 1.85 + i * .74], [.4, .5, .34], { skip: 't' }); } }
    }
    // South side: the rock cut across the road, only as much of it as holds the cables.
    { const base = [[-134, -9.4], [-123.2, -8.6], [-121.8, -5], [-123, -.6], [-121.9, 4.7], [-123.4, 8.4], [-134, 9.8]], mid = [[-134, -8], [-125, -7.4], [-124, -5], [-125.6, -.4], [-124.1, 5], [-125.8, 7.2], [-134, 8.2]], top = [[-134, -4.6], [-128.4, -5.2], [-127.2, -3.6], [-127.8, -.4], [-127.4, 2.2], [-129, 4.4], [-134, 5]]; k.loft('rock', base, -.6, mid, 9.8); k.loft('rock', mid, 9.8, top, 11.6); k.flat('rock', top, 11.6); }
  });
  return k.finish();
}

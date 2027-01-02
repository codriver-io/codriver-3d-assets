import { masonry, classic, outward, rect } from './theatre-graslin-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', relief: 'stone', lead: 'slate' } }), { near } = k, q = classic(k);
  k.within({ r: .6 * DEG }, () => {
    const W = -16.2, E = 15.6, N = -33.8, S = 30.4, X0 = -12.4, X1 = 11, FL = 2, EA = 12.6, CAP = 12.4, COR = 15.4, ATT = 19, CX = (X0 + X1) / 2;
    // Eight tall Corinthian columns on a flight of steps, entablature, stepped attic and eight muses.
    const cols = Array.from({ length: 8 }, (_, i) => X0 + 1 + (i * (X1 - X0 - 2)) / 7), ZC = 31.4, ZB = 26.4, A = [X1, ZC + .75], C = [X0, ZC + .75];
    k.prism('step', rect(X1 - X0, 6.6, CX, 29.7), 0, FL); k.within({ x: CX, z: 33, r: Math.PI }, () => q.steps(0, 0, X1 - X0 - 3, FL, 4, near ? 9 : 4, 'step'));
    for (const x of [X0 + .75, X1 - .75]) k.block('stone', [x, FL / 2 + .1, 34.4], [1.5, FL + .2, 2.8], { skip: 'bn' });
    for (const x of cols) {
      if (near) { k.block('trim', [x, FL + .2, ZC], [1.7, .4, 1.7]); k.lathe('stone', x, ZC, [[.74, FL + .4], [.62, FL + .8], [.62, FL + 1], [.54, CAP - 1.5]], 12); k.lathe('trim', x, ZC, [[.56, CAP - 1.5], [.66, CAP - 1.3], [.62, CAP - .9], [.86, CAP - .75], [.76, CAP - .4], [.98, CAP - .2]], 8); k.block('trim', [x, CAP - .1, ZC], [1.8, .2, 1.8], { skip: '' }); } else { k.block('stone', [x, (FL + CAP) / 2, ZC], [1.1, CAP - FL, 1.1], { skip: 'bt' }); k.block('stone', [x, CAP - .6, ZC], [1.6, 1.2, 1.6], { skip: 't' }); }
      q.figure(x, 30.1, ATT + .5, 2.1, 'trim'); if (near) k.block('trim', [x, ATT + .3, 30.1], [.9, .5, .9]);
    }
    const P = outward([[X0, S - 1], [X1, S - 1], A, C]); k.walls('stone', P, CAP, 14.3); k.flat('stone', P, CAP, false); k.band('trim', P, CAP + .75, CAP + .95, .12); k.band('trim', P, 14.3, 14.75, .45, { under: true }); k.band('trim', P, 14.75, COR, 1.05, { lid: true, under: true });
    if (near) q.along(A, C, (L) => { for (let u = .5; u < L; u += .78) k.block('trim', [u, 14.1, -.2], [.4, .36, .4], { skip: 'st' }); });
    // Back wall of the portico: five glazed bays between square piers and two inscribed panels.
    const wide = (cols[1] - cols[0]); k.wall('stone', [X1, ZB], [X0, ZB], FL, CAP, [1, 2, 3, 4, 5].map((i) => ({ u: X1 - (cols[i] + cols[i + 1]) / 2, w: wide - .8, y0: FL, y1: CAP - 1, depth: .8, glass: 'glass', side: 'trim', keepDepth: true })));
    q.along([X1, ZB], [X0, ZB], (L) => { for (const u of [wide * .5 + 1, L - wide * .5 - 1]) { k.block('relief', [u, 7.4, -.08], [1.9, 5, .16], { skip: 's' }); if (near) k.boss('relief', u, 10.9, 0, .7, .7, .2); } if (near) for (let i = 1; i <= 5; i++) { const u = X1 - (cols[i] + cols[i + 1]) / 2; for (const y of [5, 8.2]) k.block('void', [u, y, .6], [wide - 1.1, .14, .12], { skip: 's' }); for (const d of [-.6, .6]) k.block('void', [u + d, 6.6, .6], [.1, 9.2, .12], { skip: 'stb' }); k.block('door', [u, FL + 1.3, .55], [1.9, 2.6, .2], { skip: 'sb' }); } });
    k.flat('stone', outward([[X0, ZB], [X1, ZB], [X1, S - 1], [X0, S - 1]]), CAP, false); k.wall('stone', [X1, S], [X1, ZB], FL, CAP); k.wall('stone', [X0, ZB], [X0, S], FL, CAP);
    k.prism('stone', outward([[X0, 21.9], [X1, 21.9], [X1, S - 1], [X0, S - 1]]), CAP, COR);
    const T = rect(X1 - X0 - 1.2, 9.4, CX, 26.6); k.walls('stone', T, COR, ATT - .4); k.band('trim', T, 17.4, 17.8, .22); k.band('trim', T, ATT - .4, ATT, .4, { lid: true, under: true }); const T2 = rect(X1 - X0 - 3.4, 7, CX, 25.7); k.walls('stone', T2, ATT, ATT + 1.5); k.band('trim', T2, ATT + 1.5, ATT + 1.85, .3, { lid: true, under: true });
    // Plain side blocks flanking the portico at half the depth, then the long flanks with arcades.
    for (const s of [-1, 1]) { const x0 = s < 0 ? W : X1, x1 = s < 0 ? X0 : E; q.front([x1, S], [x0, S], 0, COR - 1.2, { belts: [[FL, .4, .2, true], [CAP + .7, .3, .15], [COR - 1.4, .5, .55, true]] }); if (near) k.block('void', [(x0 + x1) / 2, 3.8, S + .08], [1.1, 1.6, .16], { skip: 'nb' }); k.flat('lead', outward([[x0, 23], [x1, 23], [x1, S], [x0, S]]), COR - 1.15); }
    const rows = [{ y0: .3, y1: 5.2, w: 2.2, arch: true, dress: 'full', mull: 1 }, { y0: 7.4, y1: 10, w: 1.5, dress: 'full', mull: 1 }];
    const belts = [[6.4, .45, .25, true], [EA - .25, .5, .5, true]];
    q.front([E, N], [E, 23], 0, EA, { n: 13, e: 1, rows, belts }); q.front([W, 23], [W, N], 0, EA, { n: 13, e: 1, rows, belts }); q.front([E, 23], [E, S], 0, COR - 1.2, { n: 1, rows, belts: [[6.4, .45, .25, true], [COR - 1.4, .5, .55, true]] }); q.front([W, S], [W, 23], 0, COR - 1.2, { n: 1, rows, belts: [[6.4, .45, .25, true], [COR - 1.4, .5, .55, true]] });
    q.front([W, N], [E, N], 0, EA, { n: 7, e: 1.2, rows, belts }); k.wall('stone', [W, 23], [E, 23], EA, 14.25, [], {});
    // Low slate roof, hipped at the back, with the raised ridge of the auditorium.
    k.within({ x: (W + E) / 2, z: (N + 23) / 2, r: Math.PI / 2 }, () => k.roof('slate', 23.2 - N + .4, E - W + .8, EA, 7.4, { hipW: 0, hipE: 0 }));
    k.poly('slate', [[W - .4, EA, N - .2], [E + .4, EA, N - .2], [(W + E) / 2, EA + 7.4, N - .2]], [0, 0, -1]);
    k.within({ x: -.3, z: 10.4, r: Math.PI / 2 }, () => { k.roof('slate', 19, 15, 17.6, 4.6, { hip: 1.4 }); if (near) k.block('lead', [0, 22.2, 0], [15.4, .25, .4], { skip: 'b' }); });
    for (const [x, z] of [[-10, 1], [9.4, 1], [-10, -19], [9.4, -19]]) q.chimney(x, z, 1.6, 1, 14, 18.6, 'stone');
    if (near) for (const z of [-24, -14, -4]) for (const s of [-1, 1]) k.block('lead', [-.3 + s * 8.4, 16.35, z], [2, .5, 1.4], { skip: 'b' });
  });
  return k.finish();
}

import { masonry, bays, offset } from './barrage-vauban-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the dam to the south-east bank, -Z faces the Ponts Couverts. y = 0 is the water of the Ill.
const A = [54.5, 45.2, 36, 26.8, 17.7, 8.7, -.3, -9.1, -17.8, -27.5, -37.2, -46, -54.1]; // arch centres, mapped
const TALL = new Set([3, 6, 9]); // the three former navigation arches
const X0 = -63.1, X1 = 63.5, Z0 = -7, Z1 = 6.8, L = X1 - X0;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { band: 'stone', slit: 'vault', wood: 'glass' } }), { near } = k;
  k.within({ r: SPEC.turnDeg * Math.PI / 180 }, () => {
    const arch = (i) => ({ w: TALL.has(i) ? 6.4 : 6.1, y0: 0, y1: TALL.has(i) ? 4.2 : 2.3, arch: TALL.has(i) ? 1.5 : 1.35, steps: near ? 8 : 5, glass: null, side: 'vault' });
    // Thirteen barrel passages run right through under the gallery.
    const front = A.map((x, i) => ({ ...arch(i), u: x - X0, depth: Z1 - Z0 })), back = A.map((x, i) => ({ ...arch(i), u: X1 - x, depth: 0 }));
    const pair = (u, y0, y1) => [-.85, .85].map((d) => ({ u: u + d, w: near ? 1.15 : 1.4, y0, y1, arch: true, steps: near ? 5 : 3, depth: .35, glass: 'glass', side: 'band' }));

    // Town side: sandstone base and piers, cream render between them, two rows of paired windows.
    const edges = [...A.keys()].filter((i) => TALL.has(i)).map((i) => A[i]).sort((a, b) => a - b), P = 4.15; let from = X0 + 1.9;
    const panel = (a, b) => { const w = A.filter((x) => x > a && x < b).flatMap((x) => [...pair(x - a, 3.75, 5.6), ...pair(x - a, 6.7, 8.8)]); k.wall('render', [a, Z0], [b, Z0], 3.3, 9.6, w); k.wall('stone', [a, Z0], [b, Z0], 0, 3.3, front.filter((o) => o.u + X0 > a && o.u + X0 < b).map((o) => ({ ...o, u: o.u + X0 - a }))); };
    k.wall('stone', [X0, Z0], [from, Z0], 0, 9.6);
    for (const x of edges) { panel(from, x - P); k.wall('stone', [x - P, Z0], [x + P, Z0], 0, 9.6, [{ ...front.find((o) => Math.abs(o.u + X0 - x) < .01), u: P }, ...pair(P, 6.7, 8.8), ...(near ? [-1.6, 0, 1.6].map((d) => ({ u: P + d, w: .35, y0: 5.3, y1: 6.1, depth: .25, glass: 'slit' })) : [])]); from = x + P; }
    panel(from, X1 - 1.9); k.wall('stone', [X1 - 1.9, Z0], [X1, Z0], 0, 9.6);
    if (near) { const run = (y, h, by) => { let a = X0 + 1.9; for (const x of [...edges, null]) { const b = x === null ? X1 - 1.9 : x - P; k.block('band', [(a + b) / 2, y, Z0 - by / 2], [b - a, h, by], { skip: 's' }); a = x + P; } }; run(6.15, .3, .12); run(3.3, .24, .12); }
    for (const [i, x] of A.entries()) if (near) { const o = arch(i); k.archivolt('band', [X0, Z0], [X1, Z0], x - X0, o.y1 - o.arch, o.w / 2, .7, .14, { rise: o.arch }); }

    // Country side: plain battered sandstone wall, a string course and gun slits.
    k.wall('stone', [X1, Z1], [X0, Z1], 0, 9.6, [...back, ...(near ? bays(24, 2, L - 2, { w: .3, y0: 7.9, y1: 8.8, depth: .25, glass: 'slit' }) : [])]);
    k.block('band', [(X0 + X1) / 2, 7.2, Z1 + .15], [L, .4, .3], { skip: 'n' });
    if (near) for (const [i, x] of A.entries()) { const o = arch(i); k.archivolt('band', [X1, Z1], [X0, Z1], X1 - x, o.y1 - o.arch, o.w / 2, .8, .14, { rise: o.arch }); }
    // Cutwaters between the arches on both sides.
    if (near) for (let i = 0; i < 12; i++) { const x = (A[i] + A[i + 1]) / 2; for (const [z, s] of [[Z0, -1], [Z1, 1]]) { const w = 1.1, d = 1.5; for (const q of [-1, 1]) k.quad('stone', [x + q * w, 0, z], [x, 0, z + s * d], [x, .7, z + s * d], [x + q * w, .7, z], [q, 0, s]); k.poly('band', [[x - w, .7, z], [x + w, .7, z], [x, .7, z + s * d]], [0, 1, 0]); } }

    // Ends: the covered passage through the dam opens here.
    for (const [a, c] of [[[X0, Z1], [X0, Z0]], [[X1, Z0], [X1, Z1]]]) {
      const W = Z1 - Z0; k.wall('stone', a, c, 0, 9.6, [{ u: W / 2, w: 3.1, y0: 0, y1: 5.2, arch: true, depth: 1.1, glass: 'vault' }, { u: W / 2, w: 1.5, y0: 7, y1: 8.9, arch: true, depth: .4, glass: 'wood' }]);
    }
    for (const [x, s] of [[X0, -1], [X1, 1]]) if (near) for (const z of [-4.35, 4.15]) k.block('render', [x + s * .06, 5.2, z], [.12, 7.4, 4], { skip: s < 0 ? 'e' : 'w' });

    // Cornice, mossy stone slopes and the panoramic terrace.
    const ring = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]], inner = offset(ring, -2.7);
    k.band('band', ring, 9.6, 10.1, .4); k.loft('moss', offset(ring, .1), 10.1, inner, 12.3); k.flat('terrace', inner, 12.3);
    k.band('stone', offset(inner, -.35), 12.3, 13, .35, { lid: false }); k.walls('stone', offset(inner, -.35).reverse(), 12.3, 13, null, { keep: true });
    for (const x of [X0 + 7.5, X1 - 7.5]) k.block('stone', [x, 13, -.1], [7, 1.4, 3], { skip: 'b' }); // stair heads
  });
  return k.finish();
}

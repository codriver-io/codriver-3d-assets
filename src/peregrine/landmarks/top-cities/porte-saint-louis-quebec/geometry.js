// Porte Saint-Louis: segmental road arch with battlements, a square tower on the outer side, a round turret on the town side.
import { masonry, rect, circle } from './porte-saint-louis-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame turned 49.5°: X along the wall, -Z towards Rue Saint-Louis. y = 0 is the carriageway. */
export const ARCH = { x: -3.1, w: 10.6, spring: 4.5, crown: 7 }, WEST = -12.4, TOWN = -4.9, FIELD = 2.4, WALK = 8.5;
export const TOWER = { x0: 2.5, x1: 7.9, z0: -.4, z1: 5, eave: 15.3, apex: 20.8 };
const F = -.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { dressed: 'stone', iron: 'copper', slab: 'stone' } }), { near } = k;
  const q = (mat, a, b, c, d, hint) => k.quad(mat, a, b, c, d, hint);
  const { x0, x1, z0, z1, eave, apex } = TOWER, slit = (u, y0, y1, w = .45) => ({ u, w, y0, y1, depth: .35, glass: 'dark' }), arch = (u, depth) => ({ u, w: ARCH.w, y0: F, y1: ARCH.crown, arch: ARCH.crown - ARCH.spring, glass: null, depth, steps: near ? 16 : 8 });
  const door = (u) => ({ u, w: 1.6, y0: F, y1: 3.6, arch: true, depth: .9, glass: 'dark', keepDepth: true });
  /** Dressed quoins up a corner: blocks of two lengths in turn, proud of both faces. */
  const quoins = (x, z, sx, sz, y0, y1) => { if (near) for (let y = y0, i = 0; y < y1 - .2; y += .55, i++) { const a = i % 2 ? .75 : .45, b = i % 2 ? .45 : .75; k.block('dressed', [x - sx * (a / 2 - .06), y + .26, z - sz * (b / 2 - .06)], [a + .12, .5, b + .12]); } };
  /** Battlement along X: parapet with merlons [x, width, extra height]. */
  const crenel = (a, b, z, s, y, merlons, t = .6) => { k.block('stone', [(a + b) / 2, y + .55, z - s * t / 2], [b - a, 1.1, t]); if (near) k.block('dressed', [(a + b) / 2, y - .05, z + s * .06], [b - a, .22, .3], { skip: '' }); for (const [x, w, h = .75] of merlons) { k.block('stone', [x, y + 1.1 + h / 2, z - s * t / 2], [w, h, t]); if (near) k.block('dressed', [x, y + 1.18 + h, z - s * t / 2], [w + .16, .16, t + .16], { skip: '' }); } };

  k.within({ r: 49.5 * Math.PI / 180 }, () => {
    // ---- Gate: two fronts joined by the vault, whose soffit is the depth of the outer opening.
    const ped = 5.6, A = [WEST, TOWN], B = [7.4, TOWN];
    k.wall('stone', A, B, F, WALK, [arch(ARCH.x - WEST, FIELD - TOWN), door(ped - WEST), slit(4.6 - WEST, 6, 7.4), slit(5.7 - WEST, 6, 7.4)]);
    k.wall('stone', [x0, FIELD], [WEST, FIELD], F, WALK, [arch(ARCH.x - WEST, 0)], { left: true }); k.wall('stone', [WEST, FIELD], [WEST, TOWN], F, WALK);
    const mid = ARCH.x; for (const [a, c, u] of [[A, B, mid - WEST], [[x0, FIELD], [WEST, FIELD], x0 - mid]]) k.archivolt('dressed', a, c, u, ARCH.spring, ARCH.w / 2, .75, .14, { rise: ARCH.crown - ARCH.spring, steps: near ? 16 : 6 });
    if (near) for (const x of [mid - ARCH.w / 2, mid + ARCH.w / 2]) for (let y = 0, i = 0; y < ARCH.spring - .3; y += .55, i++) for (const [z, s] of [[TOWN, -1], [FIELD, 1]]) { const w = i % 2 ? 1 : .6, o = x < mid ? -1 : 1; if (o > 0 && s > 0) continue; k.block('dressed', [x + o * w / 2, y + .27, z + s * .06], [w, .5, .12], { skip: s < 0 ? 's' : 'n' }); }
    k.flat('slab', rect(x0 - WEST, FIELD - TOWN, (x0 + WEST) / 2, (FIELD + TOWN) / 2), WALK); k.flat('slab', rect(7.4 - x0, z0 - TOWN, (x0 + 7.4) / 2, (z0 + TOWN) / 2), WALK);
    // Battlements: outer front with a raised middle merlon, town front between a pillar and the turret block.
    crenel(WEST, x0, FIELD, 1, WALK, [[-11.4, 2, .95], [-8.2, 2.8, .75], [-5.2, 1.9, .7], [mid + .6, 2.6, 1.2], [.6, 1.4, .6]]); crenel(-9, 3, TOWN, -1, WALK, [[-7.6, 1.5], [-4.8, 1.6], [mid + .8, 1.8, 1], [.6, 1.5]]);
    if (near) { for (let i = 0; i < 15; i++) k.block('dressed', [WEST + 4.4 + i * .75, 7.98, FIELD + .16], [.36, .5, .32], { skip: 'n' }); k.block('dressed', [(WEST + 4 + x0) / 2, 7.62, FIELD + .08], [x0 - WEST - 4, .18, .16], { skip: 'n' }); k.block('iron', [mid + .6, WALK + 1.2, FIELD + .05], [1.4, .9, .12], { skip: 'n' }); }
    k.block('stone', [-10.6, 9.6, TOWN + .55], [3.6, 2.4, 1.5]); k.block('stone', [-9.6, 11.2, TOWN + .55], [1.6, .9, 1.5]); k.block('dressed', [-9.6, 11.75, TOWN + .55], [1.8, .2, 1.7], { skip: '' }); k.block('dressed', [-9.4, 4.8, TOWN - .25], [1.3, 11.4, .5], { skip: 's' });
    k.block('stone', [WEST + .3, 9.05, (TOWN + FIELD) / 2 + .7], [.6, 1.1, FIELD - TOWN - 2.8]); quoins(WEST, FIELD, -1, 1, 0, WALK - .4);
    k.block('stone', [5.2, 9.7, TOWN + .3], [4.4, 2.4, .6]); k.block('stone', [3.3, 9.7, TOWN + 1.5], [.6, 2.4, 1.8]); if (near) k.block('dressed', [5.2, 10.98, TOWN + .3], [4.6, .18, .8], { skip: '' });
    k.archivolt('dressed', A, B, ped - WEST, 2.8, .8, .4, .12);

    // ---- Square tower.
    const t = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), c = [(x0 + x1) / 2, (z0 + z1) / 2], w = x1 - x0;
    k.wall('stone', t[0], t[1], F, eave, [slit(w / 2, 11.7, 13)]); k.wall('stone', t[1], t[2], F, eave, [slit(w / 2, 11.7, 13)]); k.wall('stone', t[2], t[3], F, eave, [door(w / 2 + .1), slit(w / 2 - .5, 7.3, 8.6), slit(w / 2 + .5, 7.3, 8.6), slit(w / 2, 11.7, 12.9)], { left: true }); k.wall('stone', t[3], t[0], F, eave, [slit(w / 2, 11.5, 13)]);
    k.archivolt('dressed', t[2], t[3], w / 2 - .1, 2.8, .8, .45, .14); if (near) { k.band('dressed', t, 13.9, 14.15, .1); for (const s of [-1, 1]) k.block('dressed', [c[0] + .1 + s * 1.9, .35, z1 + .1], [1.4, 1.9, .2], { skip: 'n' }); quoins(x0, z1, -1, 1, 0, 13.8); quoins(x1, z1, 1, 1, 0, 13.8); quoins(x0, z0, -1, -1, 9, 13.8); quoins(x1, z0, 1, -1, 9, 13.8); }
    k.band('copper', t, eave - .12, eave + .1, .35, { under: true });
    k.within({ x: c[0], z: c[1] }, () => { k.roof('copper', w + .7, w + .7, eave + .1, apex - eave - .1, { hip: w / 2 - .1 });
      const at = (y) => (w / 2 + .35) * (1 - (y - eave - .1) / (apex - eave - .1)); for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => { const y = 16.7, h = 1.1, z = -at(y), b = -at(y + h), e = -at(y + 1.75); q('dark', [-.4, y, z], [.4, y, z], [.4, y + h, z], [-.4, y + h, z], [0, 0, -1]); k.poly('copper', [[-.5, y + h, z], [.5, y + h, z], [0, y + 1.75, z]], [0, 0, -1]); for (const s of [-1, 1]) { k.poly('copper', [[s * .42, y, z], [s * .42, y + h, z], [s * .42, y + h, b]], [s, 0, 0]); q('copper', [s * .55, y + h, z - .1], [0, y + 1.75, z - .1], [0, y + 1.75, e], [s * .55, y + h, b], [s, 1, 0]); } });
      for (const s of [-1, 1]) k.lathe('iron', s * .42, 0, [[.12, apex - .3], [.09, apex + 1.1], [.26, apex + 1.35], [.06, apex + 1.7], [.03, s > 0 ? SPEC.height : apex + 2.3]], near ? 6 : 3); if (near) k.block('iron', [.42, apex + 2.5, 0], [.5, .07, .07], { skip: '' }); });

    // ---- Round turret on the town side and the corbelled sentry box beside the tower.
    { const n = near ? 18 : 9, x = 7.5, z = TOWN - .15, r = 1.45; k.lathe('dressed', x, z, [[.5, 4.4], [1.1, 4.9], [1.65, 5.2], [1.65, 5.5], [r, 5.6]], n, { crisp: true }); k.walls('stone', circle(r, n, x, z), 5.6, 11.4, (i, L) => (near && i === Math.round(n * .72) ? [slit(L / 2, 8, 9.2, .34)] : [])); k.lathe('copper', x, z, [[1.7, 11.3], [1.75, 11.5], [0, 15.3]], n, { crisp: true }); k.lathe('iron', x, z, [[.06, 15.1], [.16, 15.4], [.03, 15.7], [.02, 17]], near ? 5 : 3); k.flat('stone', circle(r, n, x, z), 5.6, false); }
    { const n = near ? 14 : 7, x = 9.5, z = 5; k.lathe('dressed', x, z, [[.15, 3.4], [.7, 4.3], [1.25, 4.7], [1.25, 5.1], [1.05, 5.2]], n, { crisp: true }); k.lathe('stone', x, z, [[1.05, 5.2], [1.05, 7.9]], n, { crisp: true }); k.lathe('dressed', x, z, [[1.2, 7.9], [1.2, 8.15], [0, 8.5]], n, { crisp: true }); }

    // ---- Short lengths of the ramparts on both sides; the west one has the footway arch.
    const W0 = -22, top = 6.7, pass = { u: 0, w: 3.6, y0: F, y1: 3.4, arch: .9, glass: null, steps: 6 };
    k.wall('stone', [W0, TOWN + .4], [WEST, TOWN + .4], F, top, [{ ...pass, u: 5.6, depth: 6.3 }], { top: [[WEST - W0, 8], [0, top - .3]] }); k.wall('stone', [WEST, 1.8], [W0, 1.8], F, top, [{ ...pass, u: 5.6, depth: 0 }], { left: true });
    k.wall('stone', [W0, 1.8], [W0, TOWN + .4], F, top - .3); k.flat('grass', rect(WEST - W0, 5.4, (WEST + W0) / 2, -1.2), top - .3); q('stone', [W0, top - .3, TOWN + 1], [WEST, top - .3, TOWN + 1], [WEST, 8, TOWN + 1], [W0, top - .3, TOWN + 1.01], [0, 0, 1]); q('dressed', [W0, top - .3, TOWN + .4], [WEST, 8, TOWN + .4], [WEST, 8, TOWN + 1], [W0, top - .3, TOWN + 1], [0, 1, 0]); k.block('stone', [(WEST + W0) / 2, top + .15, 1.5], [WEST - W0, .9, .6]);
    for (const [a, c, u] of [[[W0, TOWN + .4], [WEST, TOWN + .4], 5.6], [[WEST, 1.8], [W0, 1.8], WEST - W0 - 5.6]]) k.archivolt('dressed', a, c, u, 2.5, 1.8, .35, .1, { rise: .9, steps: near ? 6 : 4 });
    { // The ramparts go on from here: the cut end runs down into a grass bank.
      const h = top - .3, a = TOWN + .4, b = 1.8, x = W0 - 8; q('grass', [W0, h, a], [W0, h, b], [x, F, b], [x, F, a], [-1, 1, 0]); for (const [z, s] of [[a, -1], [b, 1]]) k.poly('stone', [[W0, F, z], [W0, h, z], [x, F, z]], [0, 0, s]); }
    // Platform behind the tower and the retaining wall that runs down along the street.
    const deck = [[7.4, TOWN], [10.4, -4.4], [12.2, -2.8], [16, -2], [16, 4], [x1, 4], [x1, z0], [7.4, z0]]; k.flat('slab', deck, top); for (let i = 0; i < 5; i++) { const a = deck[i], b = deck[i + 1]; k.wall('stone', a, b, F, i === 4 || i === 3 ? top + .8 : top + .5); if (i > 2) k.wall('stone', [b[0], b[1]], [a[0], a[1]], top, top + .8); }
    const run = [[7.2, -5.9, 5.6], [6.7, -8, 4.6], [6.8, -11, 3.4], [8, -13.6, 2.4], [10.4, -15.2, 1.4], [14, -15.4, .8]]; for (let i = 1; i < run.length; i++) { const [ax, az, ay] = run[i - 1], [bx, bz, by] = run[i], l = Math.hypot(bx - ax, bz - az), n = [(bz - az) / l, -(bx - ax) / l], s = n[0] * -1 + n[1] * -.4 > 0 ? 1 : -1, o = [n[0] * s, n[1] * s]; q('stone', [ax, F, az], [bx, F, bz], [bx, by, bz], [ax, ay, az], [o[0], 0, o[1]]); q('dressed', [ax, ay, az], [bx, by, bz], [bx - o[0] * .6, by, bz - o[1] * .6], [ax - o[0] * .6, ay, az - o[1] * .6], [0, 1, 0]); q('stone', [ax - o[0] * .6, F, az - o[1] * .6], [bx - o[0] * .6, F, bz - o[1] * .6], [bx - o[0] * .6, by, bz - o[1] * .6], [ax - o[0] * .6, ay, az - o[1] * .6], [-o[0], 0, -o[1]]); }
    k.poly('stone', [[14, F, -15.4], [14, F, -14.8], [14, .8, -14.8], [14, .8, -15.4]], [1, 0, 0]);
    // Grass bank between that wall and the platform.
    const foot = run.map(([x, , y], i) => [run[i][0] + (i < 3 ? .6 : 0), y - .3, run[i][1] + (i > 2 ? .6 : 0)]), crest = [[8.4, 6, -4.8], [9, 6, -4.7], [10.4, 6, -4.4], [12.2, 6, -2.8], [14, 5.6, -2.4], [16, 5, -2]]; for (let i = 1; i < 6; i++) { k.poly('grass', [foot[i - 1], foot[i], crest[i]], [0, 1, 0]); k.poly('grass', [foot[i - 1], crest[i], crest[i - 1]], [0, 1, 0]); } k.poly('grass', [foot[5], [16.6, 0, -9], crest[5]], [0, 1, 0]);
    // its open end towards the park goes down to the ground
    k.poly('grass', [crest[5], [16.6, 0, -9], [16.6, F, -9], [16, F, -2]], [1, 0, 0]); k.poly('grass', [[16.6, 0, -9], foot[5], [14, F, -14.8], [16.6, F, -9]], [1, 0, -.4]);
  });
  return k.finish();
}

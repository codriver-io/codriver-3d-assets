import { masonry } from '../paris-monuments-kit.js';
import { roadBridge } from '../paris-monuments-bridges.js';
import { SPEC, PALETTES } from './config.js';
import { SOUTH, NORTH, ISLAND, ROAD, PAST, LENGTH, PROFILE, authored, toStreet } from './pont-de-sully-profile.js';

// Two bridges on one road over the tip of the Île Saint-Louis. South arm: three iron arches on slanted piers;
// north arm: one iron arch between two small stone ones. y = 0 is the low quay.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { ring: 'trim' }, far: { trim: 'stone', ring: 'stone', walk: 'asphalt', lampIron: 'iron' } });
  const run = (o, fn) => k.within({ x: o.centre[0], z: o.centre[1], r: o.turn * Math.PI / 180 }, fn);
  run(SOUTH, () => {
    const b = roadBridge(k, { x0: -80.5, x1: 80.5, sides: [-10.2, 9.8], road: [-5.8, 5.6], deck: SOUTH.deck, skew: SOUTH.skew, rail: 'iron' }), st = [-77, -29.4, -25.8, 23.7, 27.3, 77], s = -.3;
    b.surface(); b.edges({ open: true, h: 1.05, t: .3, by: .35, cornice: .4, trim: 'iron', bars: 5 });
    for (let i = 0; i < 3; i++) b.ribs({ a: st[2 * i], b: st[2 * i + 1], spring: s, crown: 5.05 + (i === 1 ? .3 : 0) }, { mat: 'arch', count: 7, posts: 20 });
    for (const [a, c] of [[st[1], st[2]], [st[3], st[4]]]) { b.pier(a, c, { lo: SOUTH.deck(a), nose: 3, round: true, top: .3, rise: 1 }); for (const z of [-10.4, 10]) { const [X, , Z] = b.Q((a + c) / 2, 0, z); k.block('trim', [X, SOUTH.deck(a) + .75, Z], [2.7, 1.6, 1.1], { skip: '' }); k.block('stone', [X, 3, Z], [2.5, 6, .9], { skip: 'bt' }); } }
    b.pier(-80.5, st[0], { hi: SOUTH.deck(-77), west: false }); b.pier(st[5], 80.5, { lo: SOUTH.deck(77), east: false }); b.end(-80.5, -1, -2.95); b.end(80.5, 1, -2.95);
    for (const x of [-62, -27.6, 0, 25.5, 60]) for (const z of [-8.9, 8.6]) b.lamp(x, z, 4.6);
  });
  run(NORTH, () => {
    const b = roadBridge(k, { x0: -46.5, x1: 46.5, sides: [-10.8, 9], road: [-6.6, 5.2], deck: NORTH.deck, skew: NORTH.skew, rail: 'iron' }), s = -.3, A = [-22.6, 19.6];
    b.surface(); b.edges({ open: true, h: 1.05, t: .3, by: .35, cornice: .4, bars: 5 }); b.ribs({ a: A[0], b: A[1], spring: s, crown: 4.9 }, { mat: 'arch', count: 7, posts: 18 });
    for (const [a, c, w, e] of [[-42, -28.4, -46.5, A[0]], [25.4, 39, A[1], 46.5]]) { b.vault({ a, b: c, spring: .4, crown: 4.6, ring: .8, proud: .15 }); const west = w === -46.5; b.pier(w, a, west ? { hi: .4, west: false } : { lo: NORTH.deck(w), hi: .4, nose: 2.6, round: true, top: .6, rise: 1.2 }); b.pier(c, e, west ? { lo: .4, hi: NORTH.deck(e), nose: 2.6, round: true, top: .6, rise: 1.2 } : { lo: .4, east: false }); }
    b.end(-46.5, -1, -2.95); b.end(46.5, 1, -2.95); for (const x of [-25.5, 22.5]) for (const z of [-11, 9.2]) { const [X, , Z] = b.Q(x, 0, z); k.block('trim', [X, NORTH.deck(x) + .75, Z], [3.2, 1.6, .9], { skip: '' }); }
    for (const x of [-30, -4, 28]) for (const z of [-9.4, 7.8]) b.lamp(x, z, 4.6);
  });
  // Plain road over the island between the two bridges, and under the skewed ends on the banks.
  const strip = (a, b, y = -.04, step = 12) => { const n = Math.ceil((b - a) / step); for (let i = 0; i < n; i++) { const s = a + (b - a) * i / n, e = a + (b - a) * (i + 1) / n, at = (q, v) => { const p = PROFILE.bridgePoint(q, v); return [p.x, authored(q) + y, p.z]; }; k.quad('asphalt', at(s, ROAD[0]), at(e, ROAD[0]), at(e, ROAD[1]), at(s, ROAD[1]), [0, 1, 0]); } };
  strip(0, 2 * PAST); strip(ISLAND[0] - PAST, ISLAND[1] + PAST); strip(ISLAND[0] + PAST, ISLAND[1] - PAST, .02, 6); strip(LENGTH - 2 * PAST, LENGTH);
  return toStreet(k.finish());
}

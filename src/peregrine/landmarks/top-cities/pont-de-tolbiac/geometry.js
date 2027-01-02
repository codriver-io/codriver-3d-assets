import { masonry } from '../paris-monuments-kit.js';
import { roadBridge } from '../paris-monuments-bridges.js';
import { SPEC, PALETTES } from './config.js';
import { DECK, toStreet } from './pont-de-tolbiac-profile.js';

// Local frame: middle of the bridge; -X is the left bank (Austerlitz side), +X Bercy. y = 0 is the low quay.
export const PIERS = [-64.5, -26.8, 13.8, 51.5], T = 1.9;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', ring: 'stone', walk: 'asphalt', lampIron: 'shade' } });
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const [zn, zs] = [-9.9, 9.9], b = roadBridge(k, { x0: -100, x1: 88, sides: [zn, zs], road: [-5.6, 5.8], deck: DECK }), s = -.7, st = [-96.5, ...PIERS.flatMap((x) => [x - T, x + T]), 82];
    b.surface(); b.edges({ open: true, bars: 5, h: 1, t: .42, by: .45, cornice: .5 });
    // Five flat elliptical arches of pale rubble with toothed stone rings.
    for (let i = 0; i < 5; i++) { const [a, c] = [st[2 * i], st[2 * i + 1]]; b.vault({ a, b: c, spring: s, crown: Math.min(DECK(a), DECK(c), DECK((a + c) / 2)) - (i % 4 ? 1.05 : 1.5), power: .9, ring: 1.25, proud: .2 }); }
    // Round cutwaters, and above each a flat stone pilaster up to a pedestal in the balustrade.
    for (const x of PIERS) { b.pier(x - T, x + T, { lo: s, nose: 2.6, round: true, top: 1.1, rise: .9 }); const y = DECK(x); for (const [z, g] of [[zn, -1], [zs, 1]]) { k.block('stone', [x, (1.4 + y) / 2, z + g * .35], [3.1, y - 1.4, .7], { skip: 'b' }); k.block('trim', [x, y - .1, z + g * .45], [3.5, .5, .95], { skip: '' }); k.block('trim', [x, y + .72, z + g * .1], [3.1, 1.1, .9], { skip: 'b' }); } }
    b.pier(-100, st[0], { lo: s, west: false }); b.pier(82, 88, { lo: s, hi: s, east: false }); b.end(-100, -1, -2.95); b.end(88, 1, -2.95);
    for (let i = 0; i < 6; i++) for (const z of [-6.4, 6.6]) b.lamp(-80 + i * 31, z, 7);
  });
  return toStreet(k.finish());
}

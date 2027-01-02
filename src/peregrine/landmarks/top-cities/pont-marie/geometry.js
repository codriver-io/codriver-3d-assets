import { masonry } from '../paris-monuments-kit.js';
import { roadBridge } from '../paris-monuments-bridges.js';
import { SPEC, PALETTES } from './config.js';
import { DECK, toStreet } from './pont-marie-profile.js';

// Local frame: middle of the bridge; +X is the right bank, -Z looks downstream. y = 0 is the low quay.
export const ARCHES = [[-44.2, -32.9, 5.3], [-28.6, -10.9, 7], [-6.4, 9.4, 7.35], [13.6, 28.4, 6.8], [32, 43.6, 5.3]];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', ring: 'stone', walk: 'asphalt', moss: 'stone', lampIron: 'shade' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const [zn, zs] = [-11.2, 11.8], b = roadBridge(k, { x0: -47, x1: 46.5, sides: [zn, zs], road: [-6.6, 7.2], deck: DECK }), { Q } = b, spring = -.2;
    b.surface(); b.edges({ h: 1, t: .45, by: .32, cornice: .5 });
    for (const [a, c, top] of ARCHES) b.vault({ a, b: c, spring, crown: top - .9, ring: 1.05, proud: .16 });
    b.pier(-47, ARCHES[0][0], { lo: spring, west: false }); b.pier(ARCHES[4][1], 46.5, { lo: spring, hi: spring, east: false }); b.end(-47, -1, -2.95); b.end(46.5, 1, -2.95);
    // Pointed cutwaters with mossy stone caps, and an empty niche above each.
    for (let i = 0; i < 4; i++) { const a = ARCHES[i][1], c = ARCHES[i + 1][0], m = (a + c) / 2; b.pier(a, c, { lo: spring, nose: 3.6, top: 1.9, rise: 1.7, capMat: 'moss' });
      for (const [z, g] of [[zn, -1], [zs, 1]]) k.within({ x: Q(m, 0, z)[0], z, r: g < 0 ? 0 : Math.PI }, () => { const y = DECK(m); k.block('shade', [0, 5.35, near ? -.1 : 0], [.95, 2, near ? .1 : .7], { skip: 's' }); if (near) { for (const s of [-1, 1]) { k.block('trim', [s * .85, 5.2, -.2], [.42, 2.7, .4], { skip: 's' }); } k.block('trim', [0, 6.7, -.25], [2.5, .3, .5], { skip: 's' }); k.block('trim', [0, 3.75, -.25], [2.6, .28, .5], { skip: 's' }); if (y > 7.6) k.pediment('trim', 0, 2.5, 6.85, .6, .45, 0, { rim: .16 }); } }); }
    for (const x of [-34, -8, 12, 33]) for (const z of [-7.4, 8]) b.lamp(x, z, 5.2);
  });
  return toStreet(k.finish());
}

import { masonry, rect } from './unionville-station-parts.js';
import { SPEC, PALETTES } from './config.js';

// Strokes of the capitals in the name over the gable window, on a 1 x 1.5 cell.
const GLYPH = { U: [[0, 1.5, 0, .1], [0, .1, .9, .1], [.9, .1, .9, 1.5]], N: [[0, 0, 0, 1.5], [0, 1.5, .9, 0], [.9, 0, .9, 1.5]], I: [[.45, 0, .45, 1.5]], O: [[0, .1, 0, 1.4], [.9, .1, .9, 1.4], [0, .1, .9, .1], [0, 1.4, .9, 1.4]], V: [[0, 1.5, .45, 0], [.45, 0, .9, 1.5]], L: [[0, 1.5, 0, .1], [0, .1, .8, .1]], E: [[0, 0, 0, 1.5], [0, .1, .8, .1], [0, .78, .65, .78], [0, 1.42, .8, 1.42]] };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { batten: 'siding', white: 'siding', iron: 'green' } }), { near } = k;
  const { half: H, walls: [ZN, ZS], roof: [EN, ES], ridge: [RZ, RY] } = SPEC, slope = (z) => RY - (z < RZ ? (RZ - z) * .53 : (z - RZ) * .52), W0 = 1.35;
  /** Board-and-batten wall along X facing -Z: green wainscot, trimmed openings, battens between them. */
  const wall = (L, top, list) => {
    const peak = Math.max(...top.map((p) => p[1])); k.wall('green', [0, 0], [L, 0], 0, W0, list.filter((o) => o.y0 < .1).map((o) => ({ ...o, y1: W0 - .001 })).map((o) => ({ ...o, glass: o.glass, depth: .12 })));
    k.wall('siding', [0, 0], [L, 0], W0, top[0][1], list.map((o) => ({ ...o, y0: Math.max(W0, o.y0), depth: .12 })), { top });
    k.block('green', [L / 2, W0, -.05], [L, .12, .1], { skip: 's' });
    if (!near) return; const at = (u) => { for (let i = 0; i < top.length - 1; i++) { const [a, b] = [top[i], top[i + 1]]; if ((u - a[0]) * (u - b[0]) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return peak; };
    for (let u = .3; u < L; u += .48) { const over = list.filter((o) => Math.abs(u - o.u) < o.w / 2 + .18).sort((a, b) => a.y0 - b.y0); let y = W0 + .06; for (const o of [...over, null]) { const y1 = o ? o.y0 - .16 : at(u) - .06; if (y1 > y + .1) k.block('batten', [u, (y + y1) / 2, -.03], [.06, y1 - y, .06], { skip: 'sbt' }); if (o) y = o.y1 + .16; } }
  };
  k.within({ r: SPEC.turn * Math.PI / 180 }, () => { // X runs along the building towards Main Street, +Z faces the track
    const L = 2 * H, sash = (u) => ({ u, w: 1, y0: 1.25, y1: 3.25, glass: 'glass' }), door = (u, w = 1.5) => ({ u, w, y0: 0, y1: 2.55, glass: 'green' });
    // Car-park side: a wide freight door, then three sashes towards the other end.
    k.within({ x: -H, z: ZN }, () => wall(L, [[L, slope(ZN)], [0, slope(ZN)]], [door(H + 6.6, 1.9), sash(H + 1), sash(H - 2.7), sash(H - 6)]));
    // Platform side under the deep eave.
    k.within({ x: H, z: ZS, r: Math.PI }, () => wall(L, [[L, slope(ZS)], [0, slope(ZS)]], [sash(3), door(5.6, 1), sash(8), door(11.2, 1.9), sash(15.5)]));
    const D = ZS - ZN, gable = (flip) => { const at = flip ? D - (RZ - ZN) : RZ - ZN; return [[D, slope(flip ? ZN : ZS)], [at, RY], [0, slope(flip ? ZS : ZN)]]; };
    k.within({ x: H, z: ZN, r: Math.PI / 2 }, () => { wall(D, gable(false), [{ u: 3.9, w: 2.4, y0: 2.75, y1: 3.75, glass: 'glass' }]);
      if (near) { const t = 'UNIONVILLE', s = .3; [...t].forEach((ch, i) => { for (const [x0, y0, x1, y1] of GLYPH[ch]) { const p = (x, y) => [3.9 - (i - (t.length - 1) / 2) * .44 - (x - .45) * s, 4.05 + y * s], a = p(x0, y0), b = p(x1, y1), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * .03, ny = dx / l * .03; k.poly('iron', [[a[0] + nx, a[1] + ny, -.14], [b[0] + nx, b[1] + ny, -.14], [b[0] - nx, b[1] - ny, -.14], [a[0] - nx, a[1] - ny, -.14]], [0, 0, -1]); } }); } else k.block('green', [3.9, 4.28, -.06], [4.2, .4, .12], { skip: 's' }); });
    k.within({ x: -H, z: ZS, r: -Math.PI / 2 }, () => wall(D, gable(true), [{ u: 4.4, w: .95, y0: 1.7, y1: 2.9, glass: 'glass' }]));
    // Cedar roof with its green fascia, exposed rafter ends and the brick chimney.
    const X = H + .55, t = .16, line = [[EN, slope(EN)], [RZ, RY + .02], [ES, slope(ES)]].map(([z, y]) => [z, y + .1]);
    for (const [[z0, y0], [z1, y1], s] of [[line[0], line[1], -1], [line[1], line[2], 1]]) { k.quad('roof', [-X, y0 + t, z0], [X, y0 + t, z0], [X, y1 + t, z1], [-X, y1 + t, z1], [0, 1, s * .5]); k.quad('green', [-X, y0 - .06, z0], [X, y0 - .06, z0], [X, y1 - .06, z1], [-X, y1 - .06, z1], [0, -1, -s * .5]); for (const e of [-1, 1]) k.quad('green', [e * X, y0 - .1, z0], [e * X, y1 - .1, z1], [e * X, y1 + t, z1], [e * X, y0 + t, z0], [e, 0, 0]);
      if (near) { const n = 9; for (let i = 1; i < n; i++) { const f = i / n, z = z0 + (z1 - z0) * f, y = y0 + (y1 - y0) * f + t; k.block('roof', [0, y + .015, z], [2 * X, .05, .05], { skip: 'b' }); } } }
    for (const [z, y, s] of [[EN, slope(EN), -1], [ES, slope(ES), 1]]) { k.quad('green', [-X, y - .02, z], [X, y - .02, z], [X, y + .1 + t, z], [-X, y + .1 + t, z], [0, 0, s]); if (near) { k.block('green', [0, y + .12, z + s * .07], [2 * X, .13, .14], { skip: '' }); for (const e of s < 0 ? [-9.3, 9.3] : [-9.3, 9.3]) { const w = s < 0 ? ZN - .1 : ZS + .1; k.block('green', [e, y / 2 - .1, w], [.1, y - .2, .1], { skip: 'bt' }); } } }
    if (near) k.block('roof', [0, RY + .3, RZ], [2 * X, .1, .3], { skip: 'b' });
    k.block('brick', [-1.2, 7.2, RZ - .55], [.75, 1.6, .75]); k.block('brick', [-1.2, 7.98, RZ - .55], [.92, .22, .92], { skip: '' });
    // Timber brackets carrying the platform eave.
    for (let i = 0; i < (near ? 7 : 4); i++) { const x = -8.7 + i * 17.4 / (near ? 6 : 3), y1 = slope(ES - .35) - .08, w = .16; k.quad('green', [x - w / 2, 2.2, ZS], [x + w / 2, 2.2, ZS], [x + w / 2, y1, ES - .3], [x - w / 2, y1, ES - .3], [0, -1, 1]); for (const s of [-1, 1]) k.quad('green', [x + s * w / 2, 2.2, ZS], [x + s * w / 2, y1, ES - .3], [x + s * w / 2, y1 + .22, ES - .3], [x + s * w / 2, 2.42, ZS], [s, 0, 0]); k.quad('green', [x - w / 2, 2.42, ZS], [x + w / 2, 2.42, ZS], [x + w / 2, y1 + .22, ES - .3], [x - w / 2, y1 + .22, ES - .3], [0, 1, -1]); if (near) k.block('green', [x, slope(ES) - .14, (ZS + ES) / 2 - .1], [.14, .16, ES - ZS - .2], { skip: '' }); }
    // Boardwalk with its iron railing towards the track.
    k.block('deck', [0, .15, 4.15], [2 * H + 2, .3, 3.1]); if (near) { k.block('iron', [0, 1.32, 5.55], [2 * H + 2, .07, .07], { skip: '' }); k.block('iron', [0, .45, 5.55], [2 * H + 2, .05, .05], { skip: '' }); for (let i = 0; i <= 84; i++) k.block('iron', [-H - 1 + i * (2 * H + 2) / 84, .88, 5.55], [.035, .86, .035], { skip: 'bt' }); for (let i = 0; i <= 7; i++) { const x = -H - 1 + i * (2 * H + 2) / 7; k.block('iron', [x, .85, 5.55], [.13, 1.1, .13]); k.lathe('iron', x, 5.55, [[.05, 1.4], [.1, 1.5], [0, 1.6]], 6); } }
    else k.block('iron', [0, .8, 5.55], [2 * H + 2, 1, .06]);
    // Fenced enclosure against the far gable, and barn lamps.
    k.walls('green', rect(3.1, 4.4, -H - 1.6, -1.2), 0, 2, null, {}); k.walls('green', [...rect(2.94, 4.24, -H - 1.6, -1.2)].reverse(), 0, 2, null, { keep: true }); k.band('green', rect(3.1, 4.4, -H - 1.6, -1.2), 1.92, 2.02, .05);
    if (near) for (const [x, y, z, r] of [[-7.6, 3.55, ZN, 0], [6.6, 3.2, ZN, 0], [H, 5.35, RZ, Math.PI / 2], [-H, 5.35, RZ, -Math.PI / 2]]) k.within({ x, z, r }, () => { k.block('green', [0, y + .12, -.22], [.04, .04, .44], { skip: '' }); k.lathe('green', 0, -.45, [[.24, y - .12], [.09, y + .03], [.05, y + .15], [0, y + .16]], 8); });
  });
  return k.finish();
}

// Osgoode Hall, Toronto: sandstone centre with a six-column portico between two brick wings, and the law library ranges behind.
import { masonry, rect, offset } from './osgoode-hall-toronto-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the south front towards the east, Z towards Queen Street; the three porticoes share one axis system. */
const CENTRE = 12.3, FRONT = 41.4, WING = 53.4, WEST = -15.2, EAST = 39.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', frame: 'glass', door: 'glass', copper: 'slate' } }), { near } = k;
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .3, mull: 1, bar: .04, side: 'frame', ...o });
  const cornice = (x0, x1, y0, y1, by) => { k.block('trim', [(x0 + x1) / 2, (y0 + y1) / 2, -by / 2], [x1 - x0 + 2 * by, y1 - y0, by], { skip: 's' }); };
  // Pediment on a portico whose front plane is z, drawn facing -Z, with a roof running back to `back`.
  const pediment = (w, z, y0, h, back) => {
    k.poly('stone', [[-w + .4, y0, z], [w - .4, y0, z], [0, y0 + h - .35, z]], [0, 0, -1]);
    for (const s of [-1, 1]) { const o = .4, P = (x, y, d) => [s * x, y, z - d]; k.quad('trim', P(w + o, y0, o), P(0, y0 + h, o), P(0, y0 + h - .55, o), P(w + o - 1.2, y0, o), [0, 0, -1]); if (near) k.quad('trim', P(w + o - 1.2, y0, o), P(0, y0 + h - .55, o), P(0, y0 + h - .55, 0), P(w + o - 1.2, y0, 0), [0, -1, 0]); k.quad('slate', P(w + o, y0, o), P(0, y0 + h, o), [0, y0 + h, back], [s * (w + o), y0, back], [s, 2, 0]); if (near) for (let i = 1; i < 9; i++) k.block('trim', [s * (w - .3) * i / 9, y0 + h * (1 - i / 9) - .72, z - .16], [.24, .22, .3], { skip: 's' }); }
  };
  const column = (x, z, r, y0, y1) => { k.column('stone', x, z, r, y0, y1, { seg: 12, keep: true }); if (near) for (const s of [-1, 1]) k.block('trim', [x + s * r * 1.15, y1 - r * 1.35, z], [r * .5, r * .55, r * 2.5], { skip: '' }); };

  k.within({ r: -16.4 * Math.PI / 180 }, () => {
    // ---- Centre: two arched storeys, attic, balustrade with urns; the portico stands on three rusticated arches.
    k.within({ x: CENTRE, z: FRONT, r: Math.PI }, () => {
      const W = 17.25, D = 14.8, a = [-W, 0], c = [W, 0], P = 2.9, B = 6.9;
      const list = []; for (const s of [-1, 1]) for (const x of [9.9, 14.3]) list.push(win(W + s * x, 1.6, 2.2, 5.1, { arch: true }), win(W + s * x, 1.9, 7.9, 12.4, { arch: true }), win(W + s * x, 1.4, 15.3, 16.6));
      for (const x of [-3.7, 0, 3.7]) list.push(win(W + x, 1.9, 7.6, 12, { arch: true }), x ? win(W + x, 1.6, 2.2, 5, { arch: true }) : { u: W, w: 2, y0: 0, y1: 4.7, arch: true, depth: .5, glass: 'door' });
      k.wall('stone', a, c, 0, 17.6, list); for (const [p, q] of [[c, [W, D]], [[W, D], [-W, D]], [[-W, D], a]]) k.wall('stone', p, q, 0, 17.6);
      const ring = rect(2 * W, D, 0, D / 2); k.band('trim', ring, 6, 6.4, .2); k.band('trim', ring, 13.7, 14.3, .55, { under: true }); k.band('trim', ring, 17.5, 18, .6, { under: true, lid: true });
      if (near) {
        k.surround('trim', a, c, list.filter((o) => o.arch === true && Math.abs(o.u - W) > 8), .3, .14, { jambs: true, steps: 8 }); k.surround('trim', a, c, list.filter((o) => o.y0 === 15.3), .28, .14, { jambs: true });
        for (const s of [-1, 1]) for (const x of [7.7, 12.1, 16.6]) { k.block('trim', [s * x, 9.9, -.12], [.75, 6.9, .24], { skip: 's' }); k.block('trim', [s * x, 13.1, -.2], [1, .5, .4], { skip: 's' }); k.block('trim', [s * x, 15.9, -.12], [.7, 3.2, .24], { skip: 's' }); }
        for (let i = 0; i < 44; i++) { const x = -W + .3 + i * (2 * W - .6) / 43; if (Math.abs(x) > 7.9) k.block('trim', [x, 13.55, -.26], [.26, .3, .5], { skip: 's' }); k.block('trim', [x, 17.35, -.24], [.26, .3, .46], { skip: 's' }); }
      }
      // Balustrade and urns on the front, returned along both sides.
      const rail = rect(2 * W - .2, D - .2, 0, D / 2); k.walls(near ? 'trim' : 'stone', offset(rail, -.1), 18, near ? 18.25 : 19); if (near) k.band('trim', offset(rail, -.35), 18.85, 19.05, .3, { lid: false, under: true });
      if (near) for (let i = 0; i < 70; i++) k.block('trim', [-W + .5 + i * (2 * W - 1) / 69, 18.55, .25], [.17, .6, .17], { skip: 'bt' });
      for (const x of [-16.9, -15.6, -11.5, -6.9, -4.9, -1.6, 1.6, 4.9, 6.9, 11.5, 15.6, 16.9]) { k.block('trim', [x, 18.6, .25], [.55, 1.2, .55]); if (near) k.lathe('trim', x, .25, [[.16, 19.2], [.12, 19.35], [.34, 19.6], [.32, 19.8], [.14, 19.9], [.13, 20.3], [0, 20.6]], 8); }
      k.flat('flat', rect(2 * W - .4, D - .4, 0, D / 2), 18.1); k.within({ x: 0, z: 8.4 }, () => { k.prism('copper', rect(7, 7), 18.1, 18.9, { top: false }); k.roof('copper', 7, 7, 18.9, 1.2, { hip: 3.4 }); });
      // Portico base with three arches, open to the porch behind.
      const f = [-B, -P], g = [B, -P], arches = [-3.7, 0, 3.7].map((x) => ({ u: B + x, w: 2.3, y0: .8, y1: 5.1, arch: true, depth: .9, glass: null })); k.wall('stone', f, g, .8, 5.9, arches); k.wall('stone', g, [B, 0], 0, 5.9); k.wall('stone', [-B, 0], f, 0, 5.9);
      k.wall('stone', [B, -P + .9], [-B, -P + .9], .8, 5.5, arches.map((o) => ({ ...o, depth: 0 }))); k.flat('trim', rect(2 * B, P - .9, 0, -(P - .9) / 2), 5.5, false); k.band('trim', rect(2 * B, P, 0, -P / 2), 5.9, 6.3, .3, { lid: true, under: true });
      if (near) for (const o of arches) for (let i = 0; i < 9; i++) { const t0 = i / 9 * Math.PI, t1 = (i + .72) / 9 * Math.PI, R = 1.18, S = i === 4 ? 2.1 : 1.85, q = (r, t, d = .14) => [o.u - B + Math.cos(t) * r, 3.95 + Math.min(Math.sin(t) * r, 1.95), -P - d]; k.quad('trim', q(R, t0), q(S, t0), q(S, t1), q(R, t1), [0, 0, -1]); k.quad('trim', q(S, t0), q(S, t1), q(S, t1, 0), q(S, t0, 0), [Math.cos(t0), Math.sin(t0), 0]); }
      if (near) for (let i = 0; i < 5; i++) for (const [x, w] of [[-5.95, 1.7], [-1.85, 1.2], [1.85, 1.2], [5.95, 1.7]]) k.block('trim', [x, 1.25 + i * .62, -P - .07], [w, .38, .14], { skip: 's' });
      for (const x of [-6.35, -4.85, -1.6, 1.6, 4.85, 6.35]) column(x, -P + .55, .43, 6.3, 12.6);
      if (near) for (const x of [-6.35, 6.35]) k.block('trim', [x, 9.45, -.15], [.8, 6.3, .3], { skip: 's' });
      k.block('stone', [0, 13.2, -P / 2 - .05], [2 * B + .3, 1.2, P + .1], { skip: 's' }); k.block('trim', [0, 14, -P / 2 - .25], [2 * B + 1.2, .4, P + .5], { skip: 's' }); if (near) for (let i = 0; i < 24; i++) k.block('trim', [-6.9 + i * .6, 13.68, -P - .3], [.24, .24, .4], { skip: 's' }); k.within({}, () => pediment(7.15, -P - .1, 14.2, 3.9, .2));
      // Terrace and steps.
      k.block('trim', [0, .4, -5], [12.6, .8, 4.6 + .4]); k.block('trim', [0, .4, -1.45], [2 * B - .02, .8, 2.9 - .02]); for (let i = 0; i < (near ? 4 : 1); i++) k.block('trim', [0, near ? .3 - i * .08 : .2, -7.7 - i * .42], [13 + i * .8, near ? .64 - i * .16 : .4, .44], { skip: 'bs' });
      if (near) for (const s of [-1, 1]) { k.block('trim', [s * 6.75, 1.1, -7.2], [1, 2.2, 1.2]); k.lathe('trim', s * 6.75, -7.2, [[.2, 2.2], [.42, 2.6], [.35, 2.85], [0, 3.1]], 8); }
    });

    // ---- The two brick wings: rusticated arcade, four-column portico and pediment, windows in stone frames.
    for (const [cx, back] of [[WEST, 32.8], [EAST, 39.2]]) k.within({ x: cx, z: WING, r: Math.PI }, () => {
      const W = 10.85, D = WING - back, P = 3.9, B = 5.85, Q = 2, a = [-W, 0], c = [W, 0], H = 13.1, col = [0, 3.5, 8.6];
      const xs = col.flatMap((x) => (x ? [-x, x] : [x])), rows = (us) => us.flatMap((u) => [win(u, 1.25, 2.5, 5.1), win(u, 1.25, 7.7, 10.1), win(u, 1.15, 11.1, 12.5)]);
      const dress = (p, q, us) => { if (!near) return; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.surround('trim', p, q, rows(us), .24, .14, { jambs: true }); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (const u of us) { k.block('trim', [u, 5.48, -.2], [2.1, .26, .4], { skip: 's' }); k.poly('trim', [[u - 1.05, 10.45, -.3], [u + 1.05, 10.45, -.3], [u, 11, -.3]], [0, 0, -1]); for (const s of [-1, 1]) k.quad('trim', [u + s * 1.05, 10.45, -.3], [u, 11, -.3], [u, 11, 0], [u + s * 1.05, 10.45, 0], [s, 2, 0]); k.quad('trim', [u - 1.05, 10.45, -.3], [u + 1.05, 10.45, -.3], [u + 1.05, 10.45, 0], [u - 1.05, 10.45, 0], [0, -1, 0]); } for (const u of [.55, L - .55]) { k.block('trim', [u, 9.6, -.12], [1, 6.4, .24], { skip: 's' }); k.block('trim', [u, 12.95, -.2], [1.3, .4, .4], { skip: 's' }); } }); };
      const tall = (us) => us.flatMap((u) => [win(u, 1.25, 2.5, 5.1), win(u, 1.6, 7.8, 11.6, { arch: true })]);
      const side = (p, q, n, round) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), us = Array.from({ length: n }, (_, i) => (i + .5) * L / n); k.wall('brick', p, q, 1.5, H, round ? tall(us) : rows(us)); k.wall('stone', p, q, 0, 1.5); if (!round) dress(p, q, us); else if (near) k.surround('trim', p, q, tall(us), .24, .14, { jambs: true, steps: 8 }); };
      const n = Math.round(D / 4.2); k.wall('brick', a, c, 0, H, [...rows(xs.filter((x) => x).map((x) => x + W)), { u: W, w: 1.5, y0: 0, y1: 4.2, depth: .5, glass: 'door' }, win(W, 1.25, 7.7, 10.1), win(W, 1.15, 11.1, 12.5)]); dress(a, c, xs.filter((x) => x).map((x) => x + W));
      side(c, [W, D], n, cx === WEST); side([-W, D], a, n); k.wall('brick', [W, D], [-W, D], 0, H);
      const ring = rect(2 * W, D, 0, D / 2); k.band('trim', ring, 6.2, 6.5, .12); k.walls('trim', offset(ring, .08), H, 14); k.band('trim', ring, 14, 14.4, .75, { under: true, lid: true }); if (near) { for (let i = 0; i < 26; i++) { const x = -W + i * 2 * W / 25; if (Math.abs(x) > 6.2) k.block('trim', [x, 13.85, -.36], [.24, .28, .56], { skip: 's' }); } for (const s of [-1, 1]) for (let i = 0; i < Math.round(D / .87); i++) k.block('trim', [s * (W + .36), 13.85, .4 + i * .87], [.56, .28, .24], { skip: s > 0 ? 'w' : 'e' }); }
      k.roof('slate', 2 * W + 1.5, D + 1.5, 14.4, 3.1, { z: D / 2, hip: Math.min(8.5, D / 2) }); if (near) for (const s of [-1, 1]) k.block('brick', [s * 4.5, 17, D / 2 + 2], [1.3, 2.6, .9], { cap: 'trim' });
      // Arcade: three arches in front, one in each flank, and a lower arch either side.
      const f = [-B, -P], g = [B, -P], arch = (u, w = 2.1) => ({ u, w, y0: 0, y1: 4.9, arch: true, depth: .8, glass: null }); k.wall('stone', f, g, 0, 6.1, [-3.5, 0, 3.5].map((x) => arch(B + x))); for (const s of [-1, 1]) { const e = s * B, o = s * (W - .1); k.wall('stone', ...(s > 0 ? [[e, -P], [e, -Q]] : [[e, -Q], [e, -P]]), 0, 6.1); k.wall('stone', ...(s > 0 ? [[e, -Q], [o, -Q]] : [[o, -Q], [e, -Q]]), 0, 6.1, [arch((W - .1 - B) / 2, 1.9)]); k.wall('stone', ...(s > 0 ? [[o, -Q], [o, 0]] : [[o, 0], [o, -Q]]), 0, 6.1); }
      k.wall('stone', [B, -P + .8], [-B, -P + .8], 0, 5.6, [-3.5, 0, 3.5].map((x) => ({ ...arch(B - x), depth: 0 }))); const base = [[-W + .1, -Q], [-B, -Q], [-B, -P], [B, -P], [B, -Q], [W - .1, -Q], [W - .1, 0], [-W + .1, 0]]; k.flat('stone', base.map(([x, z]) => [x * .99, z < -Q ? z + .8 : z]), 5.6, false); k.band('trim', base, 6.1, 6.5, .2, { lid: true, under: true });
      if (near) for (let i = 0; i < 6; i++) for (const x of [-5.2, -1.75, 1.75, 5.2]) k.block('trim', [x, .75 + i * .75, -P - .06], [1.15, .55, .12], { skip: 's' });
      for (const x of [-5.25, -1.75, 1.75, 5.25]) column(x, -P + .55, .45, 6.5, 12.9); for (const s of [-1, 1]) if (near) { k.block('trim', [s * 5.25, 9.7, -.15], [.9, 6.4, .3], { skip: 's' }); k.block('trim', [s * (W - .9), 7.1, -Q + .7], [1, 1.2, 1]); k.block('trim', [s * (W - .9), 7.8, -Q + .7], [1.3, .25, 1.3], { skip: '' }); }
      k.block('trim', [0, 13.45, -P / 2 - .02], [2 * B + .2, 1.1, P - .04], { skip: 's' }); k.block('trim', [0, 14.2, -P / 2 - .25], [2 * B + 1, .4, P + .5], { skip: 's' }); if (near) for (let i = 0; i < 16; i++) k.block('trim', [-5.6 + i * .747, 13.9, -P - .2], [.24, .26, .5], { skip: 's' }); pediment(B + .1, -P - .05, 14.4, 2.9, 7);
    });

    // ---- Ranges behind: one helper draws walls with rows of windows, an eaves cornice and the roof.
    const range = (mat, x0, x1, z0, z1, h, { sides = '', rows = [[2.6, 5.2], [8, 11]], arch = false, bay = 3.9, top, roof = 'flat', lift = 0 } = {}) => {
      const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), step = near ? bay : bay * 2;
      ring.forEach((p, i) => { const q = ring[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / step)), list = sides.includes('nesw'[i]) ? rows.flatMap(([y0, y1], r) => Array.from({ length: n }, (_, j) => win((j + .5) * L / n, near ? 1.35 : 2.7, y0, y1, r && arch && near ? { arch: true } : {}))) : []; k.wall(mat, p, q, 0, h, list); if (near && list.length) { k.surround('trim', p, q, list, .2, .12, { jambs: arch, steps: 6 }); k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => k.block('trim', [L / 2, 6.6, -.08], [L, .3, .16], { skip: 's' })); } });
      k.band('trim', ring, h - .55, h, .4, { lid: !!top, under: true }); if (!top) k.flat(roof, ring, h); if (top) { const [X0, X1, Z0, Z1] = top, hi = rect(X1 - X0, Z1 - Z0, (X0 + X1) / 2, (Z0 + Z1) / 2); k.loft('slate', offset(ring, .4), h, hi, h + lift); k.flat(roof, hi, h + lift); }
    };
    // Low links and flat roofs between the courts.
    range('buff', -21.3, -13.7, -16.7, 7, 14.88); range('buff', -13.7, 31.7, -5.7, 4.2, 15.4, { sides: 'n' }); range('buff', -17.8, 39.3, 4.2, 26.7, 14.5); range('buff', 29.5, 39.3, 26.7, 39.2, 13.3);
    range('buff', -25.9, -17.8, 22.6, 32.8, 12.2, { sides: 'w', top: [-22, -17.8, 22.7, 32.7], lift: 1.6 }); range('buff', -27.9, -21.3, -8.5, 7.7, 12.2, { sides: 'w', top: [-23.5, -21.3, -8.4, 7.6], lift: 1.2 });
    range('buff', -31, -19.4, 7.7, 22.6, 14, { sides: 'nwse', arch: true, rows: [[2.6, 5.2], [8, 11.8]], bay: 3.7 }); k.roof('slate', 12.4, 15.7, 14, 3.4, { x: -25.2, z: 15.15, hip: 5.6 });
    // Gabled court rooms on either side of the glazed rotunda.
    for (const x of [-1.45, 25.8]) { const [z0, z1] = [4.4, 17.5]; k.within({ x, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => k.roof('slate', z1 - z0, 12.2, 16.3, 2, { gable: 'buff' })); k.walls('buff', rect(11.6, z1 - z0, x, (z0 + z1) / 2), 14.1, 16.4); }
    k.prism('trim', rect(11.4, 11, 11.3, 14.5), 14.1, 15.2, { top: false }); k.roof('glass', 11.4, 11, 15.2, 2, { x: 11.3, z: 14.5, hip: 5.2 }); if (near) for (const x of [3.6, 11.4, 19]) { k.prism('trim', rect(3.6, 3.6, x, 23.6), 14.1, 15, { top: false }); k.roof('glass', 3.6, 3.6, 15, .9, { x, z: 23.6, hip: 1.7 }); }
    k.walls('buff', rect(16.2, 14.3, 23.6, -4.8), 15.4, 17.5); k.roof('slate', 17, 15.1, 17.5, 4, { x: 23.6, z: -4.8, hip: 6.6 }); if (near) k.roof('copper', 7, 7, 21, 1.1, { x: 23.6, z: -4.8, hip: 3.3 });
    // Great Library and the north-west ranges round the court.
    range('buff', 2.5, 31.7, -44, -12, 15.6, { sides: 'ne', arch: true, rows: [[2.6, 5.2], [8, 13]], bay: 4.2 }); { const lo = rect(21.6, 31.6, 13.4, -28), hi = rect(10, 20, 13.4, -27); k.loft('slate', lo, 15.6, hi, 20.7); k.flat('copper', hi, 20.7); }
    range('buff', -32, 2.5, -44, -32, 15.8, { sides: 'nw', top: [-28, 2.4, -40.5, -33], lift: 3 }); range('buff', -28, -15.2, -32, -16.7, 15.6, { top: [-25, -18, -31.8, -17], lift: 2.9 }); range('buff', -15.2, 2.5, -32, -22.4, 14.88, { sides: 's' }); range('buff', -33.2, -28, -28, -10, 11.7, { sides: 'w', top: [-29, -28.1, -27, -11], lift: 4 }); k.block('buff', [2.6, 20.4, -31.4], [3.1, 9.6, 3], { cap: 'trim' });
    // East ranges: steep slate with dormers over flat roofs.
    range('buff', 37, 68, -44.2, -10.3, 17.4, { sides: 'nw', rows: [[2.6, 5.2], [7.6, 10.4], [12.4, 15]], top: [38, 63.2, -39.2, -11], lift: 4.2 }); range('buff', 68, 74, -40.7, 8.2, 11.4, { sides: 'ne', rows: [[2.6, 5.2], [7, 9.6]], top: [68.1, 71.4, -38, 8], lift: 2.1 });
    range('buff', 39.1, 63, -10.3, 14, 17, { sides: 'w', top: [42.6, 59.6, -9.8, 12], lift: 2.4 }); range('buff', 39.3, 55, 14, 40.4, 17, { sides: 'w', top: [42.8, 51.4, 14.2, 37], lift: 2.4 }); k.block('buff', [53, 20.4, -8.5], [8.2, 7, 8], { cap: 'flat' });
    { const x0 = 55, x1 = 76, z0 = 8.2, z1 = 40.8, ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), well = rect(9.6, 19, 60, 23.5), rows = (L) => { const n = Math.round(L / (near ? 3.9 : 7.8)); return Array.from({ length: n }, (_, j) => [[2.6, 5.2], [7, 9.6]].map(([a, b]) => win((j + .5) * L / n, near ? 1.35 : 2.7, a, b))).flat(); }; k.walls('buff', ring, 0, 11.2, (i, L) => (i === 1 || i === 2 ? rows(L) : [])); k.band('trim', ring, 10.7, 11.2, .4, { lid: true, under: true }); const hi = rect(18, 29.6, 64.2, 23.2); k.loft('slate', offset(ring, .4), 11.2, hi, 13.5); k.flat('flat', hi, 13.5, true, [well]); [...well].reverse().forEach((p, i, r) => k.wall('buff', p, r[(i + 1) % 4], 11.25, 13.5)); k.flat('flat', well, 11.25); }
    if (near) { const gable = (w, y, h, d) => { k.wall('trim', [-w, 0], [w, 0], y, y + h * .55, [{ u: w, w: w, y0: y + .3, y1: y + h * .5, depth: .15 }], { top: [[2 * w, y + h * .55], [w, y + h], [0, y + h * .55]] }); for (const s of [-1, 1]) { k.quad('slate', [s * w, y + h * .55, -.05], [0, y + h, -.05], [0, y + h, d], [s * w, y + h * .55, d], [s, 1, 0]); k.quad('slate', [s * w, y, 0], [s * w, y + h * .55, 0], [s * w, y + h * .55, d], [s * w, y, d], [s, 0, 0]); } }; for (const x of [45, 51.5, 58]) k.within({ x, z: -43.4 }, () => gable(1.1, 17.6, 3.2, 3.6)); for (const z of [-32, -25, -18]) k.within({ x: 67.2, z, r: Math.PI / 2 }, () => gable(1.1, 17.6, 3.2, 3.6)); for (const [x, z] of [[-26, 12], [-23, 20], [-20, -20], [-26, -13], [9, -39], [21, -39], [30, -39], [30, 8]]) k.block('buff', [x, 17.4, z], [1.5, 4.8, 1], { cap: 'trim' }); }
  });
  return k.finish();
}

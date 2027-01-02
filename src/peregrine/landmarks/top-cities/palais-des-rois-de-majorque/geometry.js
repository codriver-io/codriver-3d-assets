import { masonry, rect, bays, offset } from './palais-des-rois-de-majorque-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: x along the palace towards the east wing, z towards the hall on the south; turned -21.2 degrees.
// Plan from IGN BD TOPO; heights estimated from photographs. y=0 is the ground before the west gate.
const FOOT = -.9, G = .12, W = -23.9, E = 36, N = -51.5, S = 12.5, CW = -15.4, CE = 12.4, CN = -39.2, CS = -4.6, CH = 17.6, GATE = -19.55;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail);
  k.within({ r: -21.2 * Math.PI / 180 }, () => draw(k));
  return k.finish();
}

function draw(k) {
  const { near } = k;
  /** Box from corner to corner, open only where `skip` says so. */
  const box = (m, x0, x1, y0, y1, z0, z1, opt = {}) => k.block(m, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], opt);
  const floor = (m, x0, x1, z0, z1, y, up = true) => k.flat(m, rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y, up);
  /** Pebble wall with stone-framed windows. Kinds: twin (two round-headed lights), lancet, pointed, slit, hole, door. */
  function front(m, p, q, y0, y1, list, opt) {
    const holes = [], frames = [], doors = [], twins = [];
    for (const [kind, u, a, b, w] of list) {
      if (kind === 'twin') { for (const s of [-1, 1]) holes.push({ u: u + s * .62, w: .92, y0: a, y1: b, arch: true, depth: .5, side: 'pale', steps: 6 }); twins.push([u, a, b]); }
      else if (kind === 'slit') { if (near) holes.push({ u, w: .28, y0: a, y1: b, depth: .4, side: 'pale' }); }
      else if (kind === 'hole') holes.push({ u, w: w || .6, y0: a, y1: b, depth: .45 });
      else { const o = { u, w: w || .9, y0: a, y1: b, arch: kind === 'pointed' ? (w || .9) * .85 : true, pointed: kind === 'pointed', depth: .5, side: 'pale', steps: near ? 8 : 4, mull: kind === 'pointed' ? 1 : 0, bar: .07 }; holes.push(o); if (kind === 'door') doors.push(o); else if (kind !== 'pointed') frames.push(o); else twins.push([u, a, b, w]); }
    }
    k.wall(m, p, q, y0, y1, holes, opt);
    if (!near) { k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (const [u, a, b, w] of twins) if (!w) { const bar = (x, y, ww, hh) => k.block('pale', [x, y, -.3], [ww, hh, .6], { skip: 's' }); bar(u, a - .15, 3, .4); bar(u, b + .2, 3, .45); for (const s of [-1, 1]) bar(u + s * 1.3, (a + b) / 2, .4, b - a); } }); return; }
    k.surround('pale', p, q, frames, .3, .25, { jambs: true, nosill: false }); k.surround('pale', p, q, doors, .3, .25, { jambs: true, nosill: true });
    const r = Math.atan2(q[1] - p[1], q[0] - p[0]);
    k.within({ x: p[0], z: p[1], r }, () => { for (const [u, a, b, w] of twins) {
      const h = w ? w / 2 : 1.08, top = w ? b - w * .85 : b; const bar = (x, y, ww, hh) => k.block('pale', [x, y, -.125], [ww, hh, .25], { skip: 's-' });
      bar(u, a - .16, 2 * h + .8, .32); for (const s of [-1, 1]) bar(u + s * (h + .2), (a + top) / 2, .4, top - a);
      if (!w) { bar(u, b + .2, 2 * h + .8, .4); k.archivolt('brick', [0, 0], [200, 0], u, b + .42, h, .4, .25, { rise: .55, steps: 6 }); }
    } });
  }
  /** Room behind an open arcade: floor, back and end walls, ceiling. `dir` is +1 when the back lies to the east. */
  function room(m, xf, xb, z0, z1, y0, y1, openings = [], fl = 'paving') {
    const a = Math.min(xf, xb), b = Math.max(xf, xb), east = xb > xf; k.wall(m, ...(east ? [[xb, z1], [xb, z0]] : [[xb, z0], [xb, z1]]), y0, y1, openings);
    k.wall(m, [b, z0], [a, z0], y0, y1); k.wall(m, [a, z1], [b, z1], y0, y1); floor(fl, a, b, z0, z1, y0); floor('pale', a, b, z0, z1, y1, false);
  }
  const capped = (x, z, y0, h, w, d) => { box('brick', x - w / 2, x + w / 2, y0, y0 + h, z - d / 2, z + d / 2, { skip: 'bt' }); k.spire('brick', rect(w, d, x, z), y0 + h, y0 + h + .65); };
  const gable = (x0, x1, z0, z1, y0, h, { over = .35, along = 'x', ends = null, under = 'brick' } = {}) => { const lx = x1 - x0, lz = z1 - z0, put = (w, d) => { k.roof('tile', w, d + 2 * over, y0, h, { gable: ends }); k.flat(near || under !== 'brick' ? under : 'tile', rect(w, d + 2 * over), y0, false); }; k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: along === 'x' ? 0 : Math.PI / 2 }, () => (along === 'x' ? put(lx, lz) : put(lz, lx))); };

  // ---- Low battered plinth all round: the visible top of the moat slope.
  const LINE = [[-26.1, -53.6], [-20.2, -53.6], [-20.2, N], [5.2, N], [5.2, -55.4], [11.4, -55.4], [11.4, N], [33.4, N], [33.4, -54.7], [38.6, -54.7], [38.6, -49.5], [E, -49.5], [E, -32.7], [42.3, -32.7], [42.3, -16], [E, -16], [E, 7.8], [38.2, 7.8], [38.2, 14.5], [33, 14.5], [33, S], [W, S], [W, -3.4], [-37.2, -3.4], [-37.2, -16.95], [-37.2, -22.15], [-37.2, -27.5], [W, -27.5], [W, -48.4], [-26.1, -48.4]];
  const low = offset(LINE, 1.35);
  LINE.forEach((p, i) => { const j = (i + 1) % LINE.length, q = LINE[j], a = low[i], b = low[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / L, .7, -(q[0] - p[0]) / L]; if (i === 24) return; k.quad('pale', [a[0], FOOT, a[1]], [b[0], FOOT, b[1]], [q[0], 1, q[1]], [p[0], 1, p[1]], n);
    if (i === 23) k.poly('pale', [[q[0], FOOT, q[1]], [b[0], FOOT, b[1]], [q[0], 1, q[1]]], [0, 0, -1]); if (i === 25) k.poly('pale', [[p[0], FOOT, p[1]], [a[0], FOOT, a[1]], [p[0], 1, p[1]]], [0, 0, 1]); });

  // ---- West front, either side of the gate tower. Bays by their place along z.
  const wz = (z0) => (list) => list.map(([kind, z, ...r]) => [kind, z0 - z, ...r]);
  front('rubble', [W, S], [W, -15.3], FOOT, 15.5, wz(S)([['twin', -12.7, 6.9, 9.6], ['twin', -6, 6.9, 9.6], ['lancet', 3.6, 6.7, 9.2, .75], ['lancet', 8, 6.7, 9, .7], ['slit', 1, 3.2, 4.2], ['slit', 6, 3.2, 4.2], ['slit', 10.4, 3.2, 4.2]]));
  front('rubble', [W, -23.8], [W, N], FOOT, 15.5, wz(-23.8)([['twin', -26.5, 6.9, 9.6], ['twin', -32, 6.9, 9.6], ['twin', -38.3, 6.9, 9.6], ['lancet', -45.7, 10, 12.6, .8], ['slit', -30, 3.2, 4.2], ['slit', -35, 3.2, 4.2], ['slit', -41, 3.2, 4.2], ['slit', -45, 3.2, 4.2]]));
  for (const [z0, z1] of [[-15.3, 8.6], [N, -23.8]]) box('rubble', W, W + 1, 12.7, 15.5, z0, z1, { skip: 'wb' });
  // Broken brick crown of the king's chamber and the taller corner stub.
  box('brick', W, W + .7, 15.5, 16.4, -3, 8.6, { skip: 'b' }); for (let i = 0; i < (near ? 5 : 4); i++) capped(W + .35, -1.9 + i * 2, 16.4, .75, .6, near ? .85 : 1);
  box('brick', W, W + 1.1, 15.5, 18.2, 8.6, S, { skip: 'b' }); box('brick', W + 1.1, CW, 14.6, 17.6, S - .8, S, { skip: 'bsw' }); k.wall('brick', [CW, S], [W, S], 15, 17.6); box('brick', CW - .8, CW, 14.6, 17.8, CS, S - .8, { skip: 'bs' });
  floor('tile', W + 1, CW, CS, S, 14.6); k.wall('brick', [W + 1, CS], [CW, CS], 12.7, 14.6); floor('tile', W + 1, CW, CN, CS, 12.7); box('brick', CW - .6, CW, 12.7, 13.4, CN, CS, { skip: 'bens' }); k.wall('rubble', [CW, CN], [W + 1, CN], 12.7, 13.2);

  // ---- Gate tower: grey stone, passage open right through to the courtyard gallery.
  const TW = -32, TE = -22.6, TN = -23.8, TS = -15.3, pass = { w: 2.9, y0: G, y1: 3.7, arch: true, glass: null, side: 'stone', steps: near ? 10 : 6 }, BK = -20.4;
  k.wall('stone', [TW, TS], [TW, TN], FOOT, 20.4, [{ ...pass, u: TS - GATE, depth: BK - TW }, { u: 4.25, w: 1.35, y0: 7.2, y1: 9.6, arch: .675, depth: .45, mull: 1, bar: .08 }, ...(near ? [{ u: 4.25, w: .3, y0: 11.8, y1: 13, depth: .4 }] : []), { u: 4.25, w: .75, y0: 14.9, y1: 16, depth: .4 }]);
  k.wall('stone', [TW, TN], [TE, TN], FOOT, 20.4, [{ u: 4, w: .9, y0: 13.6, y1: 15.8, arch: true, depth: .4 }]); k.wall('stone', [TE, TS], [TW, TS], FOOT, 20.4, [{ u: 5.6, w: 1, y0: 13.6, y1: 16.2, arch: true, depth: .4 }]);
  k.wall('stone', [TE, TN], [TE, TS], 12.7, 20.4, [{ u: 2.4, w: 1, y0: 12.72, y1: 14.7, arch: true, depth: .4 }, { u: 6.1, w: 1, y0: 12.72, y1: 14.7, arch: true, depth: .4 }]);
  const tw = rect(TE - TW, TS - TN, (TW + TE) / 2, (TN + TS) / 2), ti = offset(tw, -.7); k.walls('stone', [...ti].reverse(), 19.7, 20.4, null, { keep: true }); k.flat('stone', tw, 20.4, true, [[...ti].reverse()]); k.flat('paving', ti, 19.7);
  if (near) { k.archivolt('pale', [TW, TS], [TW, TN], TS - GATE, 3.7 - 1.45, 1.45, .7, .25, { steps: 10 }); k.surround('pale', [TW, TS], [TW, TN], [{ u: 4.25, w: 1.35, y0: 7.2, y1: 9.6, arch: .675 }, { u: 4.25, w: .75, y0: 14.9, y1: 16 }], .28, .25, { jambs: true }); }

  // ---- Barbican: low wall with pointed merlons, and its own gate in line with the tower.
  const BW = -37.2, t = .9, top = 2.3;
  box('pale', BW, BW + t, FOOT, top, -16.95, -3.4); box('pale', BW, BW + t, FOOT, top, -27.5, -22.15); box('pale', BW + t, W, FOOT, top, -3.4 - t, -3.4, { skip: 'bwe' }); box('pale', BW + t, W, FOOT, top, -27.5, -27.5 + t, { skip: 'bwe' });
  const mer = near ? 1 : 2; for (let z = -15.6, i = 0; z < -4; z += 1.95, i++) if (!(i % mer)) capped(BW + t / 2, z, top, .95, .7, 1); for (const z of [-26.6, -24.8, -23.1]) capped(BW + t / 2, z, top, .95, .7, 1); for (let x = BW + 2.6, i = 0; x < W - 1; x += 1.95, i++) if (!(i % mer)) { capped(x, -3.4 - t / 2, top, .95, 1, .7); capped(x, -27.5 + t / 2, top, .95, 1, .7); }
  floor('paving', BW + t, TW, -27.5 + t, -3.4 - t, G); floor('paving', TW, W, TS, -3.4 - t, G); floor('paving', TW, W, -27.5 + t, TN, G);
  k.walls('pale', rect(1.7, 5.2, BW + .3, GATE), FOOT, 4.7, (i) => (i === 3 ? [{ ...pass, side: 'pale', u: 2.6, depth: 1.7 }] : i === 1 ? [{ ...pass, side: 'pale', u: 2.6, depth: 0 }] : [])); k.flat('pale', rect(1.7, 5.2, BW + .3, GATE), 4.7); if (near) k.band('pale', rect(1.7, 5.2, BW + .3, GATE), 4.35, 4.7, .28, { lid: true, under: true });

  // ---- Great courtyard. West side: three round arches, six pointed ones above.
  floor('paving', CW, CH, CN, CS, G); floor('paving', CW - .7, CW, GATE - 8.5, GATE + 8.5, G);
  const AZ = GATE - 8.5, low3 = bays(3, AZ - CN, AZ - CN + 17, { w: 5.1, y0: G, y1: 4.75, arch: 2.55, glass: null, depth: .7, side: 'stone', steps: near ? 12 : 6 }), up6 = bays(6, AZ - CN, AZ - CN + 17, { w: 2.35, y0: 6, y1: 10.2, arch: 1.7, pointed: true, glass: null, depth: .5, side: 'pale', steps: near ? 8 : 4 });
  const extra = [[-31.4, 1.15], [-7.6, 1.15]].flatMap(([z]) => [-.62, .62].map((s) => ({ u: z - CN + s, w: .92, y0: 6.6, y1: 8.8, arch: true, depth: .45, side: 'pale', steps: 6 }))), small = near ? [-34, -31.6, -7.4, -5.6].flatMap((z) => [{ u: z - CN, w: .7, y0: 1.2, y1: 1.95, depth: .4, side: 'pale' }, { u: z - CN, w: .7, y0: 3.3, y1: 4.4, depth: .4, side: 'pale' }]) : [];
  k.wall('rubble', [CW, CN], [CW, CS], G, 11.2, [...low3, ...up6, ...extra, ...small]); k.wall('brick', [CW, CN], [CW, CS], 11.2, 13.4); if (near) low3.forEach((o) => k.archivolt('stone', [CW, CN], [CW, CS], o.u, o.y1 - 2.55, 2.55, .5, .25, { steps: 12 }));
  room('rubble', CW - .7, BK, AZ, AZ + 17, G, 5.2, [{ ...pass, u: GATE - AZ, depth: 0 }]); room('pale', CW - .5, -19.6, AZ, AZ + 17, 5.4, 10.6, bays(3, 0, 17, { w: 1.1, y0: 6.4, y1: 8.6, arch: true, depth: .3 }), 'tile');
  // North and south sides.
  front('rubble', [CH, CN], [CW, CN], G, 13.2, [['twin', CH - 5, 6.6, 9], ['twin', CH + 1.5, 6.8, 9.8], ['twin', CH + 9.5, 6.8, 9.6], ['hole', CH - 7, 11, 11.8], ['hole', CH - 1.5, 11, 11.8], ['hole', CH + 6, 11, 11.8], ['door', CH + 4.5, G, 2.7, 1.3], ['door', CH + 11.5, G, 2.7, 1.3]]);
  front('rubble', [CW, CS], [CH, CS], G, 13.4, [['pointed', 7.6, 6.4, 10, 1.7], ['pointed', 17, 6.4, 10, 1.7], ['pointed', 25, 6.4, 10, 1.7], ['lancet', 2.4, 6.2, 8.2, .8], ['door', 2.2, G, 3, 1.7], ['door', 8.6, G, 3.4, 2.2], ['door', 15.4, G, 3.2, 1.9], ['hole', 10.8, 11.4, 12.2], ['hole', 13.2, 11.4, 12.2], ['hole', 21, 11.4, 12.2]]);

  // ---- East side: loggia. Five low arches; above, two tall piers, the great arch under its gable, six pointed arches.
  const lu = (z) => CS - z, arch = (z0, z1, y1, extra2) => ({ u: lu((z0 + z1) / 2), w: z1 - z0, y0: G, y1, arch: Math.min((z1 - z0) / 2, y1 - 1.7), glass: null, depth: .7, side: 'stone', steps: near ? 12 : 6, ...extra2 });
  const five = [arch(-37.2, -31.4, 4.4), arch(-30.8, -25.4, 4.4), arch(-24.7, -17.6, 4.9), arch(-16.9, -12, 4.4), arch(-11.4, -6.5, 4.4)], six = [...Array.from({ length: 5 }, (_, i) => ({ u: lu(-15.8 + i * 1.82), w: 1.45, y0: 6, y1: 10.1, arch: 1.15, pointed: true, glass: null, depth: .5, side: 'pale', steps: near ? 8 : 4 })), { u: lu(-6), w: 2.1, y0: 5.4, y1: 10.1, arch: 1.35, pointed: true, glass: null, depth: .5, side: 'pale', steps: near ? 8 : 4 }];
  k.wall('pale', [CE, CS], [CE, CN], G, 5.4, five); if (near) five.forEach((o) => k.archivolt('stone', [CE, CS], [CE, CN], o.u, o.y1 - o.arch, o.w / 2, .32, .25, { rise: o.arch, steps: 10 }));
  k.wall('pale', [CE, CS], [CE, -16.9], 5.36, 10.9, six); const M0 = -25.4, M1 = -16.9, cz = (M0 + M1) / 2;
  k.wall('pale', [CE - .25, M1], [CE - .25, M0], 5.4, 12, [{ u: (M1 - M0) / 2, w: 6.7, y0: 6, y1: 11.4, arch: 3.35, glass: null, depth: .6, side: 'pale', steps: near ? 14 : 8 }], { top: [[M1 - M0, 12], [(M1 - M0) / 2, 13.6], [0, 12]] });
  for (const [z, s] of [[M1, 1], [M0, -1]]) { k.quad('pale', [CE - .25, 5.4, z], [CE, 5.4, z], [CE, 12, z], [CE - .25, 12, z], [0, 0, s]); k.quad('pale', [CE, 10.6, z], [CH, 10.6, z], [CH, 12, z], [CE, 12, z], [0, 0, s]); k.quad('pale', [CE, 10.9, z - s * .1], [CH, 10.9, z - s * .1], [CH, 11.95, z - s * .1], [CE, 11.95, z - s * .1], [0, 0, -s]); }
  floor('pale', CE - .25, CE, M0, M1, 5.4, false); gable(CE - .55, CH, M0, M1, 11.95, 1.75, { over: .35, ends: 'pale', under: 'pale' });
  for (const z of [-36.4, -30.4]) { box('pale', CE, CE + .85, 5.4, 10.6, z - .42, z + .42); if (near) for (const y of [5.6, 10.4]) box('pale', CE - .15, CE + 1, y - .2, y + .2, z - .57, z + .57, { skip: '-' }); } box('brick', CE, CE + .5, 10.5, 10.9, CN, M0, { skip: '-' });
  for (const [z0, z1] of [[CN, M0], [M1, CS]]) { const a = CE - .7, q = (d) => [[a, 10.7 + d, z0], [a, 10.7 + d, z1], [CH, 12.5 + d, z1], [CH, 12.5 + d, z0]]; k.poly('tile', q(.22), [-.3, 1, 0]); k.poly('brick', q(0), [.3, -1, 0]); k.quad('tile', [a, 10.7, z0], [a, 10.7, z1], [a, 10.92, z1], [a, 10.92, z0], [-1, 0, 0]); }
  const back = [{ u: lu(-22.2), w: 2.6, y0: 5.42, y1: 9.4, arch: true, depth: .4, side: 'stone' }, { u: lu(-34), w: 1.3, y0: 5.42, y1: 8, arch: true, depth: .3 }, { u: lu(-9), w: 1.3, y0: 5.42, y1: 8, arch: true, depth: .3 }, ...[-35, -28, -14.5, -9].map((z) => ({ u: lu(z), w: 1.4, y0: G + .02, y1: 2.9, arch: true, depth: .3 })), { u: lu(-21.2), w: 1, y0: 1.2, y1: 3, arch: true, depth: .3 }];
  k.wall('rubble', [CH, CS], [CH, CN], G, 13.2, back); floor('tile', CE + .01, CH, CN, CS, 5.4); floor('pale', CE + .7, CH, CN, CS, 5.05, false);
  // Stairs along the north and south walls, and the two wells.
  for (const [z0, z1, wall] of [[CN, CN + 2.1, 'n'], [CS - 2.1, CS, 's']]) { const x0 = 3, n = 12, dx = (CE - x0) / n, dy = (5.4 - G) / n, face = wall === 'n' ? z1 : z0, sn = wall === 'n' ? 1 : -1;
    if (near) for (let i = 0; i < n; i++) box('stone', x0 + i * dx, x0 + (i + 1) * dx, G, G + (i + 1) * dy, z0, z1, { skip: 'be' + wall }); else { k.quad('stone', [x0, G, z0], [x0, G, z1], [CE, 5.4, z1], [CE, 5.4, z0], [-.5, 1, 0]); k.poly('stone', [[x0, G, face], [CE, G, face], [CE, 5.4, face]], [0, 0, sn]); }
    if (near) { const z = face - sn * .15; for (const y of [.55, 1]) { const a = [x0, G + dy + y, z], b = [CE, 5.4 + y, z]; for (const [dz, m] of [[-.04, -1], [.04, 1]]) k.quad('iron', [a[0], a[1], z + dz], [b[0], b[1], z + dz], [b[0], b[1] + .07, z + dz], [a[0], a[1] + .07, z + dz], [0, 0, m]); k.quad('iron', [a[0], a[1] + .07, z - .04], [b[0], b[1] + .07, z - .04], [b[0], b[1] + .07, z + .04], [a[0], a[1] + .07, z + .04], [-.4, 1, 0]); } for (let i = 0; i < n; i += 2) box('iron', x0 + (i + .5) * dx - .04, x0 + (i + .5) * dx + .04, G + (i + 1) * dy, G + (i + 1.5) * dy + 1, z - .04, z + .04, { skip: 'bt' }); } }
  for (const z of [-24.6, -18]) { box('stone', -1.3, 1.3, G, .45, z - 1.3, z + 1.3); const r = rect(1.8, 1.8, 0, z), i = offset(r, -.4); k.walls('stone', r, .45, 1.5); k.walls('stone', [...i].reverse(), 1, 1.5, null, { keep: true }); k.flat('stone', r, 1.5, true, [[...i].reverse()]); k.flat('iron', i, 1); if (near) { for (const s of [-1, 1]) box('iron', -.05, .05, 1.5, 2.7, z + s * .7 - .05, z + s * .7 + .05); box('iron', -.05, .05, 2.65, 2.75, z - .75, z + .75, { skip: '-' }); } }

  // ---- North range and the outer east range with their tile roofs; two small inner courts beside the chapel.
  const few = (L, n, y0, y1, w = .9) => Array.from({ length: n }, (_, i) => ['lancet', (i + .5) * L / n, y0, y1, w]);
  front('rubble', [W, N], [E, N], FOOT, 13.2, [['lancet', 9, 7, 9.4], ['twin', 16, 6.8, 9.5], ['twin', 23, 6.8, 9.5], ['lancet', 39, 7, 9.4], ['twin', 45, 6.8, 9.5], ['twin', 52, 6.8, 9.5], ['slit', 12, 3.2, 4.2], ['slit', 20, 3.2, 4.2], ['slit', 42, 3.2, 4.2], ['slit', 49, 3.2, 4.2]]);
  gable(W + 1, E, N, CN, 13.2, 2.2, { ends: 'rubble' });
  front('rubble', [E, N], [E, -28.4], FOOT, 13.2, [['twin', 8, 6.8, 9.5], ['twin', 14.5, 6.8, 9.5], ['slit', 11, 3.2, 4.2]]); front('rubble', [E, -16], [E, CS], FOOT, 13.2, [['twin', 5.7, 6.8, 9.5]]); front('rubble', [E, CS], [E, S], FOOT, 14.9, few(17.1, 3, 8, 10.6));
  const RX = 27, IX = 18.4; gable(RX, E, -44.6, -28.4, 13.2, 1.75, { along: 'z' }); gable(RX, E, -16, CS, 13.2, 1.6, { along: 'z' });
  for (const [z0, z1] of [[CN, -28.4], [-16, CS]]) { const L = z1 - z0; floor('paving', IX, RX + .6, z0, z1, G); k.wall('rubble', [IX, z0], [IX, z1], G, 13.2); floor('rubble', CH, IX, z0, z1, 13.2);
    k.wall('rubble', [RX, z1], [RX, z0], G, 13.2, [...bays(2, .3, L - .3, { w: 4.5, y0: G, y1: 4.6, arch: 2.2, glass: null, depth: .6, side: 'stone', steps: near ? 10 : 6 }), ...bays(4, .3, L - .3, { w: 2.1, y0: 6.2, y1: 9.8, arch: 1.4, pointed: true, glass: null, depth: .5, side: 'pale', steps: near ? 6 : 4 })]);
    const c = near ? .3 : .6; room('rubble', RX + .6, RX + 3.5, z0 + c, z1 - c, G, 5.1); room('rubble', RX + .5, RX + 3.5, z0 + c, z1 - c, 5.4, 10.4, [], 'tile'); }
  k.wall('rubble', [RX, CN], [IX, CN], G, 13.2); k.wall('rubble', [IX, CS], [RX, CS], G, 13.4);

  // ---- Great hall on the south: tall windows, long tile roof with a higher ridge; flat terrace at its east end.
  const HX = 26; k.wall('rubble', [E, S], [HX, S], FOOT, 14.9); front('rubble', [HX, S], [CW, S], FOOT, 15, [...[4.5, 12, 19.5, 27, 34.5].map((u) => ['pointed', u, 7, 11.8, 1.9]), ...[8.2, 23.2, 38].map((u) => ['slit', u, 3.2, 4.2])]);
  front('rubble', [CW, S], [W, S], FOOT, 15, [['lancet', 4.2, 8, 10.4]]); for (const u of [8.3, 23.3, 38.2]) if (near) box('stone', HX - u - .6, HX - u + .6, FOOT, 12.4, S, S + 1.1, { skip: 'bn' });
  { const x0 = CW, x1 = HX + .3, a = [CS - .4, 13.25], r = [4, 17.6], b = [S + .4, 14.95], q = (p, c, m, h) => k.quad(m, [x0, p[1], p[0]], [x1, p[1], p[0]], [x1, c[1], c[0]], [x0, c[1], c[0]], h); q(a, r, 'tile', [0, 1, -.5]); q(r, b, 'tile', [0, 1, .3]); const dn = (p) => [p[0], p[1] - .22]; q(dn(a), a, 'tile', [0, 0, -1]); q(b, dn(b), 'tile', [0, 0, 1]); q(dn(a), [CS + .02, 13.24], 'brick', [0, -1, 0]); q([S - .02, 14.96], dn(b), 'brick', [0, -1, 0]);
    k.poly('brick', [[x1, 13.03, a[0]], [x1, 13.25, a[0]], [x1, r[1], r[0]], [x1, b[1], b[0]], [x1, 13.03, b[0]]], [1, 0, 0]); k.quad('brick', [HX, 13.03, b[0]], [x1, 13.03, b[0]], [x1, 14.95, b[0]], [HX, 14.95, b[0]], [0, 0, 1]); }
  floor('stone', HX + .3, E - .6, CS + .6, S - .6, 14.1); k.wall('rubble', [HX, CS], [E, CS], 13, 14.9); box('rubble', HX + .3, E, 14.1, 14.9, CS, CS + .6, { skip: 'bnwe' }); box('rubble', HX + .3, E, 14.1, 14.9, S - .6, S, { skip: 'bswe' }); box('rubble', E - .6, E, 14.1, 14.9, CS + .6, S - .6, { skip: 'ben s' });

  // ---- Corner and wall turrets.
  const nw = rect(5.9, 5.2, -23.15, -51), q4 = (L) => (near ? [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => [.05, L - .05].map((c, s) => { const w = (i + s) % 2 ? .8 : .5; return { u: c + (s ? -1 : 1) * w / 2, w, y0: .9 + i * 1.12, y1: 1.9 + i * 1.12, depth: .05, glass: 'pale' }; })) : []);
  k.walls('brick', nw, FOOT, 11.4, (i, L) => (i === 1 ? [] : [...q4(L), { u: L / 2, w: .55, y0: 4.6, y1: 5.5, depth: .3, side: 'pale' }, { u: L / 2, w: .65, y0: 7.2, y1: 8.4, depth: .3, side: 'pale' }])); k.within({ x: -23.15, z: -51 }, () => { k.roof('tile', 6.7, 6, 11.4, 1.1, { hip: 2.4 }); k.flat('brick', rect(6.7, 6), 11.4, false); });
  for (const [x0, x1, z0, z1, h] of [[5.2, 11.4, -55.4, N + .3, 12.4], [33.4, 38.6, -54.7, -49.5, 12.6], [33, 38.2, 7.8, 14.5, 12.4], [E - .3, 42.3, -32.7, -28.2, 13.8]]) { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), i2 = offset(r, -.6); k.walls('rubble', r, FOOT, h, (i, L) => (L > 3 ? [{ u: L / 2, w: .6, y0: 8, y1: 9.4, depth: .35, side: 'pale' }] : [])); k.walls('rubble', [...i2].reverse(), h - .8, h, null, { keep: true }); k.flat('stone', r, h, true, [[...i2].reverse()]); k.flat('stone', i2, h - .8); }

  // ---- Chapel tower: two chapels one above the other, rose window, bell gable.
  const X0 = CH, X1 = 42.3, Z0 = -28.4, Z1 = -16, H = 22.4, D = Z1 - Z0, pt = (u, y0, y1, w = 1.6) => ({ u, w, y0, y1, arch: w * .85, pointed: true, depth: .5, side: 'pale', mull: 1, bar: .08, steps: near ? 8 : 4 }), patch = (u, w, y0, y1) => ({ u, w, y0, y1, depth: .05, glass: 'brick' });
  k.wall('stone', [X0, Z1], [X0, Z0], 13.2, H, [patch(2.6, 3.4, 19, 21), patch(D - 2, 2.6, 18.9, 21), patch(D / 2, 1.9, 19.9, 21.9), { u: 1.6, w: .7, y0: 21.35, y1: 22.05, depth: .4 }, { u: D - 1.6, w: .7, y0: 21.35, y1: 22.05, depth: .4 }], { top: [[D, H], [D / 2, 24], [0, H]] });
  k.wall('stone', [X0, Z0], [X1, Z0], FOOT, H, [pt(5.5, 16, 19.8), pt(12.5, 16, 19.8), pt(21.5, 16, 19.8)]); k.wall('stone', [X1, Z1], [X0, Z1], FOOT, H, [pt(3.2, 16, 19.8), pt(12.2, 16, 19.8), pt(19.2, 16, 19.8)]); k.wall('stone', [X1, Z0], [X1, Z1], FOOT, H, [pt(D / 2, 14.6, 19.8, 2), pt(D / 2, 5.4, 10, 1.7)]);
  k.within({ x: (X0 + X1) / 2, z: (Z0 + Z1) / 2 }, () => { const w = X1 - X0 + .7; k.roof('tile', w, D + .7, H, 1.7, { hipE: 5.5, gable: 'stone' }); k.flat('brick', rect(w, D + .7), H, false); });
  for (const x of [34.6]) for (const [z, s] of [[Z0, -1], [Z1, 1]]) k.within({ x, z, r: s > 0 ? Math.PI : 0 }, () => { box('stone', -.6, .6, FOOT, 20, -1.1, 0, { skip: 'bst' }); k.quad('stone', [-.6, 20, -1.1], [.6, 20, -1.1], [.6, 21.6, 0], [-.6, 21.6, 0], [0, 1, -1]); for (const e of [-1, 1]) k.poly('stone', [[e * .6, 20, -1.1], [e * .6, 20, 0], [e * .6, 21.6, 0]], [e, 0, 0]); });
  k.within({ x: X0, y: 17.4, z: (Z0 + Z1) / 2, r: -Math.PI / 2 }, () => { // local x along the wall, -z out of it
    const n = near ? 20 : 12, out = near ? .3 : .6, c = (r, i, z) => [r * Math.cos(i / n * 2 * Math.PI), r * Math.sin(i / n * 2 * Math.PI), z], R = 1.95, r = 1.5, g = near ? -.26 : -.57;
    for (let i = 0; i < n; i++) { const h = c(1, i + .5, 0); k.quad('pale', c(r, i, -out - .2), c(r, i + 1, -out - .2), c(R, i + 1, -out - .2), c(R, i, -out - .2), [0, 0, -1]); k.quad('pale', c(R, i, 0), c(R, i + 1, 0), c(R, i + 1, -out - .2), c(R, i, -out - .2), h); k.quad('pale', c(r, i, g), c(r, i + 1, g), c(r, i + 1, -out - .2), c(r, i, -out - .2), [-h[0], -h[1], 0]); }
    k.poly('glass', Array.from({ length: n }, (_, i) => c(r, i, g)), [0, 0, -1]);
    if (near) { for (let i = 0; i < 8; i++) { const t2 = i / 8 * 2 * Math.PI, d = [Math.cos(t2), Math.sin(t2)], e = [-d[1] * .06, d[0] * .06], p = (q, s) => [d[0] * q + e[0] * s, d[1] * q + e[1] * s, -.48]; k.quad('pale', p(.4, -1), p(r, -1), p(r, 1), p(.4, 1), [0, 0, -1]); } for (let i = 0; i < n; i++) k.quad('pale', c(.32, i, -.48), c(.32, i + 1, -.48), c(.48, i + 1, -.48), c(.48, i, -.48), [0, 0, -1]); }
  });
  k.within({ x: X0 + .35, z: (Z0 + Z1) / 2 }, () => { const r = rect(1.3, 4.5), two = (d) => [1.35, 3.15].map((u) => ({ u, w: 1.2, y0: 24, y1: 26.4, arch: true, glass: null, depth: d, side: 'brick', steps: near ? 8 : 5 }));
    k.walls('stone', r, 21.9, 26.7, (i) => (i === 3 ? two(1.3) : i === 1 ? two(0) : [])); k.flat('stone', r, 21.9, false); k.walls('brick', r, 26.7, 27.2); k.band('brick', r, 26.95, 27.2, .3, { under: true, solid: true, lid: true }); k.spire('tile', rect(2.2, 5.4), 27.2, 27.9); k.flat('brick', rect(2.2, 5.4), 27.2, false);
    if (near) for (const z of [-.9, .9]) { k.lathe('iron', 0, z, [[.42, 24.7], [.3, 24.95], [.22, 25.4], [0, 25.6]], 8); k.flat('iron', Array.from({ length: 8 }, (_, i) => [.42 * Math.cos(i * Math.PI / 4), z + .42 * Math.sin(i * Math.PI / 4)]), 24.7, false); box('iron', -.06, .06, 25.55, 25.7, z - .62, z + .62, { skip: '-' }); } });
}

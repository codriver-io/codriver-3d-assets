// Commerce Court North, Toronto: limestone bank tower of 1931, arched banking hall below, stepped shaft and a crown of buttresses round a copper roof.
import { masonry, rect } from './commerce-court-north-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along King Street towards the east, Z to the south. Podium and tower share it. */
const POD = { x0: -34, x1: 11.2, z0: -50.3, z1: 1.2, top: 39.2, string: 26.6 }, AXIS = { x: -11.1, z: -33.4 };
const SIDE = 96.6, STEP = [106, 120, 132.4, 140.2], FLOOR = 3.72;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', frame: 'glass', door: 'glass' } }), { near } = k;
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .35, ...o });
  const at = (x, z, r, fn) => k.within({ x, z, r }, fn);
  // Corbel arcade: a row of small blocks under a ledge, drawn facing -Z.
  const corbels = (u0, u1, y, z = 0, h = .8) => { if (near) { const n = Math.round((u1 - u0) / .62); for (let i = 0; i < n; i++) k.block('trim', [u0 + (i + .5) * (u1 - u0) / n, y - h / 2, z - .13], [.3, h, .26], { skip: 's' }); k.block('trim', [(u0 + u1) / 2, y + .12, z - .17], [u1 - u0, .24, .34], { skip: 's' }); } };
  /** Openings of a window column (or pair of columns) over storeys; the far model joins pairs and every second storey. */
  const columns = (us, w, y0, y1, h = 2.15, pitch = FLOOR) => { const out = [], n = Math.floor((y1 - y0) / pitch), s = near ? 1 : 2; for (let j = 0; j + s <= n + (near ? 0 : 1); j += s) for (const u of us) { const y = y0 + j * pitch + .9; if (near) for (const e of Array.isArray(u) ? u : [u]) out.push(win(e, w, y, y + h)); else { const c = Array.isArray(u) ? u : [u], a = Math.min(...c) - w / 2, b = Math.max(...c) + w / 2; out.push(win((a + b) / 2, (b - a) * .92, y, Math.min(y + h * 2.1, y1 - .5))); } } return out; };

  /** Darker metal between the storeys of paired windows: each pair reads as one strip up the shaft. */
  const spandrels = (bay, y0, y1, z) => { const n = Math.floor((y1 - y0) / FLOOR); for (const b of bay) for (const e of [-1, 1]) for (let j = 0; j < n - 1; j++) { const y = y0 + j * FLOOR + 3.05, u = b + e; k.quad('roof', [u - .7, y, z - .07], [u + .7, y, z - .07], [u + .7, y + FLOOR - 2.15, z - .07], [u - .7, y + FLOOR - 2.15, z - .07], [0, 0, -1]); } };

  k.within({ r: -16.4 * Math.PI / 180 }, () => {
    // ---- Podium: four street fronts, each drawn facing -Z with u running to the viewer's left-hand rule.
    const { x0, x1, z0, z1, top, string } = POD, W = x1 - x0, L = z1 - z0;
    const front = (len, o) => {
      const S = 4.6, singles = [S, len - S, ...(o.mid ? [len / 2 - 1.7, len / 2 + 1.7] : [])], list = [], hood = [];
      for (const u of singles) { list.push(win(u, 1.5, 28.2, 30.9), win(u, 1.5, 32, 34.8, { arch: true }), win(u, 1.4, 36, 38.1, { arch: true })); if (u === S || u === len - S) list.push(win(u, 1.6, 21.6, 25), win(u, 1.6, 15.8, 19.6)); }
      for (const [c, low] of o.doubles) { if (near) for (const e of [-.95, .95]) { list.push(win(c + e, 1.25, 28.2, 30.6), win(c + e, 1.25, 31.6, 34.4, { arch: true })); if (!low) list.push(win(c + e, 1.1, 35.8, 37.6, { arch: true })); } else { list.push(win(c, 2.9, 28.2, 34.2)); if (!low) list.push(win(c, 2.6, 35.8, 37.4)); } if (!o.lower?.includes(c)) list.push(win(c, 2.2, 23.4, 25.2)); if (near) corbels(c - 1.9, c + 1.9, low ? 34.55 + .35 : 38.75, 0, .5); }
      for (const u of o.arches) { const door = u === o.door; list.push(win(u, 7.6, door ? 0 : 5, 21.4, { arch: true, depth: door ? 1.6 : 1, mull: near ? 5 : 0, bar: .07, side: 'stone', steps: near ? 14 : 8, })); hood.push(u); if (!door) for (const e of near ? [-2.4, -.8, .8, 2.4] : []) list.push(win(u + e, .9, 2.3, 3.9)); }
      for (const c of o.lower || []) { list.push(win(c, 2.6, 0, 7, { arch: true, depth: .8 }), win(c, 2.4, 11, 14.6), win(c, 2.4, 16.6, 19.8), win(c, 2.4, 22, 25)); }
      for (const u of o.doors || []) list.push(win(u, 1.7, 0, 5.6, { depth: .7, glass: 'door' }));
      const cut = o.low, outline = cut ? [[len, top], [cut[1], top], [cut[1], 34.8], [cut[0], 34.8], [cut[0], top], [0, top]] : null; k.wall('stone', [0, 0], [len, 0], 0, top, list, outline ? { top: outline } : {});
      if (!near) return;
      k.block('trim', [len / 2, string, -.3], [len + .6, .7, .6], { skip: 's' }); k.block('trim', [len / 2, string - .55, -.16], [len + .3, .4, .32], { skip: 's' }); k.block('trim', [len / 2, 1, -.12], [len + .2, 2, .24], { skip: 's' }); for (const [a, b] of cut ? [[0, cut[0]], [cut[1], len]] : [[0, len]]) k.block('trim', [(a + b) / 2, top - .15, -.15], [b - a, .4, .3], { skip: 's' });
      for (const u of hood) { k.archivolt('trim', [0, 0], [len, 0], u, 17.6, 3.8, .9, .25, { steps: 14 }); for (const s of [-1, 1]) { k.block('trim', [u + s * 4.35, 17.2, -.25], [1.3, 1.5, .5], { skip: 's' }); } for (let i = 1; i < 6; i++) k.block('frame', [u, 5 + i * 2.5, .5], [7.6, .12, .12], { skip: 'sew' }); }
      for (const u of o.doors || []) for (const s of [-1, 1]) { k.block('trim', [u + s * 1.15, 3.4, -.14], [.4, 6.8, .28], { skip: 's' }); k.block('trim', [u + s * 1.2, 6.9, -.22], [.8, 1.1, .44], { skip: 's' }); }
      // Shallow piers that part the bays of the upper storeys.
      for (const u of o.piers) k.block('stone', [u, 33, -.14], [.8, 12, .28], { skip: 'sb' }); for (const u of [.55, len - .55]) k.block('stone', [u, 19.6, -.2], [1.1, 39.1, .4], { skip: 'sb' });
      if (o.round) for (const u of o.round) { for (let i = 0; i < 12; i++) { const t0 = i / 6 * Math.PI, t1 = (i + 1) / 6 * Math.PI, P = (r, t) => [u + Math.cos(t) * r, 22.8 + Math.sin(t) * r, -.14]; k.quad('trim', P(.75, t0), P(1.1, t0), P(1.1, t1), P(.75, t1), [0, 0, -1]); } }
    };
    const six = (len) => [0, 1, 2, 3, 4, 5].map((i) => len / 2 + (i - 2.5) * 5.2), shaded = (len, a, b) => six(len).map((c) => [c, c > a && c < b]);
    const cut = [W - (0 - x0) + .2, W - (-21.5 - x0)].sort((a, b) => a - b), P6 = (len) => [0, 1, 2, 3, 4, 5, 6].map((i) => len / 2 + (i - 3) * 5.2);
    at(x1, z1, Math.PI, () => front(W, { doubles: shaded(W, cut[0], cut[1]), arches: [W / 2 - 10.4, W / 2, W / 2 + 10.4], doors: [5, W - 5], piers: P6(W).filter((u) => u < cut[0] || u > cut[1]), low: cut }));
    at(x0, z0, 0, () => front(W, { doubles: shaded(W, 99, 99), arches: [W / 2 - 10.4, W / 2, W / 2 + 10.4], door: W / 2, piers: P6(W) }));
    const flank = (len, flip) => { const m = (u) => (flip ? len - u : u), near3 = [10.5, 15, 19.5].map(m), far3 = [32, 36.5, 41].map(m); return { mid: true, doubles: [...near3, ...far3].map((c) => [c, false]), lower: far3, arches: [m(15)], doors: [m(5)], piers: [8.2, 12.75, 17.25, 21.8, 29.7, 34.25, 38.75, 43.3].map(m), round: [m(9.2), m(20.8)] }; };
    at(x1, z0, Math.PI / 2, () => front(L, flank(L, true))); at(x0, z1, -Math.PI / 2, () => front(L, flank(L, false)));
    // Podium roofs: terraces, the lower strip over the south front and the hall roof behind it.
    const R = (a, b, c, d) => rect(b - a, d - c, (a + b) / 2, (c + d) / 2), box = (a, b, c, d, y0, y1, mat = 'stone', cap = 'roof') => k.prism(mat, R(a, b, c, d), y0, y1, { cap });
    k.flat('roof', [[x0, z0], [x1, z0], [x1, z1], [0.2, z1], [0.2, -3.2], [-21.5, -3.2], [-21.5, z1], [x0, z1]], near ? 38.6 : top); k.flat('roof', R(-21.5, .2, -3.2, z1), 34.3); k.wall('stone', [-21.5, -3.2 + .01], [-21.5, z1], 34.3, top); k.wall('stone', [.2, z1], [.2, -3.2], 34.3, top); k.wall('stone', [.2, -3.2], [-21.5, -3.2], 34.3, top);
    if (near) { for (const [a, b] of [[[x0 + .6, z1 - .6], [x0 + .6, z0 + .6]], [[x0 + .6, z0 + .6], [x1 - .6, z0 + .6]], [[x1 - .6, z0 + .6], [x1 - .6, z1 - .6]]]) k.wall('stone', b, a, 38.6, top); k.flat('trim', R(x0, x1, z0, z0 + .6), top); k.flat('trim', R(x0, x0 + .6, z0 + .6, z1), top); k.flat('trim', R(x1 - .6, x1, z0 + .6, z1), top); }
    box(-21, -.6, -15.8, -5, 38.6, 41.6, 'stone', 'pale'); box(-29.5, -23, -15.8, -.6, 38.6, 40, 'stone', 'pale'); box(1.2, 10, -15.8, -.6, 38.6, 40, 'stone', 'pale'); box(-33.4, -28.4, -27, -20.5, 38.6, 44.4);

    // ---- Tower: corner stages step back at four levels; the middle of every face runs on up to the crown.
    const base = 38.6, plan = [[14.55, 14.6], [13.1, 13.1], [11.7, 11.6], [9.9, 10.4]], ledge = (hx, hz, y) => { k.flat('roof', rect(2 * hx, 2 * hz), y); if (near) k.band('copper', rect(2 * hx, 2 * hz), y - .1, y + .12, .12); };
    k.within({ x: AXIS.x, z: AXIS.z }, () => {
      [[base, STEP[0]], [STEP[0], STEP[1]], [STEP[1], STEP[2]], [STEP[2], STEP[3]]].forEach(([y0, y1], s) => {
        const [hx, hz] = plan[s]; for (let q = 0; q < 4; q++) { const side = q % 2, d = side ? hx : hz, h = side ? hz : hx; at(...[[0, -d, 0], [d, 0, Math.PI / 2], [0, d, Math.PI], [-d, 0, -Math.PI / 2]][q], () => {
          const list = [], M = 8.6, bay = [-5.75, 0, 5.75], c = (h + M) / 2;
          if (s === 0) { list.push(...columns([h - c, h + c], 1.35, side ? SIDE - 57.7 : base + .2, side ? 105.5 : 105.5)); if (side) { if (near) for (const b of bay) { for (const e of [-1, 1]) list.push(win(h + b + e, 1.4, 98.4, 101.6, { arch: true })); for (const e of [-1.3, 0, 1.3]) list.push(win(h + b + e, .8, 103.2, 105.2, { arch: true })); } else for (const b of bay) list.push(win(h + b, 3.2, 98.4, 104.8)); } else { list.push(...columns(bay.map((b) => [h + b - 1, h + b + 1]), 1.4, base + .2, 97.8)); for (const b of bay) list.push(...(near ? [-1, 1].map((e) => win(h + b + e, 1.4, 99, 102, { arch: true })) : [win(h + b, 3.2, 99, 104.4)])); if (near) for (const b of bay) for (const e of [-1.3, 0, 1.3]) list.push(win(h + b + e, .8, 103.2, 105.2, { arch: true })); } }
          if (s === 1) { list.push(...columns([h - c, h + c], 1.3, STEP[0], 119.6)); for (const b of bay) list.push(win(h + b, 2.1, 107.4, 109.8), win(h + b, 2.1, 111.3, 113.7), win(h + b, 2.1, 115.4, 119, { arch: true })); }
          if (s === 2) { list.push(...[121.2, 125, 128.8].map((y) => [h - c + .3, h + c - .3].map((u) => win(u, 1.1, y, y + 1.9))).flat()); for (const b of bay) for (const [y, a] of [[123.4, 0], [127.2, 1]]) list.push(...(near ? [-.85, .85].map((e) => win(h + b + e, 1, y, y + 2.1, a ? { arch: true } : {})) : [win(h + b, 2.7, y, y + 2.1)])); }
          if (s === 3) for (const b of bay) { list.push(win(h + b, 2.3, 132.9, 136.6, { arch: true, depth: .5, glass: 'roof' })); if (near) for (let i = 0; i < 6; i++) list.push(win(h + b - 1.5 + i * .6, .28, 138.2, 139.6, { depth: .25 })); }
          k.wall('stone', [-h, 0], [h, 0], y0, y1, list);
          if (near && s === 0) { if (!side) spandrels(bay, base + .2, 97.8, 0); if (!side) for (const x of [-8.6, -2.875, 2.875, 8.6]) k.block('stone', [x, (base + STEP[0]) / 2, -.2], [1.3, STEP[0] - base, .4], { skip: 'sb', cap: 'trim' }); for (const b of bay) corbels(b - 2.1, b + 2.1, 105.75); }
        }); }
        ledge(hx, hz, y1);
      });
      // Buttresses: continuous piers from the first setback to the finials, one pair of returns each.
      for (let q = 0; q < 4; q++) { const side = q % 2; at(...[[0, -10.4, 0], [9.9, 0, Math.PI / 2], [0, 10.4, Math.PI], [-9.9, 0, -Math.PI / 2]][q], () => { const deep = [side ? 3.2 : 2.7, side ? 1.8 : 1.2, .55]; for (const x of [-8.6, -2.875, 2.875, 8.6]) { k.block('stone', [x, 113.1, -deep[0] / 2 - .18], [1.25, 14.2, deep[0] + .36], { skip: 'sb', cap: 'trim' }); k.block('stone', [x, 126.3, -deep[1] / 2 - .22], [1.2, 12.3, deep[1] + .44], { skip: 'sb', cap: 'trim' }); k.block('stone', [x, 136.1, -deep[2] / 2], [1.15, 8.8, deep[2] + .001], { skip: 'sb', cap: 'trim' }); k.block('trim', [x, 140.45, .35], [1.15, 1, 1.8], { skip: 'b' }); if (near) k.block('trim', [x, 141.15, .35], [.7, .4, 1.2], { skip: 'b' }); if (near) k.block('trim', [x, 133, -deep[2] - .3], [.9, 1.8, .6], { skip: 's' }); } for (const b of [-5.75, 0, 5.75]) corbels(b - 2.1, b + 2.1, 138, 0, .6); });}
      // Side bays of the shaft to the east and west.
      for (const s of [-1, 1]) at(s * 14.55, 0, s * Math.PI / 2, () => { const H = 9.2, dep = 2.05, bay = [-5.75, 0, 5.75]; k.wall('stone', [-H, -dep], [H, -dep], base, SIDE, columns(bay.map((b) => [H + b - 1, H + b + 1]), 1.4, base + .2, SIDE - 1)); k.wall('stone', [H, -dep], [H, 0], base, SIDE); k.wall('stone', [-H, 0], [-H, -dep], base, SIDE); k.flat('roof', rect(2 * H, dep, 0, -dep / 2), SIDE); if (near) { spandrels(bay, base + .2, SIDE - 1, -dep); for (const x of [-8.65, -2.875, 2.875, 8.65]) k.block('stone', [x, (base + SIDE) / 2, -dep - .2], [1.1, SIDE - base, .4], { skip: 'sb', cap: 'trim' }); for (const b of bay) k.block('stone', [b, (base + SIDE) / 2 - .5, -dep - .1], [.3, SIDE - base - 1, .2], { skip: 'sb' }); k.block('copper', [0, SIDE, -dep - .1], [2 * H, .25, .3], { skip: 's' }); } });
      // Copper roof inside the parapet.
      k.roof('copper', 18, 18.4, 140.4, 3.4, { hip: 9 }); k.block('copper', [0, 143.7, 0], [.8, .9, .8]);
    });
  });
  return k.finish();
}

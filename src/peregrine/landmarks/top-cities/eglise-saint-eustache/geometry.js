import { masonry, circle, rect } from './eglise-saint-eustache-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame (turned 9°): u east along the nave, v south. Nave axis at v = AX, crossing at u = TC.
const AX = -10.5, HW = 6.7, V0 = AX - HW, V1 = AX + HW, TC = .95, TW = 6.85, T0 = TC - TW, T1 = TC + TW;
const SOUTH = 11.4, NORTH = -31.6, AS = 8, AN = -28.6, LOW = 19.6, EAVE = 36.4, RIDGE = 47.8, CHOIR = 46.6, AP = 24.5, APEX = 62.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', void: 'glass', lead: 'roof' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Walls by the side they face; openings carry x = the frame coordinate along the wall.
  const west = (mat, u, v0, v1, y0, y1, list = [], opt = {}) => k.wall(mat, [u, v1], [u, v0], y0, y1, list.map((o) => ({ ...o, u: o.x - v0 })), { left: true, ...opt });
  const east = (mat, u, v0, v1, y0, y1, list = []) => k.wall(mat, [u, v0], [u, v1], y0, y1, list.map((o) => ({ ...o, u: v1 - o.x })), { left: true });
  const north = (mat, v, u0, u1, y0, y1, list = []) => k.wall(mat, [u0, v], [u1, v], y0, y1, list.map((o) => ({ ...o, u: u1 - o.x })), { left: true });
  const south = (mat, v, u0, u1, y0, y1, list = []) => k.wall(mat, [u1, v], [u0, v], y0, y1, list.map((o) => ({ ...o, u: o.x - u0 })), { left: true });
  const win = (x, w, y0, y1, extra = {}) => ({ x, w, y0, y1, arch: true, depth: .7, mull: near && w > 2.4 ? 2 : 0, ...extra });
  /** A wall between two points with one arched window in the middle of it. */
  const facet = (a, b, y0, y1, specs) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('stone', a, b, y0, y1, specs.map(([w, lo, hi]) => ({ u: L / 2, w: Math.min(w, L - 2.8), y0: lo, y1: hi, arch: true, depth: .6, mull: near ? 2 : 0 }))); };
  /** Moulding along a straight run, standing `by` proud to the left of a -> b. */
  const moulding = (a, b, y0, y1, by, mat = 'trim') => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => box(mat, -.02, L + .02, -by, .12, y0, y1, '')); };
  /** Stone balustrade: rail on balusters between little piers. */
  const balustrade = (a, b, y, h = 1.3) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => {
    box('trim', 0, L, -.22, .22, y + h - .28, y + h, '');
    if (!near) { box('trim', 0, L, -.12, .12, y, y + h - .28, 'tb'); return; }
    const n = Math.max(1, Math.round(L / .95)); for (let i = 0; i < n; i++) box('trim', (i + .5) * L / n - .16, (i + .5) * L / n + .16, -.12, .12, y, y + h - .28, 'tb');
    const m = Math.max(1, Math.round(L / 5)); for (let i = 0; i <= m; i++) box('trim', i * L / m - .25, i * L / m + .25, -.28, .28, y, y + h + .12, 'b');
  }); };
  /** Slender pinnacle: square shaft, small cornice, spike. */
  const pinnacle = (x, z, y, h, r = .45) => { box('trim', x - r, x + r, z - r, z + r, y, y + h * .5); if (near) box('trim', x - r * 1.35, x + r * 1.35, z - r * 1.35, z + r * 1.35, y + h * .5, y + h * .58, ''); k.lathe('trim', x, z, [[r * .95, y + h * (near ? .58 : .5)], [r * .4, y + h * .75], [0, y + h]], near ? 6 : 4); };
  /** Rose window on a +z face at z: dark disc, stone rim, spokes and an inner ring. */
  const rose = (x, y, z, r) => {
    const n = near ? 24 : 10, at = (R, i, d) => { const t = i / n * Math.PI * 2; return [x + R * Math.cos(t), y + R * Math.sin(t), z + d]; };
    k.poly('rose', Array.from({ length: n }, (_, i) => at(r, i, near ? .12 : .55)), [0, 0, 1]);
    const ring = (r0, r1, d) => { for (let i = 0; i < n; i++) { k.quad('trim', at(r0, i, d), at(r1, i, d), at(r1, i + 1, d), at(r0, i + 1, d), [0, 0, 1]); if (near) { const t = (i + .5) / n * Math.PI * 2; k.quad('trim', at(r1, i, 0), at(r1, i + 1, 0), at(r1, i + 1, d), at(r1, i, d), [Math.cos(t), Math.sin(t), 0]); k.quad('trim', at(r0, i, .12), at(r0, i + 1, .12), at(r0, i + 1, d), at(r0, i, d), [-Math.cos(t), -Math.sin(t), 0]); } } };
    ring(r, r + .6, near ? .45 : .8);
    if (!near) { const d = .8, w = r * .055; k.poly('trim', Array.from({ length: 8 }, (_, i) => { const t = i / 4 * Math.PI; return [x + r * .24 * Math.cos(t), y + r * .24 * Math.sin(t), z + d]; }), [0, 0, 1]); for (let i = 0; i < 4; i++) { const t = i / 4 * Math.PI, c = Math.cos(t), s = Math.sin(t), p = (R, q) => [x + c * R - s * q, y + s * R + c * q, z + d - .02]; k.quad('trim', p(-r, -w), p(r, -w), p(r, w), p(-r, w), [0, 0, 1]); } return; }
    ring(r * .26, r * .36, .28); ring(r * .68, r * .74, .26);
    for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), p = (R, w) => [x + c * R - s * w, y + s * R + c * w, z + .22]; k.quad('trim', p(r * .36, -.08), p(r, -.08), p(r, .08), p(r * .36, .08), [0, 0, 1]); }
  };
  /** Flying arch in the local x-y plane: springs from the pier at x = a, lands on the wall at x = b (< a). */
  const flyer = (a, b, ya, yb, half = .34) => {
    const n = near ? 7 : 3, P = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, x = a + (b - a) * t; return { x, top: ya + .5 + (yb + 1 - ya - .5) * t, low: ya - 2.6 + (yb + 1.6 - ya) * Math.sqrt(t * (2 - t)) * .98 }; });
    for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1];
      for (const s of [-1, 1]) k.quad('stone', [p.x, p.low, s * half], [q.x, q.low, s * half], [q.x, q.top, s * half], [p.x, p.top, s * half], [0, 0, s]);
      k.quad('trim', [p.x, p.top, -half], [q.x, q.top, -half], [q.x, q.top, half], [p.x, p.top, half], [.2, 1, 0]);
      k.quad('stone', [p.x, p.low, -half], [q.x, q.low, -half], [q.x, q.low, half], [p.x, p.low, half], [-.3, -1, 0]); }
  };
  /** A buttress line: local x runs out from the high wall (x = wall) to the outer pier (x = end). */
  const buttress = (wall, mid, end) => {
    box('stone', end - 1.5, end + .5, -.65, .65, 0, 29.4);
    if (near) { for (const [y0, y1] of [[9.9, 10.6], [18.9, 20], [28.2, 28.9]]) box('trim', end - 1.62, end + .62, -.78, .78, y0, y1, ''); box('trim', end + .5, end + .72, -.45, .45, 1.2, 9, 'w'); box('trim', end + .5, end + .72, -.45, .45, 11.4, 18.2, 'w'); }
    pinnacle(end - .5, 0, 29.4, 4.2, .55);
    box('stone', mid - .7, mid + .7, -.55, .55, LOW - .2, 30.4); if (near) box('trim', mid - .85, mid + .85, -.68, .68, 29.6, 30.5, '');
    pinnacle(mid, 0, 30.4, 3.2, .45);
    for (const [ya, yb] of [[23.2, 25.4], [28.4, 32.6]]) { flyer(end - 1.4, mid + .6, ya, ya + 2); flyer(mid - .6, wall, ya + 1, yb); }
  };

  k.within({ x: 0, z: 0, r: 9 * Math.PI / 180 }, () => {
    // ---- High vessel: clerestory, cornice, balustrade.
    const NAVE = [-34, -28.6, -23, -17.3, -11.6, T0], CH = [T1, 13.3, 18.9, AP];
    for (const bays of [NAVE, CH]) {
      const a = bays[0], b = bays.at(-1), w = bays.slice(1).map((x, i) => win((x + bays[i]) / 2, 3.5, 23, 34));
      north('stone', V0, a, b, LOW - .2, EAVE, w); south('stone', V1, a, b, LOW - .2, EAVE, w);
      for (const [s, t, v] of [[[a, V0], [b, V0], V0 - .5], [[b, V1], [a, V1], V1 + .5]]) { moulding(s, t, 35.3, EAVE + .1, .65); balustrade([a, v], [b, v], EAVE + .1); }
      for (const x of bays) for (const [v, f] of [[V0, -1], [V1, 1]]) box('trim', x - .45, x + .45, Math.min(v, v + f * .4), Math.max(v, v + f * .4), LOW, 35.3, f < 0 ? 'sb' : 'nb');
    }
    // ---- Slate roofs: hipped at the west, half-cone over the apse, gabled arms.
    const span = (a, b, top) => { k.quad('roof', [a, EAVE, V0 - .3], [b, EAVE, V0 - .3], [b, top, AX], [a, top, AX], [0, 1, -1]); k.quad('roof', [a, EAVE, V1 + .3], [b, EAVE, V1 + .3], [b, top, AX], [a, top, AX], [0, 1, 1]); box('lead', a, b, AX - .22, AX + .22, top - .2, top + .35, 'b'); };
    k.quad('roof', [-34, EAVE, V0 - .3], [TC, EAVE, V0 - .3], [TC, RIDGE, AX], [-28.5, RIDGE, AX], [0, 1, -1]);
    k.quad('roof', [-34, EAVE, V1 + .3], [TC, EAVE, V1 + .3], [TC, RIDGE, AX], [-28.5, RIDGE, AX], [0, 1, 1]);
    k.poly('roof', [[-34, EAVE, V0 - .3], [-34, EAVE, V1 + .3], [-28.5, RIDGE, AX]], [-1, 1, 0]);
    box('lead', -28.5, TC, AX - .22, AX + .22, RIDGE - .2, RIDGE + .35, 'b');
    span(TC, AP, CHOIR);
    const apse = Array.from({ length: 6 }, (_, i) => { const t = -Math.PI / 2 + Math.PI * i / 5; return [AP + HW * Math.cos(t), AX + HW * Math.sin(t)]; });
    for (let i = 0; i < 5; i++) {
      const a = apse[i], b = apse[i + 1];
      facet(a, b, LOW - .2, EAVE, [[2.3, 23, 34]]);
      moulding(a, b, 35.3, EAVE + .1, .6); balustrade(a, b, EAVE + .1);
      const out = (p) => [AP + (p[0] - AP) * 1.05, AX + (p[1] - AX) * 1.05], c = out(a), d = out(b);
      k.poly('roof', [[c[0], EAVE, c[1]], [d[0], EAVE, d[1]], [AP, CHOIR, AX]], [(c[0] + d[0]) / 2 - AP, 4, (c[1] + d[1]) / 2 - AX]);
      if (near && i < 4) k.lathe('trim', b[0], b[1], [[.45, LOW], [.45, 35.3]], 6);
    }
    k.column('lead', AP, AX, .14, CHOIR - .4, 54, { seg: 5, base: .1, cap: .1 });

    // ---- Aisles and chapels: two tiers of round-arched windows, pilasters, balustrade.
    const flank = (bays, v, f) => {
      const a = bays[0], b = bays.at(-1), list = bays.slice(1).flatMap((x, i) => [win((x + bays[i]) / 2, 3.9, 2.2, 9), win((x + bays[i]) / 2, 3.7, 11.4, 17.6)]);
      (f < 0 ? north : south)('stone', v, a, b, 0, LOW, list);
      const run = (by) => f < 0 ? [[a, v - by], [b, v - by]] : [[b, v + by], [a, v + by]];
      const [p, q] = run(0); moulding(p, q, 0, 1.3, .25); moulding(p, q, 9.9, 10.6, .35); moulding(p, q, 18.6, 19.9, .55); balustrade(...run(.25), 19.9);
      if (near) for (let i = 1; i < bays.length; i++) { const m = (bays[i] + bays[i - 1]) / 2; k.archivolt('trim', p, q, f < 0 ? m - a : b - m, 9 - 1.95, 1.95, .35, .18, { steps: 8 }); k.archivolt('trim', p, q, f < 0 ? m - a : b - m, 17.6 - 1.85, 1.85, .35, .18, { steps: 8 }); }
      k.flat('zinc', [[a, f < 0 ? AN : V1], [b, f < 0 ? AN : V1], [b, f < 0 ? V0 : AS], [a, f < 0 ? V0 : AS]], LOW);
    };
    const west1 = [-35, -28.6, -23, -17.3, -11.6, T0];
    flank(west1, AS, 1); flank([T1, 13.3, 18.9, AP], AS, 1); flank(west1, AN, -1); flank([T1, 13.3, 18.9, AP], AN, -1);
    for (const x of [-28.6, -23, -17.3, -11.6, 13.3, 18.9, AP]) for (const [z, r, end] of [[V1, Math.PI / 2, AS - V1], [V0, -Math.PI / 2, V0 - AN]]) k.within({ x, z, r }, () => buttress(0, 5.2, end));
    // West ends of the aisles, where they stand out past the front block.
    west('stone', -35, 6.2, AS, 0, LOW); west('stone', -35, AN, -27.6, 0, LOW);
    // Small red tile roofs over the chapels round the choir.
    const tile = (x, z, r, h) => k.spire('tile', circle(r, 4, x, z, Math.PI / 4), LOW, LOW + h);
    for (const x of [10.5, 16.1, 21.7]) for (const z of [4.7, -25.3]) k.roof('tile', 5.5, 5.4, LOW, 3.6, { x, z, hip: 2 });

    // ---- Ambulatory and radiating chapels, with their fan of flying buttresses.
    const chev = [[AP, AS], [30.2, 7.3], [35.8, 4.2], [42.3, -4.3], [42.1, -16.6], [35.5, -24.5], [30.8, -27.6], [AP, AN]];
    for (let i = 0; i < chev.length - 1; i++) {
      const a = chev[i + 1], b = chev[i]; // walked east to west on the south side: outside on the left
      facet(a, b, 0, LOW, [[4, 2.2, 9], [3.8, 11.4, 17.6]]);
      moulding(a, b, 0, 1.3, .25); moulding(a, b, 9.9, 10.6, .3); moulding(a, b, 18.6, 19.9, .5); balustrade(a, b, 19.9);
    }
    k.flat('zinc', [...chev, [AP, AX]], LOW - .05);
    for (const i of [1, 2, 3, 4, 5, 6]) {
      const [x, z] = chev[i], t = Math.atan2(z - AX, x - AP), R = Math.hypot(x - AP, z - AX);
      k.within({ x: AP, z: AX, r: t }, () => buttress(HW - .2, 11.8, R - .3));
    }
    for (const [x, z, r] of [[31.5, 2.8, 2.7], [36.8, -.6, 2.4], [36.8, -20.4, 2.4], [31.5, -23.8, 2.7]]) tile(x, z, r, 4.2);

    // ---- Lady Chapel at the east end, steep roof and its domed turret.
    const lady = [[40, -17.2], [46.2, -17.3], [50.3, -16], [52.7, -12.4], [53.1, -10.2], [52, -6.2], [49, -3.9], [46.4, -3.5], [40, -4]];
    for (let i = 0; i < lady.length - 1; i++) { const a = lady[i], b = lady[i + 1]; facet(a, b, 0, 21, [[3, 11.5, 18.6], [2.6, 2.6, 7.4]]); moulding(a, b, 9.9, 10.6, .25); moulding(a, b, 20, 21.2, .5); }
    for (let i = 0; i < lady.length - 1; i++) { const a = lady[i], b = lady[i + 1]; k.poly('roof', [[a[0], 21.1, a[1]], [b[0], 21.1, b[1]], [45.7, 30.5, AX]], [(a[0] + b[0]) / 2 - 45.7, 5, (a[1] + b[1]) / 2 - AX]); }
    k.poly('roof', [[40, 21.1, -17.2], [31, LOW, AX], [45.7, 30.5, AX]], [-.2, 1, -.6]); k.poly('roof', [[40, 21.1, -4], [31, LOW, AX], [45.7, 30.5, AX]], [-.2, 1, .6]);
    const oct = (r) => circle(r, 8, 45.7, AX, Math.PI / 8);
    k.prism('stone', oct(2.1), 26, 30.6, { top: false }); k.band('trim', oct(2.1), 30.6, 31.3, .35, { lid: true });
    k.walls('stone', oct(1.7), 31.3, 34.8, (i, L) => [{ u: L / 2, w: .8, y0: 31.8, y1: 34.2, arch: true, depth: .4, glass: 'void', keepDepth: true }]);
    k.band('trim', oct(1.7), 34.8, 35.4, .35, { lid: true });
    k.lathe('lead', 45.7, AX, [[1.75, 35.4], [1.55, 36.4], [.85, 37.2], [.3, 37.6], [.3, 38.3], [0, 39]], near ? 12 : 6);

    // ---- Low sacristy ranges wrapped round the east end, and the north annexes.
    const range = (ring, h, rise, bay = 3.6) => {
      const c = ring.reduce((s, p) => [s[0] + p[0] / ring.length, s[1] + p[1] / ring.length], [0, 0]), inner = ring.map((p) => [c[0] + (p[0] - c[0]) * .7, c[1] + (p[1] - c[1]) * .55]);
      const r = k.walls('stone', ring, 0, h, (i, L) => (L > 3.5 ? Array.from({ length: Math.floor(L / bay) }, (_, j) => ({ u: (j + .5) * L / Math.floor(L / bay), w: 1.5, y0: 1.5, y1: h - 1.6, arch: true, depth: .35 })) : []), { keep: false });
      k.band('trim', r, h - .7, h, .3, { lid: true });
      k.loft('zinc', ring, h, inner, h + rise); k.flat('zinc', inner, h + rise);
    };
    range([[40, -4], [53, -5], [59.4, -1.2], [57.8, 2.3], [45.6, 5.6], [37.7, 7.7], [35.8, 4.2]], 10.5, 2.2);
    range([[40, -17], [50.8, -16], [42, -29.8], [37.3, -36], [31, -31], [31.2, -28.4], [36, -25.2]], 7, 1.8);
    range([[-35, -32.4], [-7, -32.4], [-7, AN + .5], [-35, AN + .5]], 11, 1);
    range([[9, -31.4], [30, -31.2], [30.8, -28.2], [AP, AN - .6], [AP - 1, AN + .5], [9, AN + .5]], 11, 1);

    // ---- Transept arms: walls, roof and the two great fronts.
    for (const [z0, z1] of [[NORTH, V0], [V1, SOUTH]]) {
      const m = (z0 + z1) / 2, outer = z0 < AX ? (z0 + AN) / 2 : (AS + z1) / 2, high = [win(m, 4, 23, 34)];
      west('stone', T0, z0, z1, 0, EAVE, [...high, win(outer, 1.6, 2.6, 8.6), win(outer, 1.6, 11.6, 17)]);
      east('stone', T1, z0, z1, 0, EAVE, [...high, win(outer, 1.6, 2.6, 8.6), win(outer, 1.6, 11.6, 17)]);
      for (const [s, t, x] of [[[T0, z1], [T0, z0], T0 - .45], [[T1, z0], [T1, z1], T1 + .45]]) { moulding(s, t, 35.3, EAVE + .1, .55); balustrade([x, z0], [x, z1], EAVE + .1); }
    }
    for (const [x, f] of [[T0 - .3, -1], [T1 + .3, 1]]) k.quad('roof', [x, EAVE, NORTH + .5], [x, EAVE, SOUTH - .5], [TC, RIDGE - 1.4, SOUTH - .5], [TC, RIDGE - 1.4, NORTH + .5], [f, 1, 0]);
    box('lead', TC - .2, TC + .2, NORTH + .5, SOUTH - .5, RIDGE - 1.6, RIDGE - 1.05, 'b');
    for (const [z, r] of [[SOUTH, 0], [NORTH, Math.PI]]) k.within({ x: TC, z, r }, () => {
      const W = TW, row = (n, y0, y1, w) => Array.from({ length: n }, (_, i) => win((i - (n - 1) / 2) * 1.28, w, y0, y1, { depth: .5 }));
      south('stone', 0, -W, W, 0, EAVE, [win(0, 6.4, .4, 11.2, { depth: 1.4, mull: near ? 3 : 1 }), ...row(7, 13, 16.6, .85), ...row(7, 18, 20.6, .85)]);
      // Twin doors and their pier under the glazed tympanum.
      for (const s of [-1, 1]) box('door', s * 1.7 - 1.3, s * 1.7 + 1.3, -1.35, -1.1, .4, 6, 'n');
      box('trim', -.35, .35, -1.4, -.9, .4, 8, 'n'); box('trim', -3.2, 3.2, -1.4, -.9, 6, 6.7, 'n');
      box('stone', -3.4, 3.4, 0, .8, 0, .4);
      if (near) { k.archivolt('trim', [W, 0], [-W, 0], W, 8, 3.2, .7, .5, { steps: 12 }); for (const s of [-1, 1]) { box('trim', s * 3.55 - .35, s * 3.55 + .35, 0, .5, 0, 8, 'n'); box('trim', s * 4.5 - .4, s * 4.5 + .4, 0, .4, 0, 21.4, 'n'); } }
      for (const [y0, y1, by] of [[11.8, 12.6, .55], [17, 17.6, .4], [21, 21.9, .7], [33.4, 34.6, .8]]) box('trim', -W - .1, W + .1, -.1, by, y0, y1, '');
      balustrade([-W, .55], [W, .55], 21.9); balustrade([-W, .6], [W, .6], 34.6, 1.4);
      rose(0, 27.6, 0, 4.3);
      if (near) for (const s of [-1, 1]) { box('trim', s * 4.95 - .35, s * 4.95 + .35, 0, .35, 23.2, 33.4, 'n'); k.lathe('trim', s * 4.2, .35, [[.4, 29.6], [.3, 31.4], [.1, 31.8]], 6); }
      // Gable with its small rose, copings and finial.
      const G = 4.9, P = 47;
      for (const [zz, f] of [[0, 1], [-.7, -1]]) k.poly('stone', [[-G, EAVE, zz], [G, EAVE, zz], [0, P, zz]], [0, 0, f]);
      for (const s of [-1, 1]) { k.quad('trim', [s * (G + .5), EAVE, .4], [0, P + .9, .4], [0, P + .9, -.9], [s * (G + .5), EAVE, -.9], [s, .6, 0]); k.quad('trim', [s * (G + .5), EAVE, .4], [0, P + .9, .4], [0, P - .1, .4], [s * (G - .4), EAVE, .4], [0, 0, 1]); }
      rose(0, 39.8, 0, 1.5);
      box('trim', -1.9, 1.9, 0, .35, 36.6, 37.4, 'n');
      pinnacle(0, -.25, P + .5, 3, .35);
      // Octagonal stair turrets on the two corners.
      for (const s of [-1, 1]) {
        const x = s * (W - .35), o = (R) => circle(R, 8, x, -.15, Math.PI / 8);
        k.walls('stone', o(1.4), 0, 39.6, (i, L) => (near && i % 2 === 0 ? [{ u: L / 2, w: .45, y0: 24, y1: 27.6, arch: true, depth: .2 }, { u: L / 2, w: .45, y0: 29.6, y1: 32.4, arch: true, depth: .2 }] : []));
        for (const [y0, y1] of [[11.8, 12.6], [21, 21.9], [33.4, 34.6], [38.8, 39.6]]) k.band('trim', o(1.4), y0, y1, .22, { lid: true });
        k.walls('stone', o(1.05), 39.6, 42.8, (i, L) => [{ u: L / 2, w: .45, y0: 40.1, y1: 42.2, arch: true, depth: .3, glass: 'void', keepDepth: true }]);
        k.band('trim', o(1.05), 42.8, 43.4, .25, { lid: true });
        k.lathe('trim', x, -.15, [[1, 43.4], [.7, 44.4], [.3, 44.8], [.35, 45.4], [0, 46.4]], near ? 8 : 4);
      }
    });
    // North transept porch.
    box('stone', TC - 3.6, TC + 3.6, -34.4, NORTH - .02, 0, 9.4, 'bs'); k.poly('stone', [[TC - 3.6, 9.4, -34.4], [TC + 3.6, 9.4, -34.4], [TC, 12, -34.4]], [0, 0, -1]);
    for (const s of [-1, 1]) k.quad('zinc', [TC + s * 3.6, 9.4, -34.4], [TC, 12, -34.4], [TC, 12, NORTH], [TC + s * 3.6, 9.4, NORTH], [s, 2, 0]);
    box('door', TC - 1.5, TC + 1.5, near ? -34.65 : -34.95, -34.4, 0, 6, 's');

    // ---- Crossing lantern: the slim lead-covered spire.
    const o8 = (r) => circle(r, 8, TC, AX, Math.PI / 8), posts = (r, y0, y1, t) => { for (const [x, z] of circle(r, 8, TC, AX, Math.PI / 8)) k.column('lead', x, z, t, y0, y1, { seg: 6 }); };
    k.prism('lead', o8(3), 43.6, 48.6, { top: false }); k.band('lead', o8(3), 48.6, 49.3, .45, { lid: true });
    k.prism('void', o8(1.8), 49.3, 52.6, { top: false }); posts(2.5, 49.3, 52.6, .28);
    k.band('lead', o8(2.6), 52.6, 53.3, .4, { lid: true });
    k.lathe('lead', TC, AX, [[2.8, 53.3], [1.9, 54.4], [1.35, 55.6]], 8, { from: Math.PI / 8, facet: true });
    k.prism('void', o8(.75), 55.6, 57.8, { top: false }); posts(1.15, 55.6, 57.8, .16);
    k.band('lead', o8(1.2), 57.8, 58.3, .25, { lid: true });
    k.lathe('lead', TC, AX, [[1.35, 58.3], [1.05, 59.1], [.35, 59.8], [.15, 60.6], [.3, 60.9], [0, 61.3]], 8);
    box('lead', TC - .07, TC + .07, AX - .07, AX + .07, 61, APEX); box('lead', TC - .55, TC + .55, AX - .07, AX + .07, 61.8, 61.98, '');

    // ---- West block: the unfinished classical front of the 18th century.
    const FU = -47.2, FV0 = -27.6, FV1 = 6.2, BACK = -34, D = (d) => AX + d;
    const doors = [win(D(0), 3.6, .5, 9.6, { glass: 'door', mull: 0 }), ...[-4.45, 4.45].map((d) => win(D(d), 2.2, .5, 7.6, { glass: 'door', mull: 0 })), ...[-11, 11].map((d) => win(D(d), 2.8, 2, 10, {}))];
    const upper = [win(D(0), 3.4, 19, 27.6), ...[-4.45, 4.45, -11, 11].map((d) => ({ x: D(d), w: 2, y0: 19.5, y1: 26, depth: .5 }))];
    west('stone', FU, FV0, FV1, 0, 32, [...doors, ...upper]);
    box('stone', -48.6, FU, FV0, FV1, 0, .45);
    for (const d of [-15.6, -14, -12.4, -8.3, -6.6, -2.6, 2.6, 6.6, 8.3, 12.4, 14, 15.6]) for (const [y0, y1, r] of [[1.6, 13.6, .65], [18.4, 28.8, .55]]) {
      box('trim', -48.55, FU, D(d) - .72, D(d) + .72, y0 === 1.6 ? .45 : 17.4, y0, 'eb');
      k.column('trim', -47.9, D(d), r, y0, y1, { seg: 8 });
      box('trim', -48.55, FU, D(d) - .72, D(d) + .72, y1, y1 + .6, 'e');
    }
    for (const [y0, y1, by] of [[14.2, 17.4, 1.45], [29.4, 32, 1.45]]) box('trim', FU - by, FU + .1, FV0, FV1, y0, y1 - .5, '');
    for (const [y0, y1] of [[16.9, 17.5], [31.5, 32.2]]) box('trim', -49, FU + .1, FV0 - .3, FV1 + .3, y0, y1, '');
    for (const [x, f] of [[-48.9, -1], [-47.3, 1]]) k.poly(f < 0 ? 'trim' : 'stone', [[x, 32.2, D(-9)], [x, 32.2, D(9)], [x, 37, AX]], [f, 0, 0]);
    for (const s of [-1, 1]) { k.quad('trim', [-49.2, 32.2, D(s * 9.6)], [-49.2, 37.7, AX], [-47, 37.7, AX], [-47, 32.2, D(s * 9.6)], [0, 1, s * .5]); k.quad('trim', [-49.2, 32.2, D(s * 9.6)], [-49.2, 37.7, AX], [-49.2, 36.8, AX], [-49.2, 32.2, D(s * 8.2)], [-1, 0, 0]); }
    // Body of the block behind the front.
    const bw = (x, y0, y1) => win(x, 2.6, y0, y1);
    south('stone', FV1, FU, BACK, 0, 32, [bw(-43.5, 2.4, 10), bw(-38, 2.4, 10), win(-40.7, 1.8, 20, 25.4)]);
    // Coupled columns return round the corner; flat pilasters along the blank flank.
    for (const x of [-46.4, -44.9]) for (const [y0, y1, cr] of [[1.6, 13.6, .55], [18.4, 28.8, .48]]) { box('trim', x - .65, x + .65, FV1, FV1 + 1.2, y0 === 1.6 ? 0 : 17.4, y0, 'nb'); k.column('trim', x, FV1 + .6, cr, y0, y1, { seg: 8 }); box('trim', x - .65, x + .65, FV1, FV1 + 1.2, y1, y1 + .6, 'n'); }
    for (const x of [-41.6, -39.8, -35.2]) for (const [y0, y1] of [[.4, 14.2], [17.4, 30.8]]) box('trim', x - .45, x + .45, FV1, FV1 + .35, y0, y1, 'nb');
    north('stone', FV0, FU, BACK, 0, 32, [bw(-43.5, 2.4, 10), bw(-38, 2.4, 10)]);
    for (const v of [FV0, FV1]) for (const [y0, y1] of [[14.2, 17.4], [30.8, 31.9]]) box('trim', FU, BACK, v - .45, v + .45, y0, y1, 'w');
    k.flat('zinc', [[FU, FV0], [BACK, FV0], [BACK, FV1], [FU, FV1]], 32);
    east('stone', BACK, FV0, V0, LOW, 32); east('stone', BACK, V1, FV1, LOW, 32);
    // Nave end above the front, with a low zinc roof.
    box('stone', -46.6, BACK, V0, V1, 32, 34.6, 'b'); k.band('trim', [[-46.6, V0], [BACK, V0], [BACK, V1], [-46.6, V1]], 34, 34.7, .4, { lid: false });
    for (const s of [-1, 1]) k.quad('zinc', [-46.6, 34.7, AX + s * HW], [BACK, 34.7, AX + s * HW], [BACK, 37.2, AX], [-46.6, 37.2, AX], [0, 1, s * .4]);
    k.poly('stone', [[-46.6, 34.7, V0], [-46.6, 34.7, V1], [-46.6, 37.2, AX]], [-1, 0, 0]);
    // South tower that was never raised: a stump with louvred stone piers.
    for (const [x0, x1] of [[-46.8, -42], [-40.6, -35.6]]) {
      box('stone', x0, x1, -2.6, 4.6, 32, 38);
      box('trim', x0 - .35, x1 + .35, -2.95, 4.95, 37.3, 38.3, '');
      for (let y = 33.4; y < 36.6; y += near ? .8 : 1.6) box('void', x0 + 1, x1 - 1, 4.6, 4.85, y, y + .45, 'n');
    }
    balustrade([-47, 5.8], [BACK, 5.8], 32.2);
    // North tower, the only one finished.
    k.within({ x: -40.9, z: -23.3 }, () => {
      const H = 5.5;
      box('stone', -H, H, -H, H, 32, 38.6); box('trim', -H - .5, H + .5, -H - .5, H + .5, 37.6, 38.8, '');
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        south('stone', 4.7, -4.7, 4.7, 38.8, 48.2, [-1.8, 1.8].map((x) => ({ x, w: 2.2, y0: 40, y1: 47, arch: true, depth: .8, glass: 'void', keepDepth: true })));
        if (near) for (const x of [-1.8, 1.8]) for (let y = 40.6; y < 45.6; y += .9) box('lead', x - 1.05, x + 1.05, 4.05, 4.35, y, y + .28, 'n');
        for (const x of [-4.3, 0, 4.3]) box('trim', x - .45, x + .45, 4.7, 5.25, 38.8, 48.2, 'nb');
        box('trim', -5.6, 4.9, 4.7, 5.6, 48.2, 49.6, 'n');
        const n = near ? 8 : 3, pts = Array.from({ length: n + 1 }, (_, i) => { const x = -3.6 + 7.2 * i / n; return [x, 49.6 + 1.6 * (1 - (x / 3.6) ** 2)]; });
        for (let i = 0; i < n; i++) { const [a, ya] = pts[i], [b, yb] = pts[i + 1]; k.quad('stone', [a, 49.6, 5.3], [b, 49.6, 5.3], [b, yb, 5.3], [a, ya, 5.3], [0, 0, 1]); k.quad('trim', [a, ya, 5.55], [b, yb, 5.55], [b, yb, 4.3], [a, ya, 4.3], [0, 1, 0]); k.quad('trim', [a, ya - .35, 5.55], [b, yb - .35, 5.55], [b, yb, 5.55], [a, ya, 5.55], [0, 0, 1]); }
        balustrade([-4.8, 4.8], [4.8, 4.8], 50, 2);
      });
      k.flat('zinc', rect(10.6, 10.6), 50);
    });
  });
  return k.finish();
}

import { masonry, rect, circle, bays } from './eglise-saint-sulpice-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: u east along the axis, v south. The west front stands at u = WEST, the nave axis at v = AX.
const WEST = -54.6, REAR = -41, NV0 = -27.8, NV1 = 28.1, AX = 0.6, HALF = 8.5, EAVE = 34.3, RIDGE = 42;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', door: 'void' } }), { near } = k;
  const box = (mat, x0, x1, z0, z1, y0, y1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  // Walls by the side they face; openings carry x = the frame coordinate along the wall.
  const west = (mat, u, v0, v1, y0, y1, list = []) => k.wall(mat, [u, v1], [u, v0], y0, y1, list.map((o) => ({ ...o, u: o.x - v0 })), { left: true });
  const east = (mat, u, v0, v1, y0, y1, list = []) => k.wall(mat, [u, v0], [u, v1], y0, y1, list.map((o) => ({ ...o, u: v1 - o.x })), { left: true });
  const north = (mat, v, u0, u1, y0, y1, list = []) => k.wall(mat, [u0, v], [u1, v], y0, y1, list.map((o) => ({ ...o, u: u1 - o.x })), { left: true });
  const south = (mat, v, u0, u1, y0, y1, list = []) => k.wall(mat, [u1, v], [u0, v], y0, y1, list.map((o) => ({ ...o, u: o.x - u0 })), { left: true });
  const figure = (x, y, z, h) => { const at = (r, t) => [r * h, y + t * h]; k.block('trim', [x, y + h * .06, z], [h * .36, h * .12, h * .3]); k.lathe('trim', x, z, near ? [at(.135, .12), at(.115, .34), at(.095, .56), at(.125, .76), at(.045, .84)] : [at(.13, .12), at(.12, .74), at(.045, .84)], near ? 6 : 4); k.lathe('trim', x, z, [at(.03, .83), at(.065, .91), at(0, 1)], near ? 6 : 4); };
  const urn = (x, y, z, h) => k.lathe('trim', x, z, [[h * .22, y], [h * .12, y + h * .2], [h * .3, y + h * .55], [h * .1, y + h * .75], [0, y + h]], near ? 8 : 4);
  /** A round column with base and capital. */
  const column = (x, z, r, y0, y1) => { if (near) { k.column('trim', x, z, r, y0 + .5, y1 - .7, { seg: 10 }); box('trim', x - r * 1.35, x + r * 1.35, z - r * 1.35, z + r * 1.35, y0, y0 + .5, ''); box('trim', x - r * 1.4, x + r * 1.4, z - r * 1.4, z + r * 1.4, y1 - .7, y1, ''); } else k.column('trim', x, z, r, y0, y1, { seg: 5 }); };
  /** Balustrade along a straight line: rail on balusters. */
  const balustrade = (u0, v0, u1, v1, y, h = 1.8) => { const L = Math.hypot(u1 - u0, v1 - v0), a = Math.atan2(v1 - v0, u1 - u0); k.within({ x: u0, z: v0, r: a }, () => { box('trim', 0, L, -.3, .3, y + h - .35, y + h, ''); if (near) { const n = Math.max(1, Math.round(L / .9)); box('trim', 0, L, -.25, .25, y, y + .25, 'b'); for (let i = 0; i < n; i++) box('trim', (i + .5) * L / n - .17, (i + .5) * L / n + .17, -.15, .15, y + .25, y + h - .35, 'tb'); for (let p = 0; p <= L + .1; p += L / Math.max(1, Math.round(L / 6.3))) box('trim', p - .4, p + .4, -.36, .36, y, y + h + .1, 'b'); } else box('trim', 0, L, -.15, .15, y, y + h - .35, 'tb'); }); };
  const gable = (mat, x0, x1, z, y0, peak, face) => k.poly(mat, [[x0, y0, z], [x1, y0, z], [(x0 + x1) / 2, peak, z]], face);

  k.within({ x: 0, z: 0, r: -7.3 * Math.PI / 180 }, () => {
    // ---- Steps before the portico.
    for (let i = 0; i < 3; i++) box('stone', WEST - 2.7 + i * .9, WEST - 1.8 + i * .9, -19.6, 19.6, 0, .7 + i * .75, 'be');
    box('stone', WEST, -48.5, -19.6, 19.6, 0, 2.2, 'b');
    // ---- Doric portico: paired columns (two deep) between solid tower bays.
    const DOR = [3.15, 9.4, 15.8, 18.7].flatMap((v) => [-v, v]);
    for (const v of DOR) { column(WEST + 1.2, v, 1, 2.2, 16.5); if (near) column(WEST + 4, v, .9, 2.2, 16.5); }
    west('shade', -48.5, -19.6, 19.6, 2.2, 16.5, [-12.5, -6.25, 0, 6.25, 12.5].map((v) => ({ x: v, w: v ? 2.8 : 3.6, y0: 2.2, y1: v ? 8.6 : 10, arch: true, depth: .6, glass: 'door' })));
    if (near) for (const v of [-12.5, -6.25, 0, 6.25, 12.5]) box('stone', -48.75, -48.5, v - 1.3, v + 1.3, 11.8, 14, 'e');
    south('stone', -19.6, WEST, -48.5, 2.2, 16.5); north('stone', 19.6, WEST, -48.5, 2.2, 16.5);
    k.flat('shade', [[WEST + .2, -19.6], [-48.5, -19.6], [-48.5, 19.6], [WEST + .2, 19.6]], 16.5, false);
    for (const [v0, v1] of [[NV0, -19.6], [19.6, NV1]]) { const m = (v0 + v1) / 2; west('stone', WEST, v0, v1, 0, 16.5, [{ x: m, w: 3.4, y0: .4, y1: 9.4, arch: true, depth: 1, glass: 'door' }]); if (near) box('trim', WEST - .3, WEST, m - 2, m + 2, 11.6, 14.4, 'e'); for (const v of [v0 + .9, v1 - .9]) column(WEST - .35, v, .8, 0, 16.5); }
    // Doric entablature with its frieze and cornice, across the whole front.
    box('trim', WEST - .55, -52, NV0 - .2, NV1 + .2, 16.5, 19.5, ''); box('trim', WEST - 1.3, -52, NV0 - .8, NV1 + .8, 19.5, 20.4, '');
    if (near) for (let v = NV0 + .6; v < NV1; v += 1.55) box('shade', WEST - .68, WEST - .55, v - .18, v + .18, 18, 19.4, 'e');
    // ---- Pedestal storey with small round windows.
    const ARCH = [[0, 4.2], [-6.25, 4.2], [6.25, 4.2], [-12.5, 4.2], [12.5, 4.2], [-21.3, 4.6], [21.3, 4.6]];
    west('stone', WEST + .3, NV0, NV1, 20.4, 23.2, near ? ARCH.map(([v]) => ({ x: v, w: 1.1, y0: 21.1, y1: 22.4, arch: .55, depth: .3, glass: 'glass' })) : []);
    const ION = [3.15, 9.4, 15.75, 18.6, 24.3, 26.7].flatMap((v) => [-v, v + (v > 24 ? .15 : 0)]);
    for (const v of ION) box('trim', WEST - .6, WEST + .3, v - .9, v + .9, 20.4, 24.4, 'be');
    for (const [v, w] of ARCH) balustrade(WEST - .25, v - w / 2, WEST - .25, v + w / 2, 23.2, 1.4);
    // ---- Ionic loggia: an open arcade, a gallery behind it and its back wall.
    const holes = ARCH.map(([v, w]) => ({ x: v, w, y0: 23.2, y1: 33.4, arch: true, glass: null, depth: 1.5, keepDepth: true, side: 'trim' }));
    west('stone', -53.2, NV0, NV1, 23.2, 35, holes);
    east('shade', -51.7, 17.4, 25.6, 23.2, 35, [{ ...holes[6], depth: .05 }]);
    west('shade', -48.5, NV0, NV1, 23.2, 35, ARCH.map(([v, w]) => v === 21.3 ? { x: v, w: 4.2, y0: 23.2, y1: 32.8, arch: true, glass: null, depth: 1, keepDepth: true } : { x: v, w: w - 1.2, y0: 23.2, y1: 31, arch: true, depth: .8, glass: 'void', keepDepth: true }));
    k.flat('shade', [[-53.2, NV0], [-48.5, NV0], [-48.5, NV1], [-53.2, NV1]], 23.2);
    k.flat('shade', [[-53.2, NV0], [-48.5, NV0], [-48.5, NV1], [-53.2, NV1]], 35, false);
    for (const v of ION) column(WEST + .35, v, .72, 24.4, 35);
    for (const [v, w] of ARCH) { k.archivolt('trim', [-53.2, NV1], [-53.2, NV0], NV1 - v, 33.4 - w / 2, w / 2, .5, .25, { steps: near ? 12 : 4 }); if (near) for (const s of [-1, 1]) box('trim', -53.45, -53.2, v + s * (w / 2 + .3) - .35, v + s * (w / 2 + .3) + .35, 23.2, 33.4 - w / 2, 'e'); }
    box('trim', WEST - .5, -52.4, NV0 - .2, NV1 + .2, 35, 37.2, ''); box('trim', WEST - 1.2, -52.4, NV0 - .8, NV1 + .8, 37.2, 38, '');
    if (near) for (let v = NV0 + .5; v < NV1; v += 1.2) box('trim', WEST - .9, WEST - .5, v - .25, v + .25, 36.7, 37.2, 'e');
    // Flanks and rear of the front block.
    const flank = [[-51.5, 2.4], [-45, 2.4]].flatMap(([x, w]) => [{ x, w, y0: 3, y1: 10, arch: true, depth: .7 }, { x, w, y0: 24.5, y1: 32, arch: true, depth: .7 }]);
    north('stone', NV0, WEST, REAR, 0, 38, flank); south('stone', NV1, WEST, REAR, 0, 38, flank);
    for (const [v, f] of [[NV0, -1], [NV1, 1]]) for (const [y0, y1] of [[16.5, 20.4], [35, 38]]) box('trim', -52.4, REAR + .3, v + (f < 0 ? -.6 : -.1), v + (f < 0 ? .1 : .6), y0, y1, '');
    east('stone', REAR, NV0, NV1, 0, 38.6, [{ x: 21.3, w: 4.2, y0: 23.2, y1: 32.8, arch: true, glass: null, depth: 1, keepDepth: true }, ...[-21.3].map((x) => ({ x, w: 3, y0: 24, y1: 32, arch: true, depth: .5 }))]);
    k.flat('zinc', [[-52.4, NV0], [REAR, NV0], [REAR, NV1], [-52.4, NV1]], 38.6);
    if (near) balustrade(WEST - .4, -15.2, WEST - .4, 15.2, 38, 2.1); else { box('trim', WEST - .7, WEST - .1, -15.2, 15.2, 39.7, 40.1, ''); for (let i = 0; i <= 12; i++) box('trim', WEST - .65, WEST - .15, -15.2 + i * 30.4 / 12 - .35, -15.2 + i * 30.4 / 12 + .35, 38, 39.7, 'tb'); }
    for (const s of [-1, 1]) balustrade(REAR - .4, s * 15.2, REAR - .4, AX + s * 9.6, 38.6, 1.4);

    // ---- The two unequal towers.
    const tower = (cu, cv, isNorth) => k.within({ x: cu, z: cv }, () => {
      const H = 6, top = isNorth ? 53 : 53.4;
      box('stone', -H - .3, H + .3, -H - .3, H + .3, 38, 41.2, 'b');
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => {
        if (isNorth) {
          south('stone', 5.4, -5.4, 5.4, 41.2, top - 1.8, [{ x: 0, w: 3.6, y0: 42.4, y1: 50, arch: true, depth: .9, glass: 'void', keepDepth: true }]);
          if (near) for (let y = 43; y < 48.6; y += .85) box('roof', -1.75, 1.75, 4.55, 4.85, y, y + .3, 'n');
          for (const x of [-4.65, -2.9, 2.9, 4.65]) column(x, 5.85, .45, 41.2, top - 1.8);
          box('trim', -6.4, 6.4, 5.2, 6.5, top - 1.8, top - .6, 'n'); box('trim', -6.8, 6.8, 5.2, 6.95, top - .6, top, 'n');
          gable('stone', -5.6, 5.6, 6.15, top, top + 3.4, [0, 0, 1]);
          for (const s of [-1, 1]) k.quad('trim', [s * 6.4, top, 6.7], [0, top + 3.9, 6.7], [0, top + 3.9, 4.2], [s * 6.4, top, 4.2], [s, 2, 0]);
          for (const s of [-1, 1]) k.quad('trim', [s * 6.4, top, 6.7], [0, top + 3.9, 6.7], [0, top + 3.2, 6.7], [s * 5.2, top, 6.7], [0, 0, 1]);
          if (near) box('trim', -1.2, 1.2, 6.15, 6.3, top + .4, top + 1.9, 'n');
          figure(5.5, top + .1, 5.5, 4);
        } else {
          south('stone', 5.3, -3.9, 3.9, 41.2, top - 1.4, [{ x: 0, w: 3.2, y0: 42, y1: 49.4, depth: 1.6, glass: 'void', keepDepth: true }]);
          k.wall('stone', [5.3, 3.9], [3.9, 5.3], 41.2, top - 1.4);
          if (near) { for (const x of [-3, 3]) box('trim', x - .55, x + .55, 5.3, 5.75, 41.2, top - 1.4, 'nb'); box('trim', -2.1, 2.1, 5.3, 5.65, 50, 51.2, 'n'); box('trim', -1, 1, 5.3, 5.6, 51.2, 52, 'n'); }
          box('trim', -4.2, 4.2, 4.6, 6.1, top - 1.4, top, 'n');
          const seg = near ? 8 : 3, pts = Array.from({ length: seg + 1 }, (_, i) => { const x = -4.2 + 8.4 * i / seg; return [x, top + 3 * (1 - (x / 4.2) ** 2)]; });
          for (let i = 0; i < seg; i++) { const [a, ya] = pts[i], [b, yb] = pts[i + 1]; k.quad('stone', [a, top, 5.7], [b, top, 5.7], [b, yb, 5.7], [a, ya, 5.7], [0, 0, 1]); k.quad('trim', [a, ya, 5.95], [b, yb, 5.95], [b, yb, 3.8], [a, ya, 3.8], [0, 1, 0]); k.quad('trim', [a, ya - .45, 5.95], [b, yb - .45, 5.95], [b, yb, 5.95], [a, ya, 5.95], [0, 0, 1]); }
          urn(4.6, top, 4.6, 2.2);
        }
      });
      k.flat('zinc', isNorth ? rect(10.4, 10.4) : [[-3.9, -5.3], [3.9, -5.3], [5.3, -3.9], [5.3, 3.9], [3.9, 5.3], [-3.9, 5.3], [-5.3, 3.9], [-5.3, -3.9]], top - .45);
      // Round upper stage.
      const r = isNorth ? 4.4 : 4.5, t = isNorth ? 68 : 65.2, N = 12, ring = circle(r, N, 0, 0, Math.PI / N);
      k.walls('stone', ring, top - .1, t, () => []);
      for (let q = 0; q < 4; q++) k.within({ r: q * Math.PI / 2 }, () => { const ap = r * Math.cos(Math.PI / N); const off = near ? .24 : .55, y0 = isNorth ? 58.4 : 59, y1 = isNorth ? 65.6 : 63.6; box('void', -.85, .85, ap - .2, ap + off, y0, y1 - .85, 'nb'); k.poly('void', Array.from({ length: 7 }, (_, i) => [.85 * Math.cos(Math.PI * i / 6), y1 - .85 + .85 * Math.sin(Math.PI * i / 6), ap + off]), [0, 0, 1]); if (near) { box('trim', -1.15, -.85, ap, ap + .42, y0, y1 - .85, 'n'); box('trim', .85, 1.15, ap, ap + .42, y0, y1 - .85, 'n'); if (isNorth) for (let y = y0 + .6; y < y1 - 1; y += .8) box('roof', -.84, .84, ap + off, ap + off + .12, y, y + .25, 'n'); } });
      const n = isNorth ? 8 : 0; for (let i = 0; i < n; i++) { const a = (i % 4) * Math.PI / 2 + (i < 4 ? .42 : -.42) + Math.PI / 2; column(Math.cos(a) * (r + .55), Math.sin(a) * (r + .55), .38, 57, t - 1.2); }
      if (!isNorth) for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; k.within({ r: a }, () => box('trim', r - .2, r + .45, -.6, .6, top, t - 1.2, 'wb')); }
      k.band('trim', ring, top, isNorth ? 57 : 57.6, .55, { lid: true });
      k.band('trim', ring, t - 1.2, t, isNorth ? .95 : .7, { lid: true }); k.flat('zinc', circle(r - .2, N, 0, 0, Math.PI / N), t + (near ? .25 : .55));
      const rail = circle(r + .35, near ? 16 : 8, 0, 0); for (let i = 0; i < rail.length; i++) { const a = rail[i], b = rail[(i + 1) % rail.length]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = isNorth ? 2 : 1.7; k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { box('trim', -.05, L + .05, -.2, .2, t, t + .3, 'b'); box('trim', -.05, L + .05, -.22, .22, t + h - .32, t + h, ''); if (near) for (const q of [.2, .5, .8]) box('trim', L * q - .13, L * q + .13, -.13, .13, t + .3, t + h - .32, 'tb'); else box('shade', 0, L, -.1, .1, t + .3, t + h - .32, 'tb'); }); }
      k.lathe('zinc', 0, 0, [[r - .9, t], [r * .6, t + 1.1], [0, t + 1.6]], near ? 12 : 6);
      if (isNorth) for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; figure(Math.cos(a) * (r + 1.3), 57, Math.sin(a) * (r + 1.3), 3.4); k.block('trim', [Math.cos(a) * (r + .9), 56.6, Math.sin(a) * (r + .9)], [1.6, .9, 1.6]); }
    });
    tower(-47.6, -21.3, true); tower(-47.6, 21.4, false);

    // ---- Nave, choir and apse: tall clerestory with great arched windows, slate roof.
    const v0 = AX - HALF, v1 = AX + HALF;
    const lights = (a, b, n) => Array.from({ length: n }, (_, i) => ({ x: a + (i + .5) * (b - a) / n, w: 4.6, y0: 23.4, y1: 32.2, arch: true, depth: .8, mull: near ? 2 : 0 }));
    for (const [a, b, n] of [[REAR, .4, 5], [17.3, 34, 2]]) { north('stone', v0, a, b, 13, EAVE, lights(a, b, n)); south('stone', v1, a, b, 13, EAVE, lights(a, b, n)); box('trim', a, b, v0 - .7, v0 + .1, 33.2, EAVE, ''); box('trim', a, b, v1 - .1, v1 + .7, 33.2, EAVE, ''); }
    const roofRun = (a, b) => { k.quad('roof', [a, EAVE, v0 - .5], [b, EAVE, v0 - .5], [b, RIDGE, AX], [a, RIDGE, AX], [0, 1, -1]); k.quad('roof', [a, EAVE, v1 + .5], [b, EAVE, v1 + .5], [b, RIDGE, AX], [a, RIDGE, AX], [0, 1, 1]); box('zinc', a, b, AX - .25, AX + .25, RIDGE - .2, RIDGE + .35, 'b'); };
    roofRun(REAR, 34);
    k.poly('stone', [[REAR, EAVE, v0 - .5], [REAR, EAVE, v1 + .5], [REAR, RIDGE, AX]], [-1, 0, 0]);
    const apse = Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 5; return [34 + HALF * Math.cos(a), AX + HALF * Math.sin(a)]; });
    for (let i = 0; i < 5; i++) { const a = apse[i], b = apse[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('stone', a, b, 13, EAVE, [{ u: L / 2, w: 3.8, y0: 23.4, y1: 32.2, arch: true, depth: .7, mull: near ? 1 : 0 }]); }
    k.band('trim', [[34, v1], [34, v0], ...apse.slice(1, -1)], 33.2, EAVE, .7, { lid: false });
    for (let i = 0; i < 5; i++) { const out = (p) => [34 + (p[0] - 34) * 1.06, AX + (p[1] - AX) * 1.06], a = out(apse[i]), b = out(apse[i + 1]); k.poly('roof', [[a[0], EAVE, a[1]], [b[0], EAVE, b[1]], [34, RIDGE, AX]], [(a[0] + b[0]) / 2 - 34, 6, (a[1] + b[1]) / 2 - AX]); }
    // Scrolled buttresses over the aisle roofs.
    const buttress = (x, z, a) => k.within({ x, z, r: a }, () => {
      const p = near ? [[0, 31.8], [.9, 31.3], [1.5, 29.2], [2.1, 26.8], [3.3, 24.4], [4.8, 23], [6.2, 22.6], [7.2, 23]] : [[0, 31.8], [2, 27], [7.2, 22.8]], h = .7;
      for (let i = 0; i < p.length - 1; i++) { const [a0, y0] = p[i], [a1, y1] = p[i + 1]; for (const s of [-1, 1]) k.quad('stone', [a0, 19.4, s * h], [a1, 19.4, s * h], [a1, y1, s * h], [a0, y0, s * h], [0, 0, s]); k.quad('trim', [a0, y0, -h], [a1, y1, -h], [a1, y1, h], [a0, y0, h], [.5, 1, 0]); }
      box('stone', 7.2, 8.4, -.9, .9, 19.4, 24, 'b'); urn(7.8, 24, 0, 2);
    });
    for (const x of [-32.7, -24.4, -16.1, -7.8, 25.7, 33.6]) { buttress(x, v0, -Math.PI / 2); buttress(x, v1, Math.PI / 2); }
    for (let i = 1; i < 5; i++) { const a = -Math.PI / 2 + Math.PI * i / 5; buttress(apse[i][0], apse[i][1], a); }

    // ---- Aisles (19.5 m) and outer chapels (13.5 m).
    const win = (a, b, n, w, y0, y1) => Array.from({ length: n }, (_, i) => ({ x: a + (i + .5) * (b - a) / n, w, y0, y1, arch: true, depth: .6, mull: near ? 1 : 0 }));
    for (const [a, b, n] of [[REAR, -10.1, 4], [27, 34, 1]]) {
      north('stone', -24.6, a, b, 0, 13.5, win(a, b, n, 4.2, 3, 11.4)); south('stone', 24.7, a, b, 0, 13.5, win(a, b, n, 4.2, 3, 11.4));
      for (const [z, f] of [[-24.6, -1], [24.7, 1]]) { box('trim', a, b, z + (f < 0 ? -.6 : -.3), z + (f < 0 ? .3 : .6), 12.6, 13.5, ''); box('trim', a, b, z + (f < 0 ? -.3 : 0), z + (f < 0 ? 0 : .3), 0, 1.4, 'b'); for (let i = 0; i <= n; i++) { const x = a + i * (b - a) / n; box('stone', Math.max(a, x - .6), Math.min(b, x + .6), z + (f < 0 ? -.9 : 0), z + (f < 0 ? 0 : .9), 0, 12.6, 'b'); if (near) urn(Math.max(a + .5, Math.min(b - .5, x)), 13.5, z, 1.6); } }
    }
    for (const [a, b, n] of [[REAR, .4, 5], [17.3, 34, 2]]) for (const [z, f, wall] of [[AX - 16, -1, north], [AX + 16, 1, south]]) {
      wall('stone', z, a, b, 13, 19.5, win(a, b, n, 3.4, 14.4, 18.2)); box('trim', a, b, z + (f < 0 ? -.45 : -.2), z + (f < 0 ? .2 : .45), 18.8, 19.5, '');
      k.flat('zinc', rect(b - a, 7.5, (a + b) / 2, AX + f * 12.25), 19.45);
    }
    for (const [a, b] of [[REAR, -10.1], [27, 34]]) for (const [z0, z1] of [[-24.6, -15.4], [16.6, 24.7]]) k.flat('zinc', [[a, z0], [b, z0], [b, z1], [a, z1]], 13.2);
    // Taller bays flanking the transept.
    for (const [a, b] of [[-10.1, .4], [17.3, 27]]) for (const [z0, z1, f] of [[-27.4, -15.4, -1], [16.6, 27.4, 1]]) {
      const z = f < 0 ? z0 : z1; (f < 0 ? north : south)('stone', z, a, b, 0, 20, [...win(a, b, 1, 3.6, 3, 11), ...win(a, b, 1, 3.2, 13, 18)]);
      west('stone', a, z0, z1, 0, 20); east('stone', b, z0, z1, 0, 20); box('trim', a - .3, b + .3, z + (f < 0 ? -.6 : -.3), z + (f < 0 ? .3 : .6), 19, 20.1, ''); k.flat('zinc', [[a, z0], [b, z0], [b, z1], [a, z1]], 19.6);
    }

    // ---- Transept: walls, crossing roof and the two ordered fronts with pediments.
    const t0 = .4, t1 = 17.3, tc = (t0 + t1) / 2;
    for (const [z0, z1] of [[-28.7, v0], [v1, 29.1]]) { const m = (z0 + z1) / 2, w = [{ x: m, w: 4.6, y0: 23, y1: 31.6, arch: true, depth: .7, mull: near ? 2 : 0 }]; west('stone', t0, z0, z1, 0, EAVE, w); east('stone', t1, z0, z1, 0, EAVE, w); for (const [x, f] of [[t0, -1], [t1, 1]]) box('trim', x + (f < 0 ? -.7 : -.1), x + (f < 0 ? .1 : .7), z0, z1, 33.2, EAVE, ''); }
    for (const [x0, x1, f] of [[t0 - .5, tc, -1], [t1 + .5, tc, 1]]) k.quad('roof', [x0, EAVE, -28], [x0, EAVE, 28.4], [x1, RIDGE, 28.4], [x1, RIDGE, -28], [f, 1, 0]);
    box('zinc', tc - .25, tc + .25, -28, 28.4, RIDGE - .25, RIDGE + .4, 'b');
    for (const [z, r] of [[29.1, 0], [-28.7, Math.PI]]) k.within({ x: tc, z, r }, () => {
      const W = 8.45;
      south('stone', 0, -W, W, 0, EAVE, [{ x: 0, w: 4.4, y0: .4, y1: 11, arch: true, depth: 1.2, glass: 'door' }, { x: 0, w: 6.2, y0: 21.4, y1: 31, arch: true, depth: 1, mull: near ? 3 : 1 }]);
      for (const x of [-7.3, -4.8, 4.8, 7.3]) { column(x, .8, .72, 0, 17); column(x, .65, .6, 20, 31.6); }
      box('trim', -W - .2, W + .2, 0, 1.75, 17, 20, 'n'); box('trim', -W - .7, W + .7, 0, 2.2, 19.2, 20.1, 'n');
      box('trim', -W - .2, W + .2, -.4, 1.45, 31.6, 33.6, 'n'); box('trim', -W - .7, W + .7, -.4, 2, 33.6, EAVE + .1, 'n');
      gable('stone', -W, W, 1.1, EAVE, 39, [0, 0, 1]);
      for (const s of [-1, 1]) { k.quad('trim', [s * (W + .7), EAVE, 1.9], [0, 39.8, 1.9], [0, 39.8, -.6], [s * (W + .7), EAVE, -.6], [s, 2, 0]); k.quad('trim', [s * (W + .7), EAVE, 1.9], [0, 39.8, 1.9], [0, 38.9, 1.9], [s * (W - .8), EAVE, 1.9], [0, 0, 1]); urn(s * 7.8, 34.4, 1.3, 3); }
      figure(0, 39.6, .6, 3.2);
      gable('stone', -W - .5, W + .5, -.7, EAVE, RIDGE, [0, 0, 1]);
      if (near) for (const x of [-6, 6]) box('shade', x - .8, x + .8, 0, .26, 3, 8, 'n');
    });

    // ---- Ambulatory, radiating chapels and the round Lady Chapel.
    const amb = Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 8; return [34 + 15.8 * Math.cos(a), AX + 16 * Math.sin(a)]; });
    for (let i = 0; i < 8; i++) { const a = amb[i], b = amb[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.wall('stone', a, b, 13, 19.5, [{ u: L / 2, w: 3, y0: 14.4, y1: 18.2, arch: true, depth: .5 }]); }
    k.band('trim', [[34, AX + 16], [34, AX - 16], ...amb.slice(1, -1)], 18.8, 19.5, .45, { lid: false }); k.flat('zinc', [[34, AX - 16], ...amb.slice(1, -1), [34, AX + 16]], 19.45);
    const chap = [[34, -24.6], [41, -22.4], [46.8, -17.6], [51, -11.5], [52.6, -5.5], [52.6, 6.7], [51, 12.5], [46.8, 18.6], [41, 23], [34, 24.7]];
    for (let i = 0; i < chap.length - 1; i++) { const a = chap[i], b = chap[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (i === 4) continue; k.wall('stone', a, b, 0, 13.5, [{ u: L / 2, w: Math.min(3.6, L - 2), y0: 3, y1: 11.4, arch: true, depth: .6 }]); }
    k.flat('zinc', [[34, -24.6], ...chap.slice(1, -1), [34, 24.7]], 13.2);
    k.band('trim', chap, 12.6, 13.5, .5, { lid: false, open: true });
    const LC = [58, AX], lady = circle(7.2, 16, LC[0], LC[1], Math.PI / 16);
    k.walls('stone', lady, 0, 23, (i, L) => (i % 2 ? [] : [{ u: L / 2, w: 1.8, y0: 11, y1: 19, arch: true, depth: .5 }]));
    k.band('trim', lady, 21.8, 23, .7, { lid: true }); k.band('trim', lady, 0, 1.4, .25, { lid: true });
    k.lathe('zinc', LC[0], LC[1], [[7, 23], [6.6, 25.4], [5.4, 27.4], [3.6, 29], [1.5, 30]], near ? 20 : 10);
    k.lathe('trim', LC[0], LC[1], [[1.5, 30], [1.5, 31.6], [1.8, 31.8], [.9, 32.6], [0, 33.6]], near ? 10 : 6);
    k.prism('stone', circle(2.4, 10, 65, AX), 0, 13, { cap: 'zinc' });
    // Low sacristy ranges at the north-east and south-east.
    const range = (ring, h, rise, list) => { k.walls('stone', ring, 0, h, list); k.band('trim', ring, h - .6, h, .35, { lid: true }); k.loft('roof', ring, h, k_off(ring), h + rise); k.flat('zinc', k_off(ring), h + rise); };
    const k_off = (ring) => { const c = ring.reduce((a, p) => [a[0] + p[0] / ring.length, a[1] + p[1] / ring.length], [0, 0]); return ring.map((p) => [c[0] + (p[0] - c[0]) * .82, c[1] + (p[1] - c[1]) * .6]); };
    const rows = (i, L) => (L > 4 ? bays(Math.floor(L / 3.6), .4, L - .4, { w: 1.4, y0: 1.4, y1: 4.4, arch: true, depth: .35 }) : []);
    range([[52.6, 8.5], [64.4, 8.5], [63.8, 24.6], [60.5, 27.2], [50.2, 26.8], [50.2, 14]], 7.6, 3.2, rows);
    range([[34, 24.8], [50.2, 24.8], [50.2, 27], [34, 26.6]], 5, .8, rows);
    range([[27.2, -25.9], [41.4, -25.7], [41.4, -23], [34, -24.8], [27.2, -24.8]], 5.6, .8, rows);
    range([[46.9, -17.7], [49.4, -18], [53, -13.8], [55.4, -9.8], [61.2, -9.5], [61.2, -7.9], [52.7, -6.6], [51.1, -11.6]], 5.8, .9, rows);
  });
  return k.finish();
}

import { masonry, classic, outward, rect, circle } from './cathedrale-saint-pierre-de-lisieux-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'stone' }, far: { step: 'stone', trim: 'stone', void: 'glass', lead: 'slate' } }), { near } = k, q = classic(k, { roof: 'tile' });
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .9, (y1 - y0) * .6), pointed: true, depth: .45, glass: 'glass', side: 'trim', steps: near ? 6 : 4, ...o });
  const ogive = (u, w, y1, t, by, mat = 'trim') => { const h = w * .9, at = (s, f, g) => [u + s * (w / 2 + g) * (1 - f * f), y1 - h + (h + g * 1.3) * f], n = near ? 5 : 3; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = at(s, i / n, 0), b = at(s, (i + 1) / n, 0), c = at(s, (i + 1) / n, t), d = at(s, i / n, t); k.quad(mat, [...a, -by], [...b, -by], [...c, -by], [...d, -by], [0, 0, -1]); k.quad(mat, [...d, -by], [...c, -by], [...c, 0], [...d, 0], [s, .6, 0]); if (near) k.quad(mat, [...a, -by], [...b, -by], [...b, 0], [...a, 0], [-s, -.6, 0]); } };
  // The church runs west to east along X; the front looks west over the square.
  k.within({ r: -14 * DEG }, () => {
    const FL = 2.6, AX = .3, WZ = 6, EA = 20.8, RI = 27.3, AW = 12.6, AI = 9.8, AJ = 14.4, F = -54.3;
    const side = (s, z, x0, x1, y0, y1, o) => q.front(...(s < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]), y0, y1, o);
    // Two unequal west towers: the open northern lantern under a pyramid roof and the southern one with its stone spire.
    const tower = (z0, z1, south) => {
      const x0 = F, x1 = -45.4, C = [[[x0, z1], [x0, z0]], [[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]]], top = south ? 40 : 38.6;
      C.forEach(([a, c], i) => {
        const L = Math.hypot(a[0] - c[0], a[1] - c[1]), inner = south ? i === 1 : i === 3, back = i === 2, base = inner || back ? 13 : 0;
        const low = i === 0 ? [{ ...lancet(L / 2, 3.4, FL, 8.8), glass: 'stone', depth: .9, keepDepth: true }] : inner || back ? [] : [lancet(L / 2, 1.6, 5, 10)];
        const mid = inner || back ? [] : [{ u: L / 2, w: .6, y0: 13.8, y1: 15.8, glass: 'void', depth: .4 }];
        const high = south ? [23.6, 29, 34.4].flatMap((y) => [-1.35, 1.35].map((d) => ({ ...lancet(L / 2 + d, 1.5, y, y + (y > 34 ? 4 : 4.2)), glass: 'void', depth: .7 }))) : [-1.6, 1.6].map((d) => ({ ...lancet(L / 2 + d, 1.9, 24.4, 36.4), glass: 'void', depth: .8 }));
        k.wall('stone', a, c, base, 22.6, [...low, ...mid], { side: 'trim' }); k.wall('stone', a, c, 22.6, top, high, { side: 'trim' });
        q.along(a, c, () => {
          if (i === 0) { ogive(L / 2, 3.4, 8.8, .7, .4); k.block('door', [L / 2, FL + 1.8, .75], [1.5, 3.6, .3], { skip: 'sb' }); } if (!inner && !back) for (const d of [-2, 0, 2]) { ogive(L / 2 + d, 1.4, 20.6, .3, .22); if (near) for (const e of [-1, 1]) k.block('trim', [L / 2 + d + e * .85, 16.6, -.11], [.2, 5.4, .22], { skip: 's' }); }
          for (const h of high) if (near) ogive(h.u, h.w, h.y1, .28, .2); if (!south && near) for (const d of [-1.6, 1.6]) k.block('trim', [L / 2 + d, 29.4, .35], [.18, 10, .2], { skip: 'sbt' }); if (south) for (const y of [28.4, 33.8]) k.block('trim', [L / 2, y, -.14], [L, .35, .28], { skip: 's' });
          for (const [y, h, by] of [[12.8, .5, .35], [22.4, .6, .45], [top - .3, .7, .6]]) if (y > base) k.block('trim', [L / 2, y, -by / 2], [L + .3, h, by], { skip: 's' });
          for (const u of [.6, L - .6]) if (i === 0 && (u < 1) !== south) q.buttress(south ? L - .5 : .5, 1, [[12, 1], [22, .7], [top - 3, .4]]); else q.buttress(u, 1.5, base ? [[top - 3, .7]] : [[12, 1.7], [22, 1.2], [top - 3, .7]]); if (near) for (const u of [L / 2]) k.block('trim', [u, 30.4, -.2], [.4, 15, .4], { skip: 's' });
        });
      });
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      if (!south) { k.flat('stone', rect(w, d, cx, cz), top); const e = rect(w + .8, d + .8, cx, cz); k.spire('tile', e, top + .1, 45); if (near) k.spire('lead', rect(.25, .25, cx, cz), 44.6, 47); return; }
      k.flat('lead', rect(w, d, cx, cz), top); q.balustrade(rect(w + .6, d + .6, cx, cz), top, 1.2, { posts: 0, pitch: near ? .8 : 1 });
      const O = outward(circle(4.1, 8, cx, cz, Math.PI / 8)); k.walls('stone', O, top, 41, null, { keep: true }); k.spire('stone', O, 41, 62);
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) q.pinnacle(cx + x * (w / 2 - .7), cz + z * (d / 2 - .7), 1.2, top, 42.4, 46.4); for (let i = 0; i < 4; i++) k.within({ x: cx, z: cz, r: i * Math.PI / 2 }, () => q.dormer(0, top, -3.9, 1.9, 3.4, 1.6, { mat: 'trim', roof: 'trim', style: 'tri', g: 2, glass: 'void', arch: true }));
      k.block('lead', [cx, 62.9, cz], [near ? .16 : .4, 2.4, near ? .16 : .4], { skip: 'b' }); if (near) { k.block('lead', [cx, 63.3, cz], [.16, .16, 1], { skip: '' }); }
    };
    tower(-12.6, -2.6, false); tower(2.4, 12.2, true);
    // Central bay: deep round-headed portal, the great west window and a gallery between the towers.
    const c0 = [F + .5, 2.8], c1 = [F + .5, -3]; k.wall('stone', c0, c1, 0, 24.4, [{ u: 2.9, w: 4.9, y0: FL, y1: 10.2, arch: true, glass: 'stone', side: 'trim', depth: 1.3, keepDepth: true }, { ...lancet(2.9, 4.3, 12.6, 20.6), depth: .9 }], { side: 'trim' });
    q.along(c0, c1, (L) => { k.block('door', [L / 2, FL + 2, 1.15], [3.3, 4, .3], { skip: 'sb' }); k.block('glass', [L / 2, FL + 4.9, 1.2], [2.8, 1.4, .2], { skip: 's' }); ogive(L / 2, 4.3, 20.6, .6, .4); const m = near ? 10 : 6; for (let i = 0; i < m; i++) { const t0 = Math.PI * i / m, t1 = Math.PI * (i + 1) / m, P = (r, t, z) => [L / 2 + r * Math.cos(t), 7.75 + r * Math.sin(t), z], o = [Math.cos((t0 + t1) / 2), Math.sin((t0 + t1) / 2), 0]; k.quad('trim', P(2.45, t0, -.4), P(2.45, t1, -.4), P(3, t1, -.4), P(3, t0, -.4), [0, 0, -1]); k.quad('trim', P(3, t0, -.4), P(3, t1, -.4), P(3, t1, 0), P(3, t0, 0), o); k.quad('trim', P(2.45, t0, -.4), P(2.45, t1, -.4), P(2.45, t1, 0), P(2.45, t0, 0), [-o[0], -o[1], 0]); } k.block('trim', [L / 2, 11.2, -.2], [L, .5, .4], { skip: 's' }); k.block('trim', [L / 2, 22.2, -.25], [L, .5, .5], { skip: 's' }); for (const d of near ? [-1, 0, 1] : [0]) k.block('trim', [L / 2 + d, 15.2, .5], [.22, 6.4, .3], { skip: 'sbt' }); }); q.balustrade([c0, c1], 24.4, 1.4, { posts: 0, pitch: near ? .6 : 1 }); k.flat('lead', rect(6, 5.8, F + 3.5, -.1), 24.3);
    k.within({ x: F - 1.4, z: -.4, r: -Math.PI / 2 }, () => q.steps(0, 0, 27, FL, 5, near ? 9 : 3, 'step')); k.block('step', [F - .5, FL / 2, -.4], [3, FL, 27], { skip: 'eb' });
    // Nave and choir: aisles under steep tiled lean-tos, buttresses with flyers, a round-arched clerestory.
    const run = (x0, x1, n) => { const p = (x1 - x0) / n; for (const s of [-1, 1]) {
      const zo = AX + s * AW, zi = AX + s * WZ;
      side(s, zo, x0, x1, 0, AI, { n, e: 0, rows: [{ ...lancet(0, 1.8, 3, 8) }], belts: [[2.2, .3, .2], [AI - .2, .4, .3, true]] }); k.quad('tile', [x0, AI, zo + s * .3], [x1, AI, zo + s * .3], [x1, AJ, zi], [x0, AJ, zi], [0, 1.4, s]);
      side(s, zi, x0, x1, 13.6, EA, { n, e: 0, rows: [{ ...lancet(0, 1.9, 15, 19.6) }], belts: [[EA - .2, .5, .4, true]] });
      for (const [x, d] of [[x0, -1], [x1, 1]]) k.poly('stone', [[x, AI - .6, zo], [x, AI, zo], [x, AJ, zi], [x, AI - .6, zi]], [d, 0, 0]);
      for (let i = 1; i < n; i++) { const x = x0 + i * p; k.block('stone', [x, 6, zo + s * .6], [.95, 12, 1.7], { skip: 'b' }); k.spire('trim', rect(1.1, 1.8, x, zo + s * .6), 12, 14.4); q.beam('stone', [x, 12.4, zo], [x, 18.6, zi], .6, .9); k.block('stone', [x, 17, zi + s * .2], [.8, 7.4, .5], { skip: 'bt' }); }
      if (near) side(s, zi, x0, x1, EA - .9, EA - .45, { n: 0, rows: [] }); if (near) for (let x = x0 + .4; x < x1; x += 1.1) k.block('trim', [x, EA - .65, zi + s * .16], [.35, .4, .32], { skip: 't' });
    } };
    run(-45.4, -5.4, 7); run(8.8, 31, 4);
    k.within({ x: (-50 + 32) / 2, z: AX }, () => k.roof('tile', 82, 2 * WZ + 1, EA + .1, RI - EA, { hipW: 0, hipE: 0 })); k.wall('stone', [-49.6, AX + 6], [-49.6, AX - 6], EA, EA + .1, [], { top: [[12, 26.4], [6, 28.6], [0, 26.4]] });
    // Transepts: lancet fronts, tiled gable roofs and turrets with stone caps.
    const T0 = -4.6, T1 = 6.8, TX = (T0 + T1) / 2; k.within({ x: TX, z: AX, r: Math.PI / 2 }, () => k.roof('tile', 43, T1 - T0 + .8, EA + .1, 5.4, { hipW: 0, hipE: 0 }));
    for (const s of [-1, 1]) {
      const z = AX + s * 21, a = s < 0 ? [T0, z] : [T1, z], c = s < 0 ? [T1, z] : [T0, z], L = T1 - T0;
      q.front(a, c, 0, EA, { add: [...(s > 0 ? [{ ...lancet(L / 2, 2.6, 0, 5.8), glass: 'door', depth: .8 }] : []), { ...lancet(L / 2 - 1.9, 1.7, 9, 18.4) }, { ...lancet(L / 2 + 1.9, 1.7, 9, 18.4) }], belts: [[7.8, .4, .25, true], [EA - .2, .4, .3]], more: () => { for (const d of [-1.9, 1.9]) ogive(L / 2 + d, 1.7, 18.4, .35, .22); if (s > 0) ogive(L / 2, 2.6, 5.8, .6, .35); for (const u of [.5, L - .5]) { q.buttress(u, 1.55, [[9, 1.6], [19, 1.1]]); q.pinnacle(u, .3, 1.8, 19, 25.6, 32.4); } } });
      k.wall('stone', a, c, EA, EA + .1, [], { top: [[L, EA + .1], [L / 2, EA + 6.1], [0, EA + .1]] }); q.along(a, c, () => { for (const w of [-1, 1]) q.beam('trim', [L / 2 + w * L / 2, EA + .3, .1], [L / 2, EA + 6.2, .1], .6, .4); k.block('glass', [L / 2, EA + 2.4, -.05], [1.2, 1.8, .3], { skip: 's' }); });
      for (const [x, d] of [[T0, -1], [T1, 1]]) { const z0 = Math.min(z, AX + s * WZ), z1 = Math.max(z, AX + s * WZ); q.front(...(d < 0 ? [[x, z1], [x, z0]] : [[x, z0], [x, z1]]), d > 0 ? 9 : 0, EA, { n: 3, e: .4, rows: [{ ...lancet(0, 1.6, 14.6, 19.4) }], belts: [[EA - .2, .5, .4, true]] }); }
      // Eastern aisle of the transept.
      const ze = AX + s * 12.6, P = s < 0 ? [[T1, z], [12.6, z]] : [[12.6, z], [T1, z]]; k.wall('stone', ...P, 0, 10.4, [lancet(2.9, 1.6, 3, 8)], { side: 'trim', top: s < 0 ? [[5.8, 10.4], [0, 14.6]] : [[5.8, 14.6], [0, 10.4]] }); const [za, zb] = [Math.min(z, ze), Math.max(z, ze)]; k.wall('stone', [12.6, za], [12.6, zb], 0, 10.4, [lancet((zb - za) / 2, 1.7, 3, 8)], { side: 'trim' }); k.quad('tile', [12.9, 10.4, za], [12.9, 10.4, zb], [T1, 14.6, zb], [T1, 14.6, za], [1, 1.4, 0]);
    }
    // Square lantern tower over the crossing with a steep pyramid roof.
    const Q = rect(12, 12.4, 1.1, .4); k.walls('stone', Q, 20, 31, (i, L) => [-3, 0, 3].map((d) => ({ ...lancet(L / 2 + d, 1.7, 25.2, 30), glass: d ? 'void' : 'glass' })), { side: 'trim', keep: true }); Q.forEach((a, i) => q.along(a, Q[(i + 1) % 4], (L) => { for (const d of [-3, 0, 3]) ogive(L / 2 + d, 1.7, 30, .35, .22); k.block('trim', [L / 2, 30.8, -.25], [L + .6, .5, .5], { skip: 's' }); if (near) for (const u of [.4, L - .4]) k.block('trim', [u, 26, -.2], [.8, 9, .4], { skip: 's' }); })); k.spire('slate', rect(13, 13.4, 1.1, .4), 31.05, 38.6); if (near) k.spire('lead', rect(.25, .25, 1.1, .4), 38, 41.4);
    // Round apse with ambulatory and flyers, two round chapels and the long lady chapel.
    const at = (r, t) => [31 + r * Math.cos(t * DEG), AX + r * Math.sin(t * DEG)], m = near ? 10 : 6, A = Array.from({ length: m + 1 }, (_, i) => -90 + 180 * i / m);
    for (let i = 0; i < m; i++) { const a = at(WZ, A[i]), c = at(WZ, A[i + 1]), l = Math.hypot(a[0] - c[0], a[1] - c[1]), h = (A[i] + A[i + 1]) / 2, win = near ? i % 2 === 0 : true; k.wall('stone', a, c, 13.4, EA, win ? [lancet(l / 2, 1.25, 15, 19.6)] : [], { side: 'trim' }); q.along(a, c, () => k.block('trim', [l / 2, EA - .2, -.2], [l + .15, .5, .4], { skip: 'sew' })); const u = at(WZ + .5, A[i]), v = at(WZ + .5, A[i + 1]); k.poly('tile', [[u[0], EA + .1, u[1]], [v[0], EA + .1, v[1]], [31, RI, AX]], [Math.cos(h * DEG), .9, Math.sin(h * DEG)]);
      const o0 = at(AW, A[i]), o1 = at(AW, A[i + 1]), L = Math.hypot(o0[0] - o1[0], o0[1] - o1[1]); if (Math.abs(h) > 26 || !near) { k.wall('stone', o0, o1, 0, AI, [lancet(L / 2, 1.5, 3, 8)], { side: 'trim' }); q.along(o0, o1, () => { ogive(L / 2, 1.5, 8, .3, .2); k.block('trim', [L / 2, AI - .2, -.15], [L + .1, .4, .3], { skip: 'sew' }); }); } else k.wall('stone', o0, o1, 0, AI); const r0 = at(AW + .3, A[i]), r1 = at(AW + .3, A[i + 1]), s0 = at(WZ, A[i]), s1 = at(WZ, A[i + 1]); k.quad('tile', [r0[0], AI, r0[1]], [r1[0], AI, r1[1]], [s1[0], AJ, s1[1]], [s0[0], AJ, s0[1]], [Math.cos(h * DEG), 1.4, Math.sin(h * DEG)]); }
    for (const t of [-72, -36, 0, 36, 72]) { const [x, z] = at(9.6, t), b = at(WZ + .1, t), a = at(9, t); k.block('stone', [x, 13.4, z], [1.7, 5, .9], { r: t * DEG, skip: 'b' }); k.spire('trim', outward(circle(1, 4, x, z, t * DEG + Math.PI / 4)), 15.9, 17.8); q.beam('stone', [a[0], 15.4, a[1]], [b[0], 19.2, b[1]], .6, .9); }
    for (const s of [-1, 1]) { const O = outward(circle(4, near ? 12 : 8, 34, AX + s * 11)); k.walls('stone', O, 0, 8.6, (i, L) => ((near ? i % 2 : 1) ? [lancet(L / 2, 1.1, 3, 7)] : []), { side: 'trim', keep: true }); k.band('trim', O, 8.3, 8.7, .25, { under: true, lid: true }); k.spire('tile', outward(circle(4.2, near ? 12 : 8, 34, AX + s * 11)), 8.7, 13.2); }
    const LZ = -2.3, H = 4.2, G = [[38, LZ - H], [53.4, LZ - H], [57.4, LZ - 1.7], [57.4, LZ + 1.7], [53.4, LZ + H], [38, LZ + H]]; for (let i = 0; i < 5; i++) { const a = G[i], c = G[i + 1], L = Math.hypot(a[0] - c[0], a[1] - c[1]), W = L > 10 ? [.18, .5, .82].map((f) => f * L) : [L / 2]; k.wall('stone', a, c, 0, 10.4, W.map((u) => lancet(u, 2, 2.6, 9)), { side: 'trim' }); q.along(a, c, () => { for (const u of W) { ogive(u, 2, 9, .3, .2); if (near) k.block('trim', [u, 5.4, .2], [.16, 5.2, .16], { skip: 'sbt' }); } k.block('trim', [L / 2, 10.2, -.18], [L + .2, .4, .36], { skip: 's' }); for (const u of L > 10 ? [.34 * L, .66 * L, L] : [L]) { k.block('stone', [u, 5.4, -.6], [.9, 10.8, 1.2], { skip: 'b' }); k.spire('trim', rect(1, 1.2, u, -.6), 10.8, 12.8); } }); q.balustrade([a, c], 10.4, .8, { posts: 0, pitch: near ? .7 : 1 }); }
    k.flat('lead', outward(G), 10.4); const R = [40, LZ], V = [53.4, LZ], e = (p) => [p[0], 10.6, LZ + (p[1] - LZ) * .92]; k.quad('tile', e(G[0]), e(G[1]), [V[0], 15.2, V[1]], [R[0] - 2, 15.2, R[1]], [0, 1, -1]); k.quad('tile', e(G[5]), e(G[4]), [V[0], 15.2, V[1]], [R[0] - 2, 15.2, R[1]], [0, 1, 1]); for (const [i, h] of [[1, [1, 1, -1]], [2, [1, 1, 0]], [3, [1, 1, 1]]]) { const a = e(G[i]), b = e(G[i + 1]); a[0] -= i > 1 ? .4 : 0; b[0] -= i < 3 ? .4 : 0; k.poly('tile', [a, b, [V[0], 15.2, V[1]]], h); }
  });
  return k.finish();
}

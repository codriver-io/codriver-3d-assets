import { masonry, classic, outward, rect } from './cathedrale-de-nantes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'trim' }, far: { step: 'stone', trim: 'stone', void: 'glass', carved: 'stone', lead: 'slate' } }), { near } = k, q = classic(k);
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .95, (y1 - y0) * .6), pointed: true, depth: .5, glass: 'glass', side: 'trim', steps: near ? 6 : 4, ...o });
  /** Pointed moulding standing proud of a face, in a face frame. */
  const ogive = (u, w, y1, t, by, mat = 'trim') => { const h = w * .95, at = (s, f, g) => [u + s * (w / 2 + g) * (1 - f * f), y1 - h + (h + g * 1.3) * f]; const n = near ? 5 : 3; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = at(s, i / n, 0), b = at(s, (i + 1) / n, 0), c = at(s, (i + 1) / n, t), d = at(s, i / n, t); k.quad(mat, [...a, -by], [...b, -by], [...c, -by], [...d, -by], [0, 0, -1]); k.quad(mat, [...d, -by], [...c, -by], [...c, 0], [...d, 0], [s, .6, 0]); if (near) k.quad(mat, [...a, -by], [...b, -by], [...b, 0], [...a, 0], [-s, -.6, 0]); } };
  /** Openwork gable: a pale triangle with a raised rim and a finial. */
  const gable = (u, w, y0, y1, z) => { const X = w / 2; k.poly('carved', [[u - X, y0, z], [u + X, y0, z], [u, y1, z]], [0, 0, -1]); k.poly('carved', [[u - X, y0, z + .5], [u + X, y0, z + .5], [u, y1, z + .5]], [0, 0, 1]); for (const s of [-1, 1]) { q.beam('trim', [u + s * X, y0 + .3, z - .05], [u, y1 + .3, z - .05], .7, .55); } if (near) { k.block('trim', [u, y1 + .7, z], [.3, 1.6, .3], { skip: 'b' }); k.block('trim', [u, y1 + 1, z], [1, .3, .3], { skip: '' }); } };
  // X runs from the west front to the apse; -Z is the north side.
  k.within({ r: -13.5 * DEG }, () => {
    const F = -50.6, FL = 1, BASE = 20, MID = 31.4, SH = 41.8, TOP = 53.4;
    // West front. In its own frame u grows from south to north; noses are the four great piers.
    const A = [F, 20.8], C = [F, -20.8], U = (z) => 20.8 - z;
    const PIERS = [[17.6, 4.4], [7.7, 3.4], [-6.8, 3.4], [-17, 4.4]];
    k.wall('stone', A, C, BASE, SH, [lancet(U(12.4), 2, 24.4, 30), { ...lancet(U(.3), 8.4, 26.4, 38.8), mull: near ? 5 : 0, bar: .1, depth: 1 }, lancet(U(-11.6), 2, 24.4, 30)]);
    k.wall('stone', A, [F, 15], 0, BASE); k.wall('stone', [F, -14.4], C, 0, BASE);
    q.along(A, C, (L) => {
      // Three splayed portals, each a nest of receding pointed arches with red doors.
      const portal = (z, w, top, W, n) => { const u = U(z); for (let i = 0; i < n; i++) { const d = i * .75 - 2.6, wi = w - i * (w * .5 / n), ti = top - i * (top * .2 / n), last = i === n - 1; k.wall(i ? 'carved' : 'stone', [u - (i ? wi / 2 + w * .5 / n + .1 : W / 2), d], [u + (i ? wi / 2 + w * .5 / n + .1 : W / 2), d], FL, i ? ti + top * .2 / n + .1 : BASE, [{ ...lancet((i ? wi + w / n + .2 : W) / 2, wi, FL, ti), glass: last ? 'carved' : null, depth: .75, keepDepth: true, side: 'carved' }]); }
        const D = n * .75 - 2.6, dw = w * .5 * .82; for (const s of [-1, 1]) k.block('door', [u + s * dw * .27, FL + top * .21, D - .1], [dw * .42, top * .42, .3], { skip: 'sb' }); k.block('trim', [u, FL + top * .23, D - .3], [.4, top * .46, .5], { skip: 'sb' }); if (near) q.rose(u, FL + top * .58, w * .14, { petals: 10, by: .2 - D, glass: 'carved' });
        ogive(u, w, top, .7, 3); gable(u, w * .74, top * .8, top * 1.46, -3.4); if (near) q.rose(u, top * 1.03, w * .11, { petals: 6, by: 3.5, glass: 'void' }); };
      portal(.45, 9.8, 16.6, 11.4, near ? 5 : 2); portal(12.6, 5.6, 11.4, 6.6, near ? 4 : 2); portal(-11.9, 5.6, 11.4, 6.8, near ? 4 : 2);
      k.flat('trim', [[0, -2.6], [L, -2.6], [L, 0], [0, 0]], BASE); q.balustrade([[.4, -2.7], [L - .4, -2.7]], BASE, 1.2, { open: true, posts: 0, pitch: .7 });
      for (const [z, w] of PIERS) {
        const u = U(z); q.buttress(u, w, [[BASE, 4], [30.5, 2.5], [SH, 1.8]], 0); if (near) { for (const [y, by] of [[1.6, 4.25], [6, 4.2], [11, 4.2], [15.6, 4.2]]) k.block('trim', [u, y, -by / 2], [w + .4, .45, by], { skip: 's' }); for (const s of [-1, 1]) for (const [y0, y1] of [[6.6, 10.4], [11.6, 15]]) k.block('carved', [u + s * w * .24, (y0 + y1) / 2, -4.12], [w * .34, y1 - y0, .24], { skip: 's' }); }
        const e = Math.abs(z) > 10 ? 1.6 : 1.4; k.block('stone', [u, (SH + 57) / 2, -.2], [2 * e, 57 - SH, 2.6], { skip: 'b' }); k.spire('trim', rect(2 * e - .2, 2.4, u, -.2), 57, 62.6); if (near) for (const s of [-1, 1]) q.pinnacle(u + s * e * .8, -1.6, .6, 54.4, 57, 59.6);
      }
      ogive(U(.3), 8.4, 38.8, 1.5, .5); ogive(U(12.4), 2, 30, .4, .3); ogive(U(-11.6), 2, 30, .4, .3); if (near) { k.block('trim', [U(.3), 25.6, -.5], [9.6, 1.4, 1], { skip: 's' }); q.clock(U(14.2), 33.4, 1.05, .22, { face: 'trim', rim: 'void' });
        // Rim and hands in a material of their own: from further away the pale dial covered them.
        k.block('hand', [U(14.2), 33.75, -.46], [.15, .8, .06], { skip: 's' }); k.block('hand', [U(14.2) + .28, 33.4, -.46], [.6, .15, .06], { skip: 's' });
        for (let i = 0; i < 16; i++) { const P = (r, j) => [U(14.2) + r * Math.cos(j * Math.PI / 8), 33.4 + r * Math.sin(j * Math.PI / 8), -.4]; k.quad('hand', P(1, i), P(1, i + 1), P(1.26, i + 1), P(1.26, i), [0, 0, -1]); }
        }
      for (const [y, h, by] of [[MID, .5, .4], [SH - .6, .9, .6]]) k.block('trim', [L / 2, y, -by / 2], [L, h, by], { skip: 'sew' });
      q.balustrade([[.4, -.5], [L - .4, -.5]], SH, 1.1, { open: true, posts: 0, pitch: .7 }); gable(U(.3), 9.4, SH + .3, 51, -.3); if (near) { q.rose(U(.3), SH + 3.3, 1.5, { petals: 6, by: .55, glass: 'void' }); for (const d of [-2.7, 2.7]) q.rose(U(.3) + d, SH + 1.9, .6, { petals: 4, by: .55, glass: 'void' }); q.rose(U(.3), SH + 6.1, .5, { petals: 4, by: .55, glass: 'void' }); }
      q.steps(L / 2, -4, 40, FL, 3.6, near ? 6 : 3, 'step'); k.block('step', [L / 2, FL / 2, -2], [41.6, FL, 4], { skip: 'sb' });
    });
    // Two square towers, blind arcades below and tall louvred openings in the belfry stage.
    for (const [z0, z1] of [[-20.8, -6], [6, 20.8]]) {
      const B = -37.4, n = z0 < 0, S = (a, c, o) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); q.front(a, c, 0, SH, { add: o === 'in' ? [] : [lancet(l / 2, 2, 24.4, 30)], pil: o === 'in' ? undefined : { w: 1.5, by: 1, y0: 0, y1: SH - .3, at: [.8, l * .32, l * .68, l - .8], far: true, plain: true }, belts: [[BASE, .5, .35, true], [MID, .5, .35], [SH - .3, .7, .5, true]] }); };
      const b = (a, c) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); q.front(a, c, SH, TOP, { add: [{ ...lancet(l / 2, 3, SH + 1, 49.6), glass: 'void', depth: .7, mull: 1, bar: .15 }], belts: [[TOP - .3, .6, .4, true]], more: () => { ogive(l / 2, 3, 49.6, .6, .35); if (near) for (let y = SH + 1.6; y < 47.4; y += .8) k.block('trim', [l / 2, y, .25], [2.9, .14, .2], { skip: 's' }); } }); };
      if (n) { S([F, z0], [B, z0]); S([B, z1], [F, z1], 'in'); } else { S([B, z1], [F, z1]); S([F, z0], [B, z0], 'in'); } S([B, z0], [B, z1], 'in');
      b([F, z0], [B, z0]); b([B, z1], [F, z1]); b([F, z1], [F, z0]); b([B, z0], [B, z1]); const R = rect(B - F, z1 - z0, (F + B) / 2, (z0 + z1) / 2); k.flat('lead', R, TOP - .02); q.balustrade(R, TOP, 1.1, { posts: 0, pitch: .7 });
      for (const z of [z0 + 1, z1 - 1]) { k.block('stone', [B - .4, (SH + 57) / 2, z], [2.2, 57 - SH, 2.2], { skip: 'b' }); k.spire('trim', rect(2, 2, B - .4, z), 57, 61.8); }
    }
    k.wall('stone', [-37.4, -7], [-37.4, 7], 38, 40);
    // Tall nave and choir: aisles and chapels, clerestory, flying buttresses, parapets and slate roofs.
    const ZN = -7.2, ZS = 7.8, AX = .3, EA = 38;
    const walls = (x0, x1, z, y0, y1, o) => q.front(...(z < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]), y0, y1, o);
    const range = (x0, x1, n, za, ya) => { const p = (x1 - x0) / n; for (const s of [-1, 1]) { const z = s < 0 ? -za : za + .2, zi = s < 0 ? ZN : ZS;
      walls(x0, x1, z, 0, ya, { n, e: 0, rows: [{ ...lancet(0, 3.6, 5.4, 16.4), mull: 2, bar: .1 }], belts: [[3.6, .4, .3], [ya - .3, .6, .4, true]] }); k.flat('lead', outward([[x0, z], [x1, z], [x1, zi], [x0, zi]]), ya); q.balustrade([[x0, z], [x1, z]], ya, 1.1, { open: true, posts: 0, pitch: .8 });
      walls(x0, x1, zi, ya, EA, { n, e: 0, rows: [{ ...lancet(0, 3.6, ya + 3, 34.8), mull: 2, bar: .1 }], belts: [[EA - .3, .6, .45, true]] }); q.balustrade([[x0, zi + s * .1], [x1, zi + s * .1]], EA, 1.1, { open: true, posts: 0, pitch: .8 });
      for (let i = 1; i < n; i++) { const x = x0 + i * p; k.block('stone', [x, 12.6, z + s * .9], [1.5, 25.2, 2.2], { skip: 'b' }); q.pinnacle(x, z + s * .7, 1.1, 25.2, 28, 31.4); const zz = z - s * 6.8; k.block('stone', [x, (ya + 28) / 2, zz], [1.2, 28 - ya, 1.8], { skip: 'b' }); q.pinnacle(x, zz, .9, 28, 29.6, 32.4);
        q.beam('stone', [x, 27, zz - s * .8], [x, 33.4, zi], .8, 1.3); q.beam('stone', [x, 24.6, z + s * .1], [x, 27.4, zz + s * .8], .8, 1.1); k.block('stone', [x, 29, zi + s * .35], [1, 18, .8], { skip: 'bt' }); if (near) q.pinnacle(x, zi + s * .5, .7, EA, 39.6, 41.6); }
    } };
    range(-37.4, -4, 5, 21, 19); range(12, 34, 3, 21.4, 20.4);
    k.within({ x: -1.7, z: AX }, () => k.roof('slate', 71.4, 15.4, EA + .3, 9)); for (let i = 0; i < 5; i++) { const p = (t) => [34 + 7.7 * Math.cos(t * DEG), EA + .3, AX + 7.7 * Math.sin(t * DEG)], m = (36 * i - 72) * DEG; k.poly('slate', [p(36 * i - 90), p(36 * i - 54), [34, 47.3, AX]], [Math.cos(m), .8, Math.sin(m)]); }
    k.poly('stone', [[-37.35, EA, ZN], [-37.35, EA, ZS], [-37.35, 47.2, AX]], [-1, 0, 0]); if (near) k.spire('lead', rect(.5, .5, 34, AX), 47, 52);
    // Transept with great pointed windows and gables between corner piers.
    for (const s of [-1, 1]) {
      const z = s * 21.4 + (s < 0 ? 0 : .4), a = s < 0 ? [-4, z] : [12, z], c = s < 0 ? [12, z] : [-4, z];
      q.front(a, c, 0, EA, { add: [{ ...lancet(8, 7, 13.6, 33), mull: 4, bar: .12, depth: .9 }, { u: 8, w: 3, y0: 0, y1: 6, arch: 2.4, pointed: true, depth: .8, glass: 'door' }], belts: [[11.4, .5, .4], [EA - .3, .6, .5, true]], more: () => { ogive(8, 7, 33, .8, .5); for (const u of [.9, 15.1]) { q.buttress(u, 2.2, [[12, 2.6], [26, 2], [EA, 1.3]]); q.pinnacle(u, -.4, 1.5, EA, 40.8, 45.6); } } });
      k.wall('stone', a, c, EA, EA + .3, [], { top: [[16, EA + .3], [8, 48.2], [0, EA + .3]] }); q.along(a, c, () => { q.rose(8, 41.6, 1, { petals: 6, by: .1 }); for (const w of [-1, 1]) q.beam('trim', [8 + w * 8, EA + .5, .1], [8, 48.8, .1], .8, .6); if (near) k.spire('trim', rect(.6, .6, 8, .1), 48.6, 51.4); });
      for (const [x, d] of [[-4, -1], [12, 1]]) { const zi = s < 0 ? ZN : ZS, zo = z, ya = d < 0 ? 19 : 20.4, P = (s * d > 0) ? [[x, zi], [x, zo]] : [[x, zo], [x, zi]], l = Math.abs(zo - zi); k.wall('stone', ...P, ya, EA, [lancet(l * .5, 3, 24, 34.4)], { side: 'trim' }); q.balustrade([[x, zi], [x, zo]], EA, 1.1, { open: true, posts: 0, pitch: .8 }); }
    }
    k.within({ x: 4, z: .2, r: Math.PI / 2 }, () => k.roof('slate', 43.4, 16.4, EA + .3, 9.6));
    // Apse, ambulatory and five radiating chapels under pointed slate roofs.
    const cx = 34, at = (r, t) => [cx + r * Math.cos(t * DEG), AX + r * Math.sin(t * DEG)], H = [-90, -54, -18, 18, 54, 90];
    for (let i = 0; i < 5; i++) { const a = at(7.5, H[i]), c = at(7.5, H[i + 1]), l = Math.hypot(a[0] - c[0], a[1] - c[1]); k.wall('stone', a, c, 20, EA, [{ ...lancet(l / 2, 2.7, 23.6, 34.8), mull: 1, bar: .1 }], { side: 'trim' }); q.along(a, c, () => k.block('trim', [l / 2, EA - .3, -.22], [l + .3, .6, .45], { skip: 's' })); q.balustrade([a, c], EA, 1.1, { open: true, posts: 0, pitch: .8 }); }
    for (let i = 0; i < 5; i++) {
      const m = (H[i] + H[i + 1]) / 2, P = [at(20.4, H[i] + 2.4), at(22, m - 9), at(22, m + 9), at(20.4, H[i + 1] - 2.4)];
      for (let j = 0; j < 3; j++) { const a = P[j], c = P[j + 1], l = Math.hypot(a[0] - c[0], a[1] - c[1]); k.wall('stone', a, c, 0, 20.4, [{ ...lancet(l / 2, 3, 5, 16.6), mull: 1, bar: .12 }], { side: 'trim' }); q.along(a, c, () => { k.block('trim', [l / 2, 20.1, -.2], [l + .3, .6, .4], { skip: 's' }); if (near) k.block('trim', [l / 2, 3.6, -.15], [l, .4, .3], { skip: 's' }); }); q.balustrade([a, c], 20.4, 1.1, { open: true, posts: 0, pitch: .8 }); }
      const I = [at(8, H[i]), ...P, at(8, H[i + 1])]; k.flat('lead', outward(I), 20.4); const T = at(14.6, m), Q = Array.from({ length: near ? 8 : 6 }, (_, j, a) => [T[0] + 4.6 * Math.cos(2 * Math.PI * j / (near ? 8 : 6)), T[1] + 4.6 * Math.sin(2 * Math.PI * j / (near ? 8 : 6))]); k.spire('slate', Q, 20.5, 28); if (near) k.within({ x: at(18.6, m)[0], z: at(18.6, m)[1], r: (m + 90) * DEG }, () => q.dormer(0, 20.6, 0, 1.6, 2.4, 1.6, { style: 'tri', g: 1.4, glass: 'void', arch: true }));
    }
    for (const t of H) { const [x, z] = at(21.2, t), [X, Z] = at(13.4, t), r = t * DEG; k.block('stone', [x, 13.4, z], [3, 26.8, 1.4], { r, skip: 'b' }); for (const d of near ? [20.4, 22] : [21.2]) q.pinnacle(...at(d, t), near ? 1 : 1.4, 26.8, 29.4, 33); if (Math.abs(t) < 90) { k.block('stone', [X, 24.4, Z], [2, 8, 1.2], { r, skip: 'b' }); q.pinnacle(X, Z, 1, 28.4, 30, 33); const a = at(12.6, t), c = at(7.7, t), e = at(19.8, t), f = at(14.2, t); q.beam('stone', [a[0], 28, a[1]], [c[0], 34, c[1]], .8, 1.2); q.beam('stone', [e[0], 25, e[1]], [f[0], 27.6, f[1]], .8, 1.1); } if (near) q.pinnacle(...at(7.9, t), .7, EA, 39.6, 42); }
  });
  return k.finish();
}

import { masonry, classic, outward, rect, circle } from './basilique-saint-nicolas-de-nantes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { step: 'granite' }, far: { step: 'granite', trim: 'stone', void: 'glass', lead: 'slate' } }), { near } = k, q = classic(k);
  const lancet = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .9, (y1 - y0) * .6), pointed: true, depth: .45, glass: 'glass', side: 'trim', steps: near ? 6 : 4, ...o });
  const ogive = (u, w, y1, t, by, mat = 'trim') => { const h = w * .9, at = (s, f, g) => [u + s * (w / 2 + g) * (1 - f * f), y1 - h + (h + g * 1.3) * f], n = near ? 5 : 3; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = at(s, i / n, 0), b = at(s, (i + 1) / n, 0), c = at(s, (i + 1) / n, t), d = at(s, i / n, t); k.quad(mat, [...a, -by], [...b, -by], [...c, -by], [...d, -by], [0, 0, -1]); k.quad(mat, [...d, -by], [...c, -by], [...c, 0], [...d, 0], [s, .6, 0]); if (near) k.quad(mat, [...a, -by], [...b, -by], [...b, 0], [...a, 0], [-s, -.6, 0]); } };
  // The church runs north to south; its tower stands over the south door.
  k.within({ r: -1.5 * DEG }, () => {
    const AX = .3, WZ = 6.3, EA = 25.6, RI = 34.6, AI = 12.4, X0 = -14.2, X1 = 14.8, V = -17;
    const side = (s, x, z0, z1, y0, y1, o) => q.front(...(s < 0 ? [[x, z1], [x, z0]] : [[x, z0], [x, z1]]), y0, y1, o);
    // Tower: portal stage, tall arched recess, twin belfry openings, then octagon and stone spire.
    k.within({ x: .6, z: 34.8 }, () => {
      const H = 5.2, C = [[[H, H], [-H, H]], [[-H, H], [-H, -H]], [[-H, -H], [H, -H]], [[H, -H], [H, H]]];
      C.forEach(([a, c], i) => {
        const L = 2 * H, face = i === 0;
        k.wall('granite', a, c, i === 2 ? AI : 0, 19, face ? [{ ...lancet(L / 2, 5, 1, 16), glass: null, depth: 1.6 }] : i === 2 ? [] : [lancet(L / 2, 1.6, 6, 14)], { side: 'trim' }); k.wall('granite', a, c, 19, 35.6, i === 2 ? [] : [{ ...lancet(L / 2, 6.2, 20.6, 34.6), glass: 'stone', depth: .8, keepDepth: true }], { side: 'trim' }); k.wall('stone', a, c, 35.6, 44, [...[-1.55, 1.55].map((d) => ({ ...lancet(L / 2 + d, 1.5, 36.6, 42.2), glass: 'void' }))], { side: 'trim' });
        q.along(a, c, () => {
          if (face) { k.wall('stone', [L / 2 - 2.7, 1.6], [L / 2 + 2.7, 1.6], 1, 16.2, [{ u: 2.7, w: 3.6, y0: 1, y1: 8, depth: .4, glass: 'door', keepDepth: true }]); k.block('trim', [L / 2, 4.6, 1.75], [.4, 7.2, .5], { skip: 'sb' }); k.block('trim', [L / 2, 8.4, 1.4], [5, .6, .5], { skip: 's' }); ogive(L / 2, 5, 16, .8, .35); }
          if (i !== 2) { ogive(L / 2, 6.2, 34.6, .6, .3); for (const d of near ? [-2.15, -1.05, 1.05, 2.15] : [-1.6, 1.6]) k.block('glass', [L / 2 + d, 24.9, .72], [near ? .7 : 1.5, 6.4, .16], { skip: 's' }); if (near) for (const d of [-1.6, 1.6]) { ogive(L / 2 + d, 2.5, 29.6, .2, .1 - .7); k.block('trim', [L / 2 + d, 22.1, .68], [2.7, .3, .24], { skip: 's' }); } q.along([L / 2 - 3, .78], [L / 2 + 3, .78], () => q.rose(3, 31.4, .9, { petals: 6, by: .15 })); }
          for (const [y, h, by] of [[19, .6, .4], [35.6, .5, .35], [43.6, .9, .7]]) k.block('trim', [L / 2, y, -by / 2], [L + .4, h, by], { skip: 's' });
          for (const u of [i === 3 ? .1 : .55, i === 1 ? L - .1 : L - .55]) { q.buttress(u, 1.7, [[19, 1.6], [35.4, 1.1]], 0, 'granite'); k.block('stone', [u, 39.4, -.3], [1.7, 6.4, .6], { skip: 'sb' }); }
          if (near) for (const u of [.4, L / 2, L - .4]) k.block('trim', [u, 39.2, -.2], [.4, 6.4, .4], { skip: 's' });
        });
      });
      const T = rect(2 * H + .8, 2 * H + .8); k.flat('lead', T, 44); q.balustrade(rect(2 * H + 1, 2 * H + 1), 44, 1.1, { posts: 0, pitch: .7 });
      const O = outward(circle(4.3, 8, 0, 0, Math.PI / 8)); k.walls('stone', O, 44, 58.8, (i, L) => [{ ...lancet(L / 2, 1.5, 46.4, 55.4), glass: 'void', depth: .5 }], { side: 'trim', keep: true }); k.band('trim', O, 57.9, 58.8, .5, { under: true, lid: true });
      O.forEach((a, i) => q.along(a, O[(i + 1) % 8], (L) => { ogive(L / 2, 1.5, 55.4, .3, .25); if (near) { k.poly('trim', [[L / 2 - 1.2, 57.6, -.35], [L / 2 + 1.2, 57.6, -.35], [L / 2, 61.6, -.05]], [0, .1, -1]); } }));
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x * 4.25, Z = z * 4.25; if (near) { for (const [a, b] of [[-.8, -.8], [.8, -.8], [.8, .8], [-.8, .8]]) k.block('trim', [X + a, 48.4, Z + b], [.4, 8.8, .4], { skip: 'bt' }); k.block('trim', [X, 53, Z], [2.2, .5, 2.2], { skip: '' }); k.block('trim', [X, 48, Z], [.9, 8, .9], { skip: 'bt' }); } else k.block('stone', [X, 48.6, Z], [1.9, 9.2, 1.9], { skip: 'bt' }); k.spire('trim', outward(circle(1.35, near ? 8 : 4, X, Z, Math.PI / (near ? 8 : 4))), 53.2, 59.4); }
      const Q = outward(circle(4.05, 8, 0, 0, Math.PI / 8)); k.spire('spire', Q, 58.8, 85); if (near) { for (let i = 0; i < 4; i++) k.within({ r: i * Math.PI / 2 }, () => q.dormer(0, 60, -3.55, 1.2, 2.2, .4, { mat: 'trim', roof: 'trim', style: 'tri', g: 1.6, glass: 'void', arch: true })); k.block('lead', [0, 85.6, 0], [.16, 2.6, .16], { skip: 'b' }); k.block('lead', [0, 86.2, 0], [1.1, .16, .16], { skip: '' }); }
    });
    // Aisle fronts beside the tower, corner turrets and the steps down to the square.
    for (const [x0, x1] of [[X0, -4.6], [5.8, X1]]) { const L = x1 - x0, uo = x1 > 0 ? 3.9 : L - 3.9, ul = x1 > 0 ? 7.3 : L - 7.3; q.front([x1, 35.8], [x0, 35.8], 0, 14.6, { mat: 'stone', add: [{ ...lancet(uo, 2.4, 1, 6.6), glass: 'door' }, lancet(ul, 1.5, 3, 8)], belts: [[8.8, .3, .2], [14.4, .5, .4, true]], more: () => { ogive(uo, 2.4, 6.6, .5, .3); if (near) { ogive(ul, 1.5, 8, .25, .2); k.block('trim', [(uo + ul) / 2, 7, -.4], [.8, 12, .8], { skip: 'sb' }); for (let i = -2; i <= 2; i++) { ogive(uo + i * .85, .6, 12.6, .16, .2); k.block('trim', [uo + (i + .5) * .85, 10.9, -.1], [.14, 2.4, .2], { skip: 's' }); } } } }); q.balustrade([[x1, 35.8], [x0, 35.8]], 14.6, 1.1, { open: true, posts: 0, pitch: .7 }); k.flat('lead', outward([[x0, 30.8], [x1, 30.8], [x1, 35.8], [x0, 35.8]]), 14.4); }
    for (const x of [X0 + .5, X1 - .5]) { const R = outward(circle(1.9, 8, x, 34.6, Math.PI / 8)); k.walls('stone', R, 0, 16.6, null, { keep: true }); k.band('trim', R, 15.9, 16.6, .3, { lid: true }); k.spire('trim', outward(circle(1.8, 8, x, 34.6, Math.PI / 8)), 16.6, 22.8); for (const z of near ? [31] : []) q.pinnacle(x + Math.sign(x) * .9, z, .8, 14.6, 16.6, 19); }
    for (const [x, d] of [[X0, -1], [X1, 1]]) k.wall('stone', ...(d < 0 ? [[x, 35.8], [x, 30.8]] : [[x, 30.8], [x, 35.8]]), 0, 14.6);
    k.within({ x: .6, z: 40.2, r: Math.PI }, () => q.steps(0, 0, 25, 1, 3.6, near ? 5 : 1, 'step')); k.block('step', [.6, .5, 38], [25, 1, 4.4], { skip: 'bn' });
    // Nave and choir: aisles under lean-to slates, clerestory, flying buttresses, steep roof.
    const run = (z0, z1, n) => { const p = (z1 - z0) / n; for (const s of [-1, 1]) {
      const x = s < 0 ? X0 : X1, xi = AX + s * WZ;
      side(s, x, z0, z1, 0, AI, { n, e: 0, rows: [{ ...lancet(0, 1.9, 3.4, 9.8) }], belts: [[2.4, .3, .25], [AI - .3, .6, .4, true]] }); q.balustrade([[x, z0], [x, z1]], AI, 1, { open: true, posts: 0, pitch: .8 }); k.quad('slate', [x - s * .3, AI, z0], [x - s * .3, AI, z1], [xi, 15.4, z1], [xi, 15.4, z0], [s, 2, 0]);
      side(s, xi, z0, z1, 15, EA, { n, e: 0, rows: [{ ...lancet(0, 2, 17.6, 23.6) }], belts: [[EA - .3, .6, .4, true]] }); q.balustrade([[xi + s * .1, z0], [xi + s * .1, z1]], EA, .9, { open: true, posts: 0, pitch: .8 });
      for (const [z, d] of [[z0, -1], [z1, 1]]) k.poly('stone', [[x, AI - 1.2, z], [x, AI, z], [xi, 15.4, z], [xi, AI - 1.2, z]], [0, 0, d]);
      for (let i = 1; i < n; i++) { const z = z0 + i * p; k.block('stone', [x + s * .7, 8, z], [1.8, 16, 1], { skip: 'b' }); q.pinnacle(x + s * .6, z, .9, 16, 17.6, 21); q.beam('stone', [x + s * .1, 16.4, z], [xi, 22.4, z], .6, 1); k.block('stone', [xi + s * .3, 20, z], [.7, 10, .8], { skip: 'bt' }); if (near) q.pinnacle(xi + s * .4, z, .6, EA, 27, 28.8); }
    } };
    run(5.8, 30.8, 5); run(V, -4.5, 3);
    k.within({ x: AX, z: (V + 30) / 2, r: Math.PI / 2 }, () => k.roof('slate', 30 - V, 13.4, EA + .2, RI - EA));
    // Transept fronts: door, great rose, gable and corner turrets.
    k.within({ x: AX, z: .65 }, () => k.roof('slate', 30.2, 11, EA + .2, RI - EA));
    for (const s of [-1, 1]) {
      const x = AX + s * 15, a = s < 0 ? [x, 5.8] : [x, -4.5], c = s < 0 ? [x, -4.5] : [x, 5.8], L = 10.3;
      q.front(a, c, 0, EA, { add: [{ ...lancet(L / 2, 3, 0, 7), glass: 'door', depth: .7 }, { ...lancet(L / 2 - 2, 1.5, 10.6, 15.4) }, { ...lancet(L / 2, 1.5, 10.6, 15.4) }, { ...lancet(L / 2 + 2, 1.5, 10.6, 15.4) }], belts: [[9.2, .4, .3, true]], more: () => { ogive(L / 2, 3, 7, .6, .4); q.rose(L / 2, 20.6, 2.9, { petals: 12, by: .16 }); for (const u of [.5, L - .5]) { q.buttress(u, 1.7, [[10, 1.5], [22, 1.1]]); q.pinnacle(u, 0, 1.6, 23, 28.4, 33.4); } } });
      k.wall('stone', a, c, EA, EA + .2, [], { top: [[L, EA + .2], [L / 2, RI + .7], [0, EA + .2]] }); q.along(a, c, () => { for (const w of [-1, 1]) q.beam('trim', [L / 2 + w * L / 2, EA + .5, .1], [L / 2, RI + 1.1, .1], .7, .5); if (near) { q.rose(L / 2, 29, .8, { petals: 6, by: .1 }); k.block('trim', [L / 2, RI + 1.9, .1], [.25, 1.8, .25], { skip: 'b' }); } });
      for (const [z, d] of [[-4.5, -1], [5.8, 1]]) { const xi = AX + s * WZ, P = s * d < 0 ? [[xi, z], [x, z]] : [[x, z], [xi, z]]; q.front(...(d < 0 ? [[Math.min(x, xi), z], [Math.max(x, xi), z]] : [[Math.max(x, xi), z], [Math.min(x, xi), z]]), AI, EA, { add: [{ ...lancet(0, 1.9, 17.4, 23.4), u: Math.abs(P[1][0] - P[0][0]) / 2 }], belts: [[EA - .3, .6, .4, true]] }); }
    }
    // Slender lead-covered flèche over the crossing.
    k.block('fleche', [AX, 35.2, .65], [2, 3.4, 2], { skip: 'b' }); if (near) for (const a of [0, 1, 2, 3, 4, 5]) k.block('fleche', [AX + .8 * Math.cos(a * 60 * DEG), 38.6, .65 + .8 * Math.sin(a * 60 * DEG)], [.24, 3.6, .24], { skip: 'bt' }); else k.block('fleche', [AX, 38.6, .65], [1, 3.6, 1], { skip: 'bt' }); k.lathe('gold', AX, .65, [[1.15, 40.2], [1.25, 40.6], [1.05, 41]], 6); k.spire('fleche', outward(circle(1.05, 6, AX, .65)), 41, 52);
    // Polygonal apse, ambulatory with four chapels and a long axial chapel.
    const at = (r, t) => [AX + r * Math.sin(t * DEG), V - r * Math.cos(t * DEG)], H = [-90, -54, -18, 18, 54, 90];
    for (let i = 0; i < 5; i++) {
      const a = at(WZ, H[i]), c = at(WZ, H[i + 1]), m = (H[i] + H[i + 1]) / 2, l = Math.hypot(a[0] - c[0], a[1] - c[1]); k.wall('stone', a, c, 11, EA, [lancet(l / 2, 1.5, 17, 23.6)], { side: 'trim' }); q.along(a, c, () => k.block('trim', [l / 2, EA - .3, -.2], [l + .3, .6, .4], { skip: 's' })); q.balustrade([a, c], EA, .9, { open: true, posts: 0, pitch: .8 }); const u = at(WZ + .4, H[i]), v = at(WZ + .4, H[i + 1]); k.poly('slate', [[u[0], EA + .2, u[1]], [v[0], EA + .2, v[1]], [AX, RI, V]], [Math.sin(m * DEG), .8, -Math.cos(m * DEG)]);
      if (i === 2) continue;
      const P = [at(14, H[i] + (i === 1 || i === 4 ? 3 : 0)), at(15.6, m - 9), at(15.6, m + 9), at(14, H[i + 1] - (i === 0 || i === 3 ? 3 : 0))]; for (let j = 0; j < 3; j++) { const A = P[j], C = P[j + 1], L = Math.hypot(A[0] - C[0], A[1] - C[1]); k.wall('stone', A, C, 0, 11.4, [lancet(L / 2, 1.5, 3.2, 9)], { side: 'trim' }); q.along(A, C, () => { ogive(L / 2, 1.5, 9, .3, .2); k.block('trim', [L / 2, 11.1, -.2], [L + .3, .6, .4], { skip: 's' }); if (near) k.block('trim', [L / 2, 2.2, -.12], [L, .3, .25], { skip: 's' }); }); q.balustrade([A, C], 11.4, .9, { open: true, posts: 0, pitch: .8 }); }
      const T = at(10.8, m), nn = near ? 8 : 6; k.flat('lead', outward([at(6.4, H[i]), ...P, at(6.4, H[i + 1])]), 11.4); k.spire('slate', Array.from({ length: nn }, (_, j) => [T[0] + 3.9 * Math.cos(2 * Math.PI * j / nn), T[1] + 3.9 * Math.sin(2 * Math.PI * j / nn)]), 11.5, 15.8);
    }
    for (const t of H) { const r = (t - 90) * DEG, [x, z] = at(14.6, t), [X, Z] = at(10, t); k.block('stone', [x, 6.8, z], [2, 13.6, 1], { r, skip: 'b' }); q.pinnacle(x, z, 1, 13.6, 15.2, 18.6); if (Math.abs(t) < 90) { k.block('stone', [X, 14.8, Z], [1.3, 7, .9], { r, skip: 'b' }); q.pinnacle(X, Z, .8, 18.3, 19.6, 22.6); const a = at(9.6, t), c = at(WZ + .1, t); q.beam('stone', [a[0], 18, a[1]], [c[0], 22.4, c[1]], .6, .9); } }
    const L0 = [[-4.1, -30.2], [-4.1, -37.6], [-2.1, -40.9], [2, -40.9], [4, -37.6], [4, -30.2]], up = [[.15, -33.5], [.15, -36.8]]; for (let j = 0; j < 5; j++) { const A = L0[j], C = L0[j + 1], L = Math.hypot(A[0] - C[0], A[1] - C[1]), w = j === 0 || j === 4 ? [L * .27, L * .73] : [L / 2]; k.wall('stone', A, C, 0, 11.4, w.map((u) => lancet(u, 1.7, 3.2, 9.2)), { side: 'trim' }); q.along(A, C, () => { for (const u of w) ogive(u, 1.7, 9.2, .3, .2); k.block('trim', [L / 2, 11.1, -.2], [L + .3, .6, .4], { skip: 's' }); for (const u of [0]) k.block('stone', [u, 5.8, -.4], [.9, 11.6, 1], { skip: 'b' }); }); q.balustrade([A, C], 11.4, .9, { open: true, posts: 0, pitch: .8 }); }
    k.flat('lead', L0, 11.4); { const e = L0.map(([x, z]) => [x * .96, 11.5, z + (z < -40 ? .4 : 0)]), A = [up[1][0], 15.6, up[1][1]], B = [up[0][0], 15.6, -29.4]; k.quad('slate', [e[0][0], 11.5, -29.4], e[1], A, B, [-1, 1, 0]); k.quad('slate', [e[5][0], 11.5, -29.4], e[4], A, B, [1, 1, 0]); for (const [i, h] of [[1, [-1, 1, -.6]], [2, [0, 1, -1]], [3, [1, 1, -.6]]]) k.poly('slate', [e[i], e[i + 1], A], h); } k.flat('lead', outward([at(6.4, -18), at(14, -18), [-4.1, -30.2], [4, -30.2], at(14, 18), at(6.4, 18)]), 11.38);
    if (near) { k.spire('lead', rect(.3, .3, AX, V), RI, 38); k.spire('lead', rect(.25, .25, .15, -36.8), 15.5, 18); }
  });
  return k.finish();
}

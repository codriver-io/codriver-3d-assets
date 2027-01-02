import { masonry, rect, circle, bays, outward, offset } from './collegiale-saint-martin-colmar-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs from the west towers to the choir, +Z is the south side on Place de la Cathédrale.
const AX = 2.4; // axis of nave and choir
const EAVE = 24.4, RIDGE = 33.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { dark: 'stone', trim: 'stone', diamond: 'tiles', copper: 'metal' } }), { near } = k;
  const lancet = (n, u0, u1, w, y0, y1) => bays(n, u0, u1, { w, y0, y1, arch: w * .95, pointed: true, depth: .5, glass: 'glass', mull: near && w > 1.4 ? 1 : 0, side: 'trim', steps: near ? 6 : 4 });
  /** Pierced parapet along a wall top: two rails and slanted struts. */
  const parapet = (a, c, y, out = .25) => {
    if (!near) return; const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    k.within({ x: a[0], z: a[1], r }, () => { k.block('trim', [L / 2, y + .12, -out / 2], [L, .24, out + .24]); k.block('trim', [L / 2, y + 1.2, -out / 2], [L, .2, .3], { skip: '' }); const n = Math.max(1, Math.round(L / 1.9)); for (let i = 0; i < n; i++) for (const s of [0, 1]) k.bar('trim', [L * (i + s) / n, y + .24, -out / 2], [L * (i + .5) / n, y + 1.1, -out / 2], .16, .16); });
  };
  const pinnacle = (x, z, y, w, h) => { k.block('trim', [x, y + h * .22, z], [w, h * .44, w], { skip: 'bt' }); k.spire('trim', rect(w * 1.25, w * 1.25, x, z), y + h * .44, y + h); if (near) k.flat('trim', rect(w * 1.25, w * 1.25, x, z), y + h * .44, false); };
  const buttress = (x, z, s, w, d, y1, y2) => { k.block('stone', [x, y1 / 2, z + s * d / 2], [w, y1, d], { skip: 'b' }); if (y2) pinnacle(x, z + s * (d - w / 2), y1, w * .8, y2 - y1); };

  k.within({ r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // High vessel: nave and choir under one ridge, crossed by the transept.
    const N = AX - 6.3, S = AX + 6.3, X0 = -33, X1 = 32.5;
    const apse = [[X1, N], [36.4, AX - 3.6], [38, AX], [36.4, AX + 3.6], [X1, S]];
    k.wall('stone', [-21, N], [1.5, N], 0, EAVE, lancet(5, .4, 22.1, 1.9, 16, 22.4)); k.wall('stone', [1.5, S], [-21, S], 0, EAVE, lancet(5, .4, 22.1, 1.9, 16, 22.4));
    k.wall('stone', [15.5, N], [X1, N], 0, EAVE, lancet(4, .5, 16.6, 2.3, 10.6, 22.6)); k.wall('stone', [X1, S], [15.5, S], 0, EAVE, lancet(4, .5, 16.6, 2.3, 10.6, 22.6));
    for (let i = 0; i < 4; i++) { const a = apse[i], c = apse[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('stone', a, c, 0, EAVE, lancet(1, 0, L, 2.1, 10.6, 22.6)); }
    const T0 = 1.5, T1 = 15.5, TX = 8.5, TN = -15.4, TS = 20.2, TR = 31.4, meet = (TR - EAVE) / (RIDGE - EAVE) * 6.3, zN = N + meet, zS = S - meet; // where the lower transept ridge dies into the nave roof
    const roofs = [['z', N, -1, zN], ['z', S, 1, zS]];
    for (const [, z, s] of roofs) {
      const f = (x0, x1) => k.quad('tiles', [x0, EAVE, z], [x1, EAVE, z], [x1, RIDGE, AX], [x0, RIDGE, AX], [0, 1, s]);
      f(X0, T0); f(T1, X1); const zm = s < 0 ? zN : zS;
      k.poly('tiles', [[T0, EAVE, z], [TX, TR, zm], [TX, RIDGE, AX], [T0, RIDGE, AX]], [0, 1, s]); k.poly('tiles', [[T1, EAVE, z], [TX, TR, zm], [TX, RIDGE, AX], [T1, RIDGE, AX]], [0, 1, s]);
      const end = s < 0 ? TN : TS; for (const [x, d] of [[T0, -1], [T1, 1]]) k.quad('tiles', [x, EAVE, end], [x, EAVE, z], [TX, TR, zm], [TX, TR, end], [d, 1, 0]);
      if (near) { k.lozenges('diamond', [[X0 + .3, EAVE + .15, z], [T0 - .2, EAVE + .15, z], [T0 - .2, RIDGE - .1, AX], [X0 + .3, RIDGE - .1, AX]], 3.4, .34); k.lozenges('diamond', [[T1 + .2, EAVE + .15, z], [X1, EAVE + .15, z], [X1, RIDGE - .1, AX], [T1 + .2, RIDGE - .1, AX]], 3.4, .34);
        for (const x of [-26, -19.5, -13, -6.5, 19, 24, 29]) { const y = EAVE + 2.4, zz = z - s * 1.75; k.within({ x, y, z: zz, r: s < 0 ? 0 : Math.PI }, () => { k.wall('trim', [-.6, 0], [.6, 0], 0, 1, [{ u: .6, w: .6, y0: .2, y1: .9, depth: .1, glass: 'glass' }]); for (const q of [-1, 1]) { k.quad('tiles', [q * .75, .9, -.15], [0, 1.7, -.15], [0, 1.7, 1.2], [q * .75, .9, .8], [q, 1, 0]); k.poly('trim', [[q * .6, 0, 0], [q * .6, 1, 0], [q * .6, 1, .75]], [q, 0, 0]); } k.poly('trim', [[-.75, .95, -.15], [.75, .95, -.15], [0, 1.7, -.15]], [0, 0, -1]); }); } }
    }
    for (let i = 0; i < 4; i++) k.poly('tiles', [[apse[i][0], EAVE, apse[i][1]], [apse[i + 1][0], EAVE, apse[i + 1][1]], [X1, RIDGE, AX]], [1, 1, i < 2 ? -.6 : .6]);
    k.block('trim', [-.2, RIDGE, AX], [65.4, .3, .4], { skip: 'b' });
    pinnacle(X1, AX, RIDGE - .3, .5, 2.8);
    for (const [a, c] of [[[-21, N], [T0, N]], [[T0, S], [-21, S]], [[T1, N], [X1, N]], [[X1, S], [T1, S]], ...[0, 1, 2, 3].map((i) => [apse[i], apse[i + 1]])]) parapet(a, c, EAVE - .2);

    // Transept: great window, portal and corbelled balcony on the south, plainer north front.
    k.wall('stone', [T0, N], [T0, TN], 0, EAVE, lancet(1, 6, 11.5, 2, 15, 22.4)); k.wall('stone', [T1, TN], [T1, N], 0, EAVE, lancet(1, 0, 5.5, 2, 15, 22.4));
    k.wall('stone', [T0, TS], [T0, S], 0, EAVE, lancet(1, 0, 5.5, 2, 15, 22.4)); k.wall('stone', [T1, S], [T1, TS], 0, EAVE, lancet(1, 6, 11.5, 2, 15, 22.4));
    for (const [z, a, c, s] of [[TN, [T0, TN], [T1, TN], -1], [TS, [T1, TS], [T0, TS], 1]]) {
      k.wall('stone', a, c, 0, EAVE, [{ u: 7, w: s > 0 ? 3.6 : 4.2, y0: 0, y1: 6.2, arch: 2.6, pointed: true, depth: 1, glass: 'wood', side: 'trim' }, { u: 7, w: 5.3, y0: 9.5, y1: 21.9, arch: 4.5, pointed: true, depth: .7, glass: 'glass', side: 'trim', mull: 3, bar: .1 }]);
      k.within({ x: a[0], z: a[1], r: s < 0 ? 0 : Math.PI }, () => {
        k.wall('stone', [1.1, .9], [12.9, .9], EAVE, EAVE + .01, [], { top: [[11.8, EAVE], [5.9, TR + .5], [0, EAVE]] }); // gable set back behind the gallery
        k.quad('trim', [0, EAVE, 0], [14, EAVE, 0], [14, EAVE, .9], [0, EAVE, .9], [0, 1, 0]);
        for (const q of [-1, 1]) { k.quad('trim', [7 + q * 5.9, EAVE, .8], [7, TR + .5, .8], [7, TR + .5, 1.6], [7 + q * 5.9, EAVE, 1.6], [q, 1, 0]); k.quad('trim', [7 + q * 5.9, EAVE, 1.6], [7, TR + .5, 1.6], [7, TR + .1, 1.6], [7 + q * 5.5, EAVE, 1.6], [0, 0, 1]); }
        if (near) { k.block('trim', [7, 8.6, -.45], [13, .35, .9], { skip: 's' }); for (let i = 0; i < 7; i++) k.block('trim', [1.6 + i * 1.8, 8.1, -.3], [.35, .7, .6], { skip: 'st' }); k.archivolt('trim', [0, 0], [14, 0], 7, 3.7, 2.2, .7, .3, { rise: 2.9 }); }
        pinnacle(.7, .6, EAVE, 1, 5.4); pinnacle(13.3, .6, EAVE, 1, 5.4); pinnacle(7, 1.2, TR + .2, .6, 1.6);
        for (const x of [-.6, 14.6]) { k.block('stone', [x, 9, .8], [1.4, 18, 2.6], { skip: 'b' }); if (near) k.spire('trim', rect(1.4, 2.6, x, .8), 18, 21.5); }
      });
      parapet(a, c, EAVE);
    }

    // Aisles with flying buttresses.
    const AN = -11, ASo = 14.9;
    for (const [z, inner, s] of [[AN, N, -1], [ASo, S, 1]]) {
      const a = s < 0 ? [-21, z] : [T0, z], c = s < 0 ? [T0, z] : [-21, z];
      k.wall('stone', a, c, 0, 10, s > 0 ? lancet(5, .3, 22.2, 1.8, 3.4, 8.4).filter((o) => o.u > 11 || o.u < 2.5) : lancet(5, .3, 22.2, 1.8, 3.4, 8.4));
      k.quad('tiles', [-21, 10, z], [T0, 10, z], [T0, 14.6, inner], [-21, 14.6, inner], [0, 1, s]); parapet(a, c, 9.9);
      for (let i = 0; i < 4; i++) { const x = -16.6 + i * 4.45; if (s > 0 && i === 3) continue; buttress(x, z - s * .6, s, 1.05, 1.8, 17.4, 22.6);
        // Flyer: raked strut with an arched underside, from the pier into the nave wall.
        const zi = inner, zo = z - s * .6, A = [zo, 14.4], B = [zi, 17.8], foot = [[zi, 13.6], [zi + (zo - zi) * .4, 15], [zi + (zo - zi) * .8, 13.6], [zo, 11.8]];
        for (const q of [-.35, .35]) for (let j = 0; j < 3; j++) { const t = (v) => [v, B[1] + (A[1] - B[1]) * (v - zi) / (zo - zi)], p = foot[j], r = foot[j + 1]; k.quad('stone', [x + q, p[1], p[0]], [x + q, r[1], r[0]], [x + q, t(r[0])[1], r[0]], [x + q, t(p[0])[1], p[0]], [q, 0, 0]); }
        k.quad('trim', [x - .4, A[1] + .1, A[0]], [x + .4, A[1] + .1, A[0]], [x + .4, B[1] + .1, B[0]], [x - .4, B[1] + .1, B[0]], [0, 1, 0]); for (let j = 0; j < 3; j++) k.quad('stone', [x - .35, foot[j][1], foot[j][0]], [x + .35, foot[j][1], foot[j][0]], [x + .35, foot[j + 1][1], foot[j + 1][0]], [x - .35, foot[j + 1][1], foot[j + 1][0]], [0, -1, 0]); }
    }
    // Gabled chapel between tower and transept.
    k.wall('stone', [-2, 20.6], [-8, 20.6], 0, 8.6, lancet(1, 1, 5, 2.1, 3, 8.4), { top: [[6, 8.6], [3, 15.2], [0, 8.6]] }); k.wall('stone', [-2, ASo], [-2, 20.6], 0, 8.6); k.wall('stone', [-8, 20.6], [-8, ASo], 0, 8.6);
    for (const q of [-1, 1]) k.quad('tiles', [-5 + q * 3.15, 8.5, 20.4], [-5, 15, 20.4], [-5, 15, 11.6], [-5 + q * 3.15, 8.5, 14.4], [q, 1, 0]);

    // Ambulatory and its chapels, low round the choir.
    const low = outward([[15.5, -7.4], [36.8, -7.4], [43.2, -1.2], [43.2, 7], [37.4, 13.2], [15.5, 13.2]]), skip = low.findIndex((p, i) => p[0] === 15.5 && low[(i + 1) % low.length][0] === 15.5);
    k.walls('stone', low, 0, 8.6, (i, L) => (L > 15 ? lancet(4, 5, L - .5, 2, 2.8, 7.6) : lancet(L > 8.5 ? 2 : 1, .4, L - .4, 2, 2.8, 7.6)), { skip: [skip] });
    k.flat('metal', low, 8.6); if (near) low.forEach((p, i) => { if (i !== skip) parapet(p, low[(i + 1) % low.length], 8.5); });
    for (const x of [19.7, 23.9, 28.1]) for (const s of [-1, 1]) buttress(x, s < 0 ? N : S, s, 1, 1.5, 21.4, 27);
    for (let i = 0; i < 5; i++) { const [x, z] = apse[i], dx = x - 30, dz = z - AX, l = Math.hypot(dx, dz); k.within({ x, z, r: Math.atan2(dz, dx) }, () => { k.block('stone', [.6, 10.7, 0], [1.9, 21.4, 1], { skip: 'b' }); pinnacle(.9, 0, 21.4, .8, 5.6); }); if (i > 0 && i < 4) k.within({ x: 30 + dx / l * (l + 5.6), z: AX + dz / l * (l + 5.6), r: Math.atan2(dz, dx) }, () => k.block('stone', [0, 4.6, 0], [1.8, 9.2, .9])); }
    // South sacristy with its steep polygonal roof, north annexe and stair turret.
    const sac = outward([[15.5, 13], [26.2, 13], [26.6, 18.2], [23.6, 21.2], [15.5, 21.2]]); k.walls('stone', sac, 0, 8.8, (i, L) => (L > 3.5 && L < 9 ? lancet(L > 7 ? 2 : 1, .4, L - .4, 1.7, 2.6, 7.4) : null)); k.band('trim', sac, 8.4, 8.9, .3);
    { const t = [[18.4, 16.6], [21.6, 16.6]], y0 = 8.9, y1 = 13; const c = outward(offset(sac, .3)); c.forEach((p, i) => { const q = c[(i + 1) % c.length], a = p[0] < 19 ? t[0] : t[1], b = q[0] < 19 ? t[0] : t[1]; k.poly('tiles', [[p[0], y0, p[1]], [q[0], y0, q[1]], [b[0], y1, b[1]], ...(a === b ? [] : [[a[0], y1, a[1]]])], [(p[0] + q[0]) / 2 - 20, 2, (p[1] + q[1]) / 2 - 16.6]); }); }
    const ann = rect(5.6, 6, 18.3, -10.4); k.walls('stone', ann, 0, 8.6, (i, L) => lancet(1, .5, L - .5, 1.4, 3, 7)); k.spire('tiles', offset(ann, .3), 8.6, 12.4);

    // West front: portal and great window between the towers.
    k.wall('stone', [X0, AX + 6.3 - 2.4], [X0, -4], 0, EAVE, [{ u: 5.15, w: 4.4, y0: 0, y1: 8, arch: 3.4, pointed: true, depth: 1.2, glass: 'wood', side: 'trim' }, { u: 5.15, w: 4.8, y0: 11.4, y1: 22, arch: 4, pointed: true, depth: .7, glass: 'glass', mull: 3, bar: .1, side: 'trim' }]);
    k.poly('stone', [[X0, EAVE, N], [X0, EAVE, S], [X0, RIDGE + .3, AX]], [-1, 0, 0]); k.quad('stone', [X0, EAVE, N], [X0, EAVE, S], [X0 + .01, EAVE - .4, S], [X0 + .01, EAVE - .4, N], [-1, 0, 0]);
    k.within({ x: X0, z: 1.15, r: -Math.PI / 2 }, () => { for (const q of [-1, 1]) k.quad('trim', [q * 3, 7.6, -.5], [0, 12.6, -.5], [0, 11.6, -.5], [q * 2.4, 7.6, -.5], [0, 0, -1]); if (near) { k.block('trim', [0, 10.7, -.2], [9.6, .4, .4], { skip: 's' }); k.archivolt('trim', [-5, 0], [5, 0], 5, 4.7, 2.5, .8, .3, { rise: 3.6 }); } });
    // Unfinished north tower: flat top at the nave eaves.
    const west = (z0, z1, top, name) => {
      const ring = rect(11.8, z1 - z0, -27.1, (z0 + z1) / 2), out = name === 'n' ? -1 : 1;
      k.walls('dark', ring, 0, 13, (i, L) => (i === 1 ? null : lancet(1, 0, L, 2.6, 2.6, 9.6)), {}); k.band('trim', ring, 12.7, 13.2, .22);
      k.walls('stone', ring, 13, top, (i, L) => (i === 1 ? null : lancet(1, 0, L, 1.8, 15.4, 23.6)));
      // Heavy angled piers of the west massif.
      for (const [x, z, a] of [[-33, out < 0 ? z0 : z1, out < 0 ? -135 : 135], [-33, out < 0 ? z1 : z0, 180], [-21.6, out < 0 ? z0 : z1, out * 90]]) k.within({ x, z, r: a * Math.PI / 180 }, () => { k.block('dark', [.7, 6.5, 0], [4.6, 13, 1.9], { skip: 'b' }); k.block('stone', [.4, 13 + (top - 13) / 2 - .6, 0], [3.4, top - 13 - 1.2, 1.7], { skip: 'b' }); });
      return ring;
    };
    const nt = west(-13, -4, 28, 'n'); k.flat('metal', nt, 28); k.band('trim', nt, 27.5, 29, .35); if (near) k.walls('trim', offset(nt, -.4).reverse(), 28, 29, null, { keep: true });
    // South tower: belfry with tall openings, two galleries, tiled cap and the lantern of 1575.
    const st = west(6.2, 17, 28, 's'), cx = -27.1, cz = 11.6; k.band('trim', st, 27.4, 28.4, .6); st.forEach((p, i) => parapet(offset(st, .3)[i], offset(st, .3)[(i + 1) % 4], 28.4)); k.flat('metal', st, 28);
    const bel = rect(9.6, 9.6, cx, cz), oct = (w, c) => outward([[-w + c, -w], [w - c, -w], [w, -w + c], [w, w - c], [w - c, w], [-w + c, w], [-w, w - c], [-w, -w + c]].map(([x, z]) => [cx + x, cz + z]));
    k.walls('stone', bel, 28, 48, (i, L) => lancet(1, 0, L, 3, 31.5, 45)); for (const o of [0]) if (near) bel.forEach((p, i) => { const q = bel[(i + 1) % 4]; k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 0; j < 7; j++) k.quad('trim', [3.4, 32.2 + j * 1.5, .3], [6.2, 32.2 + j * 1.5, .3], [6.2, 32.7 + j * 1.5, .1], [3.4, 32.7 + j * 1.5, .1], [0, .3, -1]); }); });
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { k.prism('stone', circle(1.5, near ? 8 : 4, cx + sx * 4.7, cz + sz * 4.7, Math.PI / (near ? 8 : 4)), 28, 48, { top: false }); if (near) pinnacle(cx + sx * 6, cz + sz * 6, 28.4, .8, 9); }
    const crown = oct(6.3, 2); k.loft('trim', oct(5.4, 1.4), 47.2, crown, 48.4); k.walls('trim', crown, 48.4, 49.7); k.flat('metal', crown, 48.6); if (near) k.walls('trim', offset(crown, -.35).reverse(), 48.6, 49.7, null, { keep: true }), k.flat('trim', crown, 49.7, true, [offset(crown, -.35).reverse()]);
    const cap = circle(4.6, 8, cx, cz, Math.PI / 8), mid = circle(2.6, 8, cx, cz, Math.PI / 8); k.walls('stone', cap, 48.6, 51.4); k.band('trim', cap, 51, 51.7, .4); k.loft('tiles', offset(cap, .2), 51.7, mid, 55.4); for (const [x, z] of near ? cap : []) pinnacle(x, z, 51.7, .35, 2.4);
    k.walls('stone', mid, 55.4, 57.2); k.band('trim', mid, 56.9, 57.4, .5, { lid: true }); const seg = near ? 8 : 6;
    for (const [x, z] of circle(1.5, seg, cx, cz)) k.block('copper', [x, 59, z], [.3, 3.2, .3], { skip: 'bt' }); k.lathe('copper', cx, cz, [[.7, 57.4], [.7, 60.6]], seg);
    k.lathe('copper', cx, cz, [[2.3, 60.5], [1.9, 61], [1.7, 62], [.9, 63.1], [.55, 63.8], [.85, 64.4], [.5, 65.2], [.2, 68.4], [.12, 70.6], [0, 71]], seg); k.lathe('copper', cx, cz, [[0, 60.55], [2.3, 60.5]], seg);
  });
  return k.finish();
}

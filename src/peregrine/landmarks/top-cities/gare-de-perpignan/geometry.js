import { masonry, rect, circle, bays, offset } from './gare-de-perpignan-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { canopy: 'tile', white: 'shed', roof: 'stone', dark: 'roofGlass' } }), { near } = k;
  const by = near ? .3 : .6;

  // X runs along the front towards the south, -Z faces place Salvador-Dali, +Z the tracks.
  k.within({ r: 72.33 * Math.PI / 180 }, () => {
    // ---- Central hall: five arches below, five pairs of windows above, brick between pale stone.
    const W = 12.3, F = -9, B = 8.5, P = 4.48, hall = box(-W, W, F, B), cx = [-2, -1, 0, 1, 2].map((i) => i * P), at = (x) => x + W;
    const arches = cx.map((x) => ({ u: at(x), w: 2.3, y0: 0, y1: 4.5, arch: true, depth: .7, side: 'stone', mull: 1, bar: .05 }));
    k.walls('brick', hall, 0, 6.2, (i) => (i === 0 || i === 2 ? arches : []));
    const pairs = cx.flatMap((x) => [-.62, .62].map((d) => ({ u: at(x + d), w: .92, y0: 6.95, y1: 8.75, depth: .4, side: 'stone', mull: 1, bar: .05 })));
    k.walls('brick', hall, 6.2, 9, (i, len) => (i === 0 || i === 2 ? pairs : bays(3, 1, len - 1, { w: 1.1, y0: 7.1, y1: 8.7, depth: .4, side: 'stone' })));
    k.band('stone', hall, 6.2, 6.6, near ? .4 : .7, { under: true }); k.band('stone', hall, 8.98, 9.5, near ? .35 : .7, { under: true }); k.band('stone', hall, 9.5, 9.85, near ? .75 : 1, { under: true });
    // Parapet with brick panels, coping and corner posts.
    k.walls('stone', hall, 9, 10.75, (i, len) => { const l = bays(5, i % 2 ? .8 : 1.1, len - (i % 2 ? .8 : 1.1), { w: i % 2 ? 2 : 2.7, y0: 10.02, y1: 10.5, depth: .12, glass: 'brick' }); return i === 0 ? l.filter((o) => Math.abs(o.u - W) > 1) : l; });
    const inner = offset(hall, -.45); k.walls('stone', [...inner].reverse(), 10.3, 10.75, null, { keep: true }); k.band('stone', inner, 10.75, 10.95, .55, { under: true }); k.flat('roof', inner, 10.3);
    k.block('roof', [0, 10.65, 0], [8.5, .7, 5]);
    for (const s of [-1, 1]) for (const z of [F, B]) k.block('stone', [s * (W - .2), 10.4, z + (z < 0 ? .2 : -.2)], [1.3, 1.5, 1.3]);
    if (near) for (const x of [-1.5, -.5, .5, 1.5]) k.block('stone', [x * P, 10.45, F + .05], [.75, 1.15, .7]);
    // Piers, archivolts, pilasters, window frames on both long fronts.
    for (const [z, r] of [[F, 0], [B, Math.PI]]) k.within({ z, r }, () => {
      const S = 4.5 - 1.15, half = W - 2 * P - 1.15;
      for (const [x, w] of [[-W + half / 2, half], ...[-1.5, -.5, .5, 1.5].map((i) => [i * P, P - 2.3]), [W - half / 2, half]]) k.block('stone', [x, S / 2, -by / 2], [w, S, by], { skip: 'bs' });
      for (const x of cx) k.archivolt('stone', [-W, 0], [W, 0], x + W, S, 1.15, .72, by, { steps: near ? 10 : 6 });
      for (const x of [-W + .55, -1.5 * P, -.5 * P, .5 * P, 1.5 * P, W - .55]) { const e = Math.abs(x) > 9 ? 1.1 : .62; k.block('stone', [x, (S + 6.2) / 2, -by / 2], [e, 6.2 - S, by], { skip: 'bst' }); k.block('stone', [x, 7.8, -by / 2], [e + .1, 2.4, by], { skip: 'bst' }); }
      if (near) { for (const x of cx) { k.block('stone', [x, 6.82, -.2], [2.5, .26, .4], { skip: 's' }); k.block('stone', [x, 8.86, -.14], [2.5, .22, .28], { skip: 's' }); k.block('stone', [x, 7.85, -.12], [.3, 1.8, .24], { skip: 'sbt' }); } }
    });
    // Clock under its rounded pediment.
    k.within({ z: F }, () => {
      k.block('stone', [0, 10.85, .5], [3.5, 2.1, 1.8]); for (const s of [-1, 1]) { k.block('stone', [s * 2.15, 10.55, .5], [.8, 1.5, 1.4]); k.block('stone', [s * 1.42, 10.95, -.5], [.6, 1.6, near ? .22 : .3], { skip: 's' }); }
      k.block('stone', [0, 11.98, .45], [4.3, .2, 2.3], { skip: '-' });
      const n = near ? 12 : 6, arc = (R, h) => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [Math.cos(t) * R, 12.08 + Math.sin(t) * h]; }), top = arc(2.1, 1.02);
      k.poly('stone', top.map(([x, y]) => [x, y, -.4]), [0, 0, -1]); k.poly('stone', top.map(([x, y]) => [x, y, 1.4]), [0, 0, 1]);
      top.slice(1).forEach(([x, y], i) => { const [a, b] = top[i]; k.quad('stone', [a, b, -.7], [x, y, -.7], [x, y, 1.4], [a, b, 1.4], [a + x, 3 * (b + y - 24.1), 0]); });
      if (near) { const low = arc(1.75, .76); k.archivolt('stone', [-2.2, 0], [2.2, 0], 2.2, 12.08, 1.72, .38, .72, { rise: .84, steps: 12 }); k.poly('brick', low.map(([x, y]) => [x * .92, 12.1 + (y - 12.08) * .86, -.46]), [0, 0, -1]); }
      const dial = (R, m, z, s) => k.poly(m, circle(R, s).map(([a, b]) => [a, 11.05 + b, z]), [0, 0, -1]);
      if (near) { for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, b = (i + 1) / 20 * Math.PI * 2, q = (t, R, z) => [Math.cos(t) * R, 11.05 + Math.sin(t) * R, z]; k.quad('stone', q(a, .84, -.62), q(b, .84, -.62), q(b, 1.02, -.62), q(a, 1.02, -.62), [0, 0, -1]); k.quad('stone', q(a, 1.02, -.62), q(b, 1.02, -.62), q(b, 1.02, -.4), q(a, 1.02, -.4), [Math.cos(a), Math.sin(a), 0]); k.quad('stone', q(a, .84, -.62), q(b, .84, -.62), q(b, .84, -.4), q(a, .84, -.4), [-Math.cos(a), -Math.sin(a), 0]); } dial(.84, 'white', -.5, 20); k.block('dark', [.1, 11.3, -.56], [.1, .55, .06], { skip: 's' }); k.block('dark', [.28, 10.98, -.56], [.62, .09, .06], { skip: 's' }); for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2; k.block('dark', [Math.cos(t) * .68, 11.05 + Math.sin(t) * .68, -.55], [.12, .16, .06], { skip: 's' }); } }
      else { k.poly('stone', circle(1.08, 10).map(([a, b]) => [a, 11.05 + b, -.9]), [0, 0, -1]); dial(.84, 'white', -1.42, 10); k.block('dark', [0, 11.3, -1.75], [.2, .6, .5]); k.block('dark', [.28, 10.98, -1.75], [.6, .2, .5]); }
    });

    // ---- Wings: a flat front range with shop-like bays, a taller tile-roofed range behind.
    const wing = (x0, x1, f, m, zr, low, eave, ridge, back, n, n2) => {
      const R = box(x0, x1, f, m), len = x1 - x0; k.walls('pink', R, 0, low, (i) => (i === 0 ? bays(n, .4, len - .4, { w: 2.7, y0: 0, y1: 3, depth: .5, mull: 2, bar: .05 }) : []), { skip: [2] }); if (near) k.band('pink', R, low, low + .3, .18, { under: true }); else k.block('pink', [(x0 + x1) / 2, low + .15, f - .275], [len, .3, .55], { skip: '-' }); k.flat('roof', R, low + .02);
      if (near) for (let i = 0; i <= n; i++) k.block('stone', [x0 + .4 + i * (len - .8) / n, low / 2, f - .14], [.5, low, .28], { skip: 'bst' });
      k.wall('stone', [x0, m], [x1, m], low, eave, n2 ? bays(n2, .8, len - .8, { w: 1.05, y0: low + .75, y1: low + 1.85, arch: .35, depth: .3 }) : []);
      if (n2) for (let i = 0; i <= n2; i++) k.quad('brick', [Math.max(x0 + .3, x0 + .8 + i * (len - 1.6) / n2 - 1.1), low + .8, m - (near ? .26 : .56)], [Math.min(x1 - .3, x0 + .8 + i * (len - 1.6) / n2 + 1.1), low + .8, m - (near ? .26 : .56)], [Math.min(x1 - .3, x0 + .8 + i * (len - 1.6) / n2 + 1.1), low + 1.75, m - (near ? .26 : .56)], [Math.max(x0 + .3, x0 + .8 + i * (len - 1.6) / n2 - 1.1), low + 1.75, m - (near ? .26 : .56)], [0, 0, -1]);
      k.wall('brick', [x1, B], [x0, B], 0, back, bays(n, .4, len - .4, { w: 1.7, y0: 0, y1: 3.5, arch: true, depth: .4, side: 'stone', mull: 1 }));
      for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly('stone', [[x, 0, m], [x, eave + .12, m], [x, ridge + .12, zr], [x, back + .12, B], [x, 0, B]], [s, 0, 0]);
      const o = .35, sf = (ridge - eave) / (zr - m), e0 = [m - o, eave - o * sf + .12]; k.quad('tile', [x0, e0[1], e0[0]], [x1, e0[1], e0[0]], [x1, ridge + .12, zr], [x0, ridge + .12, zr], [0, 1, -sf]); k.quad('tile', [x0, back + .12, B], [x1, back + .12, B], [x1, ridge + .12, zr], [x0, ridge + .12, zr], [0, 1, .3]);
      k.quad('stone', [x0, e0[1], e0[0]], [x1, e0[1], e0[0]], [x1, e0[1] - .3, e0[0]], [x0, e0[1] - .3, e0[0]], [0, 0, -1]); k.quad('stone', [x0, e0[1] - .3, e0[0]], [x1, e0[1] - .3, e0[0]], [x1, e0[1] - .3, m], [x0, e0[1] - .3, m], [0, -1, 0]);
    };
    wing(-37.3, -W, -8, -1.2, 3, 3.95, 7.1, 8.75, 6.9, 6, 6); wing(W, 37.3, -8, -1.2, 3.4, 3.95, 7.1, 8.75, 6.9, 6, 6);
    wing(-54.4, -37.3, -6.3, -1.2, 3, 3.9, 4.7, 6.35, 4.9, 4, 0); wing(37.3, 67.4, -6, -1.2, 3.8, 3.9, 4.7, 6.35, 4.9, 7, 0);

    // ---- The red and white canopy along the front, on slim white posts.
    const c0 = -35.4, c1 = 36.2, zf = -15.4, zb = F - .75, N = 15; k.block('canopy', [(c0 + c1) / 2, 6.86, (zf + zb) / 2], [c1 - c0, .16, zb - zf], { skip: '-' });
    for (const z of near ? [zf - .06, zb + .1] : [zf - .06]) k.block('white', [(c0 + c1) / 2, 6.84, z], [c1 - c0, .36, .2], { skip: '-' });
    for (let i = 0; i <= N; i++) { const x = c0 + .5 + i * (c1 - c0 - 1) / N, w = near ? .2 : .3; k.block('white', [x, 3.33, zf + .2], [w, 6.66, w]); if (Math.abs(x) > W + 1) k.block('white', [x, 3.33, zb + .1], [w, 6.66, w]); if (near) k.block('white', [x, 6.68, (zf + zb) / 2], [.16, .3, zb - zf], { skip: 't' }); }
    if (near) for (let i = 1; i < 60; i++) for (const y of [7.06, 6.66]) k.block('white', [c0 + i * (c1 - c0) / 60, y, (zf + zb) / 2], [.18, .24, zb - zf - .3], { skip: y > 7 ? 'b' : 't' });
    if (!near) for (let i = 1; i < 10; i++) k.block('white', [c0 + i * (c1 - c0) / 10, 7.2, (zf + zb) / 2], [1.1, .52, zb - zf - .3]);

    // ---- Train shed: two slopes and a raised glazed lantern on green iron columns, open on three sides.
    const X0 = -45.3, X1 = 65.2, R = 16, G0 = -40.4, G1 = 60.8, on = (z) => (z <= R ? 7.15 + (z - B) * 2.8 / (R - B) : 9.95 - (z - R) * 3.2 / 8.4), Z1 = 24.4;
    const strip = (mat, x0, x1, z0, z1, up, dir = 1) => k.quad(mat, [x0, on(z0) + up, z0], [x1, on(z0) + up, z0], [x1, on(z1) + up, z1], [x0, on(z1) + up, z1], [0, dir, 0]);
    for (const [z0, z1] of [[B, 12.3], [20, Z1]]) strip('shed', X0, X1, z0, z1, 0);
    for (const [a, b] of [[12.3, R], [R, 20]]) { strip('shed', X0, G0, a, b, 0); strip('shed', G1, X1, a, b, 0); strip('roofGlass', G0, G1, a, b, .65); }
    for (const [a, b] of [[B, R], [R, Z1]]) strip('shed', X0, X1, a, b, -.3, -1);
    for (const [z, s] of [[12.3, -1], [20, 1]]) k.quad('shed', [G0, on(z), z], [G1, on(z), z], [G1, on(z) + .65, z], [G0, on(z) + .65, z], [0, 0, s]);
    for (const [x, s] of [[G0, -1], [G1, 1]]) for (const z of [12.3, 20]) k.quad('shed', [x, on(z), z], [x, on(R), R], [x, on(R) + .65, R], [x, on(z) + .65, z], [s, 0, 0]);
    if (near) for (let i = 1; i < 26; i++) { const x = G0 + i * (G1 - G0) / 26; for (const [a, b] of [[12.5, R], [R, 19.8]]) strip('shed', x - .12, x + .12, a, b, .92); }
    k.quad('green', [X0, on(Z1), Z1], [X1, on(Z1), Z1], [X1, on(Z1) - .5, Z1], [X0, on(Z1) - .5, Z1], [0, 0, 1]);
    // Lower awning on the track side.
    k.quad('shed', [X0, 5.75, 23.9], [X1, 5.75, 23.9], [X1, 5, 26.7], [X0, 5, 26.7], [0, 1, .27]); k.quad('shed', [X0, 5.55, 23.9], [X1, 5.55, 23.9], [X1, 4.8, 26.7], [X0, 4.8, 26.7], [0, -1, -.27]); k.quad('green', [X0, 5, 26.7], [X1, 5, 26.7], [X1, 4.8, 26.7], [X0, 4.8, 26.7], [0, 0, 1]);
    for (const [x, s] of [[X0, -1], [X1, 1]]) k.quad('green', [x, 5.75, 23.9], [x, 5, 26.7], [x, 4.8, 26.7], [x, 5.55, 23.9], [s, 0, 0]);
    // Columns and eaves beams.
    const C0 = 9.3, C1 = 23.6, NC = near ? 13 : 9, cw = near ? .34 : .5, bar = (x, z0, y0, z1, y1, h, w) => { const dz = z1 - z0; for (const s of [-1, 1]) k.quad('green', [x + s * w / 2, y0 - h / 2, z0], [x + s * w / 2, y1 - h / 2, z1], [x + s * w / 2, y1 + h / 2, z1], [x + s * w / 2, y0 + h / 2, z0], [s, 0, 0]); for (const u of [-1, 1]) k.quad('green', [x - w / 2, y0 + u * h / 2, z0], [x + w / 2, y0 + u * h / 2, z0], [x + w / 2, y1 + u * h / 2, z1], [x - w / 2, y1 + u * h / 2, z1], [0, u, -u * (y1 - y0) / (dz || 1)]); };
    for (const z of [C0, C1]) { k.block('green', [(X0 + X1) / 2, on(z) - .62, z], [X1 - X0 - .3, .6, .24], { skip: '-' }); for (let i = 0; i <= NC; i++) { const end = i === 0 || i === NC; k.block('green', [X0 + .4 + i * (X1 - X0 - .8) / NC, (on(z) - .9) / 2, z], [end ? .7 : cw, on(z) - .9, end ? .7 : cw]); if (near && !end && z === C1) bar(X0 + .4 + i * (X1 - X0 - .8) / NC, C1, 4, 26.2, 4.95, .22, .16); } }
    // Trellised arch at both ends, plainer ribs inside.
    const arc = (y0, h) => { const n = near ? 14 : 8; return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, z = C0 + t * (C1 - C0); return [z, y0 + h * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2 * .96) )]; }); };
    for (let i = 0; i <= NC; i++) { const end = i === 0 || i === NC; if (!end && (!near || i % 2)) continue; const x = X0 + .4 + i * (X1 - X0 - .8) / NC, lo = arc(3.6, 1.9), hi = arc(3.6, 5.2), run = (l, h, w) => l.slice(1).forEach(([z, y], j) => bar(x, l[j][0], l[j][1], z, y, h, w));
      if (end) { run(lo, near ? .5 : .6, .3); run(hi, near ? .26 : .4, .26); const m = near ? 13 : 7; for (let j = 1; j < m; j++) { const t = j / m, z = C0 + t * (C1 - C0), q = Math.sqrt(1 - (2 * t - 1) ** 2 * .96); k.block('green', [x, 3.6 + 3.55 * q, z], [.12, 3.3 * q, near ? .12 : .22], { skip: 'bt' }); } { const d = near ? .36 : .56, h = near ? .5 : .9; bar(x, B, on(B) - d, R, on(R) - d, h, .8); bar(x, R, on(R) - d, Z1, on(Z1) - d, h, .8); } } else run(hi, .24, .2); }
    // Flat shelter at the north end of the platform.
    k.block('shed', [-49.9, 3.85, 10.1], [9, .3, 3.2], { skip: '-' }); for (const x of [-53.8, -46.2]) k.block('green', [x, 1.85, 11.3], [.3, 3.7, .3]);
  });
  return k.finish();
}

// Palais Rohan, Strasbourg: a concave gate screen between two mansarded pavilions, a wide
// court, low service wings and the main block, whose far side drops 3 m to the river terrace
// with a pedimented centre of four giant columns. Gate faces -Z; y = 0 is the court.
import { masonry, rect, bays } from './palais-rohan-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', copper: 'slate', base: 'stone', statue: 'stone' } }), { near } = k;
  const EAVE = 13.4, BRK = 16.9, LOW = -3.2;
  const FL = [{ y0: 1, y1: 5.7 }, { y0: 7.5, y1: 11.4 }];
  const sides = [['n', 0], ['e', 1], ['s', 2], ['w', 3]];

  // Stone front with string courses, surrounds and keystones; drawn facing -Z from x = 0.
  function front(L, n, y0 = 0, opt = {}) {
    const us = opt.us || bays(n, .7, L - .7, {}).map((o) => o.u), w = opt.w || Math.min(1.75, L / n * .52), list = us.flatMap((u) => [...FL.map((f) => ({ u, w, ...f, arch: true, rise: .3, depth: .32, mull: 1, bar: .1 })), ...(y0 < -1 ? [{ u, w: w * .95, y0: -2.4, y1: .1, arch: true, rise: .8, depth: .35, mull: 1, bar: .1 }] : [])]);
    k.wall('stone', [0, 0], [L, 0], y0, EAVE, list);
    k.block('trim', [L / 2, 6.55, -.14], [L + .28, .42, .28], { skip: 's' }); k.block('trim', [L / 2, EAVE - .3, -.34], [L + .68, .6, .68], { skip: 's' }); if (y0 < -1) k.block('trim', [L / 2, .42, -.12], [L + .24, .3, .24], { skip: 's' }); else k.block('base', [L / 2, .28, -.1], [L + .2, .56, .2], { skip: 's' });
    if (!near) return us;
    for (const u of us) FL.forEach((f, i) => { k.block('trim', [u, f.y1 + .16, -.1], [w + .7, .3, .2], { skip: 's' }); for (const s of [-1, 1]) k.block('trim', [u + s * (w / 2 + .17), (f.y0 + f.y1) / 2, -.06], [.34, f.y1 - f.y0, .12], { skip: 's' }); k.block('trim', [u, f.y0 - .12, -.14], [w + .8, .22, .28], { skip: 's' }); if (i === 0) k.boss('trim', u, f.y1 + .35, -.18, .34, .42, .16); else k.block('iron', [u, f.y0 + .5, -.22], [w + .3, .9, .06], { skip: 's' }); });
    for (const u of [.42, L - .42]) for (let y = 1.2; y < EAVE - 1; y += .8) k.block('stone', [u, y, -.06], [.8, .6, .14], { skip: 's' });
    return us;
  }
  // Round or arched mansard dormer in stone with scrolls, front on -Z.
  function eye(x, y, round, r = .85) {
    k.block('trim', [x, y + 1.15, .95], [2.2, 2.3, 2.1], { skip: 'b' }); k.archivolt('trim', [x - 1.5, -.1], [x + 1.5, -.1], 1.5, y + 2.1, .95, .3, .22, { steps: near ? 8 : 4, rise: .8 }); k.poly('trim', Array.from({ length: 9 }, (_, i) => [x + 1.1 * Math.cos(i * Math.PI / 8), y + 2.3 + .75 * Math.sin(i * Math.PI / 8), -.1]), [0, 0, -1]);
    if (round) k.poly('glass', Array.from({ length: near ? 14 : 8 }, (_, i) => { const a = i * 2 * Math.PI / (near ? 14 : 8); return [x + r * .78 * Math.cos(a), y + 1.5 + r * Math.sin(a), -.33]; }), [0, 0, -1]); else k.poly('glass', [[x - .62, y + .4, -.33], [x + .62, y + .4, -.33], [x + .62, y + 2, -.33], [x, y + 2.35, -.33], [x - .62, y + 2, -.33]], [0, 0, -1]);
    if (near) { for (const s of [-1, 1]) k.boss('trim', x + s * 1.2, y + .7, .1, .3, .7, .3); k.block('stone', [x, y + 1.5, -.36], [.09, 1.6, .07], { skip: 's' }); k.block('stone', [x, y + 1.5, -.36], [1.25, .09, .07], { skip: 's' }); }
  }
  // Mansarded block: `show` lists the drawn sides with their bay counts, 0 for a blind wall.
  function block(x0, x1, z0, z1, show, top = 20.4, opt = {}) {
    const w = x1 - x0, d = z1 - z0;
    k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => {
      for (const [key, i] of sides) { if (!(key in show)) continue; const L = i % 2 ? d : w, D = i % 2 ? w : d, y0 = opt.low?.includes(key) ? LOW : 0; k.within({ r: i * Math.PI / 2 }, () => k.within({ x: -L / 2, z: -D / 2 }, () => { if (!show[key]) return k.wall('stone', [0, 0], [L, 0], y0, EAVE); const us = front(L, show[key], y0); const pick = us.length > 4 ? us.filter((_, j) => j % 2 === 0) : us; for (const u of pick) k.within({ z: .35 }, () => eye(u, EAVE + .05, us.length === 3 ? u !== us[1] : pick.length < 3 || pick.indexOf(u) % 2 === 0)); })); }
      const t = k.mansard('slate', rect(w + .2, d + .2), EAVE, BRK, 1.45, null); k.band('trim', t, BRK - .1, BRK + .18, .16, {});
      const along = w >= d, l = Math.max(w, d) - 2.6, s = Math.min(w, d) - 2.6; k.within({ r: along ? 0 : Math.PI / 2 }, () => k.roof('slate', l, s, BRK + .1, top - BRK, { hip: Math.min(l / 2 - .1, s * .55) }));
      if (near && !opt.bare) for (const q of [-1, 1]) k.lathe('copper', along ? q * (l / 2 - s * .55) : 0, along ? 0 : q * (l / 2 - s * .55), [[.3, top - .3], [.4, top + .3], [.12, top + .7], [.22, top + 1.1], [.03, top + 1.7]], 6);
    });
  }
  const chimney = (x, z, y0, y1, w = 1, d = 2.4) => { k.block('chimney', [x, (y0 + y1) / 2, z], [w, y1 - y0, d]); k.block('trim', [x, y1 + .1, z], [w + .3, .35, d + .3], { skip: '' }); };
  // Low service wing with a gabled or hipped slate roof.
  function low(x0, x1, z0, z1, eave, top, show = {}, opt = {}) {
    const w = x1 - x0, d = z1 - z0; k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: opt.r || 0 }, () => { for (const [key, i] of sides) { const L = i % 2 ? d : w, D = i % 2 ? w : d, y0 = opt.low?.includes(key) ? LOW : 0, n = show[key] || 0; k.within({ r: i * Math.PI / 2 }, () => k.within({ x: -L / 2, z: -D / 2 }, () => { k.wall('stone', [0, 0], [L, 0], y0, eave, n ? [1, 4.9].flatMap((y) => bays(n, .6, L - .6, { w: 1.25, y0: y, y1: y + 2.4, depth: .25, mull: near ? 1 : 0 })) : []); k.block('trim', [L / 2, eave - .2, -.15], [L + .3, .4, .3], { skip: 's' }); })); } if (top > eave + .5) k.within({ r: w >= d ? 0 : Math.PI / 2 }, () => k.roof('slate', Math.max(w, d) + .5, Math.min(w, d) + .6, eave, top - eave, { hip: 3.4 })); else k.flat('slate', rect(w, d), eave); });
  }

  k.within({ r: -33 * Math.PI / 180 }, () => {
    k.flat('cobble', [[-14.4, -22.7], [15.2, -22.7], [15.2, 15.8], [-14.4, 15.8]], .12);
    // ================= gate pavilions =================
    block(-29.6, -14.1, -36.8, -21.6, { n: 3, e: 3, s: 0, w: 3 }, 21.3); block(15.3, 30.8, -36.3, -21.9, { n: 3, e: 3, s: 0, w: 3 }, 21.3);
    for (const x of [-21, 23]) { chimney(x - 3.4, -33.6, 14, 22, 1.2, 2.4); chimney(x + 3.6, -25, 14, 22.6, 1.2, 2.4); }

    // ================= concave gate screen with the portal =================
    const arcPts = (s) => Array.from({ length: near ? 8 : 5 }, (_, i) => { const t = i / (near ? 7 : 4), a = t * Math.PI / 2; return [.75 + s * (5.4 + 8.9 * (1 - Math.sin(a) * .72 - t * .28)), -35.4 + 4.9 * (1 - Math.cos(a))]; });
    const L0 = arcPts(-1), R0 = arcPts(1).reverse(), line = (pts) => pts.slice(1).forEach((q, i) => { const p = pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]), r = Math.atan2(q[1] - p[1], q[0] - p[0]); k.wall('stone', p, q, 0, 7.3); k.within({ x: p[0], z: p[1], r }, () => { k.block('base', [L / 2, .6, -.12], [L + .1, 1.2, .24], { skip: 's' }); k.block('trim', [L / 2, 7.15, -.3], [L + .2, .5, .6], { skip: 's' }); k.balustrade('trim', [0, .25], [L, .25], 7.4, 1.25, { pitch: .42 }); }); });
    line(L0); line(R0);
    k.wall('stone', [15.2, -22.7], [-13.9, -22.7], 0, 7.3, bays(7, 1, 28.1, { w: 2.2, y0: .3, y1: 5, arch: true, depth: .4 }).map((o, i) => (i === 3 ? { ...o, w: 3.4, y0: .1, y1: 6, glass: 'door' } : o))); k.block('trim', [.65, 7.15, -22.5], [29, .5, .6], { skip: 'n' });
    k.poly('zinc', [...L0, ...R0, [15.2, -22.7], [-13.9, -22.7]].map(([x, z]) => [x, 7.4, z]), [0, 1, 0], (() => { const a = L0.length, b = R0.length, N = a + b, t = []; for (let i = 0; i < a - 1; i++) t.push([i, i + 1, N + 1]); t.push([a - 1, a, N + 1], [a, N, N + 1]); for (let i = a; i < N - 1; i++) t.push([i, i + 1, N]); return t; })());
    k.within({ x: .75, z: -30.6 }, () => {
      k.wall('stone', [-5.4, 0], [5.4, 0], 0, 9, [{ u: 5.4, w: 3.6, y0: .05, y1: 7, arch: true, depth: .9, glass: 'door' }]); k.archivolt('trim', [-5.4, 0], [5.4, 0], 5.4, 5.2, 1.8, .5, .2, { steps: near ? 12 : 6 });
      k.block('trim', [0, 9.2, .4], [11.2, .6, 1.6], { skip: '' }); for (const s of [-1, 1]) k.quad('stone', [s * 5.4, 0, 0], [s * 5.4, 0, 1.2], [s * 5.4, 9, 1.2], [s * 5.4, 9, 0], [s, 0, 0]); k.quad('stone', [5.4, 7.3, 1.2], [-5.4, 7.3, 1.2], [-5.4, 9, 1.2], [5.4, 9, 1.2], [0, 0, 1]);
      for (const s of [-1, 1]) { k.block('base', [s * 3.75, .9, -.75], [2.5, 1.8, 1.5], { skip: 'sb' }); for (const x of [3.1, 4.4]) { k.lathe('stone', s * x, -.75, [[.52, 1.8], [.45, 2.1], [.4, 7.3], [.55, 7.7]], near ? 12 : 6); if (near) for (let y = 2.6; y < 7; y += .85) k.lathe('trim', s * x, -.75, [[.42, y - .2], [.5, y - .18], [.5, y + .18], [.42, y + .2]], 12); } k.block('trim', [s * 3.75, 8.5, -.7], [2.7, 1.5, 1.6], { skip: 's' }); k.block('trim', [s * 3.75, 9.35, -.75], [3.1, .3, 2], { skip: '' }); k.lathe('statue', s * 3.75, -.6, [[1.1, 9.5], [.95, 10.3], [.55, 11.1], [.45, 11.7], [.12, 12.4]], near ? 7 : 5); if (near) { k.boss('statue', s * 3.75, 10.1, -1.5, .85, .6, .7); for (const q of [-1, 1]) { k.lathe('statue', s * 3.75 + q * 1, -.9, [[.5, 9.5], [.42, 10.3], [.24, 10.7], [.24, 11], [.06, 11.3]], 7); k.tube('statue', [s * 3.75 + q * .4, 11.3, -.6], [s * 3.75 + q * 1.05, 10.9 + (q * s > 0 ? 1.3 : 0), -1], .14); } k.boss('statue', s * 3.75, 12.1, -.8, .28, .34, .3); } }
      if (near) k.block('iron', [0, 3.4, .1], [.06, 6.4, .04], { skip: 's' });
    });
    for (const [x, z] of [[-10, -32.4], [-7, -31.2], [8.5, -31.2], [11.5, -32.4]]) k.lathe('statue', x, z + .4, [[.6, 8.6], [.7, 9.3], [.4, 10], [.1, 10.7]], near ? 6 : 4);

    // ================= service wings =================
    low(-27.6, -14.4, -21.5, -13, 7.9, 7.9, { e: 3, s: 4 }); low(-34.8, -26.8, -22.6, 6.6, 8.9, 12.2, { w: 9, e: 5 }); low(-26.8, -14.8, -1.5, 4.5, 7.9, 7.9, { n: 4, e: 2 });
    low(15.3, 24.6, -21.8, -12.1, 7.9, 7.9, { w: 3, s: 2 }); low(24.6, 34, -21.6, -17, 8.9, 8.9, { s: 3 }); low(14.6, 26.4, -2, 5, 7.9, 7.9, { n: 4, w: 2 });
    low(31.6, 42, -21.4, 13.2, 9, 12.9, { e: 11, w: 8, n: 3 }, { r: 8.4 * Math.PI / 180 });

    // ================= main block =================
    block(-23.8, -14.4, 5, 21, { n: 2, e: 3 }, 20.3); block(-33.6, -23.6, 6.6, 19.2, { n: 3, w: 4, s: 0 }, 20.1, { bare: true });
    block(14.4, 26.6, 5.1, 21, { n: 3, w: 3 }, 20.3); block(26, 37.4, 13.4, 39.3, { n: 0, e: 8, s: 3, w: 0 }, 20.6, { low: 's' });
    // Court front, five bays with a centre door.
    k.within({ x: .5 }, () => {
      k.within({ x: -14.9, z: 15.8 }, () => { const us = front(29.8, 7); for (const u of us) k.within({ z: .3 }, () => eye(u, EAVE + .05, us.indexOf(u) % 2 === 0)); });
      k.poly('slate', [[-14.9, EAVE, 15.6], [14.9, EAVE, 15.6], [14.9, BRK, 17.2], [-14.9, BRK, 17.2]], [0, .3, -1]); k.poly('slate', [[-14.9, BRK, 17.2], [14.9, BRK, 17.2], [14.9, 20.6, 22], [-14.9, 20.6, 22]], [0, 1, 0]); k.poly('slate', [[-14.9, 16.6, 27.6], [14.9, 16.6, 27.6], [14.9, 20.6, 22], [-14.9, 20.6, 22]], [0, 1, 0]);
      if (near) k.block('trim', [0, 20.68, 22], [29.8, .22, .4]); for (const x of [-9, 8]) chimney(x, 22, 18, 24.2, 2.6, 1);
      k.quad('copper', [-12.5, 16.65, 27.4], [31, 16.65, 27.4], [31, 16.4, 31.6], [-12.5, 16.4, 31.6], [0, 1, 0]);
    });
    // Low wing with the round-headed window at the river's west corner.
    low(-33, -22.8, 19.2, 38.2, 6.2, 10.9, { w: 5 }, { low: 's' });
    k.within({ x: -23.4, z: 38.3, r: Math.PI }, () => { const w = 9; k.wall('stone', [0, 0], [w, 0], LOW, 6.8, [{ u: w / 2, w: 2.8, y0: -1.9, y1: 4.8, arch: true, depth: .5, mull: 2, bar: .12 }]); k.archivolt('trim', [0, 0], [w, 0], w / 2, 3.4, 1.4, .5, .22, { steps: near ? 10 : 5 }); k.block('trim', [w / 2, 6.7, -.3], [w + .4, .5, .7], { skip: 's' }); k.pediment('trim', w / 2, -.1, 5.4, 6.9, 1.5, .4, { back: .8, tymp: 'stone' }); });

    // ================= river front =================
    block(-22.8, -11, 26.2, 38.8, { s: 3, w: 3, e: 0, n: 0 }, 20.2, { low: 's' });
    const ZR = 37.4, bal = (x0, x1, z) => k.within({ x: x1, z, r: Math.PI }, () => { const L = x1 - x0; k.balustrade('trim', [0, .15], [L, .15], EAVE, 1.25, { pitch: .42 }); });
    for (const [x0, x1] of [[-11, 1.2], [12.8, 26]]) {
      k.within({ x: x1, z: ZR, r: Math.PI }, () => { const us = front(x1 - x0, 4, LOW); for (const u of [us[0], us[1], us[2], us[3]]) k.within({ z: 1 }, () => eye(u, EAVE + .1, true, .8)); }); bal(x0, x1, ZR);
      k.quad('slate', [x0, EAVE, ZR - .9], [x1, EAVE, ZR - .9], [x1, 17, ZR - 3], [x0, 17, ZR - 3], [0, .3, 1]); k.quad('slate', [x0, 17, ZR - 3], [x1, 17, ZR - 3], [x1, 16.5, ZR - 5.8], [x0, 16.5, ZR - 5.8], [0, 1, 0]); k.quad('zinc', [x0, EAVE - .02, ZR], [x1, EAVE - .02, ZR], [x1, EAVE - .02, ZR - .9], [x0, EAVE - .02, ZR - .9], [0, 1, 0]); if (near) for (let i = 0; i < 4; i++) k.lathe('trim', x0 + 1.6 + i * (x1 - x0 - 3.2) / 3, ZR - .2, [[.28, EAVE + 1.25], [.42, EAVE + 1.7], [.2, EAVE + 2], [.05, EAVE + 2.5]], 6);
    }
    // Pedimented centre with four giant columns above the arched base.
    k.within({ x: 7, z: 39.6, r: Math.PI }, () => {
      const W = 11.7, X = -W / 2, B = .55; k.within({ x: X, z: .75 }, () => k.wall('stone', [0, 0], [W, 0], .4, EAVE, [-3.35, 0, 3.35].flatMap((x) => FL.map((f) => ({ u: W / 2 + x, w: 1.7, ...f, arch: true, rise: .3, depth: .3, mull: 1, bar: .1 })))));
      k.within({ x: X }, () => { k.wall('stone', [0, 0], [W, 0], LOW, B, [-3.35, 0, 3.35].map((x) => ({ u: W / 2 + x, w: 1.7, y0: -2.4, y1: .1, arch: true, rise: .8, depth: .35, mull: 1, bar: .1 }))); k.quad('trim', [0, B, 0], [W, B, 0], [W, B, .75], [0, B, .75], [0, 1, 0]); });
      for (const s of [-1, 1]) k.quad('stone', [s * W / 2, LOW, 0], [s * W / 2, LOW, 2.4], [s * W / 2, EAVE, 2.4], [s * W / 2, EAVE, 0], [s, 0, 0]);
      for (const x of [-5.05, -1.68, 1.68, 5.05]) { k.lathe('stone', x, .1, near ? [[.72, B], [.72, .8], [.56, 1], [.5, 10.6], [.6, 10.8], [.82, 12]] : [[.56, B], [.5, 10.8], [.8, 12]], near ? 14 : 7); if (near) k.block('trim', [x, 12.05, .1], [1.5, .22, 1.5], { skip: '' }); }
      if (near) for (const x of [-3.35, 0, 3.35]) k.balustrade('trim', [x - 1.1, .1], [x + 1.1, .1], B, .95, { pitch: .36 });
      k.block('trim', [0, 12.75, .35], [W + .3, 1.3, 1.6], { skip: 't' }); k.pediment('trim', 0, -.45, W + .3, EAVE, 3.1, .5, { over: .4, back: 2, tymp: 'stone' }); if (near) { k.boss('trim', 0, EAVE + 1.25, -.5, 1.3, .9, .3); for (const s of [-1, 1]) k.boss('trim', s * 2.6, EAVE + .8, -.5, 1.1, .45, .22); }
      // Square-domed mansard behind the pediment.
      k.within({ z: 5.6 }, () => { const r = rect(W - .2, 9.6); k.walls('stone', r, 12, EAVE + .4); const t = k.mansard('slate', r, EAVE + .4, 18.4, 1.6, null), q = k.mansard('slate', t, 18.4, 20.8, 1.9, 'copper'); k.band('trim', q, 20.7, 21.1, .2, { lid: true, solid: true }); k.within({ z: -4.8 }, () => { for (const x of [-3.6, 3.6]) k.within({ z: .7 }, () => eye(x, 15.4, true, .8)); }); });
      k.tube('iron', [0, 21, 5.6], [0, 27, 5.6], near ? .07 : .14);
    });
    chimney(-6, 33.4, 15.5, 22, 1.1, 2.4); chimney(19.5, 33.4, 15.5, 22, 1.1, 2.4);
  });
  return k.finish();
}

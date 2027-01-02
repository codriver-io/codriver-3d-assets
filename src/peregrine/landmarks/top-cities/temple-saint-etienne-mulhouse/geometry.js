import { masonry, rect, circle, bays, offset } from './temple-saint-etienne-mulhouse-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the entrance front on Place de la Réunion, -Z the tower behind the choir.
const CX = 1.35;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { clock: 'trim', wood: 'glass' } }), { near } = k, seg = near ? 8 : 6;
  const gothic = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: w * .95, pointed: true, depth: .5, glass: 'glass', side: 'trim', steps: near ? 6 : 4, ...o });
  const pinnacle = (x, z, y, w, h) => { k.block('trim', [x, y + h * .2, z], [w, h * .4, w], { skip: 'bt' }); if (near) k.flat('trim', rect(w * 1.3, w * 1.3, x, z), y + h * .4, false); k.spire('trim', rect(w * 1.3, w * 1.3, x, z), y + h * .4, y + h); };
  /** Openwork spire: stone ribs over a darker core, crockets as small knobs, a finial. */
  const openSpire = (x, z, r, y0, y1, n) => {
    const ring = circle(r, n, x, z, Math.PI / n); k.spire('dark', ring, y0, y1);
    for (const [px, pz] of ring) { const a = [px, y0, pz], c = [x + (px - x) * .06, y1 - .3, z + (pz - z) * .06]; k.bar('trim', a, c, r * .24, r * .24); if (near) for (let i = 1; i < 7; i++) { const t = i / 7.6, q = [0, 1, 2].map((j) => a[j] + (c[j] - a[j]) * t), g = 1 + .16 / (1.02 - t); k.block('trim', [x + (q[0] - x) * g, q[1], z + (q[2] - z) * g], [r * .2, r * .2, r * .2], { skip: '' }); } }
    k.block('trim', [x, y1 - .1, z], [r * .5, r * .3, r * .5], { skip: '' }); k.block('trim', [x, y1 + r * .35, z], [r * .16, r * .7, r * .16]);
  };

  k.within({ r: SPEC.turnDeg * Math.PI / 180 }, () => {
    const W = -11.2, E = 13.9, N = -24.4, S = 21.6, AE = 21.4, NW = -5.35, NE = 8, NAVE = 26.4, RIDGE = 33.4;
    // Side walls: six bays of tall two-light windows between pinnacled buttresses.
    const piers = [-4.45, .6, 5.6, 10.6], cuts = [-9, ...piers, 15.2];
    for (const [x, a, c, s] of [[W, [W, S], [W, N], -1], [E, [E, N], [E, S], 1]]) {
      const u = (z) => (s > 0 ? z - N : S - z), wins = cuts.slice(0, -1).map((z, i) => gothic(u((z + cuts[i + 1]) / 2), near ? 2.4 : 2.7, 4.6, 18.6, { mull: 1 })); wins.push(gothic(u(-19), 2.4, 4.6, 18.6, { mull: 1 }));
      k.wall('stone', a, c, 0, AE, wins); k.block('trim', [x + s * .2, AE + .1, (N + S) / 2], [.7, .5, S - N], { skip: s > 0 ? 'w' : 'e' });
      if (near) { const n = 34; for (let i = 0; i < n; i++) k.block('trim', [x + s * .1, AE + .85, N + 1 + i * (S - N - 2) / (n - 1)], [.22, 1, .35], { skip: 'bt' }); k.block('trim', [x + s * .1, AE + 1.45, (N + S) / 2], [.4, .22, S - N], { skip: '' }); }
      for (const z of piers) { k.block('stone', [x + s * .8, 6.5, z], [1.6, 13, 1.1], { skip: 'b' }); k.block('stone', [x + s * .55, 17, z], [1.1, 8, .95], { skip: 'b' }); pinnacle(x + s * .5, z, 21, .8, 6.6); }
      // Aisle roof, then the clerestory strip under the main roof.
      const xi = s < 0 ? NW : NE; k.quad('slate', [x, AE + .1, -14.4], [x, AE + .1, S - .8], [xi, 24, S - .8], [xi, 24, -14.4], [s, 4, 0]);
      k.wall('stone', s > 0 ? [xi, -14.4] : [xi, S - .5], s > 0 ? [xi, S - .5] : [xi, -14.4], 23.6, NAVE); if (near) k.block('trim', [xi + s * .15, NAVE, 3.2], [.6, .4, 35], { skip: s > 0 ? 'w' : 'e' });
      k.quad('slate', [xi + s * .2, NAVE + .2, -14.4], [xi + s * .2, NAVE + .2, S - .5], [CX, RIDGE, S - .5], [CX, RIDGE, -14.4], [s, 1, 0]);
    }
    k.block('trim', [CX, RIDGE, 3.2], [.4, .35, 34], { skip: 'b' });
    // Rear wall of the aisles around the tower.
    k.wall('stone', [W, N], [E, N], 0, AE, [gothic(3.4, 2.4, 4.6, 18.6, { mull: 1 }), gothic(21.6, 2.4, 4.6, 18.6, { mull: 1 })]);
    k.flat('slate', rect(E - W, 10, (E + W) / 2, -19.4), AE); k.wall('stone', [NE, -14.4], [NW, -14.4], AE, AE + .01, [], { top: [[NE - NW, NAVE], [(NE - NW) / 2, RIDGE - .1], [0, NAVE]] });
    for (const x of [W + .4, E - .4]) { k.block('stone', [x, 9.5, N - .6], [1.2, 19, 1.4], { skip: 'b' }); pinnacle(x, N - .5, 19, 1, 7.4); }

    // Four octagonal stair turrets with openwork spires.
    for (const [x, z] of [[-13.1, -12.1], [-12.9, 18.5], [15.6, -11.7], [15.7, 18.4]]) {
      const o = (r) => circle(r, 8, x, z, Math.PI / 8); k.walls('stone', o(2.75), 0, 12, null); k.band('trim', o(2.6), 11.8, 12.3, .3); k.walls('stone', o(2.5), 12, 23.4, near ? (i, L) => [gothic(L / 2, .7, 14.5, 21.5, { depth: .2, side: 'stone' })] : null); k.band('trim', o(2.5), 23.1, 24, .4, { lid: true });
      k.walls('stone', o(2.15), 24, 30.6, (i, L) => [gothic(L / 2, near ? .85 : 1, 25.2, 30, { depth: .3 })]); if (near) for (const [px, pz] of o(2.5)) pinnacle(px, pz, 24, .38, 9.4);
      k.band('trim', o(2.15), 30.4, 30.9, .35, { lid: true }); openSpire(x, z, 2, 30.9, 45.6, near ? 8 : 6);
    }

    // Entrance front: five tall windows, three gabled porches, gallery and rose gable.
    const F = 23, cl = NW - .75, cr = NE + .9, wide = cr - cl, mid = wide / 2;
    k.wall('stone', [cr, F], [cl, F], 0, 27, [
      { u: mid, w: 3.6, y0: 2.2, y1: 8.6, arch: 2.6, pointed: true, depth: 1.1, glass: 'door', side: 'trim' }, ...[-4.5, 4.5].map((d) => ({ u: mid + d, w: 1.7, y0: 2.2, y1: 7, arch: 1.5, pointed: true, depth: .9, glass: 'door', side: 'trim' })),
      gothic(mid, 4.2, 12.4, 23, { mull: 3, arch: 3.6 }), ...[-4.6, 4.6].map((d) => gothic(mid + d, 2.2, 10.4, 19.4, { mull: 1 }))]);
    for (const [x, a] of [[cl, 1], [cr, -1]]) k.wall('stone', a > 0 ? [x, F] : [x, S - .8], a > 0 ? [x, S - .8] : [x, F], 0, 27);
    k.wall('stone', [W + 5.1, S], [W, S], 0, AE, [gothic(2.7, 2.3, 4.8, 19, { mull: 1 })]); k.wall('stone', [E, S], [E - 5, S], 0, AE, [gothic(2.5, 2.3, 4.8, 19, { mull: 1 })]);
    k.within({ x: CX + .1, z: F, r: Math.PI }, () => {
      const gable = (w, y0, h, x = 0, by = 0) => k.poly('stone', [[x - w / 2, y0, -by], [x + w / 2, y0, -by], [x, y0 + h, -by]], [0, 0, -1]);
      k.quad('trim', [-wide / 2, 27, 0], [wide / 2, 27, 0], [wide / 2, 27, 2], [-wide / 2, 27, 2], [0, 1, 0]); if (near) { k.block('trim', [0, 26.6, -.25], [wide, .5, .5], { skip: 's' }); for (let i = 0; i < 15; i++) k.block('trim', [-6.6 + i * 13.2 / 14, 27.5, -.1], [.3, 1, .25], { skip: 'bt' }); k.block('trim', [0, 28.1, -.1], [wide, .24, .45], { skip: '' }); }
      k.within({ z: 1.1 }, () => { gable(13.6, 27, 8.6); k.poly('stone', [[-6.8, 27, .8], [6.8, 27, .8], [0, 35.6, .8]], [0, 0, 1]); for (const s of [-1, 1]) { k.quad('trim', [s * 7, 27, -.25], [0, 35.9, -.25], [0, 35.9, 1], [s * 7, 27, 1], [s, 1, 0]); k.quad('trim', [s * 7, 27, -.25], [0, 35.9, -.25], [0, 35.1, -.25], [s * 6.4, 27, -.25], [0, 0, -1]); }
        const ro = circle(2.05, near ? 16 : 8, 0, 0); k.poly('glass', ro.map(([x, y]) => [x, 30.6 + y, -.12]), [0, 0, -1]); if (near) { for (let i = 0; i < 16; i++) { const p = ro[i], q = ro[(i + 1) % 16]; k.quad('trim', [p[0], 30.6 + p[1], -.3], [q[0], 30.6 + q[1], -.3], [q[0] * 1.2, 30.6 + q[1] * 1.2, -.3], [p[0] * 1.2, 30.6 + p[1] * 1.2, -.3], [0, 0, -1]); } for (let i = 0; i < 6; i++) { const t = i / 6 * Math.PI; k.bar('trim', [Math.cos(t) * 2, 30.6 + Math.sin(t) * 2, -.2], [-Math.cos(t) * 2, 30.6 - Math.sin(t) * 2, -.2], .16, .1); } } });
      pinnacle(0, 1.5, 35.4, .5, 2);
      for (const s of [-1, 1]) { k.block('stone', [s * 7.35, 11, -.4], [1.3, 22, 1.6], { skip: 'b' }); k.block('stone', [s * 7.35, 24.8, .1], [1.2, 5.6, 1.2], { skip: 'b' }); pinnacle(s * 7.35, .1, 27.6, 1, 8.2); k.block('stone', [s * 13.1, 9.6, .9], [1.2, 19.2, 1.6], { skip: 'b' }); pinnacle(s * 13.1, 1, 19.2, .9, 6.4); }
      // Porches: steep gables standing on side piers in front of the doors.
      for (const [x, w, top, y] of [[0, 5.4, 12.6, 7.2], [-4.5, 3.2, 10.1, 6.2], [4.5, 3.2, 10.1, 6.2]]) { const z = x ? -.9 : -1.4, hw = w / 2, o = w * .34; k.poly('trim', [[-hw, y, z], [-o, y, z], [0, y + w * .3, z], [o, y, z], [hw, y, z], [0, top, z]].map(([a, b, c]) => [a + x, b, c]), [0, 0, -1], [[0, 1, 2], [0, 2, 5], [2, 3, 4], [2, 4, 5]]); for (const s of [-1, 1]) { k.quad('stone', [x + s * hw, y, z], [x, top, z], [x, top, 0], [x + s * hw, y, 0], [s, 1, 0]); k.quad('trim', [x + s * o, y, z], [x, y + w * .3, z], [x, y + w * .3, 0], [x + s * o, y, 0], [-s, -1, 0]); k.block('trim', [x + s * (hw + o) / 2, (y + 2.2) / 2, z / 2], [hw - o, y - 2.2 + 2.2, -z], { skip: 's' }); } pinnacle(x, z / 2, top - .3, .35, 1.7); }
    });
    // Flight of steps across the whole front.
    for (let i = 0, n = near ? 6 : 2; i < n; i++) { const y = 2.2 * (n - i) / n, d = 3 + i * (near ? .55 : 1.8); k.block('steps', [CX, y / 2, F - 1.4 + d / 2 + .7], [25 + i * .5, y, d], { skip: near ? 'bn' : 'bn' }); }

    // Tower behind the choir.
    const TX = 1.5, TZ = -19.7, half = 5.4, sq = rect(half * 2, half * 2, TX, TZ);
    k.walls('stone', sq, 0, 33, (i, L) => (i % 2 === 0 ? [gothic(L / 2, 3, 8, 26, { mull: 1 })] : null)); k.band('trim', sq, 32.6, 33.3, .35);
    k.walls('stone', offset(sq, -.5), 33, 46.6, (i, L) => [gothic(L / 2, 2.7, 35.6, 44.8, { mull: 1, glass: 'dark' })]); k.band('trim', offset(sq, -.5), 45.9, 47, .55, { lid: true });
    for (const [px, pz] of sq) { k.block('stone', [px, 17, pz], [2.3, 34, 2.3], { skip: 'b' }); k.block('stone', [px * .97 + TX * .03, 40, pz * .97 + TZ * .03], [1.5, 13, 1.5], { skip: 'b' }); pinnacle(px * .95 + TX * .05, pz * .95 + TZ * .05, 46.5, 1.5, 9.8); }
    if (near) sq.forEach((p, i) => { const q = sq[(i + 1) % 4], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = [m[0] - TX, m[1] - TZ], l = Math.hypot(...n), z = l - .5 + .16; k.poly('clock', circle(1.15, 12).map(([a, b]) => [TX + n[0] / l * z - n[1] / l * a, 34.4 + b, TZ + n[1] / l * z + n[0] / l * a]), [n[0], 0, n[1]]); });
    const oct = circle(3.9, 8, TX, TZ, Math.PI / 8); k.walls('stone', oct, 47, 55.4, (i, L) => [gothic(L / 2, near ? 1.5 : 1.8, 48.6, 54.6, { glass: 'dark' })]); k.band('trim', oct, 55, 55.7, .35, { lid: true });
    if (near) for (const [px, pz] of circle(4.4, 8, TX, TZ, Math.PI / 8)) { k.block('trim', [px, 51, pz], [.7, 8, .7], { skip: 'bt' }); pinnacle(px, pz, 55, .65, 5.6); }
    openSpire(TX, TZ, 3.5, 55.7, 95, seg);
  });
  return k.finish();
}

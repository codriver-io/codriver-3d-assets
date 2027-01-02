import { masonry, rect, circle, bays, outward, offset } from './chapelle-bon-secours-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: the chapel axis runs along X, the rue Saint-Paul front at -X, the harbour chevet at +X, south +Z.
const FRONT = -19.6, HALF = 10, EAVE = 13.5, RIDGE = 22, EAST = 17.6;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { void: 'iron' }, far: { rubble: 'stone', ashlar: 'stone', white: 'trim', slate: 'roof', bronze: 'copper', door: 'wood', iron: 'wood', void: 'glass' } }), { near } = k;
  const oct = (r, x = 0, z = 0) => outward(circle(r, 8, x, z, Math.PI / 8));
  const arch = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: true, depth: .35, side: 'trim', steps: near ? 8 : 4, ...o });
  const cornice = (ring, y, by = .25, h = .45, mat = 'trim') => k.band(mat, ring, y - h, y, by, { lid: false });
  const cross = (x, z, y0, y1) => { const h = y1 - y0, w = near ? .14 : .26; k.beam('iron', [x, y0, z], [x, y1, z], w, w, { caps: true }); k.beam('iron', [x, y0 + h * .66, z - h * .26], [x, y0 + h * .66, z + h * .26], w, w, { caps: true }); };
  /** Iron or stone railing round a ring. */
  const rail = (ring, y, h, mat, step = 1.1) => ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
    k.beam(mat, [p[0], y + h, p[1]], [q[0], y + h, q[1]], near ? .14 : .26);
    for (let j = 0; j < (near ? n : 1); j++) { const t = j / (near ? n : 1), x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t; k.beam(mat, [x, y, z], [x, y + h, z], near ? .1 : .24); }
  });
  /** Winged figure on a turret. */
  const angel = (x, z, y) => { k.lathe('bronze', x, z, [[.55, y], [.3, y + .9], [.36, y + 1.45], [.14, y + 1.75], [.24, y + 1.95], [0, y + 2.25]], near ? 8 : 5); for (const s of [-1, 1]) { k.poly('bronze', [[x, y + .8, z + s * .2], [x, y + 1.6, z + s * .2], [x, y + 2.6, z + s * 1.05], [x, y + 1.5, z + s * .8]], [1, 0, 0]); k.poly('bronze', [[x - .03, y + .8, z + s * .2], [x - .03, y + 1.6, z + s * .2], [x - .03, y + 2.6, z + s * 1.05], [x - .03, y + 1.5, z + s * .8]], [-1, 0, 0]); } };

  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // ── Rue Saint-Paul front (this frame looks to -Z; +X is north).
    k.within({ x: FRONT, r: -Math.PI / 2 }, () => {
      const L = 2 * HALF, win = [-5.2, 5.2].map((x) => arch(x + HALF, 1.55, 3.9, 9.1));
      const eyes = [-5.1, 5.1];
      k.wall('stone', [-HALF, 0], [HALF, 0], 0, EAVE, win, { top: [[L, EAVE], [HALF, RIDGE + .3], [0, EAVE]] });
      for (const x of eyes) { k.poly('trim', circle(.85, near ? 14 : 8, x, 11.7).map(([a, y]) => [a, y, -.14]), [0, 0, -1]); k.poly('glass', circle(.55, near ? 12 : 6, x, 11.7).map(([a, y]) => [a, y, -.3]), [0, 0, -1]); }
      for (const q of win) { k.surround('trim', [-HALF, 0], [HALF, 0], [q], .3, .16, { jambs: near }); if (near) { for (const y of [5.3, 6.7]) k.block('white', [q.u - HALF, y, .24], [1.55, .09, .1]); k.block('white', [q.u - HALF, 6.4, .24], [.09, 5, .1]); } }
      for (const s of [-1, 1]) k.beam('trim', [s * (HALF - .2), EAVE + .05, -.1], [0, RIDGE + .45, -.1], .55, .42, { caps: true });
      k.block('trim', [0, .5, -.12], [L, 1, .24], { skip: 'bs' });

      // Central bay: porch door, pediment, the gilded Virgin in her tall niche.
      const BW = 3.45, P = -.75, door = arch(BW, 3.7, .9, 7.8, { depth: .55, glass: 'door', keepDepth: true }), niche = arch(BW, 4.5, 12.2, 19, { depth: .6, glass: 'stone', keepDepth: true, steps: near ? 12 : 6 });
      k.wall('stone', [-BW, P], [BW, P], 0, 20.5, [door, niche]);
      for (const s of [-1, 1]) { k.wall('trim', s > 0 ? [BW, P] : [-BW, 1], s > 0 ? [BW, 1] : [-BW, P], 0, 20.5); k.block('trim', [s * (BW - .5), 4.9, P - .2], [1, 9.8, .4], { skip: 'bs' }); k.block('trim', [s * (BW - .45), 15.7, P - .14], [.9, 7.4, .28], { skip: 'bs' }); }
      k.archivolt('trim', [-BW, P], [BW, P], BW, 5.95, 1.87, .55, .24, { steps: near ? 10 : 6 });
      k.archivolt('trim', [-BW, P], [BW, P], BW, 16.75, 2.27, .55, .24, { steps: near ? 12 : 6 });
      if (near) { // red fan light bars and the inner window of the niche
        for (let i = 1; i < 6; i++) { const t = i / 6 * Math.PI; k.beam('door', [0, 6, P + .5], [Math.cos(t) * 1.8, 6 + Math.sin(t) * 1.8, P + .5], .1); }
        k.block('door', [0, 5.9, P + .48], [3.7, .25, .14]); k.block('door', [0, 3.4, P + .5], [.14, 5, .1]);
      }
      k.within({ z: P + .6 }, () => { const w = arch(1.2, 1.7, 13, 17.6, { depth: 0 }); k.archivolt('trim', [-1.2, 0], [1.2, 0], 1.2, 16.75, .85, .3, .16); k.poly('glass', [[-.85, 13, -.12], [.85, 13, -.12], [.85, w.y1 - .85, -.12], [.6, 17.35, -.12], [0, 17.6, -.12], [-.6, 17.35, -.12], [-.85, w.y1 - .85, -.12]], [0, 0, -1]); });
      // Portal pediment.
      k.block('trim', [0, 10.1, P - .35], [8.4, .7, .95], { skip: 's' });
      const ped = P - .72;
      k.poly('stone', [[-3.9, 10.45, ped + .2], [3.9, 10.45, ped + .2], [0, 12.2, ped + .2]], [0, 0, -1]);
      for (const s of [-1, 1]) { k.beam('trim', [s * 4.1, 10.5, ped], [0, 12.35, ped], .4, .34, { caps: true }); for (const e of [1, -1]) k.quad('trim', [s * 4.1, 10.65, ped], [0, 12.5, ped], [0, 12.5, P], [s * 4.1, 10.65, P], [s * .3 * e, e, 0]); }
      // Gilded statue on its pedestal.
      k.block('trim', [0, 12.6, P - .3], [1.1, 1, .9], { skip: 'b' });
      k.lathe('gold', 0, P - .35, [[.62, 13.1], [.45, 14], [.34, 14.6], [.46, 15.15], [.16, 15.45], [.28, 15.7], [.2, 15.95], [0, 16.05]], near ? 8 : 6);
      k.lathe('gold', .38, P - .5, [[.22, 14.5], [.18, 15], [.1, 15.15], [.18, 15.32], [0, 15.5]], near ? 6 : 4);
      // Steps.
      for (let i = 0; i < 4; i++) k.block('ashlar', [0, .11 + i * .22, P - 1.45 + i * .22], [5.6 - i * .2, .22, 1.3 - i * .1], { skip: 'b' });

      // Crown of the central bay: cornice, pediment, slate stage, balcony, copper lantern and spire.
      k.block('trim', [0, 20.75, .1], [7.5, .55, 2], { skip: '' });
      k.poly('slate', [[-2.5, 21, P], [2.5, 21, P], [0, 23.3, P]], [0, 0, -1]);
      for (const s of [-1, 1]) { k.beam('trim', [s * 2.65, 21.05, P - .05], [0, 23.45, P - .05], .32, .3, { caps: true }); k.quad('roof', [s * 2.6, 21.1, P], [0, 23.5, P], [0, 23.5, 1], [s * 2.6, 21.1, 1], [s, 1, 0]); }
      k.poly('void', circle(.45, near ? 12 : 6, 0, 21.9).map(([x, y]) => [x, y, P - .26]), [0, 0, -1]);
      k.within({ z: 2.1 }, () => {
        k.prism('slate', rect(5.8, 5.2), 20.6, 24.1, { top: false }); cornice(rect(5.8, 5.2), 24.6, .3, .5); k.flat('roof', offset(rect(5.8, 5.2), .3), 24.6);
        k.walls('slate', oct(2.45), 24.6, 26.7); cornice(oct(2.45), 27, .35, .4); k.flat('roof', oct(2.95), 27);
        rail(oct(2.6), 27, 1, 'iron', .55);
        k.walls('copper', oct(1.85), 27, 30.8, (i, l) => [arch(l / 2, l * .68, 27.3, 29.7, { depth: .3, glass: 'void', side: 'copper', keepDepth: true })]);
        cornice(oct(1.85), 31.15, .25, .4, 'copper'); k.flat('copper', oct(2.1), 31.15);
        k.lathe('copper', 0, 0, [[1.55, 31.15], [1.15, 31.7], [.85, 32.2], [.1, 35.6]], 8, { facet: true, from: Math.PI / 8 });
        cross(0, 0, 35.5, 37);
      });

      // Corner turrets: two pier stages, open lantern, little white spire.
      for (const s of [-1, 1]) k.within({ x: s * 8.3, z: .65 }, () => {
        const a = rect(2.9, 2.8), b = rect(2.5, 2.5), c = rect(2.1, 2.1);
        k.prism('stone', a, 0, 9.6, { top: false }); cornice(a, 10.1, .3, .5); k.flat('trim', offset(a, .3), 10.1);
        for (const e of [-1, 1]) k.block('trim', [e * 1.22, 4.8, -1.42], [.5, 9.6, .14], { skip: 'bs' });
        k.block('trim', [0, 5.4, -1.48], [1.2, 3, .22], { skip: 's' }); if (near) k.block('ashlar', [0, 5.3, -1.62], [.75, 2.4, .1], { skip: 's' }); k.block('trim', [0, 3.7, -1.55], [1.6, .3, .35], { skip: 's' });
        k.prism('stone', b, 10.1, 14.3, { top: false }); cornice(b, 14.8, .3, .5); k.flat('trim', offset(b, .3), 14.8);
        k.walls('white', c, 14.8, 18.1, (i, l) => [arch(l / 2, 1.15, 15.3, 17.4, { depth: .3, glass: 'void', side: 'white', keepDepth: true })]);
        if (near) rail(rect(2.3, 2.3), 15.3, .6, 'iron', .4);
        cornice(c, 18.55, .28, .45, 'white'); k.flat('white', offset(c, .28), 18.55);
        k.lathe('white', 0, 0, [[1.15, 18.55], [1.05, 19.1], [.7, 19.55], [.42, 19.8], [.42, 20.1], [.06, 23]], 8, { facet: true, from: Math.PI / 8 });
        cross(0, 0, 22.9, 24.6);
      });
    });

    // ── Nave: rubble side walls with five tall arched windows, grey metal gable roof.
    const W0 = FRONT + 1.9, W1 = 5.5;
    for (const s of [-1, 1]) {
      const a = s > 0 ? [W1, HALF] : [W0, -HALF], c = s > 0 ? [W0, HALF] : [W1, -HALF], l = W1 - W0;
      const win = bays(5, 1, l - .6, arch(0, 1.6, 4.3, 10.2, { side: 'trim' }));
      k.wall('rubble', a, c, 0, EAVE, win);
      for (const q of win) { k.surround('trim', a, c, [q], .28, .14, { jambs: near }); }
      k.wall('stone', s > 0 ? [W0, HALF] : [FRONT, -HALF], s > 0 ? [FRONT, HALF] : [W0, -HALF], 0, EAVE);
      k.beam('trim', [FRONT, EAVE, s * (HALF + .12)], [W1, EAVE, s * (HALF + .12)], .4, .45, { caps: true });
    }
    const rx0 = FRONT + .25, rx1 = 10.5;
    k.within({ x: (rx0 + rx1) / 2 }, () => k.roof('roof', rx1 - rx0, 2 * HALF + .5, EAVE + .1, RIDGE - EAVE));
    k.poly('slate', [[rx1, EAVE, -HALF], [rx1, EAVE, HALF], [rx1, RIDGE + .1, 0]], [1, 0, 0]);
    if (near) for (const s of [-1, 1]) for (let x = FRONT + 4; x < 5; x += 3.1) k.beam('slate', [x, EAVE + .2, s * (HALF + .15)], [x, RIDGE + .12, 0], .1);
    rail([[-13, -.55], [5, -.55], [5, .55], [-13, .55]], RIDGE - .5, .9, 'iron', 1.6);

    // ── Harbour block under the chevet tower, its south and north dependencies.
    const E0 = 5.5, body = [[E0, -HALF], [EAST, -HALF], [EAST, 10.4], [E0, 10.4]];
    const ringB = outward(body);
    ringB.forEach((p, i) => {
      const q = ringB[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (Math.abs(p[0] - E0) < .1 && Math.abs(q[0] - E0) < .1) return k.wall('ashlar', p, q, 0, 13.2);
      k.wall('ashlar', p, q, 0, 13.2); k.grid('glass', p, q, 1, 6, near ? Math.round(l / 2.6) : Math.round(l / 5), near ? 2 : 1, { fu: .38, fv: .6, by: near ? .12 : .26 });
    });
    k.flat('roof', ringB, 13.2);
    // Lean-to copper roof rising to the foot of the tower.
    k.loft('copper', rect(11.6, 19.6, 11.6, .2), 13.2, rect(8, 11, 12.6, 0), 15.2); k.flat('copper', rect(8, 11, 12.6, 0), 15.2);
    // North wing (museum): stone, arched windows, flat roof with a rail.
    const NW = rect(14.6, 6.8, 10.8, -13.3);
    k.walls('stone', NW, 0, 12, (i, l) => (l > 10 || Math.abs(NW[i][0] - 18.1) < .1 ? bays(Math.max(2, Math.round(l / 2.8)), .6, l - .6, arch(0, 1.3, 7.6, 10.6, { depth: .25 })) : []));
    NW.forEach((p, i) => { const q = NW[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (p[1] > -10 && q[1] > -10) return; k.grid('glass', p, q, .9, 6.6, near ? Math.round(l / 2.8) : Math.round(l / 5.6), near ? 2 : 1, { fu: .42, fv: .62, by: near ? .12 : .26 }); });
    cornice(NW, 12.3, .25, .4); k.flat('roof', NW, 12.2); rail(NW, 12.3, .9, 'iron', 1.4);
    // South stair wing.
    const SW = rect(10.4, 2.8, 10.4, 11.8);
    k.walls('ashlar', SW, 0, 11, (i, l) => (l > 8 ? bays(3, .5, l - .5, arch(0, 1.1, 6.8, 9.4, { depth: .25 })) : [])); cornice(SW, 11.3, .2, .4); k.flat('roof', SW, 11.2);

    // ── Wooden gallery on the harbour face, with its round central bay on a corbel.
    k.within({ x: EAST, r: Math.PI / 2 }, () => { // this frame looks to +X; its +x is south
      const G = -1.35, Y0 = 6.8, Y1 = 11.4, win = (u, w) => arch(u, w, 7.9, 10.6, { depth: .18, side: 'white', keepDepth: true, steps: near ? 6 : 3 });
      for (const [a, b] of [[-9.6, -2.7], [2.7, 10]]) { const l = b - a; k.wall('wood', [a, G], [b, G], Y0, Y1, bays(near ? 6 : 4, .2, l - .2, win(0, near ? .8 : 1.15))); k.flat('wood', rect(l, -G, (a + b) / 2, G / 2), Y0, false); }
      for (const x of [-9.6, 10]) k.wall('wood', x < 0 ? [x, 0] : [x, G], x < 0 ? [x, G] : [x, 0], Y0, Y1);
      const bay = [[2.7, G], [1.6, G - 1.15], [-1.6, G - 1.15], [-2.7, G]];
      for (let i = 0; i < 3; i++) { const a = bay[2 - i + 1], c = bay[2 - i], l = Math.hypot(c[0] - a[0], c[1] - a[1]); k.wall('wood', a, c, Y0, Y1, bays(i === 1 ? 3 : 1, .15, l - .15, win(0, .8))); }
      k.flat('wood', [...bay, [-2.7, 0], [2.7, 0]], Y0, false);
      // Roof of the gallery and of the bay.
      k.quad('roof', [-9.9, Y1, G - .25], [10.3, Y1, G - .25], [10.3, Y1 + 1.2, 0], [-9.9, Y1 + 1.2, 0], [0, 1, -1]);
      for (const x of [-9.9, 10.3]) k.poly('wood', [[x, Y1, G - .25], [x, Y1 + 1.2, 0], [x, Y1, 0]], [x, 0, 0]);
      k.spire('roof', [[-2.95, G - .2], [-1.75, G - 1.4], [1.75, G - 1.4], [2.95, G - .2]], Y1, Y1 + 1.7, [0, G + .3]);
      for (let x = -9.2; x <= 9.7; x += near ? 1.9 : 3.8) if (Math.abs(x) > 2.6) k.beam('wood', [x, Y0 - 1.3, -.05], [x, Y0 + .02, G + .1], near ? .22 : .36, .3);
      k.lathe('slate', 0, G + .25, [[.15, 4.3], [.45, 4.7], [.4, 5.1], [1.5, 6.2], [1.9, Y0]], near ? 10 : 6, { from: Math.PI / 8 });
      for (const y of [7.55, 11.2]) for (const [a, b] of [[-9.6, -2.7], [2.7, 10]]) k.block('wood', [(a + b) / 2, y, G - .1], [b - a, .3, .2], { skip: 's' });
    });

    // ── Chevet tower and the Virgin, Star of the Sea, facing the harbour.
    k.within({ x: 12.8 }, () => {
      const faces = (r, y0, y1, mat, o) => k.walls(mat, oct(r), y0, y1, (i, l) => (o ? [arch(l / 2, l * o.w, o.y0, o.y1, { depth: .25, glass: o.glass || 'glass', side: mat, keepDepth: true })] : []));
      faces(4.7, 13.2, 17.6, 'trim'); cornice(oct(4.7), 17.9, .35, .45);
      for (const t of [0, Math.PI / 4, -Math.PI / 4]) k.within({ r: t }, () => { const x = 4.7 * Math.cos(Math.PI / 8); k.poly('trim', circle(1, near ? 14 : 8, 0, 15.7).map(([z, y]) => [x + .14, y, z]), [1, 0, 0]); k.poly(t ? 'void' : 'gold', circle(.66, near ? 12 : 6, 0, 15.7).map(([z, y]) => [x + .28, y, z]), [1, 0, 0]); });
      k.loft('copper', oct(5.15), 17.9, oct(4.1), 19.6); k.flat('copper', oct(5.15), 17.9, false); k.flat('copper', oct(4.1), 19.6);
      rail(oct(3.95), 19.6, 1.05, 'trim', .75);
      faces(3.05, 19.6, 23.2, 'wood', { w: .5, y0: 20.2, y1: 22.4 }); cornice(oct(3.05), 23.6, .35, .45, 'wood'); k.flat('wood', oct(3.4), 23.6);
      faces(2.35, 23.6, 26.6, 'wood', { w: .55, y0: 24.3, y1: 26, glass: 'void' }); cornice(oct(2.35), 26.9, .3, .4, 'wood'); k.flat('wood', oct(2.65), 26.9);
      k.lathe('bronze', 0, 0, [[2.35, 26.9], [2.05, 27.75], [1.2, 28.35], [.85, 28.5], [.85, 29.2], [1.05, 29.35], [0, 29.4]], near ? 12 : 8, { from: Math.PI / 8 });
      for (const s of [-1, 1]) angel(1.3, s * 2.05, 26.9);
      // The statue: a long flaring robe, narrow shoulders, veiled head and both arms held out to the port.
      k.lathe('bronze', 0, 0, [[1.05, 29.3], [.78, 30.4], [.62, 31.8], [.5, 32.5], [.72, 33.3], [.55, 33.65], [.22, 33.85], [.38, 34.15], [.4, 34.45], [.24, 34.75], [0, 34.85]], near ? 10 : 6);
      for (const s of [-1, 1]) {
        k.beam('bronze', [.05, 33.3, s * .5], [.6, 33.05, s * 1.35], near ? .34 : .46, near ? .34 : .46, { caps: true });
        k.beam('bronze', [.6, 33.05, s * 1.35], [1.05, 33.5, s * 1.95], near ? .24 : .36, near ? .24 : .36, { caps: true });
        // Mantle falling from each forearm to the hem.
        for (const h of [1, -1]) k.poly('bronze', [[h * .02, 33.25, s * .5], [.58 + h * .02, 32.95, s * 1.35], [.2 + h * .02, 31.4, s * .95], [h * .02, 30.2, s * .72]], [h, 0, 0]);
      }
      if (near) for (let i = 0; i < 10; i++) { const t = i / 10 * Math.PI * 2, u = (i + 1) / 10 * Math.PI * 2; k.beam('gold', [0, 34.55 + .72 * Math.sin(t), .72 * Math.cos(t)], [0, 34.55 + .72 * Math.sin(u), .72 * Math.cos(u)], .08); }
    });
    // Flanking turrets with their dark domes and angels, and the two tall pinnacles.
    for (const s of [-1, 1]) k.within({ x: 14, z: s * 6.6 }, () => {
      k.walls('trim', oct(1.75), 13.2, 20.6, (i, l) => [arch(l / 2, l * .55, 18, 19.8, { depth: .2, glass: 'void', keepDepth: true })]);
      cornice(oct(1.75), 21, .3, .45); k.flat('trim', oct(2.05), 21);
      k.walls('wood', oct(1.45), 21, 22.4); k.lathe('wood', 0, 0, [[1.65, 22.4], [1.5, 23.3], [.95, 24], [.3, 24.3], [0, 24.35]], near ? 10 : 6, { from: Math.PI / 8 });
      angel(0, 0, 24.3);
    });
    for (const s of [-1, 1]) k.within({ x: 8.4, z: s * 8.3 }, () => {
      k.prism('trim', rect(1.5, 1.5), 13.2, 22.2); cornice(rect(1.5, 1.5), 22.6, .22, .4); k.flat('trim', rect(1.94, 1.94), 22.6);
      k.spire('copper', rect(1.7, 1.7), 22.6, 24.4); cross(0, 0, 24.2, 25.6);
    });
  });
  return k.finish();
}

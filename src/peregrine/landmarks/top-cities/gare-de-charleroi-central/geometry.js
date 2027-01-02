import { masonry, rect, bays } from './gare-de-charleroi-central-parts.js';
import { SPEC, PALETTES } from './config.js';

const deg = Math.PI / 180;
/** The square front: +Z runs out north to the Sambre, X westward along the building. */
export const FRAME = { x: 0, z: 0, r: 189.3 * deg };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'trim', metal: 'stone', dark: 'roof' } }), { near } = k;
  /** A flat band lying on the plane z, from (u0, y0) to (u1, y1), `t` thick and `by` proud. */
  const bar = (mat, [u0, y0], [u1, y1], t, z, by) => {
    const L = Math.hypot(u1 - u0, y1 - y0), a = -(y1 - y0) / L * t / 2, b = (u1 - u0) / L * t / 2, at = (u, y, d) => [u, y, z + d];
    const p = [[u0 - a, y0 - b], [u1 - a, y1 - b], [u1 + a, y1 + b], [u0 + a, y0 + b]];
    k.poly(mat, p.map(([u, y]) => at(u, y, by)), [0, 0, 1]);
    p.forEach((q, i) => { const r = p[(i + 1) % 4], m = [(q[0] + r[0]) / 2 - (u0 + u1) / 2, (q[1] + r[1]) / 2 - (y0 + y1) / 2]; k.quad(mat, at(q[0], q[1], 0), at(r[0], r[1], 0), at(r[0], r[1], by), at(q[0], q[1], by), [m[0], m[1], 0]); });
  };
  const disc = (mat, u, y, r, z, n = near ? 20 : 10) => k.poly(mat, Array.from({ length: n }, (_, i) => [u + Math.cos(i / n * Math.PI * 2) * r, y + Math.sin(i / n * Math.PI * 2) * r, z]), [0, 0, 1]);
  /** Wall facing +Z between u0 and u1; openings are placed by their u. */
  const front = (mat, u0, u1, z, y0, y1, list = [], opt) => k.wall(mat, [u1, z], [u0, z], y0, y1, list.map((o) => ({ ...o, u: u1 - o.u })), opt);
  const back = (mat, u0, u1, z, y0, y1, list = []) => k.wall(mat, [u0, z], [u1, z], y0, y1, list.map((o) => ({ ...o, u: o.u - u0 })));
  const side = (mat, u, z0, z1, s, y0, y1, list = [], opt) => (s > 0 ? k.wall(mat, [u, z0], [u, z1], y0, y1, list.map((o) => ({ ...o, u: o.u - z0 })), opt) : k.wall(mat, [u, z1], [u, z0], y0, y1, list.map((o) => ({ ...o, u: z1 - o.u })), opt));
  const win = (u, w, y0, y1, extra = {}) => ({ u, w, y0, y1, depth: .35, side: 'trim', mull: near ? 1 : 0, bar: .07, ...extra });
  const row = (u0, u1, n, w, y0, y1, extra) => Array.from({ length: n }, (_, i) => win(u0 + (i + .5) * (u1 - u0) / n, w, y0, y1, extra));

  k.within(FRAME, () => {
    // ---- Central pavilion: gable wall pierced by the great arch.
    const F = -5.5, G = F - .75, H = 10.5, eaves = 16.2, apex = 20.6, R = 6.5, spring = 9;
    front('stone', -H, H, F, 0, eaves, [{ u: 0, w: R * 2, y0: 0, y1: spring + R, arch: true, steps: near ? 24 : 10, depth: .75, side: 'trim', keepDepth: true }], { top: [[H * 2, eaves], [H, apex], [0, eaves]] });
    k.archivolt('trim', [H, F], [-H, F], H, spring, R, 1, .4, { steps: near ? 24 : 8 });
    // Glazing: fan of spokes above, inner arch, mullions and transoms below.
    const g = G + .05, spokes = near ? 17 : 7;
    for (let i = 1; i < spokes; i++) { const t = i / spokes * Math.PI; bar('frame', [Math.cos(t) * 3.3, spring + Math.sin(t) * 3.3], [Math.cos(t) * (R - .02), spring + Math.sin(t) * (R - .02)], .16, g, .12); }
    for (let i = 0; i < (near ? 20 : 8); i++) { const n = near ? 20 : 8, a = i / n * Math.PI, b = (i + 1) / n * Math.PI; bar('frame', [Math.cos(a) * 3.3, spring + Math.sin(a) * 3.3], [Math.cos(b) * 3.3, spring + Math.sin(b) * 3.3], .34, g, .2); }
    bar('frame', [-R + .02, spring], [R - .02, spring], .34, g, .24);
    for (const u of [-3.3, 3.3]) bar('frame', [u, 0], [u, spring - .17], .3, g, .22);
    for (const u of near ? [-4.9, -1.65, 0, 1.65, 4.9] : [0]) bar('frame', [u, 0], [u, spring - .17], .14, g, .14);
    for (const y of near ? [3.4, 5.4, 7.2] : [5.4]) bar('frame', [-R + .02, y], [R - .02, y], .2, g, .18);
    if (near) for (const u of [-1.65, 1.65]) bar('frame', [u, spring + .17], [u, spring + 2.6], .12, g, .12);
    // Doors under a rounded awning, and the clock at the heart of the fan.
    k.block('dark', [0, 1.5, G + .35], [4.2, 3, .5], { skip: 'bn' });
    k.block('metal', [0, 3.4, G + 1.05], [4.8, .6, 1.9], { skip: 'n' });
    disc('clock', 0, spring + .7, 2.05, g + .4);
    disc('frame', 0, spring + .7, 1.55, g + .52);
    bar('dark', [0, spring + .7], [0, spring + 2], .16, g + .52, .12); bar('dark', [0, spring + .7], [.85, spring + .3], .2, g + .52, .11);
    if (near) for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2; bar('dark', [Math.cos(t) * 1.2, spring + .7 + Math.sin(t) * 1.2], [Math.cos(t) * 1.45, spring + .7 + Math.sin(t) * 1.45], .12, g + .52, .11); }
    // Giant pilasters, their plinths and capitals, spandrel panels and roundels.
    for (const s of [-1, 1]) {
      for (const [u, w] of [[s * 7.9, 1.1], [s * 9.85, 1.2]]) {
        k.block('trim', [u, 7.6, F + .2], [w, 15.2, .4], { skip: 'nb' });
        k.block('trim', [u, 1.1, F + .55], [w + .2, 2.2, .3], { skip: 'nb' });
        k.block('trim', [u, 6.4, F + .55], [w + .3, .5, .3], { skip: 'n' });
        k.block('trim', [u, 15.55, F + .4], [w + .35, .7, .8], { skip: 'n' });
      }
      if (near) { bar('trim', [s * 7.55, 2.7], [s * 8.25, 5.7], .18, F + .4, .1); bar('trim', [s * 8.25, 2.7], [s * 7.55, 5.7], .18, F + .41, .14); bar('trim', [s * 7.9, 7.6], [s * 7.9, 11.6], .5, F + .4, .1); }
      disc('trim', s * 7.2, 14.4, .55, F + .3);
      bar('trim', [s * 6.2, 14.2], [s * 3.4, 16.6], .3, F, .22);
      // Raking cornice, its modillions and the corner acroteria.
      bar('trim', [s * (H + .5), eaves + .15], [0, apex + .25], .7, F, .85);
      bar('trim', [s * (H - .6), eaves - .55], [0, apex - .65], .28, F, .4);
      if (near) for (let i = 1; i < 12; i++) { const t = i / 12; k.block('trim', [s * H * (1 - t), eaves - .2 + t * (apex - eaves), F + .35], [.32, .5, .7], { skip: 'n' }); }
      k.block('trim', [s * 10.1, eaves + 1.1, F - .15], [1.5, 1.6, 1.7], { skip: 'b' });
    }
    k.block('trim', [0, apex + 1.05, F - .1], [1.9, 1.1, 1.2], { skip: 'b' });
    // Flanks and rear gable.
    const B = -26;
    for (const s of [-1, 1]) {
      side('stone', s * H, B, F, s, 0, eaves, [...[-22, -17, -9].map((z) => win(z, 1.6, 11.6, 14.2))]);
      k.block('trim', [s * (H + .2), eaves + .15, (B + F) / 2 - .5], [.55, .7, F - B - 1], { skip: s > 0 ? 'w' : 'e' });
      k.quad('roof', [s * H, eaves + .45, B + .3], [0, apex - .35, B + .3], [0, apex - .35, F - .3], [s * H, eaves + .45, F - .3], [s * .4, 1, 0]);
    }
    back('stone', -H, H, B, 0, eaves, row(-8, 8, 4, 2, 9.5, 13.5));
    k.poly('stone', [[-H, eaves, B], [H, eaves, B], [0, apex, B]], [0, 0, -1]);

    // ---- Wings: two storeys, cornice, pierced attic and dark hipped roof.
    for (const s of [-1, 1]) {
      const u0 = s > 0 ? H : -41, u1 = s > 0 ? 41 : -H, W = -12, back0 = -25, mid = (u0 + u1) / 2, len = u1 - u0;
      const low = row(u0 + .4, u1 - .4, 9, 1.8, .7, 4.5), up = row(u0 + .4, u1 - .4, 9, 1.8, 5.9, 7.7);
      front('stone', u0, u1, W, 0, 8.6, [...low, ...up]);
      back('stone', u0, u1, back0, 0, 8.6, row(u0 + .4, u1 - .4, 8, 1.6, 5.6, 7.6));
      for (const [y, h, by] of [[5.05, .4, .3], [8.55, .55, .55]]) k.block('trim', [mid, y, W + by / 2], [len, h, by], { skip: 'n' });
      k.block('trim', [mid, 9.55, W - .1], [len, .3, .4], { skip: '' });
      for (let i = 0; i <= (near ? 18 : 5); i++) { const u = u0 + .35 + i * (len - .7) / (near ? 18 : 5); k.block('trim', [u, 9.1, W - .1], [near ? .45 : .7, .6, .34], { skip: 'bt' }); }
      if (near) for (let i = 0; i <= 9; i++) { const u = u0 + .4 + i * (len - .8) / 9; k.block('trim', [u, 2.5, W + .12], [.55, 5, .24], { skip: 'nb' }); k.block('trim', [u, 6.8, W + .1], [.4, 3, .2], { skip: 'nbt' }); }
      if (near) for (const o of [...low, ...up]) k.block('trim', [o.u, o.y1 + .2, W + .12], [o.w + .5, .24, .24], { skip: 'n' });
      k.flat('metal', [[u0, back0], [u1, back0], [u1, W - .3], [u0, W - .3]].reverse(), 8.6);
      k.roof('roof', len - .2, 11.6, 8.75, 2.9, { x: mid, z: -18.6, hip: 0, gable: 'roof' });
      if (near) for (let i = 0; i < 5; i++) { const u = u0 + (i + .5) * len / 5; k.block('trim', [u, 10.5, -14.4], [.9, .9, .7], { skip: 'b', cap: 'roof' }); }

      // ---- End pavilion with corner pilasters and a mansard.
      const a = s > 0 ? 41 : -57, b = s > 0 ? 57 : -41, m = (a + b) / 2, Zf = -10, Zb = -25, top = 11.6;
      const pl = row(a + 1.6, b - 1.6, 3, 2, .7, 4.8), pu = row(a + 1.6, b - 1.6, 3, 2, 6.3, 9.3);
      front('stone', a, b, Zf, 0, top, [...pl, ...pu]);
      back('stone', a, b, Zb, 0, top, row(a + 1.6, b - 1.6, 3, 1.8, 6.3, 9.3));
      side('stone', a, Zb, Zf, -1, 0, top, [-13, -18, -22].map((z) => win(z, 1.5, 9.4, 10.6)));
      side('stone', b, Zb, Zf, 1, 0, top, [-13, -18, -22].map((z) => win(z, 1.5, 9.4, 10.6)));
      for (const u of [a + .8, b - .8, a + 5.6, b - 5.6]) k.block('trim', [u, 5.6, Zf + .16], [.9, 11.2, .32], { skip: 'nb' });
      k.block('trim', [m, 5.4, Zf + .4], [b - a, .45, .16], { skip: 'n' });
      k.block('trim', [m, top + .2, (Zf + Zb) / 2], [b - a + 1, .6, Zf - Zb + 1], { skip: '' });
      k.loft('roof', rect(b - a - .2, Zf - Zb - .2, m, (Zf + Zb) / 2), top + .5, rect(b - a - 6, Zf - Zb - 6, m, (Zf + Zb) / 2), 15.2);
      k.flat('roof', rect(b - a - 6, Zf - Zb - 6, m, (Zf + Zb) / 2), 15.2);
      k.block('trim', [m, 15.4, (Zf + Zb) / 2], [b - a - 5.4, .4, Zf - Zb - 5.4], { skip: 'b', cap: 'roof' });
      k.block('trim', [m, 13, Zf - 1], [2.4, 2.4, 1.2], { skip: 'b' }); disc('glass', m, 13.1, .8, Zf - .28);

      // ---- Low end annex.
      const c = s > 0 ? 57 : -71, d = s > 0 ? 71 : -57;
      front('stone', c, d, -8, 0, 5.6, row(c + .5, d - .5, 4, 2.2, .6, 4.2));
      back('stone', c, d, -25, 0, 5.6, []);
      side('stone', s > 0 ? d : c, -25, -8, s, 0, 5.6, [-12, -17, -22].map((z) => win(z, 2, .9, 4)));
      k.block('trim', [(c + d) / 2, 5.8, -16.5], [14.2, .4, 17.4], { skip: '', cap: 'metal' });
    }
    // ---- Platform canopy along the track side.
    k.block('metal', [-1, 5.05, -30.4], [150, .35, 7.2], { skip: '' });
    k.block('frame', [-1, 4.7, -33.7], [150, .5, .25], { skip: 't' });
    for (let u = -72; u <= 70; u += near ? 8.875 : 17.75) k.block('dark', [u, 2.3, -32.8], [.3, 5.1 - .65, .3], { skip: 'bt' });
  });
  return k.finish();
}

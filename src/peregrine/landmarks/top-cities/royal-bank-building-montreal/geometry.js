import { masonry, rect, circle, outward, offset } from './royal-bank-building-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set-out frame: X towards Notre-Dame (ESE), -X the Saint-Jacques front, turned SPEC.axisDeg from east.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'base', trim: 'stone', bronze: 'glass' } }), { near } = k;
  const len = ([a, c]) => Math.hypot(c[0] - a[0], c[1] - a[1]);
  const at = ([a, c], u, d = 0) => { const L = len([a, c]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; return [a[0] + ux * u - uz * d, a[1] + uz * u + ux * d]; };
  const edges = (ring) => { const R = outward(ring); return R.map((p, i) => [p, R[(i + 1) % R.length]]); };
  const panes = (f, y0, y1, nu, nv, o = {}) => k.grid(o.mat || 'glass', at(f, 0, o.d || 0), at(f, len(f), o.d || 0), y0, y1, nu, nv, { by: near ? .14 : .28, ...o });
  const cornice = (ring, y0, y1, by) => k.band('trim', ring, y0, y1, by, { under: true });
  /** Parapet: outer face, coping and inner face down to the roof. */
  const parapet = (ring, y0, y1, by, t = .6) => {
    const R = outward(ring), O = offset(R, by), I = offset(R, -t);
    k.walls('trim', O, y0, y1, null, { keep: true }); k.walls('trim', [...I].reverse(), y0, y1, null, { keep: true });
    k.flat('trim', O, y1, true, [[...I].reverse()]);
  };
  /** Dentils under a cornice, near only. */
  const dentils = (ring, y, by, pitch = 1.3) => { if (!near) return; for (const f of edges(ring)) { const L = len(f), n = Math.floor(L / pitch), r = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]);
    k.within({ x: f[0][0], z: f[0][1], r }, () => { for (let i = 0; i < n; i++) k.block('trim', [(i + .5) * L / n, y, -by / 2], [pitch * .45, .6, by], { skip: 'st' }); }); } };
  /** Window positions along a face: `n` bays with the two corner bays set apart by wider piers. */
  const spread = (L, n = 8, pier = 2.4, gap = 2.2) => { const inner = L - 2 * (pier + gap) - 1.6; return [pier + .8, ...Array.from({ length: n - 2 }, (_, i) => pier + gap + .8 + inner * (i + .5) / (n - 2)), L - pier - .8]; };

  k.within({ r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // ---- Banking block (31 m): rusticated, five great arches a face, small windows, a colonnade storey.
    const base = [[-25.6, 26.6], [28.4, 25.8], [28.6, -2.6], [27.8, -23], [-26.2, -28]];
    for (const f of edges(base)) {
      const L = len(f), pier = 8.2, field = L - 2 * pier, nArch = 5, step = field / nArch;
      const arches = Array.from({ length: nArch }, (_, i) => ({ u: pier + (i + .5) * step, w: step * .6, y0: 4.4, y1: 16.6, arch: true, depth: 1, side: 'joint', steps: near ? 10 : 5, keepDepth: true }));
      const corner = [pier / 2 + .2, L - pier / 2 - .2].map((u) => ({ u, w: 2.4, y0: 4.4, y1: 9.6, depth: .6, side: 'joint' }));
      const small = [], n2 = nArch * 2; for (let i = 0; i < n2; i++) small.push({ u: pier + (i + .5) * field / n2, w: 1.35, y0: 18.6, y1: 20.8, depth: .4, side: 'joint' });
      for (const u of [pier / 2 - 1.6, pier / 2 + 1.6]) for (const v of [u, L - u]) small.push({ u: v, w: 1.3, y0: 18.6, y1: 20.8, depth: .4, side: 'joint' });
      const openings = [...arches, ...corner, ...(near ? small : [])];
      // Lower part with the openings, over a dark-jointed wall so the raised courses read as rustication.
      k.wall(near ? 'joint' : 'base', f[0], f[1], 0, 22, openings);
      if (near) k.courses('base', f[0], f[1], .2, 21.8, openings, { pitch: 1.15, h: .96, by: .14, rim: .16 });
      else panes(f, 18.6, 20.8, nArch, 1, { u0: pier, u1: L - pier, fu: .5, fv: 1 });
      for (const o of arches) {
        if (near) { k.archivolt('trim', f[0], f[1], o.u, o.y1 - o.w / 2, o.w / 2, .9, .34, { steps: 11 });
          // Bronze glazing bars just ahead of the glass.
          for (const du of [-o.w / 6, o.w / 6]) panes(f, o.y0, o.y1 - o.w * .2, 1, 1, { mat: 'bronze', u0: o.u + du - .1, u1: o.u + du + .1, fu: 1, fv: 1, d: o.depth, by: .12 });
          for (let y = o.y0 + 2.4; y < o.y1 - o.w / 2 + .5; y += 2.4) panes(f, y - .09, y + .09, 1, 1, { mat: 'bronze', u0: o.u - o.w / 2, u1: o.u + o.w / 2, fu: 1, fv: 1, d: o.depth, by: .24 }); }
      }
      panes(f, .5, 2.2, Math.round(field / 3.4), 1, { u0: pier, u1: L - pier, fu: .45, fv: .8, by: near ? .26 : .28 });
      // Colonnade storey: recessed wall with windows, columns on the face line.
      const nc = 10;
      k.wall('base', f[0], f[1], 22, 31, [{ u: L / 2, w: field, y0: 22.8, y1: 29, depth: 1.6, glass: 'joint', side: 'joint', keepDepth: true }]);
      panes(f, 23.2, 28.6, nc - 1, 2, { u0: pier, u1: L - pier, fu: .5, fv: .7, d: 1.6 });
      for (let i = 0; i < nc; i++) { const [x, z] = at(f, pier + .9 + (field - 1.8) * i / (nc - 1), .75);
        if (near) k.column('trim', x, z, .62, 22.8, 29, { seg: 8, base: .6, cap: .9 }); else k.lathe('trim', x, z, [[.72, 22.8], [.62, 29]], 4, { facet: true }); }
      // Corner piers: a window and a carved panel.
      for (const u of [pier / 2, L - pier / 2]) { panes(f, 23.6, 27.2, 1, 1, { u0: u - 1.1, u1: u + 1.1, fu: 1, fv: 1 }); panes(f, 27.9, 29.6, 1, 1, { mat: 'trim', u0: u - .8, u1: u + .8, fu: 1, fv: 1, by: near ? .26 : .3 }); }
    }
    cornice(base, 2.6, 3.1, .35);
    cornice(base, 21.9, 22.7, .5);
    cornice(base, 29.2, 29.9, .35);
    dentils(base, 29.9, .8, 1.5);
    cornice(base, 30.2, 31.2, 1.3);
    parapet(base, 31.2, 32.2, .2);
    k.flat('roof', base, 31.2);

    // ---- Tower shaft (to 92 m): eight bays a face, fourteen office floors, then the tall crown storey.
    const shaft = rect(38, 37.4, .5, .4);
    for (const f of edges(shaft)) {
      const L = len(f), us = spread(L), pitch = (79.6 - 33) / 14;
      if (near) { k.wall('stone', f[0], f[1], 31, 33, []);
        for (let j = 0; j < 14; j++) { const y = 33 + j * pitch; k.wall('stone', f[0], f[1], y, y + pitch, us.map((u) => ({ u, w: 1.7, y0: y + .65, y1: y + 2.75, depth: .4, side: 'joint' }))); }
        k.wall('stone', f[0], f[1], 79.6, 91.2, us.map((u) => ({ u, w: 2.1, y0: 81, y1: 88.2, depth: .55, side: 'joint' })));
        for (const u of us) panes(f, 83.8, 85.4, 1, 1, { mat: 'bronze', u0: u - 1.05, u1: u + 1.05, fu: 1, fv: 1, d: .55, by: .14 });
      } else {
        k.wall('stone', f[0], f[1], 31, 91.2, []);
        for (const u of us) { panes(f, 33.4, 79.6, 1, 7, { u0: u - 1, u1: u + 1, fu: .9, fv: .5 }); panes(f, 81, 88.2, 1, 1, { u0: u - 1.05, u1: u + 1.05, fu: 1, fv: 1 }); }
      }
      // Pilasters between the crown windows.
      const r = Math.atan2(f[1][1] - f[0][1], f[1][0] - f[0][0]), mids = us.slice(1).map((u, i) => (u + us[i]) / 2);
      k.within({ x: f[0][0], z: f[0][1], r }, () => { for (const u of [.9, ...mids, L - .9]) k.block('trim', [u, 84.6, -.25], [.75, 8.4, .5], { skip: 's' }); });
    }
    cornice(shaft, 31.2, 32.6, .35);
    cornice(shaft, 79.4, 80.4, .55);
    cornice(shaft, 88.7, 89.6, .7);
    dentils(shaft, 90, .9);
    cornice(shaft, 90.3, 91.2, 1.45);
    parapet(shaft, 91.2, 92.6, .5);
    k.flat('flat', shaft, 91.2);

    // ---- Attic (to 102.5 m), pyramidal copper roof and octagonal lantern.
    const attic = rect(29.8, 28.6, .4, .3);
    for (const f of edges(attic)) {
      const L = len(f);
      k.wall('stone', f[0], f[1], 91.2, 102.6, []);
      panes(f, 93.8, 96.4, 6, 1, { u0: 2.2, u1: L - 2.2, fu: .36, fv: .95 });
      panes(f, 97.6, 99, 6, 1, { mat: 'bronze', u0: 2.2, u1: L - 2.2, fu: .36, fv: .8 });
    }
    cornice(attic, 99.9, 100.5, .35);
    dentils(attic, 100.9, .9);
    cornice(attic, 101.2, 102.6, 1.2);
    const eaves = offset(attic, .8);
    k.flat('trim', eaves, 102.6);
    const low = offset(attic, .35);
    k.loft('copper', low, 102.75, rect(7.2, 7.2, .4, .3), 112);
    k.flat('copper', rect(7.2, 7.2, .4, .3), 112);
    // Standing seams of the copper.
    if (near) { const top = rect(7.2, 7.2, .4, .3); low.forEach((p, i) => { const q = low[(i + 1) % 4], c = top[i], d = top[(i + 1) % 4]; for (let s = 0; s <= 8; s++) { const t = s / 8; k.beam('seam', [p[0] + (q[0] - p[0]) * t, 102.85, p[1] + (q[1] - p[1]) * t], [c[0] + (d[0] - c[0]) * t, 112.1, c[1] + (d[1] - c[1]) * t], .18, .18); } }); }
    k.within({ x: .4, z: .3 }, () => {
      const oct = (r) => outward(circle(r, 8, 0, 0, Math.PI / 8));
      k.prism('trim', oct(3.55), 111.6, 113.2, { bottom: true });
      k.walls('trim', oct(3.1), 113.2, 118.2, (i, L) => [{ u: L / 2, w: L * .46, y0: 113.9, y1: 117.3, arch: true, depth: .5, glass: 'glass', side: 'joint', keepDepth: true, steps: near ? 6 : 3 }]);
      cornice(oct(3.1), 117.9, 118.8, .55);
      k.lathe('trim', 0, 0, [[3.55, 118.8], [3.3, 119.2], [2, 119.8], [.4, 120.2], [0, 121]], 8, { facet: true, from: Math.PI / 8 });
    });
  });
  return k.finish();
}

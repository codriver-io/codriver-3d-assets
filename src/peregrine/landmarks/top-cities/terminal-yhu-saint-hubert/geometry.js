// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward } from './terminal-yhu-saint-hubert-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local axes: +z is the landside front, x runs along it; the terminal stands at 45 degrees to the street grid of the city.
const TURN = -.7545, FRONT = 52.2, AIR = -13.6;
const PORTALS = [-68, -13, 42, 97], GATES = [159.3, 116.6, 73.8, 32.9, -7.8, -50.6, -93.2, -134.7, -177.2];
const box = (x0, x1, z0, z1) => outward([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'slate' } }), { near } = k, by = near ? .14 : .35;
  const solid = (mat, x0, x1, y0, y1, z0, z1, skip = 'b') => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip });
  const land = (mat, z, x0, x1, y0, y1, nu, nv, o) => k.grid(mat, [x1, z], [x0, z], y0, y1, nu, nv, o), air = (mat, z, x0, x1, y0, y1, nu, nv, o) => k.grid(mat, [x0, z], [x1, z], y0, y1, nu, nv, o);

  k.within({ r: TURN }, () => {
    // --- low concourse and gate arm, one flat roof behind a parapet ----------------------------------------------------------
    const plan = outward([[-183.5, AIR], [150.2, AIR], [150.2, 36], [124, 36], [-110, 36], [-116.2, 36], [-116.2, -6.2], [-183.5, -6.2]]);
    k.walls('white', plan, 0, 8.2, null); k.flat('roof', plan, 8.2); k.band('steel', plan, 7.8, 8.2, .12);
    solid('white', 150.2, 159.3, 0, 6.4, -12, -5.8); solid('white', -129.1, -121.8, 0, 5.2, 30.3, 38.8); k.wall('white', [-121.8, 52.2], [-121.8, 36], 0, 8.2); k.wall('white', [-121.8, 36], [-116.2, 36], 0, 8.2);
    k.wall('white', [150.2, 36], [150.2, FRONT], 0, 8.2); k.flat('roof', box(-121.8, -110, 36, FRONT), 8.2); k.flat('roof', box(124, 150.2, 36, FRONT), 8.2);
    // --- front hall, taller ------------------------------------------------------------------------------------------------
    const h0 = -110, h1 = 124, top = 10.6; k.wall('white', [h0, 36], [h1, 36], 8.2, top); k.wall('white', [h0, FRONT], [h0, 36], 8.2, top); k.wall('white', [h1, 36], [h1, FRONT], 8.2, top); k.flat('roof', box(h0, h1, 36, FRONT), top);
    if (near) k.band('steel', box(h0, h1, 36, FRONT), top - .3, top, .1);
    air('glass', 36, h0 + 4, h1 - 4, 8.8, 10.2, near ? 38 : 13, 1, { fu: .8, fv: 1, by });
    k.wall('white', [150.2, FRONT], [-121.8, FRONT], 0, 8.2); k.wall('white', [h1, FRONT], [h0, FRONT], 8.2, top);
    // frieze of teal glass, dark glazing below, slate columns
    const spans = [h0 + 1, ...PORTALS.flatMap((x) => [x - 5.2, x + 5.2]), h1 - 1];
    for (let i = 0; i < spans.length; i += 2) {
      const a = spans[i], c = spans[i + 1], n = Math.round((c - a) / 2.5), m = Math.max(1, Math.round((c - a) / 9));
      land('teal', FRONT, a, c, 5.3, 7.7, near ? n : m, 1, { fu: near ? .965 : .99, fv: 1, by }); // left of the last entrance the glass stops after one bay and a blank wall of stone panels follows (photo w2)
      const g = i ? a : c - 9.5; land('glass', FRONT, g, c, .45, 4.2, Math.max(1, Math.round((c - g) / (c - a) * (near ? n : m))), near ? 2 : 1, { fu: .95, fv: .95, by });
      if (!i) land('panel', FRONT, -121.6, g - .3, .2, 4.5, near ? 10 : 1, near ? 2 : 1, { fu: near ? .985 : 1, fv: near ? .985 : 1, by });
      for (let j = 0; j <= m; j++) { const x = a + (c - a) * j / m; if (x < g - 1) continue; if (near || j % 2) solid('slate', x - .32, x + .32, 0, 4.6, FRONT, FRONT + .55, 'nb'); }
    }
    land('glass', FRONT, 126, 148, 1, 4, near ? 9 : 3, 1, { fu: .9, fv: 1, by }); 
    // stone-coloured portals
    for (const x of PORTALS) {
      for (const s of [-1, 1]) solid('beige', x + s * 4.1 - 1.1, x + s * 4.1 + 1.1, 0, 11.6, FRONT - .2, FRONT + 1.7, 'b');
      solid('beige', x - 3, x + 3, 7.6, 11.6, FRONT - .2, FRONT + 1.5, 'ew'); solid('beige', x - 5.5, x + 5.5, 10.9, 11.7, FRONT - .3, FRONT + 2, ''); solid('beige', x - 5.2, x + 5.2, top - .3, 11.05, FRONT - 3.2, FRONT - .2, 'bst'); k.flat('roof', box(x - 5.2, x + 5.2, FRONT - 3.2, FRONT - .2), 11.05);
      land('teal', FRONT + .1, x - 3, x + 3, 5.3, 7.5, near ? 3 : 1, 1, { fu: .96, fv: 1, by }); land('glass', FRONT + .1, x - 3, x + 3, .1, 3.3, near ? 4 : 1, 1, { fu: .92, fv: 1, by }); solid('slate', x - 3, x + 3, 3.4, 4.6, FRONT, FRONT + .5, 'n');
    }
    // the canopy along the whole front, on hangers, with a glass edge
    const c0 = -136, c1 = 149; solid('slate', c0, c1, 4.5, 5.15, FRONT + .5, FRONT + 5.6, 'bn'); solid('steel', c0, c1, 4.35, 5.25, FRONT + 5.6, FRONT + 6, ''); k.flat('beige', box(c0, c1, FRONT + .5, FRONT + 5.6), 4.5, false); k.wall('slate', [c0, FRONT + .5], [-121.8, FRONT + .5], 4.5, 5.15); solid('teal', c0, c1, 5.35, 5.45, FRONT + 5.4, FRONT + 7.4, 'n'); for (const x of [-134, -127]) solid('slate', x - .3, x + .3, 0, 4.5, FRONT + 1, FRONT + 1.6, 'bt');
    if (near) for (let i = 0; i <= 30; i++) { const x = -119.5 + i * (c1 + 118) / 30; k.beam('steel', [x, 5.1, FRONT + 5.2], [x, 8.8 - (x > h1 || x < h0 ? 1.1 : 0), FRONT + .1], .14); k.block('steel', [x, 5.05, FRONT + 6.3], [.2, .28, 2.2], { skip: '' }); }
    // --- roof plant --------------------------------------------------------------------------------------------------------
    solid('white', 70, 82, 7.8, 12.2, 27.5, 35.8); for (const [x, z, w, d] of [[-90, 12, 8, 3.4], [-40, 20, 9, 3.6], [-8, 6, 7, 3.2], [30, 22, 9, 3.6], [108, 14, 8, 3.4], [134, 4, 6, 3]]) solid('steel', x - w / 2, x + w / 2, 7.8, 10, z - d / 2, z + d / 2);
    // --- apron side: glazing between the gates, boarding bridges --------------------------------------------------------------
    for (let i = 0; i < GATES.length - 1; i++) { const a = GATES[i + 1] + 4.4, c = Math.min(149, GATES[i] - 8.4); if (c - a > 4) air('glass', AIR, a, c, 1.1, 5.6, Math.round((c - a) / (near ? 2.6 : 8)), near ? 2 : 1, { fu: .93, fv: .92, by }); }
    k.grid('glass', [150.2, 6], [150.2, 34], 1.2, 4.4, near ? 8 : 3, 1, { fu: .9, fv: 1, by });
    for (const x of GATES) {
      const px = x - 3.1, rx = x + 14.4; solid('white', px - 3.1, px + 3.1, 0, 7, AIR - 3.2, AIR + .1, 'bs'); solid('slate', px - 3.2, px + 3.2, 6.8, 7.1, AIR - 3.3, AIR, 'bs');
      solid('white', x - .1, rx - 1.2, 3.3, 6.1, AIR - 2.9, AIR - .4, 'w'); if (near) { k.grid('glass', [x, AIR - 2.9], [rx - 1.6, AIR - 2.9], 4.4, 5.4, 4, 1, { fu: .86, fv: 1, by }); }
      k.lathe('slate', rx, AIR - 1.4, [[.7, 0], [.7, 3.1], [2, 3.1], [2, 6.3], [0, 6.7]], near ? 12 : 6, { crisp: true });
      const z0 = AIR - 3, z1 = AIR - 30, mid = AIR - 15; solid('white', rx - 1.55, rx + 1.55, 3.4, 6.1, mid, z0, ''); solid('steel', rx - 1.3, rx + 1.3, 3.6, 5.9, z1, mid, 's'); solid('white', rx - 1.9, rx + 1.9, 3, 6.3, z1 - 3.4, z1, '');
      for (const s of [-1, 1]) k.grid('glass', s < 0 ? [rx - 1.55, z0 - .6] : [rx + 1.55, mid + .6], s < 0 ? [rx - 1.55, mid + .6] : [rx + 1.55, z0 - .6], 4.5, 5.5, near ? 4 : 1, 1, { fu: .84, fv: 1, by });
      for (const s of [-.9, .9]) k.beam('slate', [rx + s, .3, z1 + 2.4], [rx + s, 3.6, z1 + 2.4], .42); if (near) { solid('slate', rx - 1.5, rx + 1.5, .1, .9, z1 + 1.8, z1 + 3, ''); k.grid('glass', [rx - 1.9, z1 - 3.4], [rx + 1.9, z1 - 3.4], 4, 5.8, 1, 1, { fu: .8, fv: 1, by }); }
    }
  });
  return k.finish();
}

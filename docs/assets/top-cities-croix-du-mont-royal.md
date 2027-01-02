# Croix du Mont-Royal

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

The 31.4 m steel lattice cross of 1924 on the summit of Mount Royal, on its perforated-screen base, outlined by white lamps at night.

Architect and year: Pierre Dupaigne (design); Gascon and Parent (supervising architects); Dominion Bridge (steel), 1924; base of 2007–2009 by Luce Lafontaine.

- [Croix du Mont-Royal (Wikipédia)](https://fr.wikipedia.org/wiki/Croix_du_mont_Royal)
- [Mount Royal Cross (Wikipedia)](https://en.wikipedia.org/wiki/Mount_Royal_Cross)
- [Ville de Montréal, Croix du Mont-Royal](https://montroyal.montreal.ca/patrimoine-artistique-commemoratif/croix-du-mont-royal)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Croix du mont Royal.jpg — The Cosmonaut — CC BY-SA 2.5 ca; comparison only](https://commons.wikimedia.org/wiki/File:Croix_du_mont_Royal.jpg)
- [Mount-royal-cross-purple.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mount-royal-cross-purple.jpg)
- [Cross @ Mount Royal @ Ville-Marie @ Montreal (30328472241).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cross_@_Mount_Royal_@_Ville-Marie_@_Montreal_(30328472241).jpg)
- [Cross @ Mount Royal @ Ville-Marie @ Montreal (30117582720).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cross_@_Mount_Royal_@_Ville-Marie_@_Montreal_(30117582720).jpg)
- [Montreal cross.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal_cross.jpg)
- [RueRachelEst.jpg — Dean Bere — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:RueRachelEst.jpg)
- [Curved tree - panoramio.jpg — Jiaqian AirplaneFan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Curved_tree_-_panoramio.jpg)
- [Croix du mont Royal August 2017 01.jpg — Arild Vågen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Croix_du_mont_Royal_August_2017_01.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5879, 45.50884]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| height | 31.4 m | Wikipedia / OSM height tag |
| arm span | 11 m | Wikipedia |
| depth | 2.4 m | city heritage page (2.50 m) |
| arm, collar and base levels | 26.0–28.3 m, 9.2–10.6 m, base radius 6.6 m | fitted on a ground photo and checked on the aerial |
| arm axis | bearing 139.4° (faces north-east) | NRCan HRDEM LiDAR |

Replaced provider objects: none.

## Modelling choices and limits

Real lattice members (four chords, X bracing) for the upright and arms; the 2007–2009 perforated shroud as ribbed panel sheets with gaps, two arched passages and one open lattice window a face; lamps as small octahedra along both faces.

The perforated sheets are drawn as solid pale panels with joints; the lamp count and lattice panel count are estimated from photos; no fence is drawn (current photos show none). Far LOD uses heavier members and fewer, larger lamps so the cross reads from kilometres away.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks croix-du-mont-royal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/croix-du-mont-royal/croix-du-mont-royal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids croix-du-mont-royal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5326 | 5 | 91484 |
| far | 3478 | 5 | 63224 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**

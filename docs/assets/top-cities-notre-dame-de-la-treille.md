# Cathédrale Notre-Dame-de-la-Treille

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lille, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Lille's cathedral, begun in 1854 and closed in 1999 by a contemporary front: a grey stone screen round a thirty-metre ogive of translucent marble slabs in a steel arch, with a painted glass rose, before a neo-Gothic nave, transept and crown of chapels under steep slate roofs.

Architect: Charles Leroy (died 1879) after the 1856 competition; west front Pierre-Louis Carlier (living, 1999) with engineer Peter Rice (died 1992), glass by Ladislas Kijno (died 2012).

- [Cathédrale Notre-Dame-de-la-Treille](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Notre-Dame-de-la-Treille_de_Lille)
- [OSM mapped outline (way 150546984)](https://www.openstreetmap.org/way/150546984)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Notre-Dame Treille Lille 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_Treille_Lille_1.jpg)
- [Cathédrale Notre-Dame-de-la-Treille de Lille 12.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame-de-la-Treille_de_Lille_12.jpg)
- [Lille ND de la treille 2.jpg — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_ND_de_la_treille_2.jpg)
- [Lille ND treille cote.jpg — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_ND_treille_cote.jpg)
- [Lille ND treille ouest.JPG — Velvet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_ND_treille_ouest.JPG)
- [Lille cathedrale ND de la treille salle capitulaire.jpg — Velvet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_cathedrale_ND_de_la_treille_salle_capitulaire.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.062361, 50.639972]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Vessel | ridge 37.5 m, eaves 27.1 m, 13.8 m wide | IGN LiDAR HD profiles |
| Front | 28.4 m wide, gable 38.2 m, podium 2.4 m | IGN LiDAR HD, photographs |
| Marble ogive | about 9.8 m by 29 m | published height of 30 m, photographs |
| Transept | 27 m wide, 63 m over the porches | OpenStreetMap outline |
| Lady Chapel | 11.2 m wide, ridge about 23 m | OpenStreetMap, IGN LiDAR HD |

Replaced provider objects: way/150546984. The model owns the mapped cathedral and the steps before its front.

## Modelling choices and limits



Tracery, balustrades and pinnacles are reduced to their main members. Both transept fronts are unfinished in reality and are drawn as plain masses; the south flank of the choir is hidden by trees in every photograph found and follows the aerial survey. The old brick bell tower beside the cathedral stays with the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks notre-dame-de-la-treille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/notre-dame-de-la-treille/notre-dame-de-la-treille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids notre-dame-de-la-treille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12580 | 12 | 172720 |
| far | 2617 | 8 | 45408 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**

# Palais de la Bourse

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The chamber of commerce building of 1860 between the place des Cordeliers and the place de la Bourse. The model shows its golden stone fronts with arcades and pedimented windows, four corner pavilions under steep slate roofs, the clock pavilion with its open lantern on the south side, the twin stairs in front of it, and the glazed roof of the great hall between two courts.

Architect: René Dardel, 1856–1860.

- [Wikipedia: Palais de la Bourse (Lyon)](https://fr.wikipedia.org/wiki/Palais_de_la_Bourse_%28Lyon%29)
- [OSM mapped outline (62268058)](https://www.openstreetmap.org/way/62268058)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lyon 2e - Rue de la Bourse, vers le sud, palais de la Bourse.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_2e_-_Rue_de_la_Bourse,_vers_le_sud,_palais_de_la_Bourse.jpg)
- [Monographie du Palais du Commerce élevé à Lyon (René Dardel, 1868) - Campanile (planche XI).jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Monographie_du_Palais_du_Commerce_%C3%A9lev%C3%A9_%C3%A0_Lyon_%28Ren%C3%A9_Dardel,_1868%29_-_Campanile_%28planche_XI%29.jpg)
- [Palais Bourse - Lyon II (FR69) - 2026-03-07 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Bourse_-_Lyon_II_%28FR69%29_-_2026-03-07_-_1.jpg)
- [Palais Bourse - Lyon II (FR69) - 2026-03-07 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Bourse_-_Lyon_II_%28FR69%29_-_2026-03-07_-_2.jpg)
- [Palais Bourse - Lyon II (FR69) - 2026-03-07 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Bourse_-_Lyon_II_%28FR69%29_-_2026-03-07_-_3.jpg)
- [Place de la Bourse (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_de_la_Bourse_%28Lyon,_2026%29.jpg)
- [Palais de la Bourse (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_la_Bourse_%28Lyon,_2026%29.jpg)
- [Palais Bourse - Lyon II (FR69) - 2026-08-23 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Bourse_-_Lyon_II_%28FR69%29_-_2026-08-23_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.83638889, 45.76388889]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 58 x 65 m | mapped outline, checked on the air photograph |
| Cornices | 8, 17 and 24 m | estimated from photographs against the LiDAR heights |
| Corner pavilions | ridge 34.8 m, chimneys 37.5 m | measured on LiDAR |
| Side wings | eaves 23.4 m, ridge 27.4 m | measured on LiDAR |
| Great hall | 23.4 to 28 m | measured on LiDAR |
| Lantern | platform 35 m, tip 46 m | platform measured on LiDAR; tip estimated from photographs |

Replaced provider ways: 62268058. 

## Modelling choices and limits

The block is set out as one ring with its shallow projections; the third storey, the roofs and the lantern stand on it as separate volumes. Windows are true openings in the near model and flush panels in the far one.

The sculpture (cartouches, caryatids, the clock group, the fountain relief) is reduced to rounded masses. The bays of the long side fronts are assumed to be nine, since trees hide them in the photographs. The lettering on the fronts is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-la-bourse-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-la-bourse-lyon/palais-de-la-bourse-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-la-bourse-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 26,743 | 11 | 363,044 |
| far | 5,503 | 8 | 78,688 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**

# Citadelle et Lion de Belfort

Original procedural exterior, Belfort, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The Lion of Belfort, Auguste Bartholdi’s red sandstone relief of 1880, 19 m long and 10.6 m high, on its terrace under the limestone cliff, with the barracks and horseshoe rampart of Vauban’s and Haxo’s citadel 67 m above the town.

**Architect:** Lion: Auguste Bartholdi, 1875–1880 (died 1904). Citadel: Vauban from 1687, barracks and rampart by François Nicolas Benoît Haxo from 1817 (died 1838).

- [Citadelle et Lion de Belfort, Wikipedia](https://fr.wikipedia.org/wiki/Lion_de_Belfort)
- [OSM mapped outline (way 34588114)](https://www.openstreetmap.org/way/34588114)
- [OSM mapped outline (way 79762702)](https://www.openstreetmap.org/way/79762702)
- [OSM mapped outline (way 79764198)](https://www.openstreetmap.org/way/79764198)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [France-90-Belfort-Lion et chateau.jpg — author unnamed — CC BY-SA 2.0 fr; comparison only](https://commons.wikimedia.org/wiki/File:France-90-Belfort-Lion_et_chateau.jpg)
- [LionBelfortEtChateau.jpg — Jean-Christophe BENOIST — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:LionBelfortEtChateau.jpg)
- [Belfort Festung Löwe von Belfort 1.JPG — Zairon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Belfort_Festung_L%C3%B6we_von_Belfort_1.JPG)
- [Leul din Belfort (2015).jpg — F.hilbert — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Leul_din_Belfort_(2015).jpg)
- [Belfort - Lion.jpg — Clément293 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Belfort_-_Lion.jpg)
- [Caserne & Sculpture Lion Citadelle - Belfort (FR90) - 2026-10-01 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Caserne_%26_Sculpture_Lion_Citadelle_-_Belfort_(FR90)_-_2026-10-01_-_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.86456,47.63664]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Lion | 19.06 × 10.56 m | Published size (Wikipedia) |
| Barracks | 52.7 × 15.4 m, roof 67 m above the town side | OSM way 34588114; LiDAR HD, base 359 m |
| Lion terrace | 27.2 m | LiDAR |
| Cliff, slopes and rampart | 25 cross-sections, plateau 56–57 m, rampart crest 65 m | LiDAR ground and surface models |

Replaced mapped objects: way 34588114, way 79762702, way 79764198. The barracks, the courtyard rampart, the cliff face and the lion with its terrace. The outer enclosures, ditches and gates of the citadel are left out.

## Modelling choices and limits

y = 0 is the town side, so on the flat map the hill rises whole from the streets, with raked slopes at both ends and behind. In Full 3D world the land takes over behind and beside it.

The lion is a simplified figure. The rear slope of the hill does not exist: the citadel plateau runs on there. The lower bastions in front of the terrace, the flag and trees are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks citadelle-lion-belfort`
- Focused test: `node --test src/peregrine/landmarks/top-cities/citadelle-lion-belfort/citadelle-lion-belfort.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids citadelle-lion-belfort --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4696 | 9 | 89760 |
| far | 1582 | 8 | 40576 |

**Cityscape: not tested. Full 3D world: not tested.**

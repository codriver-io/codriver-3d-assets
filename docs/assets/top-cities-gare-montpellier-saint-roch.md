# Gare de Montpellier-Saint-Roch

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, place Auguste-Gibert, Montpellier, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The main station of Montpellier: a pale stone front of 1844 with a Doric portico of eight columns and a sculpted clock, set below a modern station deck over the tracks, with planted low pavilions on both sides of a 200 m long pointed vault in blue-grey metal and glass.

Architect: Charles Didion for the station of 1844; renovation and roofed hall 2013–2014, AREP: Jean-Marie Duthilleul (reported to have died in November 2026), Etienne Tricaud and F. Bonnefille. 

- [Wikipedia: Gare de Montpellier-Saint-Roch](https://fr.wikipedia.org/wiki/Gare_de_Montpellier-Saint-Roch)
- [Wikipedia: Jean-Marie Duthilleul](https://fr.wikipedia.org/wiki/Jean-Marie_Duthilleul)
- [OSM mapped outline (way 1164077689)](https://www.openstreetmap.org/way/1164077689)
- [OSM mapped outline (way 1164077696)](https://www.openstreetmap.org/way/1164077696)
- [OSM mapped outline (way 75398190)](https://www.openstreetmap.org/way/75398190)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Montpellier (34) Gare de Montpellier-Saint-Roch 337.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_(34)_Gare_de_Montpellier-Saint-Roch_337.jpg)
- [Gare saint roch Montpellier.jpg — G.Mannaerts — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_saint_roch_Montpellier.jpg)
- [La gare de Montpellier Saint-Roch - Le hall (Mai 2016).jpg — Gares&connexions279 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_gare_de_Montpellier_Saint-Roch_-_Le_hall_(Mai_2016).jpg)
- [Montpellier - Gare de Montpellier-Saint-Roch (29875019875).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_-_Gare_de_Montpellier-Saint-Roch_(29875019875).jpg)
- [(MONTPELLIER,FR84) (14936384221).jpg — jean-louis Zimmermann from Orange, FRANCE — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:(MONTPELLIER,FR84)_(14936384221).jpg)
- [Gare Saint Roch de Montpellier.jpg — MyeDesign — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint_Roch_de_Montpellier.jpg)
- [Flickr - IngolfBLN - Montpellier - Gare de Saint-Roch (18).jpg — IngolfBLN — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Flickr_-_IngolfBLN_-_Montpellier_-_Gare_de_Saint-Roch_(18).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.880985,43.604642]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall roof | 201 × 15 m, crown 19.2 m | IGN LiDAR HD sections; Wikipedia gives a length of 200 m |
| Station deck | 6.6 m, pavilion roofs 10.6 m | LiDAR HD |
| 1844 front | 88 m long, wall 8.0 m, wings 4.9 m | OSM way 1164077689 and LiDAR HD |
| Portico | 8 columns at 3.2 m, 5.4 m high | counted and scaled on photographs |
| Service wing | 65 × 11 m, 7.4 m | OSM way 1164077696 and LiDAR HD |

Replaced provider ways: 1164077689, 1164077696, 75398190, 75395880. 

## Modelling choices and limits

The open wells between the pavilions follow the LiDAR heights. The vault is drawn at the slightly lopsided section measured in the LiDAR.

Lettering, operator signs, escalators, café terraces and tracks are left out. The sculpture round the clock is reduced to a plinth, scrolls and swags. The rear side of the deck was not covered by the photographs: its openings are regular and assumed. The ground behind the station is about 1.6 m higher than the square; the model stands on the level of the square.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-montpellier-saint-roch`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-montpellier-saint-roch/gare-montpellier-saint-roch.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-montpellier-saint-roch --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11666 | 11 | 172664 |
| far | 3042 | 8 | 52168 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

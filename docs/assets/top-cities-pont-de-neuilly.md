# Pont de Neuilly

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Neuilly-sur-Seine, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The road and metro bridge between Neuilly and La Défense: two wide shallow steel arches, 87 and 67 m, with rows of white posts, meeting on the island of Puteaux between dressed-stone abutments and monumental stairs.

**Architect:** Louis-Alexandre Lévy (architect), Daydé (contractor), inaugurated in 1942 and widened in 1988–1992 for metro line 1. Lévy’s year of death was not confirmed.

- [Pont de Neuilly (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_de_Neuilly)
- [OSM mapped outline (way 374018328)](https://www.openstreetmap.org/way/374018328)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont de Neuilly & La Défense.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Neuilly_%26_La_D%C3%A9fense.jpg)
- [Pont de Neuilly 001.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Neuilly_001.JPG)
- [Pont de Neuilly 003.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Neuilly_003.JPG)
- [Pont de Neuilly - Avril 2012 (3).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Neuilly_-_Avril_2012_%283%29.JPG)
- [Pont de Neuilly, Hauts-de-Seine.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Neuilly%2C_Hauts-de-Seine.jpg)
- [Pont Neuilly - Neuilly-sur-Seine (FR92) - 2026-11-21 - 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Neuilly_-_Neuilly-sur-Seine_%28FR92%29_-_2026-11-21_-_1.jpg)
- [Neuilly-sur-Seine - Pont de Neuilly1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Neuilly-sur-Seine_-_Pont_de_Neuilly1.jpg)
- [Pont Neuilly - Puteaux (FR92) - 2023-09-16 - 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Neuilly_-_Puteaux_%28FR92%29_-_2023-09-16_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2541, 48.8868]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Deck | 211 by 46 m | OSM bridge outline |
| Road above the quay | 7.8 m | LiDAR 36.2 m against 28.4 m |
| West arch | 87 m | Wikipedia, OSM outline |
| East arch | 67 m | Wikipedia, OSM outline |

Replaced provider ways: 4450273, 1445447555, 263936625, 28302023, 529035237, 374018328.

## Modelling choices and limits

The road is 7.8 m above the quay and the river 4.7 m below the quay.

Road signs, traffic lights, the statue of Perronet and the underpasses on the banks are left out.

## Road fitting

212 m from street to street; the road rises to 0.1 m over the line between its two ends, 0.0 % at the steepest. The structure reaches 14.1 m below the streets, and 12.0 m above them with its lamps and railings. Axis, carriageways and road height: `pont-de-neuilly-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets. The mapped carriageways lie slightly askew to the surveyed deck, so the metro strip is drawn 0.8 m beside its surveyed place, between the mapped lanes.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-neuilly`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-neuilly/pont-de-neuilly.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-neuilly --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7832 | 9 | 262436 |
| far | 2416 | 7 | 95900 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**

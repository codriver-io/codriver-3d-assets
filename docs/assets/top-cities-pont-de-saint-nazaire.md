# Pont de Saint-Nazaire

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Saint-Nazaire, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The 3,356 m road bridge over the mouth of the Loire, opened in 1975: an S-shaped line of paired concrete piers rising to a 404 m cable-stayed span between two red and white steel pylons.

- [Wikipédia: Pont de Saint-Nazaire](https://fr.wikipedia.org/wiki/Pont_de_Saint-Nazaire)
- [OSM mapped outline (way 1470267392)](https://www.openstreetmap.org/way/1470267392)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [St-Nazaire-pont2.jpg — Yves LC — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:St-Nazaire-pont2.jpg)
- [Saint-Nazaire-Bruecke Pylon.jpg — Wladyslaw — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Nazaire-Bruecke_Pylon.jpg)
- [Pont de Saint-Nazaire depuis St-Brévin 4.jpg — Yann (talk) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Saint-Nazaire_depuis_St-Br%C3%A9vin_4.jpg)
- [Pont de Saint-Nazaire 06.JPG — Wikineptune — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Saint-Nazaire_06.JPG)
- [Pont de Saint-Nazaire 02.JPG — Wikineptune — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Saint-Nazaire_02.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-2.1669, 47.2806]. Local flat-map y=0 is the low land at both ends (about 1.9 m above the French levelling datum); the road surface is 5.3 m up at the north abutment and 6.4 m at the south, with its crest at 61.8 m. Mean water lies about 2 m below; piers stop 0.4 m under y=0. No Mercator scaling.

Road: the first and last 190 m of the viaducts come down to the road, because neither the flat map nor the open terrain has the 5.3 and 6.4 m high embankments behind the real abutments (6.1 % at the steepest; the real approach climbs 2 to 5 %). Between them the deck keeps its surveyed height. Retaining walls stand where the deck is under 4.6 m, piers beyond. Terrain policy `absolute-deck`: river and banks keep their own terrain and the piers reach it; no ground is flattened.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 3,356 m published, 3,347 m drawn between the abutment joints | published; LiDAR |
| Main spans | 158 + 404 + 158 m | published; the north pylon was found within 0.5 m of it on LiDAR |
| Viaduct spans | 22 and 30 of 50.7 m | published |
| Deck width | 14 m on the viaducts, 15 m on the steel spans | published and LiDAR |
| Road surface at the crest | 61.8 m above local grade | LiDAR |
| Pylon heads | 125 m above local grade, 130 m above the lowest water | published |
| Stays | 72 in four fans | published |
| Main piers | 24.6 by 7.4 m | LiDAR and aerial photograph |
| Pylon bands | eleven, red at foot and head | photograph |

Replaced provider ways: 1470267392.

## Modelling choices and limits

The deck line and its height are measured on LiDAR, because the mapped outline lies up to 5 m beside the real deck.

Stay anchor distances, the section of the girders and the H-shaped piers are estimated from photographs and the published counts. Bearings, the measuring gear on the pylons and road signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-saint-nazaire`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-saint-nazaire/pont-de-saint-nazaire.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-saint-nazaire --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 35344 | 11 | 932412 |
| far | 5340 | 7 | 176152 |

**Cityscape: not tested yet. Full 3D world: not tested yet.**

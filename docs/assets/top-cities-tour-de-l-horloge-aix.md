# Tour de l’Horloge and Hôtel de Ville, Aix-en-Provence

Original procedural exterior, place de l’Hôtel-de-Ville, Aix-en-Provence, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The clock tower of the old town gate, golden stone over an arched street with its clock, astronomical dial and wrought-iron bell cage, joined to the seventeenth-century town hall with its columned doorway, iron balcony and closed courtyard.

Architect: tower 1510; town hall by Pierre Pavillon, 1655–1678 (historical). 

- [Wikipedia: Hôtel de ville d’Aix-en-Provence](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_d%27Aix-en-Provence)
- [OSM mapped outline (way 1136566230)](https://www.openstreetmap.org/way/1136566230)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aix-en-Provence-Hôtel de Ville.jpg — Gilbertus — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-en-Provence-H%C3%B4tel_de_Ville.jpg)
- [12 PAC - Bouches-du-Rhône - Aix-en-Provence - Hotel de ville (2012-06-03 12-32-12).jpg — Johan Allard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:12_PAC_-_Bouches-du-Rh%C3%B4ne_-_Aix-en-Provence_-_Hotel_de_ville_(2012-06-03_12-32-12).jpg)
- [Aix en Provence Town hall main door detail.JPG — JiriMatejicek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence_Town_hall_main_door_detail.JPG)
- [Aix-en-Provence - Hôtel de ville-bjs080807-06.jpg — Bjs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-en-Provence_-_H%C3%B4tel_de_ville-bjs080807-06.jpg)
- [Aix-en-Provence 20110930 08.jpg — Georges Seguin (Okki) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-en-Provence_20110930_08.jpg)
- [Aix-en-Provence-FR-13-ruelle & tour communale-a1.jpg — François GOGLINS — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-en-Provence-FR-13-ruelle_%26_tour_communale-a1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.4475,43.5298]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 7.2 × 5.8 m, turned −13.5°, platform 27.4 m, iron cage to 33 m | IGN LiDAR HD, OSM part, cage by photograph |
| Tower gallery | 18.6 m | Scaled on photographs against the measured platform |
| Town hall front | 37 m, parapet 17.5 m | IGN LiDAR HD |
| Courtyard | 18 × 15 m, open to the sky | IGN LiDAR HD |

Replaced provider ways: 1136566230. 

## Modelling choices and limits

The landmark is the pair: the tower stands against the corner of the town hall and the two are always seen together. The fronts on the side streets are regular rows of windows, because no photograph shows them whole.

The figures beside the clock, the season figure and the bust over the door are plain silhouettes. The dials carry hands but no numerals. Flags and the façade’s carved garlands are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-de-l-horloge-aix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-de-l-horloge-aix/tour-de-l-horloge-aix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-de-l-horloge-aix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,568 | 10 | 111,856 |
| far | 2,103 | 7 | 36,652 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

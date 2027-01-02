# Église Saint-Germain-des-Prés

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The oldest church of Paris: the 11th-century west tower with its paired belfry openings and slate spire, a Romanesque nave, the stumps of the two choir towers and the early Gothic choir (1163) with some of the first flying buttresses.

Medieval; restored in the 19th century by Étienne-Hippolyte Godde and Victor Baltard (died 1874).

- [Abbaye de Saint-Germain-des-Prés, Wikipedia (dates, parts)](https://fr.wikipedia.org/wiki/Abbaye_de_Saint-Germain-des-Pr%C3%A9s)
- [OSM mapped outline (62287173)](https://www.openstreetmap.org/way/62287173)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Abbeysaintgermaindespres.jpg — RyanMcK at English Wikipedia — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Abbeysaintgermaindespres.jpg)
- [Abbey of Saint-Germain-des-Prés 002.JPG — Moonik — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Abbey_of_Saint-Germain-des-Pr%C3%A9s_002.JPG)
- [A church in Paris.jpg — Intermittentgardener — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A_church_in_Paris.jpg)
- [Exterior Saint Germain des Prés 02.JPG — Miguel Hermoso Cuesta — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_Saint_Germain_des_Pr%C3%A9s_02.JPG)
- [P1240230 Paris VI eglise St-Germain clocher rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1240230_Paris_VI_eglise_St-Germain_clocher_rwk.jpg)
- [Eglise de Saint-Germain-des-Prés @ Paris (31331732320).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_Saint-Germain-des-Pr%C3%A9s_@_Paris_(31331732320).jpg)
- [Englise St Germain des Pres 聖哲曼教堂 - panoramio.jpg — lienyuan lee — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Englise_St_Germain_des_Pres_%E8%81%96%E5%93%B2%E6%9B%BC%E6%95%99%E5%A0%82_-_panoramio.jpg)
- [Eglise St-Germain-des-Prés 15 (IFF15), G.11426.jpg — Delauney, Alfred Alexandre (Gouville-sur-Mer, 13–07–1830 - Nanteuil-sur-Marne, 25–06–1894) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_St-Germain-des-Pr%C3%A9s_15_(IFF15),_G.11426.jpg)
- [Eglise de Saint-Germain des Près, reste d'une chapelle. 6ème arrondissement, Paris, PH17888.jpg — Emonts ou Emonds, Pierre (Aix-la-Chapelle, 29–03–1831 - après 1912), photographe — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_Saint-Germain_des_Pr%C3%A8s,_reste_d%27une_chapelle._6%C3%A8me_arrondissement,_Paris,_PH17888.jpg)
- [Extérieur de l'église Saint-Germain-des-Prés, Paris, 2024 04.jpg — Ibex73 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ext%C3%A9rieur_de_l%27%C3%A9glise_Saint-Germain-des-Pr%C3%A9s,_Paris,_2024_04.jpg)
- [Extérieur de l'église Saint-Germain-des-Prés, Paris, 2024 08.jpg — Ibex73 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ext%C3%A9rieur_de_l%27%C3%A9glise_Saint-Germain-des-Pr%C3%A9s,_Paris,_2024_08.jpg)
- [Extérieur de l'église Saint-Germain-des-Prés, Paris, 2024 12.jpg — Ibex73 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ext%C3%A9rieur_de_l%27%C3%A9glise_Saint-Germain-des-Pr%C3%A9s,_Paris,_2024_12.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.334,48.854]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 9.6 m square, masonry to 43.8 m, spire to 55.2 m | LiDAR 44 and 55.4 |
| Nave | 37 m long, eaves 17.5 m, ridge 25.5 m | LiDAR |
| Transept | 31 m, ridge 25.8 m | LiDAR 26 |
| Choir | ridge 25.2 to 24.6 m, round end at x = 43 m | LiDAR |
| Choir tower stumps | 21 m, roofs to 23.2 m | LiDAR 21.8 |
| Axial chapel | reaches x = 57 m | LiDAR and OSM |

Replaced provider ways: 62287173. 

## Modelling choices and limits

The nave keeps round-headed windows and the choir pointed ones, as the real church does.

Carved capitals, tracery and the statues of the porch are simplified. The presbytery and the chapel of Saint-Symphorien beside the tower stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-germain-des-pres`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-germain-des-pres/eglise-saint-germain-des-pres.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-germain-des-pres --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10177 | 10 | 142664 |
| far | 2674 | 7 | 43332 |

**Cityscape: verified. Full 3D world: verified.**

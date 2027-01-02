# Casino Grand Cercle

Original procedural exterior, Aix-les-Bains, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The casino of the spa town of Aix-les-Bains, opened in 1850. The model shows the open porch with its three great arches, engaged columns and urns, the long two-storey front with its balustrade, the south pavilion with round windows, wreathed medallions and an iron veranda, the north pavilion with its roof lantern, and behind them the slate dome of the middle hall between two glazed domes, and the theatre wing.

Architect: Charles-Bernard Pellegrini, 1849, enlarged with two side pavilions and a theatre later in the nineteenth century.

- [Wikipedia: Casino Grand-Cercle](https://fr.wikipedia.org/wiki/Casino_Grand-Cercle)
- [OSM mapped outline (71301415)](https://www.openstreetmap.org/way/71301415)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aix-les-Bains - Casino 1.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_-_Casino_1.jpg)
- [Aix-les-Bains - Casino 4.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_-_Casino_4.jpg)
- [Aix-les-Bains - Casino 5.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_-_Casino_5.jpg)
- [Aix-les-Bains - Casino 6.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_-_Casino_6.jpg)
- [Aix-les-Bains Casino Extérieur 3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_3.jpg)
- [Aix-les-Bains Casino Extérieur 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_1.jpg)
- [Aix-les-Bains Casino Extérieur 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_2.jpg)
- [Aix-les-Bains Casino Extérieur 4.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_4.jpg)
- [Aix-les-Bains Casino Extérieur 5.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_5.jpg)
- [Aix-les-Bains Casino Extérieur 6.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_Casino_Ext%C3%A9rieur_6.jpg)
- [Aix-les-Bains (Savoie) - Casino Grand-Cercle.jpg — Morio60 — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_%28Savoie%29_-_Casino_Grand-Cercle.jpg)
- [Aix-les-Bains (Savoie) - Casino Grand-Cercle - 51645338057.jpg — Morio60 — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-les-Bains_%28Savoie%29_-_Casino_Grand-Cercle_-_51645338057.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.91388889, 45.68888889]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole building | about 95 x 107 m | OpenStreetMap outline |
| Porch | 8 x 6 m, cornice 9.1 m, attic 10.6 m | measured on LiDAR |
| Front | roof 8.2 m, balustrade 8.4 m | measured on LiDAR |
| Pavilions | 13.1 m (south), 12.3 m with a lantern to 15.6 m (north) | measured on LiDAR |
| Middle dome and glass domes | 19.7 m and 14.3 m | measured on LiDAR |
| Theatre wing | 14.8 to 19.4 m | measured on LiDAR |
| Arches, windows, columns and ornament |  | scaled from photographs |

Replaced provider ways: 71301415. 

## Modelling choices and limits

y=0 is the forecourt; the street along the south side lies about 3 m lower, so the south walls reach down to it. The dome of the middle hall is drawn with its curved slate sides and flat top as measured.

Only the street side is well photographed: windows on the west, on the north and on the theatre wing are simple guesses under measured roofs. The rounded bay on the west lies outside the LiDAR tile, so its height is an estimate. Lettering, flags, trees in the urns and garden sculptures are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks casino-grand-cercle`
- Focused test: `node --test src/peregrine/landmarks/top-cities/casino-grand-cercle/casino-grand-cercle.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids casino-grand-cercle --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21,646 | 14 | 306,812 |
| far | 5,005 | 8 | 77,292 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**

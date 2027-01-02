# Grande Galerie de l'Évolution

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The zoology gallery of the Jardin des Plantes (Jules André, 1889): a long stone front with eleven tall windows between columns, two corner pavilions under square slate domes, and the white roof of the great glazed hall behind.

Jules André (1819–1890), 1877–1889. The 1994 refurbishment by Paul Chemetov (1928–2024) and Borja Huidobro is inside the building and is not modelled.

- [Grande galerie de l'Évolution, Wikipedia (history, architects)](https://fr.wikipedia.org/wiki/Grande_galerie_de_l%27%C3%A9volution)
- [OSM mapped outline (83913793)](https://www.openstreetmap.org/way/83913793)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grande galerie de l'Evolution.jpg — Enrevseluj — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_galerie_de_l%27Evolution.jpg)
- [Paris 75005 Grande Galerie de l'Evolution 20110707.jpg — Alvesgaspar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75005_Grande_Galerie_de_l%27Evolution_20110707.jpg)
- [Paris 75005 Grande Galerie de l'Evolution 20070804.jpg — Benh LIEU SONG — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75005_Grande_Galerie_de_l%27Evolution_20070804.jpg)
- [Paris 75005 Grande Galerie de l'Evolution 20060409.jpg — Stephane Bortzmeyer &lt;stephane+wp@bortzmeyer.org&gt; — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75005_Grande_Galerie_de_l%27Evolution_20060409.jpg)
- [Paris 75005 Grande Galerie de l'Evolution facade detail 20110422.jpg — besopha — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75005_Grande_Galerie_de_l%27Evolution_facade_detail_20110422.jpg)
- [Paris 75005 Grande Galerie de l'Evolution roof 20160807.jpg — Baptiste Lafontaine from Bordeaux, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75005_Grande_Galerie_de_l%27Evolution_roof_20160807.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3564,48.8422]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 92 × 74 m | OSM way and LiDAR |
| Front cornice | 20 m; parapet 21 m | LiDAR |
| Hall roof | 30.3 m | LiDAR |
| Corner domes | 30.2 m, with finials and masts above | LiDAR and photographs |

Replaced provider ways: 83913793. 

## Modelling choices and limits

The two corner domes and the row of tall windows are what a driver knows from the garden and from rue Buffon, so they carry the detail; the hall behind is simple roofs at measured heights.

The scientists in the medallions and the names in the frieze are plain relief without lettering. The neighbouring museum buildings stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grande-galerie-de-l-evolution`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grande-galerie-de-l-evolution/grande-galerie-de-l-evolution.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grande-galerie-de-l-evolution --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7714 | 12 | 119292 |
| far | 2023 | 7 | 35320 |

**Cityscape: verified. Full 3D world: verified.**

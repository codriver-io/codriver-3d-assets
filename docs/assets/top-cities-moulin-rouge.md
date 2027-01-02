# Moulin Rouge

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The cabaret opened in 1889 on Boulevard de Clichy. Its red mill with four lattice sails stands on the roof of a low front, beside a rounded marquee and a striped lantern.

Architect: Adolphe-Léon Willette (1889 mill); rebuilt after the 1915 fire (1921-1925). Old design; the name and signs are trademarks and are not drawn.

- [Wikipedia: Moulin Rouge](https://fr.wikipedia.org/wiki/Moulin_Rouge)
- [OSM mapped outline (way 77806977)](https://www.openstreetmap.org/way/77806977)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Moulin rouge.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Moulin_rouge.jpg)
- [Moulin-Rouge 2009.jpg — Nicolas Richoffer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Moulin-Rouge_2009.jpg)
- [Moulin Rouge, Paris April 2011.jpg — Christine Zenino — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Moulin_Rouge,_Paris_April_2011.jpg)
- [Paris 75018 Boulevard de Clichy no 82 Moulin Rouge 20161030.jpg — Roi Roiability — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75018_Boulevard_de_Clichy_no_82_Moulin_Rouge_20161030.jpg)
- [Paris 75018 Boulevard de Clichy no 82 Moulin Rouge 20160907.jpg — Hop Phan from Vancouver, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75018_Boulevard_de_Clichy_no_82_Moulin_Rouge_20160907.jpg)
- [Paris 75018 Boulevard de Clichy no 82 Moulin Rouge 20180215.jpg — Mario Sánchez Prada from London, United Kingdom — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_75018_Boulevard_de_Clichy_no_82_Moulin_Rouge_20180215.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3323, 48.8841]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Mill cap | 16.6 m | LiDAR 16 to 17 m |
| Mill drum | 7.5 m wide | LiDAR |
| Roof terrace | 7 m | LiDAR |
| Sails | 7.5 m long | photographs scaled on the drum |
| House beside the marquee | 17.6 m | LiDAR |
| Houses behind | 10 to 22 m | LiDAR |

Replaced provider ways: 77806977.

## Modelling choices and limits

The sails stand still in a cross, as in most photographs. The large block behind is included because the map draws it as one building.

All lettering and posters are left out: the signs are plain light strips and shapes. The theatre and the houses behind the front are plain volumes.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks moulin-rouge`
- Focused test: `node --test src/peregrine/landmarks/top-cities/moulin-rouge/moulin-rouge.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids moulin-rouge --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15879 | 13 | 211032 |
| far | 4398 | 8 | 55940 |

**Cityscape: verified. Full 3D world: verified.**

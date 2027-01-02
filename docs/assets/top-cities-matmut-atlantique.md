# Matmut Atlantique

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The stadium by Herzog & de Meuron, opened in 2015: a flat white rectangular roof with a rectangular opening over the pitch, resting on a forest of hundreds of slim white columns, with the white underside of the stands leaning out behind them, a waving white ribbon of kiosks at mid height, and broad stairs along both long sides.

Architect: Herzog & de Meuron: Jacques Herzog (born 1950) and Pierre de Meuron (born 1950), with Groupe-6; opened 2015.

- [Matmut Atlantique, Wikipedia (French)](https://fr.wikipedia.org/wiki/Matmut_Atlantique)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stade Matmut Atlantique 2023.jpg — Danny Last — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Matmut_Atlantique_2023.jpg)
- [Bordeaux Larnaca Nouveau Stade 4.jpg — Fantafluflu — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Larnaca_Nouveau_Stade_4.jpg)
- [Grand stade Bordeaux virage sud.jpg — Prométhée — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_stade_Bordeaux_virage_sud.jpg)
- [500px photo (165733217).jpeg — Kevin M — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:500px_photo_(165733217).jpeg)
- [Vue aerienne Nouveau stade - parc des expos Bordeaux.jpg — Prométhée33 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_aerienne_Nouveau_stade_-_parc_des_expos_Bordeaux.jpg)
- [Matmut Atlantique Wales vs Fiji.jpg — Erwan Harzic — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Matmut_Atlantique_Wales_vs_Fiji.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5613,44.8973]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 196 × 234 m | LiDAR; south edge from the aerial photograph and symmetry |
| Roof height | 37.3 m at the edge, 31.3 m at the opening | LiDAR |
| Opening | 78.6 × 116 m | LiDAR |
| Platform | 3.8 m, stairs 6.5 m deep | LiDAR |
| Columns | 838, 0.38 m thick (real ones are thinner) | Wikipedia gives more than 1,000 posts; layout estimated |
| Pitch | 105 × 68 m | standard size, aerial photograph |
| Stands, ribbon | levels estimated | photographs |

Replaced provider ways: . 

## Modelling choices and limits

The provided map extract has no outline for the stadium itself, so the footprint is the roof edge measured in the height data and the aerial photograph. The bowl, the ribbon and the levels inside are estimated from photographs.

The columns stand on a regular staggered grid of 838; the real spacing is looser. The lettering painted on the roof is left out. The ten small canopies on the forecourt stay with the base map. The pitch lies about 1.3 m below the forecourt in reality and is drawn at ground level.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks matmut-atlantique`
- Focused test: `node --test src/peregrine/landmarks/top-cities/matmut-atlantique/matmut-atlantique.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids matmut-atlantique --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11986 | 14 | 177480 |
| far | 4490 | 8 | 76044 |

**Cityscape: verified. Full 3D world: verified.**

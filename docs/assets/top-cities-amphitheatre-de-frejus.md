# Amphithéâtre de Fréjus

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, rue Henri-Vadon, Fréjus, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The Roman amphitheatre of Forum Julii as it stands since its restoration: broken masonry vaults and buttresses round the foot, pale concrete walls and seats set on top of them, and a dark metal canopy ring round an open sand arena.

Architect: Roman, first century; restoration and new seats by Francesco Flavigny, 2008–2012. The restoration architect is living: the owner decides on rights before publishing.

- [Wikipedia: Amphithéâtre de Fréjus](https://fr.wikipedia.org/wiki/Amphith%C3%A9%C3%A2tre_de_Fr%C3%A9jus)
- [OSM mapped outline (way 32066177)](https://www.openstreetmap.org/way/32066177)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Amphithéâtre romain à Fréjus le 4 février 2017 - 26.jpg — Lionel Allorge — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Amphith%C3%A9%C3%A2tre_romain_%C3%A0_Fr%C3%A9jus_le_4_f%C3%A9vrier_2017_-_26.jpg)
- [Entrée béton arènes de Fréjus - juin 2024.jpg — Céréales Killer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_b%C3%A9ton_ar%C3%A8nes_de_Fr%C3%A9jus_-_juin_2024.jpg)
- [Frejus - Amphithéâtrel - 01.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Frejus_-_Amphith%C3%A9%C3%A2trel_-_01.jpg)
- [Frejus - Amphithéâtrel - 17.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Frejus_-_Amphith%C3%A9%C3%A2trel_-_17.jpg)
- [12 PAC - Var - Fréjus - Amfitheater (2015-09-18 11-45-54).jpg — Johan Allard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:12_PAC_-_Var_-_Fr%C3%A9jus_-_Amfitheater_(2015-09-18_11-45-54).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.728742,43.434452]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Canopy | 100 × 69 m outside, turned 52°, 11.9 m above the arena | IGN LiDAR HD, fitted ellipse |
| Arena | 67 × 40 m | IGN LiDAR HD and BD ORTHO |
| Seat banks | 1.9–3.8 m and 5.1–8.6 m | IGN LiDAR HD sections |
| Masonry vaults | about 5 m, buttresses 2–9 m | IGN LiDAR HD and photographs |

Replaced provider ways: 32066177. 

## Modelling choices and limits

The bays are regular; the real ruin is not. The heights of the buttresses vary by rule, higher on the west side as in the photographs.

The ruined vaults are simplified to round dark openings and stepped buttresses. The land rises about 5 m on the north side; the model stands on the level of the arena and its main entrance. Lamps, stage and barriers are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks amphitheatre-de-frejus`
- Focused test: `node --test src/peregrine/landmarks/top-cities/amphitheatre-de-frejus/amphitheatre-de-frejus.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids amphitheatre-de-frejus --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,458 | 11 | 122,600 |
| far | 3,638 | 8 | 63,404 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

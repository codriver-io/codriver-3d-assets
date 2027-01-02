# Gare de Nîmes

Original procedural exterior, boulevard Sergent-Triaire, Nîmes, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The railway station of Nîmes, built into a long stone viaduct opposite the avenue Feuchères: a front about 105 m long with an arcade of 23 round arches, round-headed windows, a clock in the middle bay and a row of small pediments, and behind it a shallow curved train hall at track level.

Architect: none named in the source read; station built 1840–1844 for the Montpellier–Nîmes railway (historical, no recent author known). 

- [Wikipedia: Gare de Nîmes](https://fr.wikipedia.org/wiki/Gare_de_N%C3%AEmes)
- [OSM mapped outline (way 313851079)](https://www.openstreetmap.org/way/313851079)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Façade de la gare de Nîmes.JPG — G CHP — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_la_gare_de_N%C3%AEmes.JPG)
- [30NimesGareMeyerCh1203Tr.JPG — Un naturaliste du Midi Meyer Ch — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:30NimesGareMeyerCh1203Tr.JPG)
- [GARE DE NIMES (16898793699).jpg — patrick janicek from Courbevoie, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:GARE_DE_NIMES_(16898793699).jpg)
- [Gare de Nîmes IMG 20140701 164034.jpg — Jesmar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_N%C3%AEmes_IMG_20140701_164034.jpg)
- [Gare de Nîmes depuis la voie A en soirée (été 2018).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_N%C3%AEmes_depuis_la_voie_A_en_soir%C3%A9e_(%C3%A9t%C3%A9_2018).JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.36634,43.832516]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front building | 105 × 6 m, cornice 14.7 m, pediments 18.2 m | IGN LiDAR HD section; bay count and storey heights scaled on photographs |
| Train hall roof | 100 × 23 m, crown 16.7 m, raised panels 18.0 m | LiDAR HD sections |
| Viaduct | track level 7.1 m, about 465 m long as mapped | LiDAR HD; OSM way 313851079 |
| Platform buildings | 13–15.3 m to the ridges | LiDAR HD |

Replaced provider ways: 313851079. 

## Modelling choices and limits

The front has 23 bays: eight pediments of two bays alternate with seven balustrades of one bay, which puts the clock under a balustrade as in the photographs. The viaduct arches are set at an even pitch of about 8 m.

Flagpoles, lettering, signs, catenary and trains are left out. The tracks on the viaduct are four simplified pairs of rails on ballast, set out by eye between the platforms; the staggered wall between the viaduct arches and the shops inside them are not modelled. The viaduct ends where the mapped station outline ends.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-nimes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-nimes/gare-de-nimes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-nimes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14494 | 13 | 192556 |
| far | 3782 | 8 | 53540 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

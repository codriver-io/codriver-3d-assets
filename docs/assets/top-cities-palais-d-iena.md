# Palais d'Iéna

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

Auguste Perret's concrete palace on place d'Iéna (1937–1946), built as a museum of public works and now home to the Economic, Social and Environmental Council: a round chamber behind tall tapering columns, two long wings with slender posts and deep cornices, and a raised hall between them.

Auguste Perret (1874–1954), built 1937–1946; garden range by Gilles Bouchez, 1995. Died more than 70 years ago (1954) for Perret; the garden range is recent: rights to be decided by the owner.

- [Palais d'Iéna, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/Palais_d%27I%C3%A9na)
- [OSM mapped outline (79657345)](https://www.openstreetmap.org/way/79657345)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais dIéna and Musée Guimet from the Eiffel Tower, Paris 23 August 2013.jpg — Flightlog — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_dI%C3%A9na_and_Mus%C3%A9e_Guimet_from_the_Eiffel_Tower,_Paris_23_August_2013.jpg)
- [Palais d'Iéna and Musée Guimet from the Eiffel Tower, Paris 23 August 2013.jpg — Flightlog — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_d%27I%C3%A9na_and_Mus%C3%A9e_Guimet_from_the_Eiffel_Tower,_Paris_23_August_2013.jpg)
- [Colonnes de la façade sud-est du palais d'Iéna, Paris 2014.jpg — Jean-Pierre Dalbéra from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Colonnes_de_la_fa%C3%A7ade_sud-est_du_palais_d%27I%C3%A9na,_Paris_2014.jpg)
- [04-2017. París-30.jpg — Luis Miguel Bugallo Sánchez (Lmbuga) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:04-2017._Par%C3%ADs-30.jpg)
- [Paris - Palais d'Iéna (27412406945).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Palais_d%27I%C3%A9na_(27412406945).jpg)
- [Paris - Palais d'Iéna (27412407545).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Palais_d%27I%C3%A9na_(27412407545).jpg)
- [Paris - Palais d'Iéna (27341207611).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Palais_d%27I%C3%A9na_(27341207611).jpg)
- [Paris - Palais d'Iéna (27136795490).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Palais_d%27I%C3%A9na_(27136795490).jpg)
- [Paris - Palais d'Iéna (27341211281).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Palais_d%27I%C3%A9na_(27341211281).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.292,48.8637]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 117 × 103 m | OSM way |
| Chamber | 41 m across the columns | OSM way and orthophoto |
| Wings | about 15 m | LiDAR |
| Hall | about 20 m | LiDAR |

Replaced provider ways: 79657345. 

## Modelling choices and limits

One cornice runs round both wings and the block between them, as in Perret’s plan; the pierced panels on the end fronts keep his triangle pattern at a larger scale.

The pictures on the white panels between the columns change and are left blank. The garden, forecourt flags and statue are not modelled. The garden range of the 1990s is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-d-iena`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-d-iena/palais-d-iena.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-d-iena --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9242 | 12 | 138172 |
| far | 2889 | 8 | 47020 |

**Cityscape: verified. Full 3D world: verified.**

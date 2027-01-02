# Opéra de Marseille

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, place Ernest-Reyer, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The municipal opera house of Marseille: a tall stone box behind a portico of six giant Ionic columns, which survived the fire of 1919, under the carved attic and iron grilles of the rebuilding of 1924, with the curved zinc roofs of the auditorium and the stage behind.

Architect: Joachim Bénard (1787, portico and outer walls); rebuilt by Gaston Castel with Raymond Ébrard, 1920–1924 (Castel died in 1971, less than 70 years ago). The owner decides about the rights before publishing.

- [Wikipedia: Opéra de Marseille](https://fr.wikipedia.org/wiki/Op%C3%A9ra_de_Marseille)
- [OSM mapped outline (way 67701630)](https://www.openstreetmap.org/way/67701630)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Marseille (France), the opera.JPG — Philippe Alès — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_(France),_the_opera.JPG)
- [Marseille - Opéra Municipal (16265981769).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Op%C3%A9ra_Municipal_(16265981769).jpg)
- [Marseille - Opéra Municipal (15829788474).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Op%C3%A9ra_Municipal_(15829788474).jpg)
- [Marseille - Opéra Municipal (16264895130).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_-_Op%C3%A9ra_Municipal_(16264895130).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.375873,43.293374]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main body | 39 × 55 m, turned 19° | IGN LiDAR HD, fitted box |
| Main cornice and attic | 17.3 m and 24.2 m | LiDAR HD sections, storeys scaled on photographs |
| Auditorium and stage roofs | 26.6 m and 29.1 m | LiDAR HD sections |
| Columns | six, 4.94 m apart | photographs scaled on the measured front |

Replaced provider ways: 67701630. 

## Modelling choices and limits

The square lies at 3.2 m and the street behind at 3.8 m; the model stands on the level of the square. The loggia behind the columns is a real recess with its two rows of openings.

The carved frieze and the attic reliefs are plain human silhouettes, not copies of the sculptures. Lettering, posters, lamps and flags are left out. The window grid of the side walls is regular where the real one varies.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-de-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-de-marseille/opera-de-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-de-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,768 | 8 | 75,880 |
| far | 1,818 | 6 | 33,292 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

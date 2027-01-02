# Porte d’Aix

Original procedural exterior, place Jules-Guesde, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Marseille’s triumphal arch at the old road to Aix: one coffered arch between pairs of Corinthian columns on tall pedestals, two registers of carved panels, an entablature that breaks forward over each column and a tall attic with four statues on the north front.

Architect: Michel-Robert Penchaud (died 1833); completed under Louis-Philippe by Charles-Frédéric Chassériau (died 1896), 1825–1839; sculptors David d’Angers and Étienne-Jules Ramey. 

- [Wikipedia: Porte d’Aix](https://fr.wikipedia.org/wiki/Porte_d%27Aix)
- [OSM mapped outline (way 68949866)](https://www.openstreetmap.org/way/68949866)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Porte d'Aix 03.jpg — Houss 2020 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_d%27Aix_03.jpg)
- [13 - PA00081370 - Marseille - Porte d'Aix 4.jpg — Marianne Casamance — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:13_-_PA00081370_-_Marseille_-_Porte_d%27Aix_4.jpg)
- [20211113.Marseille.-031.jpg — Bybbisch94, Christian Gebhardt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20211113.Marseille.-031.jpg)
- [Arc - panoramio (1).jpg — michiel1972 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arc_-_panoramio_(1).jpg)
- [Arc de Triomphe - panoramio - Jola Sik.jpg — Jola Sik — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arc_de_Triomphe_-_panoramio_-_Jola_Sik.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.37478,43.30188]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 18.7 × 8.9 m, columns 1.7 m proud | OSM way 68949866, checked on BD ORTHO |
| Height | 18.7 m to the top of the attic | IGN LiDAR HD: 43.6 m over ground at 24.9 m |
| Arch | 6.0 m wide, crown 11.2 m | scaled on photographs 1 and 9 against the height |
| Pedestals, columns, cornice | 4.5, 13.1 and 15.0 m | scaled on photographs 1 and 9 |

Replaced provider ways: 68949866. 

## Modelling choices and limits

The south front repeats the north front without the statues.

The carved battle scenes, victories and trophies are irregular faceted relief, not copies; the dedication on the attic is left out. Statues stand on the north front only, as on current photographs. Column flutes are left out. Bollards and chains around the square are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-d-aix-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-d-aix-marseille/porte-d-aix-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-d-aix-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8218 | 7 | 128164 |
| far | 2294 | 6 | 44200 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

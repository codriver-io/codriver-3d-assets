# Pont Saint-Bénézet (Pont d’Avignon)

Original procedural exterior, boulevard de la Ligne, Avignon, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The broken medieval bridge of the song: four broad low arches of pale limestone that stop in the Rhône, pointed pier feet pierced by flood openings, the small chapel with its bell gable on the third pier, and the gate tower on the town bank.

Architect: Medieval builders, 12th to 15th century. 

- [Wikipedia: Pont Saint-Bénézet](https://fr.wikipedia.org/wiki/Pont_Saint-B%C3%A9n%C3%A9zet)
- [OSM mapped outline (way 1480626122)](https://www.openstreetmap.org/way/1480626122)
- [OSM mapped outline (way 83762702)](https://www.openstreetmap.org/way/83762702)
- [OSM mapped outline (way 83769147)](https://www.openstreetmap.org/way/83769147)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- ["Sur le Pont d'Avignon on y danse" is the famous song, but now we see only many tourist just standing there - panoramio.jpg — Henk Monster — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Sur_le_Pont_d%27Avignon_on_y_danse%22_is_the_famous_song,_but_now_we_see_only_many_tourist_just_standing_there_-_panoramio.jpg)
- ["Sur le Pont d`Avignon". 01.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Sur_le_Pont_d%60Avignon%22._01.jpg)
- ["Sur le Pont d`Avignon". 02.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Sur_le_Pont_d%60Avignon%22._02.jpg)
- ["Sur le Pont d`Avignon". 03.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Sur_le_Pont_d%60Avignon%22._03.jpg)
- ["Sur le Pont d`Avignon". 06.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Sur_le_Pont_d%60Avignon%22._06.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.805,43.95388889]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bridge | 166 × 5.4 m, deck 11 m above the river at the broken end and 8.1 m at the tower | IGN LiDAR HD |
| Arches | 33.6, 29.2, 24.8 and 25 m wide | photograph scaled on the mapped piers (OSM way 1480626122) |
| Chapel | 7.7 × 11.4 m, apse 14.8 m, bell gable 18.2 m | IGN LiDAR HD; bell gable from the photograph |
| Gate tower | 11.6 × 13 m, 19.5 m to the wall top, 21.4 m to the ridge, stair turret about 24 m | IGN LiDAR HD and aerial photograph; turret height from the photograph |

Replaced provider ways: 1480626122, 83762702, 83769147. 

## Modelling choices and limits

The bell gable is too thin for the LiDAR and follows the photograph. Stone colours vary by a fixed rule.

Only visitors on foot use it; the town road passes under the fourth arch and stays clear. y = 0 is the river, so on the flat map the road under the last arch lies about 2.8 m lower than in reality. The ramparts beyond the tower and the metal visitor lights are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-saint-benezet`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-saint-benezet/pont-saint-benezet.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-saint-benezet --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6103 | 12 | 101048 |
| far | 1196 | 8 | 29368 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

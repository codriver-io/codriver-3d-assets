# Pont du Garigliano

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The highest road bridge of Paris (1966): a slim green steel deck in three spans on pairs of splayed white piers, with tall lamps bending over the road.

Architect Davy and engineer Thenault, opened 1966. Recent architect: rights to be decided by the owner.

- [Pont du Garigliano, Wikipedia (dates, engineers, dimensions)](https://fr.wikipedia.org/wiki/Pont_du_Garigliano)
- [OSM mapped outline (374027143)](https://www.openstreetmap.org/way/374027143)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Garigliano bridge.jpg —  — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Garigliano_bridge.jpg)
- [Pont du Garigliano Paris FRA 002.JPG — ignis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_du_Garigliano_Paris_FRA_002.JPG)
- [Le Ponant, Sena, Puente Garigliano.jpg — Guimis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Ponant,_Sena,_Puente_Garigliano.jpg)
- [Paris Pont du Garigliano 20160717 sidewalk.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Pont_du_Garigliano_20160717_sidewalk.jpg)
- [Panneau lumineux Pont Garigliano Paris 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Panneau_lumineux_Pont_Garigliano_Paris_2.jpg)
- [Barrage flottant sur la Seine, pont du Garigliano, Paris.jpg — TCY — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_flottant_sur_la_Seine,_pont_du_Garigliano,_Paris.jpg)
- [CF2641 Paris 15e et 16e pont du Garigliano rwk.jpg — Mbzt — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:CF2641_Paris_15e_et_16e_pont_du_Garigliano_rwk.jpg)
- [Pont Garigliano - Paris XV (FR75) - 2025-10-14 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Garigliano_-_Paris_XV_(FR75)_-_2025-10-14_-_1.jpg)
- [Pont Garigliano - Paris XV (FR75) - 2026-05-30 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Garigliano_-_Paris_XV_(FR75)_-_2026-05-30_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2689,48.8388]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 210 m | OSM outline; published 209 m |
| Spans | 58, 94 and 58 m | aerial photograph |
| Width | 25.2 m | LiDAR |
| Road | 12.9 m above the low quay in the middle, 11.2 m at the west end | LiDAR |

Mapped outline of the bridge (the model claims no buildings): 374027143. 

## Modelling choices and limits

The girder is deeper over the piers, as in life. The ribbed green parapet is drawn as real ribs near by.

The tram stop signs at the south end and the information panels are left out. 

## Road fitting

216 m from street to street; the road rises to 1.0 m over the line between its two ends, 1.2 % at the steepest. The structure reaches 15.5 m below the streets, and 11.2 m above them with its lamps and railings. Axis, carriageways and road height: `pont-du-garigliano-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-du-garigliano`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-du-garigliano/pont-du-garigliano.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-du-garigliano --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3996 | 9 | 71492 |
| far | 950 | 5 | 24556 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**

# Cathédrale Saint-Sauveur

Original procedural exterior, Place des Martyrs-de-la-Résistance, Aix-en-Provence, Bouches-du-Rhône, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The cathedral of Aix: a pale flamboyant west front with a deep portal between yellow stone buttresses, a square tower ending in a tall octagon with a crown of pinnacles, and the older Romanesque church and baptistery on its south side.

Architect: Medieval builders, 12th to 16th century. 

- [Wikipedia: Cathédrale Saint-Sauveur d’Aix-en-Provence](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Sauveur_d%27Aix-en-Provence)
- [OSM mapped outline (way 88613054)](https://www.openstreetmap.org/way/88613054)
- [OSM mapped outline (way 1136782271)](https://www.openstreetmap.org/way/1136782271)
- [OSM mapped outline (way 1136782272)](https://www.openstreetmap.org/way/1136782272)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aix-Cathédrale-bjs180807-02.jpg — Bjs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-Cath%C3%A9drale-bjs180807-02.jpg)
- [Aix - Cathédrale St Sauveur.jpg — Marianne Casamance — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_-_Cath%C3%A9drale_St_Sauveur.jpg)
- [Aix - Clocher Saint Sauveur.jpg — Marianne Casamance — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_-_Clocher_Saint_Sauveur.jpg)
- [Aix - St Sauveur.jpg — Marianne Casamance — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_-_St_Sauveur.jpg)
- [Aix-Cathédrale-bjs180807-05.jpg — Bjs — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-Cath%C3%A9drale-bjs180807-05.jpg)
- [Aix-en-Provence (13) Cathédrale Saint-Sauveur 759.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix-en-Provence_(13)_Cath%C3%A9drale_Saint-Sauveur_759.jpg)
- [Aix en Provence St Savior a.jpg — JiriMatejicek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence_St_Savior_a.jpg)
- [Aix en Provence St Savior b.jpg — JiriMatejicek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aix_en_Provence_St_Savior_b.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.447222,43.531944]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bell tower | 33.4 m to its gallery, 49.8 m to the terrace of the octagon | IGN LiDAR HD |
| Nave and transept | ridge 24 m above the western street | IGN LiDAR HD |
| Old church | 13 to 14.6 m | IGN LiDAR HD |
| Plan | 75 by 55 m | OSM way 88613054 and LiDAR |

Replaced provider ways: 88613054, 1136782271, 1136782272. 

## Modelling choices and limits

The mapped tower outline is shifted by the lean of an aerial photograph, so the tower stands where the LiDAR has it. Sculpture is reduced to a few plain figures. The north side and the apse are hidden by houses and gardens in the photographs; their windows are simplified.

The ground climbs 4 m from the west front to the apse; on the flat map the apse shows that much more wall.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-sauveur-aix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-sauveur-aix/cathedrale-saint-sauveur-aix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-sauveur-aix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6213 | 11 | 97000 |
| far | 1726 | 8 | 36708 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

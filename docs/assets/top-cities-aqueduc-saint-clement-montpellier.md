# Aqueduc Saint-Clément (Les Arceaux) and Château d’eau du Peyrou

Original procedural exterior, Montpellier, France, France batch 2026-12-30.

## Identity and evidence

Henri Pitot’s aqueduct of 1754 to 1764 across the Arceaux district: two tiers of open arches, three small ones over each large one, ending in the three-arched bridge of 1765 and the six-sided Corinthian water pavilion of the Promenade du Peyrou with its crescent of stairs.

- [Aqueduc Saint-Clément: arches, spans and length](https://fr.wikipedia.org/wiki/Aqueduc_Saint-Cl%C3%A9ment)
- [Promenade du Peyrou](https://fr.wikipedia.org/wiki/Promenade_du_Peyrou)
- [OSM mapped outline (way 25938154)](https://www.openstreetmap.org/way/25938154)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aqueduc de Saint-Clément - panoramio (3).jpg — Björn S. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aqueduc_de_Saint-Cl%C3%A9ment_-_panoramio_(3).jpg)
- [Chateau dEau Montpellier.JPG — Iñaki LLM — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_dEau_Montpellier.JPG)
- [Montpellier (6861904801).jpg — martin_vmorris — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_(6861904801).jpg)
- [Montpellier - aqueduc sur carte postale 1903.jpg — Auteur inconnuUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_-_aqueduc_sur_carte_postale_1903.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.8636, 43.6114]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Large arches | 50 in place of 8 m, plus the 1765 bridge of three | Wikipedia (53 in all) |
| Small arches | 2.78 m, three per bay, and 24 on a continuous wall | Wikipedia |
| Bay rhythm | 12.15 m | BD ORTHO shadows |
| Deck | 58.3 m above sea level throughout, 23.1 m over the lowest street | LiDAR; 22 m (Wikipedia) |
| Pavilion | mapped six-sided outline, eaves 13 m over its platform | OSM way 25938154; LiDAR |

Replaced provider ways: 25938154, 75989769, 75989188, 75989683, 75989674. The model carries water, not traffic, so it owns no road. Boulevard des Arceaux, the car park and the cross streets stay as mapped.

## Modelling choices and limits

The aqueduct and the pavilion are one landmark because they meet and share one deck level. y = 0 is the lowest street under the arches; the ground rises 13 m to the terrace and to the western hill, so on the flat map the ends stand on taller shafts and on terrain the ground hides them. Piers follow the 12.15 m rhythm measured on aerial shadows, so the cross streets pass through real openings.

Only the 790 m monument in the Arceaux district and the Peyrou pavilion are modelled, not the 14 km of buried or low conduit. The market, plane trees, basin and terrace of the Peyrou are not modelled. Small doorways through the upper piers are left out, and so is the last 30 m of plain wall in the western hill: the model ends there in a raked abutment. On the flat map the pavilion stands on a tall arcaded drum, because the terrace that carries it does not exist there.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aqueduc-saint-clement-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aqueduc-saint-clement-montpellier/aqueduc-saint-clement-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aqueduc-saint-clement-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20224 | 8 | 244012 |
| far | 7312 | 7 | 91044 |

**Cityscape: verified, with a raked west end and an arcaded drum under the pavilion that stand in for the hill. Full 3D world: verified.**

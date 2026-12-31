# L’Arbre Blanc

Original procedural exterior, Montpellier, France, France batch 2026-12-30.

## Identity and evidence

Seventeen-storey white residential tower by Sou Fujimoto, Nicolas Laisné, Dimitri Roussel and Oxo (2019) on the Lez: a curved, corner-free plan bristling with 193 cantilevered balconies of up to 7.5 m, slatted pergolas and a pergola-covered roof terrace.

- [L’Arbre Blanc: height, storeys and programme](https://fr.wikipedia.org/wiki/L%27Arbre_blanc_(Montpellier))
- [OSM mapped outline (way 441634682)](https://www.openstreetmap.org/way/441634682)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [LArbreBlancEtLeLez.jpg — Bruno Barral — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LArbreBlancEtLeLez.jpg)
- [ArbreBlancDetail.jpg — Bruno Barral — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:ArbreBlancDetail.jpg)
- [ArbreBlanc2.jpg — Bruno Barral — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:ArbreBlanc2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.89811, 43.60588]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Height | 56 m, 17 storeys | Wikipedia; LiDAR 55.7 m; OSM 56 |
| Outline | 26.5 × 43.3 m | OSM way 441634682 |
| Reach with balconies | about 38 × 53 m | LiDAR |
| Balconies | 193, up to 7.5 m deep | architects’ published figures |
| Storey height | 3.1 m over a 5 m base | derived from height and storeys |

Replaced provider ways: 441634682. The neighbouring buildings of Richter and Port Marianne are not owned.

## Modelling choices and limits

The wall follows the mapped outline as a closed curve; the balconies reach beyond it by up to 7.5 m, as they do in the LiDAR. Every balcony is a real slab with its own balustrade. The pergolas keep their slats close up and become thin plates far away.

Balcony positions, widths and lengths are generated from a fixed pattern that matches their number, reach and scatter, not a survey of each one. Planting, furniture and the low forecourt structures are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks arbre-blanc-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/arbre-blanc-montpellier/arbre-blanc-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids arbre-blanc-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15312 | 6 | 218936 |
| far | 6614 | 6 | 103048 |

**Cityscape: verified. Full 3D world: verified.**

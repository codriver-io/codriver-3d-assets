# Les Horizons

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The twin residential towers of 1970, joined into one figure of eight: thirty-odd floors of scalloped white precast panels with rounded window openings, and a slate-blue drum on each lobe.

**Architect:** Georges Maillols (died 1998), 1970

- [Les Horizons (Wikipédia)](https://fr.wikipedia.org/wiki/Les_Horizons)
- [OSM mapped outline (way 229911758)](https://www.openstreetmap.org/way/229911758)
- [OSM mapped outline (way 229911759)](https://www.openstreetmap.org/way/229911759)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Les Horizons Rennes.jpg — Procrastineur49 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_Horizons_Rennes.jpg)
- [Le horizons.jpg — Laemito — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_horizons.jpg)
- [Tour des Horizons.JPG — MisterGael — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_des_Horizons.JPG)
- [La tour horizon vue de la place des lices - panoramio.jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:La_tour_horizon_vue_de_la_place_des_lices_-_panoramio.jpg)
- [Le quai de la Prévalaye à Rennes - Décembre 2014.jpg — Erwan Corre — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_quai_de_la_Pr%C3%A9valaye_%C3%A0_Rennes_-_D%C3%A9cembre_2014.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.68985, 48.11215]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 37 by 66 m, two lobes about 24 m wide | LiDAR at roof level; OSM ways 229911758 and 229911759 are about 2 m shorter |
| Roof deck | 88.5 m | LiDAR 88 m |
| Drums | 92.4 and 95.6 m | LiDAR 92 to 93 and 96 m |

Replaced provider ways: 229911758, 229911759.

## Modelling choices and limits

Fifty panel bays and thirty-two repeated floors are counted from the photographs, not from drawings. The entrance slab on the west side is a simple suggestion.

The circular car park, the lower slab blocks and the shops at the foot are not part of the model. No aerials.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks les-horizons-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/les-horizons-rennes/les-horizons-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids les-horizons-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23992 | 5 | 311768 |
| far | 3886 | 4 | 53564 |

**Cityscape: verified. Full 3D world: verified.**

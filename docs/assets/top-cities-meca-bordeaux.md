# MÉCA

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bordeaux, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Maison de l’économie créative et de la culture on the southern quays: a bent loop of pale sandblasted concrete panels with scattered ribbon windows, lifted over an open public room that ramps and steps reach from the river and from the street.

**Architect:** Bjarke Ingels Group (BIG) with FREAKS, 2019 (living architects: rights to decide before publishing).

- [MÉCA, Wikipedia](https://fr.wikipedia.org/wiki/MECA_(Bordeaux))
- [Dezeen, MÉCA by BIG and FREAKS (July 2019; facts and photographs, comparison only)](https://www.dezeen.com/2019/07/05/meca-cultural-centre-big-freaks-architecture-bordeaux/)
- [World-Architects, MÉCA (4,800 prefabricated panels; 850 m² terrace)](https://world-architects.com/pl/projects/view/meca)
- [OSM mapped outline (way 734415054)](https://www.openstreetmap.org/way/734415054)
- [OSM mapped outline (way 932516056)](https://www.openstreetmap.org/way/932516056)
- [OSM mapped outline (way 939741408)](https://www.openstreetmap.org/way/939741408)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Entrée de la MÉCA.jpg — Azarhasard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_de_la_M%C3%89CA.jpg)
- [Marches de la MÉCA.jpg — Azarhasard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marches_de_la_M%C3%89CA.jpg)
- [MÉCA extérieur.jpg — Azarhasard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:M%C3%89CA_ext%C3%A9rieur.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.55224,44.82858]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 98 × 37–48 m over the loop | OSM mapped parts; BD ORTHO |
| Height | 36.4 m at the east corner, 26 m at the terrace parapet | IGN LiDAR HD |
| Terrace | floor about 25 m | LiDAR HD |
| Urban room | floor 5.2 m; about 34 m wide at the floor | LiDAR HD beside the building; width from the mapped legs |
| Ramps | to 5.2 m on the river side, 5.6 m on the street side | LiDAR HD |

Replaced mapped objects: way 734415054, way 932516056, way 939741408, way 940352530, way 939741407. 

## Modelling choices and limits

The two legs come from the mapped building parts. Every face is flat or a single skewed plane, as in the building.

The height and slant of the opening (17–21 m) cannot be read from above and no free photograph shows it whole; it is estimated from published pictures and partial photographs. Window positions are a pattern, not a survey.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks meca-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/meca-bordeaux/meca-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids meca-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3,025 | 8 | 55,220 |
| far | 741 | 5 | 19,604 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**

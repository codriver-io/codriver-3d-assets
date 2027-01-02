# Tour Zamansky

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The glass tower of the Jussieu campus (Édouard Albert, 1970; new façades by Thierry Van de Wyngaert, 2009): a slim square tower standing at an angle to the university blocks, with cut glass corners, fine upright fins and a tall hall at its foot.

Édouard Albert (1910–1968), completed 1970; façades and refurbishment by Thierry Van de Wyngaert, 2009. Recent: rights to be decided by the owner.

- [Tour Zamansky, Wikipedia (dates, architects, height)](https://fr.wikipedia.org/wiki/Tour_Zamansky)
- [OSM mapped outline (16924888)](https://www.openstreetmap.org/way/16924888)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Notre-dame-paris-top-facing-east-wide-angle.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre-dame-paris-top-facing-east-wide-angle.jpg)
- [Panthéon as seen from Tour Montparnasse, Paris 2013.jpg — Victor R. Ruiz from Arinaga, Canary Islands, Spain — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Panth%C3%A9on_as_seen_from_Tour_Montparnasse,_Paris_2013.jpg)
- [Pont des Arts, Paris 24 May 2014.jpg — David McSpadden from Daly City, United States — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_des_Arts,_Paris_24_May_2014.jpg)
- [Seine (48668736901).jpg — aastronautss from Oakland, CA, United States — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Seine_(48668736901).jpg)
- [Paris - Orthophotographie - 2018 - Campus de Jussieu 01.jpg — Institut national de l'information géographique et forestière — Licence Ouverte; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Orthophotographie_-_2018_-_Campus_de_Jussieu_01.jpg)
- [Tour Zamanski Lune.jpg — Vincent GERMAIN — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Zamanski_Lune.jpg)
- [Jussieu @ Paris (15377530692).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Jussieu_@_Paris_(15377530692).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3555,48.84687]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 23.3 m square with corners cut by 1.15 m | OSM way |
| Height | about 86 m to the parapet, plant to 87.5 m | LiDAR; published height 90 m |
| Floors | 24 above a hall of about 10.6 m | photographs |

Replaced provider ways: 16924888. 

## Modelling choices and limits

The tower stands turned against the campus grid, as in life, so it reads from both the river and the Panthéon side.

The university blocks around it stay with the base map. The lamp posts, garden and the coloured light show on the façade are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-zamansky`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-zamansky/tour-zamansky.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-zamansky --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6170 | 8 | 87492 |
| far | 1792 | 4 | 28368 |

**Cityscape: verified. Full 3D world: verified.**

# Cité radieuse

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, boulevard Michelet, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The first Unité d’habitation: a concrete slab of flats 138 m long and 56 m high standing on two rows of splayed pilotis, with deep loggias in painted colours, a two-storey shopping street marked by tall fins, and a roof terrace with the curved gymnasium, the lift tower and two flared ventilation stacks.

Architect: Le Corbusier with Nadir Afonso, André Wogenscky and Vladimir Bodiansky, 1947–1952 (Le Corbusier died in 1965, less than 70 years ago). Protected by copyright and listed as World Heritage; the owner decides about the rights before publishing.

- [Wikipedia: Cité radieuse de Marseille](https://fr.wikipedia.org/wiki/Cit%C3%A9_radieuse_de_Marseille)
- [OSM mapped outline (way 5051212)](https://www.openstreetmap.org/way/5051212)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Le Corbusier Marseille Paris Match 1952.jpg — AnonymousUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Le_Corbusier_Marseille_Paris_Match_1952.jpg)
- [Le Corbusier Experimental Housing Project, Marseille - DPLA - 9c28f44cf8ed56689ab51b78069b1b7b.jpg — Department of State. Agency for International Development. 1961-10/1/1 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Le_Corbusier_Experimental_Housing_Project,_Marseille_-_DPLA_-_9c28f44cf8ed56689ab51b78069b1b7b.jpg)
- [Corbusierhaus (Berlin) (6306308426).jpg — Jean-Pierre Dalbéra from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Corbusierhaus_(Berlin)_(6306308426).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.39639,43.2614]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Slab | 138.4 × 24.2 m, parapet 56 m, roof 54.4 m | IGN LiDAR HD, fitted box and sections |
| Loggia bays | 4.19 m wide, 17 storeys of 2.72 m | published module; storey height from the measured roof |
| Roof volumes | gymnasium 61.8 m, lift tower 72.2 m, stacks 65.2 m, nursery 60.3 m | LiDAR HD sections |
| Pilotis | 17 pairs, soffit 6.5 m | published count; soffit scaled on a photograph |

Replaced provider ways: 5051212. 

## Modelling choices and limits

Close photographs of the fronts are rare under a free licence, so the loggia grid follows the published section and one detail photograph.

The colours of the loggia cheeks follow a simple repeating scheme, not the survey of the real polychromy. The storey pattern of a double and a single loggia is regular along the whole front. The sculpted reliefs, the lettering and the planting are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cite-radieuse-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cite-radieuse-marseille/cite-radieuse-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cite-radieuse-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14,620 | 11 | 185,904 |
| far | 6,462 | 7 | 76,852 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

# La Grande Pyramide

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, quai d’Honneur, La Grande-Motte, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The tallest of the white pyramids of the harbour front: three wings of stepped flats, scalloped balconies and a pierced curving skyline that climbs to a curled crest.

Architect: Jean Balladur (1924-2002), 1973-1974. The architect died in 2002: the owner decides about rights before publishing.

- [Wikipedia: Jean Balladur](https://fr.wikipedia.org/wiki/Jean_Balladur)
- [OpenStreetMap: La Grande Pyramide](https://www.openstreetmap.org/way/66626178)
- [OSM mapped outline (way 66626178)](https://www.openstreetmap.org/way/66626178)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Coucher de soleil sur La Grande-Motte.jpg — Pierre-Félix Vautrin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Coucher_de_soleil_sur_La_Grande-Motte.jpg)
- [Ville-architecturale-de-la-Grande-Motte.JPG — Jjoulie — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ville-architecturale-de-la-Grande-Motte.JPG)
- [Grande motte 02.jpg — Alain Caraco at French Wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_motte_02.jpg)
- [Verdure-Grande-Motte.JPG — Jjoulie — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Verdure-Grande-Motte.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.07889,43.56049]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Height | 58.3 m to the crest, 60.6 m to the emblem | IGN LiDAR HD for the crest; the emblem is scaled from a photograph |
| Wings | 105, 53 and 45 m long, 12 to 14 m deep | OpenStreetMap outline and IGN LiDAR HD |
| Storey | 2.79 m | IGN LiDAR HD, regular roof steps |

Replaced provider ways: 66626178. 

## Modelling choices and limits

Roof steps of every wing are read from 2 m LiDAR sections.

Bay widths, awning colours and the eyes of the skyline screen follow a simple rule; the ground-floor shops and the garden walls are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grande-pyramide-la-grande-motte`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grande-pyramide-la-grande-motte/grande-pyramide-la-grande-motte.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grande-pyramide-la-grande-motte --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13105 | 6 | 171780 |
| far | 7043 | 4 | 99772 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

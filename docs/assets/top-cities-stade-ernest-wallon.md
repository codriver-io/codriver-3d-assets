# Stade Ernest-Wallon

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toulouse, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The home of Stade Toulousain: a continuous stand of red seats wrapped round three sides of the pitch under a pale roof, a lower stand on the east side, and four leaning floodlight masts.

**Architect:** Opened 1982, later extensions; architect not found (recent: the owner decides on rights before publishing).

- [Stade Ernest-Wallon, Wikipedia](https://fr.wikipedia.org/wiki/Stade_Ernest-Wallon)
- [OSM mapped outline (way 75549664)](https://www.openstreetmap.org/way/75549664)
- [OSM mapped outline (way 75547844)](https://www.openstreetmap.org/way/75547844)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Stade-ernest-wallon-panorama.jpg — Numahell — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade-ernest-wallon-panorama.jpg)
- [Stade-ernest-wallon-01.jpg — Numahell — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade-ernest-wallon-01.jpg)
- [Stade-ernest-wallon-04.jpg — Numahell — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade-ernest-wallon-04.jpg)
- [Stade-ernest-wallon-05.jpg — Numahell — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Stade-ernest-wallon-05.jpg)
- [Stade Ernest Wallon 2021 cropped.jpg — Frédéric Neupont; cropped by Blackcat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Ernest_Wallon_2021_cropped.jpg)
- [Toulouse - Stade Ernest Wallon.jpg — Frédéric Neupont — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_Stade_Ernest_Wallon.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.415703,43.621459]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Bowl | 126 m on the west side, 186 m overall including the corners, 126 m wide | OSM outline; IGN aerial |
| Wrapped stand | 22 m deep, roof 13 to 14 m | IGN LiDAR HD |
| East stand | 22 m deep, 116 m long, roof 10 m | IGN LiDAR HD |
| Masts | about 32 m | IGN LiDAR HD |

Replaced mapped objects: way 75549664, way 75547844. 

## Modelling choices and limits

Sponsor boards, club emblems and advertising are left out.

Seat rows are fewer than in reality. The outer façades are inferred; every photograph found is from inside the bowl. The bases of the masts are estimated. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-ernest-wallon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-ernest-wallon/stade-ernest-wallon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-ernest-wallon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,900 | 14 | 132,356 |
| far | 1,104 | 8 | 31,440 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**

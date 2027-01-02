# Aéroport Pau-Pyrénées

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Uzein, near Pau, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The 2002 terminal of Pau Pyrénées Airport: a white trapezoid roof swelling towards the apron, a lens-shaped roof over a leaning glass hall between two terracotta drums, a louvred steel canopy at the kerb, and the round control tower to the west.

**Architect:** Camborde-Lamaison (Michel Camborde and Jean-Michel Lamaison), 2002: recent work, the owner decides on rights before publishing. Control tower: later, architect not found.

- [Aéroport Pau-Pyrénées, Wikipedia](https://fr.wikipedia.org/wiki/A%25C3%25A9roport_de_Pau-Pyr%25C3%25A9n%25C3%25A9es)
- [PSS: Aéroport Pau-Pyrénées, Terminal 1](https://www.pss-archi.eu/immeubles/FR-64549-37181.html)
- [OSM mapped outline (way 169573684)](https://www.openstreetmap.org/way/169573684)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tour Pau.jpg — author unnamed — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Pau.jpg)
- [Aéroport Pau-Pyrénées IMG 8907.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8907.JPG)
- [Aéroport Pau-Pyrénées IMG 8908.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8908.JPG)
- [Aéroport Pau-Pyrénées IMG 8889.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8889.JPG)
- [Aéroport Pau-Pyrénées IMG 8897.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8897.JPG)
- [Aéroport Pau-Pyrénées IMG 8900.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8900.JPG)
- [Aéroport Pau-Pyrénées IMG 8880.JPG — Poudou99 — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Pau-Pyr%C3%A9n%C3%A9es_IMG_8880.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.413765,43.382032]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terminal roof | 54 m along the street horns, 78 m at the apron, 51 m deep; edges 11.4 m, crown 16.3 m | IGN aerial and LiDAR HD |
| Lens roof | 54 × 22 m, about 11.8 m high | IGN aerial and LiDAR HD |
| Apron canopy | 11.4 m high, 8 m deep | LiDAR HD |
| Control tower | 13.5 m across, cab roof 31 m, mast 35 m | LiDAR HD; OSM height 30 m |

Replaced mapped objects: way 169573684. 

## Modelling choices and limits

Airport lettering, airline names, aircraft and the boarding bridge are left out.

No photograph of the new round tower was found (the only free photo shows the older square one it replaced), so its cab and windows are inferred from the aerial. The east side and the side glazing are partly inferred. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-pau-pyrenees`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-pau-pyrenees/aeroport-pau-pyrenees.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-pau-pyrenees --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,378 | 13 | 136,856 |
| far | 1,728 | 8 | 39,272 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**

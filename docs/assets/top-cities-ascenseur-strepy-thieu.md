# Strépy-Thieu boat lift

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strépy-Thieu, Le Rœulx, Belgium, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The funicular boat lift on the Canal du Centre: a concrete spine about 100 m high under a wide dark machine hall, open rows of red-brown columns with two boat tanks between them, and two canal channels on tall piers behind.

**Architect:** Walloon public works ministry and a group of contractors, 1982 to 2002 (individual designer not found; recent work, owner to decide on rights before publishing).

- [Strépy-Thieu boat lift, Wikipedia](https://fr.wikipedia.org/wiki/Ascenseur_funiculaire_de_Str%25C3%25A9py-Thieu)
- [Sofico: Strépy-Thieu boat lift](https://sofico.org/en/missing-links/strepy-thieu-boat-lift-canal-du-centre/)
- [Structurae: Strépy-Thieu lift lock](https://structurae.net/en/structures/strepy-thieu-lift-lock)
- [Service public de Wallonie, MNS/MNT 2021-2022 and Orthophotos (CC BY 4.0): heights and setting-out](https://geoportail.wallonie.be/)
- [Strépy-Bracquegnies JPG02.jpg — Jean-Pol GRANDMONT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Str%C3%A9py-Bracquegnies_JPG02.jpg)
- [Strepy-Thieu Boat Lift - Largest in the world - panoramio.jpg — Adrian Farwell — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Strepy-Thieu_Boat_Lift_-_Largest_in_the_world_-_panoramio.jpg)
- [Elevatorul Strépy-Thieu 03.jpg — Nenea hartia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Elevatorul_Str%C3%A9py-Thieu_03.jpg)
- [Aerial view of Strépy-Thieu boat lift.jpg — Lukasz Kobus, European Commission — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Str%C3%A9py-Thieu_boat_lift.jpg)
- [Aerial view of Strépy-Thieu boat lift 3.jpg — Lukasz Kobus, European Commission — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Str%C3%A9py-Thieu_boat_lift_3.jpg)
- [Aerial view of Strépy-Thieu boat lift 2.jpg — Lukasz Kobus, European Commission — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Str%C3%A9py-Thieu_boat_lift_2.jpg)
- [Aerial view of Strépy-Thieu boat lift 5.jpg — Lukasz Kobus, European Commission — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Str%C3%A9py-Thieu_boat_lift_5.jpg)
- [Aerial view of Strépy-Thieu boat lift 6.jpg — Lukasz Kobus, European Commission — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Str%C3%A9py-Thieu_boat_lift_6.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.110245,50.479018]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 131 × 84 m, front tower 13 m proud | OSM way 33641972 |
| Height | 102 m to the hall roof | Walloon height model; OSM height tag 102.2 m |
| Upper canal | about 73 m above the lower level | Walloon height model; published lift height 73.15 m |
| Channels | 20 m wide, 171 m long | OSM way 207341490; height model |
| Boat tanks | 112 × 12 m of water | Structurae |

Replaced mapped objects: none. 

## Modelling choices and limits

The two boat tanks move in reality; here one stands low and one half way up. Solar panels, boats and flags are left out.

The places of the piers and the start of the solid walls are read from an aerial photograph. In Cityscape, which is flat, the channels end in a wall 70 m above the ground; the hill that carries them is only there in Full 3D world. The ground level there is read from the canal in front of the lift, because public height data shows the lift and its channels themselves as one ridge.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks ascenseur-strepy-thieu`
- Focused test: `node --test src/peregrine/landmarks/top-cities/ascenseur-strepy-thieu/ascenseur-strepy-thieu.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids ascenseur-strepy-thieu --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,904 | 13 | 142,796 |
| far | 1,306 | 7 | 32,060 |

**Cityscape: checked in the app, passed, with the two channels ending in a 70 m wall because the flat map has no hill behind them. Full 3D world: checked in the app, passed.**

# Beffroi et hôtel de ville d'Arras

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Arras, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The town hall of Arras on the place des Héros and its belfry: a Gothic hall on seven arcades with eight windows, roundels and a steep dormered slate roof, Renaissance wings, and a 77 m stone belfry ending in an open crown and a golden lion. Rebuilt after 1918.

Architect: Pierre Paquet (rebuilding 1919-1934, died 1959); original hall and belfry 16th century.

- [Beffroi d'Arras](https://fr.wikipedia.org/wiki/Beffroi_d'Arras)
- [OSM mapped outline (way 144304340)](https://www.openstreetmap.org/way/144304340)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Arras (62), hôtel de ville et beffroi, vue depuis l'est.jpg — Pierre Poschadel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arras_(62)%2C_h%C3%B4tel_de_ville_et_beffroi%2C_vue_depuis_l'est.jpg)
- [Arras Stadhaus.jpg — Zinneke at lb.wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arras_Stadhaus.jpg)
- [Arras beffroi et façade sculptée.jpg — isamiga76 — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Arras_beffroi_et_fa%C3%A7ade_sculpt%C3%A9e.jpg)
- [Arras le beffroi en 2016.jpg — Pierre André Leclercq — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arras_le_beffroi_en_2016.jpg)
- [Hôtel Ville Arras 13.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Arras_13.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.777009, 50.291121]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline and belfry position | mapped town hall way 144304340 and belfry way 252115333 | OSM |
| Gothic hall | 24.5 m front, eaves 16.5 m, ridge 24.5 m | IGN LiDAR HD profiles |
| Wings | flat tops 17.5 m, end pavilions 21.6 m | IGN LiDAR HD |
| Belfry | 77 m to the vane, galleries near 48, 56 and 64 m | total from OSM height (encyclopedia says 75 m); stage heights and widths estimated from photographs |
| Front bays | 7 arcades, 8 windows, 7 roundels, 3 rows of dormers | counted on photographs |

Replaced provider objects: way/144304340, way/252115333. The model owns the mapped town hall and belfry ways.

## Modelling choices and limits



Carved ornament is suggested as plain bosses and mouldings; flamboyant tracery of the windows, parapet and belfry is simplified to single mullions and posts. The courtyard fronts are plain Renaissance bays. The lion is a few blocks. Interiors and the arcade vaults are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-arras`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-arras/beffroi-arras.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-arras --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15345 | 8 | 215792 |
| far | 5713 | 5 | 81656 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**

# Grue Titan jaune

Original procedural exterior, Nantes, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The yellow hammerhead crane of the former Loire shipyards, left standing on the slipways of the Île de Nantes. A tall flared pedestal carries a turning tower and a lattice jib about 59 m long.

Architect: Établissements Joseph Paris (builders), 1958, for the Ateliers et Chantiers de la Loire. Industrial structure, listed as a historic monument.

- [Wikipedia: Grues Titan de Nantes](https://fr.wikipedia.org/wiki/Grues_Titan_de_Nantes)
- [OSM crane (way 288905411)](https://www.openstreetmap.org/way/288905411)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grue Titan jaune - Nantes - 04.jpg — François de Dijon (talk) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_jaune_-_Nantes_-_04.jpg)
- [Grue Titan jaune - Nantes - 05.jpg — François de Dijon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_jaune_-_Nantes_-_05.jpg)
- [Grue Titan jaune - Nantes - 06.jpg — François de Dijon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_jaune_-_Nantes_-_06.jpg)
- [Grue Titan jaune Nantes.jpg — Adam Bishop — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_jaune_Nantes.jpg)
- [Grue Titan jaune, Nantes-5147.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_jaune,_Nantes-5147.jpg)
- [Grue Titan Jaune - Nantes (FR44) - 2022-09-18 - 11.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grue_Titan_Jaune_-_Nantes_(FR44)_-_2022-09-18_-_11.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.56974, 47.205093]. Local flat-map y=0 is the slab of the old slipways. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Height | 43 m | mapped height |
| Base | 12.7 by 11.5 m between the bogie ends | mapped outline |
| Jib | 37 m and 22 m each side of the tower | aerial photograph |
| Shaft | 3.7 m wide | photographs scaled on 43 m |
| Tower | 6 by 5.4 m at the top | photographs |

Replaced provider ways: none.

## Modelling choices and limits

Faded and fresh yellow are drawn as one colour with a darker tone in the lattice.

The jib is drawn in the direction seen on the aerial photograph. Heights of the tower, cabins and jib are scaled from photographs on the mapped height of 43 m; the lattice panels are regular and the ropes along the jib are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grue-titan-jaune`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grue-titan-jaune/grue-titan-jaune.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grue-titan-jaune --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3330 | 5 | 58440 |
| far | 1332 | 3 | 26192 |

**Cityscape: verified. Full 3D world: verified.**

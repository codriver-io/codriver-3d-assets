# Mémorial national du Canada à Vimy

Original procedural exterior, Givenchy-en-Gohelle, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Canadian memorial on Vimy Ridge: two white limestone pylons on a stepped base, a long leaning wall facing the Douai plain, sculptured groups at its ends, stairs sweeping down either side and the mourning figure alone at the edge.

**Architect:** Walter Seymour Allward (died in 1955), unveiled in 1936. He died just over 70 years ago.

- [Mémorial national du Canada à Vimy (Wikipédia)](https://fr.wikipedia.org/wiki/M%C3%A9morial_national_du_Canada_%C3%A0_Vimy)
- [OSM mapped outline (way 117298239)](https://www.openstreetmap.org/way/117298239)
- [OSM mapped outline (way 245797434)](https://www.openstreetmap.org/way/245797434)
- [OSM mapped outline (way 245797435)](https://www.openstreetmap.org/way/245797435)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [0 Vimy - Mémorial national du Canada (1).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%281%29.JPG)
- [0 Vimy - Mémorial national du Canada (2).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%282%29.JPG)
- [0 Vimy - Mémorial national du Canada (3).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%283%29.JPG)
- [0 Vimy - Mémorial national du Canada (5).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%285%29.JPG)
- [0 Vimy - Mémorial national du Canada (8).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%288%29.JPG)
- [0 Vimy - Mémorial national du Canada (10).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%2810%29.JPG)
- [0 Vimy - Mémorial national du Canada (12).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:0_Vimy_-_M%C3%A9morial_national_du_Canada_%2812%29.JPG)
- [2017-05 Canadian National Vimy Memorial 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:2017-05_Canadian_National_Vimy_Memorial_01.jpg)
- [2017-05 Canadian National Vimy Memorial 04.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:2017-05_Canadian_National_Vimy_Memorial_04.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.7736, 50.3794]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Platform | 42 m wide at the back, 73 m with the stairs | OSM way 117298239 |
| Front wall | 7.3 m | LiDAR ground 142 m, terrace 149 to 150 m |
| Pylons | 32 m above the foot of the wall | LiDAR top 173.9 m, photographs |
| Pylon base | 5.8 by 12.7 m | OSM ways 245797434, 245797435 |

Replaced provider ways: 117298239, 245797434, 245797435.

## Modelling choices and limits

The sculptures are simple draped figures, not copies. The ridge itself is part of the model as a grass bank, so the monument stands above the plain on the flat map as well; its sides and back are shorter than the real slope.

The names engraved on the walls, every inscription, flags, wreaths and floodlights are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks memorial-de-vimy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/memorial-de-vimy/memorial-de-vimy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids memorial-de-vimy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2294 | 3 | 40848 |
| far | 1076 | 2 | 21008 |

**Cityscape: verified. Full 3D world: verified.**

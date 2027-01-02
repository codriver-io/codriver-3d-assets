# Médiathèque José-Cabanis (Arche Marengo)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The Arche Marengo of 2003, home of Toulouse’s main library: two terracotta-louvred blocks either side of a tall passage on the axis of the allées Jean-Jaurès, joined by a glazed crown under one wide steel roof.

Architect: Jean-Pierre Buffi (born 1937) with Séquences and Architectes Associés, opened 2004.

- [Médiathèque José-Cabanis, Wikipedia (French)](https://fr.wikipedia.org/wiki/M%C3%A9diath%C3%A8que_Jos%C3%A9-Cabanis)
- [OSM mapped outline (way 140552729)](https://www.openstreetmap.org/way/140552729)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Allée Jacques-Chaban-Delmas devant la médiathèque (Toulouse).jpg — Abdoucondorcet — CC0; comparison only](https://commons.wikimedia.org/wiki/File:All%C3%A9e_Jacques-Chaban-Delmas_devant_la_m%C3%A9diath%C3%A8que_(Toulouse).jpg)
- [Allées Jean Jaurès et Arche Marengo à Toulouse depuis les galeries Lafayette.jpg — Don-vip — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:All%C3%A9es_Jean_Jaur%C3%A8s_et_Arche_Marengo_%C3%A0_Toulouse_depuis_les_galeries_Lafayette.jpg)
- [Brique Déconstruit Ii (27250001).jpeg — José Sáez — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Brique_D%C3%A9construit_Ii_(27250001).jpeg)
- [Place de l'Ordre-des-Palmes-Académiques (Toulouse).jpg — Abdoucondorcet — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Place_de_l'Ordre-des-Palmes-Acad%C3%A9miques_(Toulouse).jpg)
- [Riquet.jpg — Yelles — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Riquet.jpg)
- [Toulouse - 2007-05-02 - IMG 3487.jpg — Poudou99 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_2007-05-02_-_IMG_3487.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4556692,43.6103007]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 76 m | OSM ways 140552728, 140552729 and 21246522, LiDAR |
| Roof | 34.2 m above the square | LiDAR |
| Rear blocks | 18.9 m | LiDAR |
| Passage | 15.5 m wide | OSM |
| White ledges | 5.1, 10, 13.5 and 20.8 m on the narrow block, 7.7, 17.4 and 20.8 m on the wide one | photographs, estimated |

Replaced provider ways: 140552729, 140552728, 21246522. 

## Modelling choices and limits

The passage under the arch is open, as in reality. The louvres are drawn as wide bands so they stay readable at a distance.

The sunken garden along the front, below street level, is not shown. The rear blocks’ facades are estimated: no free photograph shows them. Library banners and lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks mediatheque-jose-cabanis`
- Focused test: `node --test src/peregrine/landmarks/top-cities/mediatheque-jose-cabanis/mediatheque-jose-cabanis.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids mediatheque-jose-cabanis --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4448 | 11 | 74572 |
| far | 2056 | 8 | 39624 |

**Cityscape: verified. Full 3D world: verified.**

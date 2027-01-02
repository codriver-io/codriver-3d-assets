# Gare de Montpellier-Sud-de-France

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, parvis Melvin Jones, Montpellier, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The high-speed station in the south of Montpellier: a white roof of five shallow vaults made of narrow arched concrete palms, spread like a sunshade over a glazed hall that bridges the tracks, with a deep canopy on twin steel columns above the bus forecourt and a raised entrance square beside it.

Architect: Marc Mimram (born 1955, living as far as the source shows) with Emmanuel Nebout; building delivered in August 2017, station opened in 2018. 

- [Wikipedia: Gare de Montpellier-Sud-de-France](https://fr.wikipedia.org/wiki/Gare_de_Montpellier-Sud-de-France)
- [Wikipedia: Marc Mimram](https://fr.wikipedia.org/wiki/Marc_Mimram)
- [OSM mapped outline (way 408577860)](https://www.openstreetmap.org/way/408577860)
- [OSM mapped outline (way 608128853)](https://www.openstreetmap.org/way/608128853)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Façade Gare Montpellier-Sud-de-France.jpg — Ar2988 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Gare_Montpellier-Sud-de-France.jpg)
- [Portes Embarquement Voie B.jpg — NG34400 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Portes_Embarquement_Voie_B.jpg)
- [Façade Gare Montpellier-Sud-de-France (cropped).jpg — Ar2988 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Gare_Montpellier-Sud-de-France_(cropped).jpg)
- [Gare de Montpellier - Sud de France 02.jpg — Remi Mathis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Montpellier_-_Sud_de_France_02.jpg)
- [Gare de Montpellier Sud de France en 2017.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Montpellier_Sud_de_France_en_2017.jpg)
- [Gare TGV de Montpellier - Sud de France.jpg — Loïc SIMON — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_TGV_de_Montpellier_-_Sud_de_France.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.923992,43.595255]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 110 × 68 m, eaves 13–14.5 m, crowns 20.1 m above the forecourt | IGN LiDAR HD on a 4 m grid; Wikipedia states a building 10 to 15 m high |
| Shells | five of about 19.6 m, valleys about 2 m lower | LiDAR HD section along the building |
| Hall level | 7.3 m | LiDAR HD on the raised square |
| Hall plan | 86 × 55 m | OSM way 408577860 |
| Canopy | to 18 m beyond the hall | LiDAR HD; OSM way 608128853 maps part of it |

Replaced provider ways: 408577860, 608128853. 

## Modelling choices and limits

The palms are drawn 2.4 m wide, 22 a shell, a rhythm read from the LiDAR surface and the construction photograph.

The hundreds of glazed pinholes in the roof are reduced to slots of light between the palms. Tracks, platforms, escalators, lettering and operator signs are left out. The raised square stops before the motorway, where the real one continues as a footbridge. The motorway end was only seen in a construction photograph of 2017, so its window layout is approximate. The forecourt lies about 1–2.5 m higher than the ground at the motorway end; the model stands on the forecourt level.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-montpellier-sud-de-france`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-montpellier-sud-de-france/gare-montpellier-sud-de-france.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-montpellier-sud-de-france --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8150 | 8 | 132812 |
| far | 2378 | 8 | 49768 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**

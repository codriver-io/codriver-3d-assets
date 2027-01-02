# Gare de Lens

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lens, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Art Deco concrete station of 1927, laid out like a steam locomotive lying beside the tracks: a high ribbed barrel vault over the hall, low vaulted ranges either side and an open clock tower as the funnel, in white with dark red joinery.

**Architect:** Urbain Cassan (died in 1979), opened in 1927. He died less than 70 years ago.

- [Gare de Lens (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Lens)
- [OSM mapped outline (way 106162717)](https://www.openstreetmap.org/way/106162717)
- [OSM mapped outline (way 106129696)](https://www.openstreetmap.org/way/106129696)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lens - Gare de Lens (13).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lens_-_Gare_de_Lens_%2813%29.JPG)
- [Station Lens 2025 3.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Station_Lens_2025_3.jpg)
- [Gare de Lens - Entrée bâtiment (sept 2022).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lens_-_Entr%C3%A9e_b%C3%A2timent_%28sept_2022%29.jpg)
- [Gare de Lens - Vue depuis le nord (sept 2022).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lens_-_Vue_depuis_le_nord_%28sept_2022%29.jpg)
- [Lens (Pas-de-Calais) - Gare (28007701314).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lens_%28Pas-de-Calais%29_-_Gare_%2828007701314%29.jpg)
- [Lens (Pas-de-Calais) - Gare (28546251731).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lens_%28Pas-de-Calais%29_-_Gare_%2828546251731%29.jpg)
- [Lens - Gare de Lens (11).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lens_-_Gare_de_Lens_%2811%29.JPG)
- [Lens - Gare de Lens (16).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lens_-_Gare_de_Lens_%2816%29.JPG)
- [Gare de Lens - Bâtiment annexe sud (sept 2022).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lens_-_B%C3%A2timent_annexe_sud_%28sept_2022%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.8283, 50.427]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 85.5 m, 89 m with the canopy | OSM way 106162717 |
| Great hall | 29.7 by 9.3 m, crown 10.2 m | OSM, LiDAR 10 to 10.3 m |
| Low ranges | 6.1 m | LiDAR 5.8 to 6.2 m |
| Clock tower | 22.6 m | LiDAR 22.4 m |
| Platform canopy | 4 m | LiDAR 4 m |

Replaced provider ways: 106162717, 106129696.

## Modelling choices and limits

The zigzag frieze is drawn as a row of lozenges. The square front of the hall is seen in the photographs only at close range, so its piers and doors follow the interior view.

The station name, operator signs, the mosaics inside, tracks and wires are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-lens`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-lens/gare-de-lens.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-lens --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4468 | 7 | 67608 |
| far | 1706 | 6 | 32704 |

**Cityscape: verified. Full 3D world: verified.**

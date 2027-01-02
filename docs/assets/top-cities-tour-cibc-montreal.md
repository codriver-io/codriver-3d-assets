# Tour CIBC

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Office tower of 1962 on boulevard René-Lévesque at Dorchester Square, 45 storeys, faced in green-grey slate with fine steel mullions.

Architect and year: Peter Dickinson (died 1961) with Ross, Fish, Duschenes and Barrett, 1959–1962. Died less than 70 years ago: the owner decides about rights before publishing.

- [Tour CIBC (Wikipédia)](https://fr.wikipedia.org/wiki/Tour_CIBC)
- [OSM mapped outline (way 19910886)](https://www.openstreetmap.org/way/19910886)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Gare Windsor 02.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Windsor_02.jpg)
- [Le Centre Sheraton Montreal Hotel 02.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Centre_Sheraton_Montreal_Hotel_02.jpg)
- [Tour CIBC 03.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_CIBC_03.jpg)
- [La Laurentienne 18.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Laurentienne_18.jpg)
- [Montreal, August 2017 - 099.jpg — Another Believer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal,_August_2017_-_099.jpg)
- [17-08-08-Montreal-RalfR-DSC 3570.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:17-08-08-Montreal-RalfR-DSC_3570.jpg)
- [17-08-08-Montreal-RalfR-DSC 3588.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:17-08-08-Montreal-RalfR-DSC_3588.jpg)
- [17-08-08-Montreal-RalfR-DSC 3689.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:17-08-08-Montreal-RalfR-DSC_3689.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.57107, 45.4986]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower plan | 31.8 × 46.6 m, turned with the street grid | OSM way 1095154039; LiDAR outline |
| Roof | 184 m | LiDAR 178–183 m roof deck, OSM and register 184–187 m |
| Podium | 10 m, 72 × 51 m | LiDAR; OSM way 1095154040 |
| Bays | 19 on the short faces, 28 on the long ones | counted on photo 5; long face by the same bay width |
| Storey bands | 28 window rows above the blank mechanical band, 10 below, crown of slate and louvres | counted on photos 2, 3 and 5 |

Replaced provider objects: 19910886.

## Modelling choices and limits

The windows, slate storey bands, steel fins, dark corner posts, blank mechanical band and louvred crown are separate parts, because that banding is the tower's character. The antenna was taken down in 2019 and is left out.

Logo omitted. Rooftop plant is a simple block. The podium's rear wall towards the neighbouring building is plain. Podium glazing is typical, not measured.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-cibc-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-cibc-montreal/tour-cibc-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-cibc-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9238 | 8 | 111096 |
| far | 1590 | 7 | 31304 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**

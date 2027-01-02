# Hôtel de Région (Montpellier)

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, 201 avenue de la Pompignane, Montpellier, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Seat of the regional council at the river end of the Antigone district: a tall cream stone and blue glass block like a gateway, with round glass turrets at the river corners and a giant portal on the axis of the district.

Architect: Ricardo Bofill, Taller de Arquitectura, 1988–1989 (architect died in 2022). Recent architect: the owner decides before publishing.

- [Wikipedia: Antigone (Montpellier)](https://fr.wikipedia.org/wiki/Antigone_(Montpellier))
- [OSM mapped outline (way 283339491)](https://www.openstreetmap.org/way/283339491)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Montpellier Lez vuedunord 22072006.JPG — User:Sebjarod — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_Lez_vuedunord_22072006.JPG)
- [Montpellier vue sur Antigone.jpg — Paul-louis FERRANDEZ — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_vue_sur_Antigone.jpg)
- [Hotel de Région à Montpellier - Flickr - styeb.jpg — yves Tennevin from La Garde, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_de_R%C3%A9gion_%C3%A0_Montpellier_-_Flickr_-_styeb.jpg)
- [File by Alexander Baranov - (19411107842).jpg — Alexander Baranov from Montpellier, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:File_by_Alexander_Baranov_-_(19411107842).jpg)
- [Antigone District (191768335).jpeg — Mike — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Antigone_District_(191768335).jpeg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.8984,43.60757]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 38.5 m along the river, 26.5 m deep, corner heads 4.7 m square | OpenStreetMap outline |
| Height | 42 m to the main cornice, 45 m to the raised block over the esplanade | IGN LiDAR HD (about 50 m published, the river lies some 5 m lower) |
| River portal | about 10.4 m wide and 24 m high in a 14 m stone frame | scaled from photographs on the measured height |

Replaced provider ways: 283339491. 

## Modelling choices and limits

Storey levels are scaled from photographs on the measured cornice. The side fronts share one layout; the forecourt front follows an aerial photograph.

The river wall and the stepped forecourt are not modelled, nor the flags, banners and signs. The portals are drawn as deep glazed recesses.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-region-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-region-montpellier/hotel-de-region-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-region-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,248 | 6 | 119,516 |
| far | 2,180 | 5 | 36,240 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

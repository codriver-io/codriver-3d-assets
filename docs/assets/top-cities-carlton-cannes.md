# Carlton

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, boulevard de la Croisette, Cannes, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The white palace hotel of the Croisette: a long front of bow windows between two round corner towers with pointed slate domes, a balustraded terrace below a red mansard, and arched gables along the parapet.

Architect: Charles Dalmas, 1909–1913 (died 1938). Restoration and two rear wings, 2023: Richard Lavelle (living). The rear wings of 2023 are by a living architect and appear only as plain volumes; the owner decides before publishing.

- [Wikipedia: InterContinental Carlton Cannes](https://fr.wikipedia.org/wiki/Carlton_Cannes)
- [Yonder: the renovated Carlton](https://www.yonder.fr/hotels/hotels-de-legende/l-hotel-carlton-la-renaissance-d-un-mythe-a-cannes)
- [OSM mapped outline (way 64947296)](https://www.openstreetmap.org/way/64947296)
- [OSM mapped outline (way 64947224)](https://www.openstreetmap.org/way/64947224)
- [OSM mapped outline (way 64947742)](https://www.openstreetmap.org/way/64947742)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Hôtel Carlton-Cannes-2023.jpg — Gilberet Bochenek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Carlton-Cannes-2023.jpg)
- [Carlton-Cannes-porche-gb.JPG — Gilbert Bochenek — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Carlton-Cannes-porche-gb.JPG)
- [Carlton Cannes-2023JPG.jpg — Gilbert Bochenek — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Carlton_Cannes-2023JPG.jpg)
- [Carlton Cannes Festival 2009.jpg — Patrick Rouzet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Carlton_Cannes_Festival_2009.jpg)
- [20210825 185623 Hôtel Carlton.jpg — Horizon06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20210825_185623_H%C3%B4tel_Carlton.jpg)
- [Boulevard de la Croisette + Carlton Cannes Hotel.jpg — Spielvogel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Boulevard_de_la_Croisette_%2B_Carlton_Cannes_Hotel.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.027291,43.549892]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Sea front | 88 m between tower centres, turned 26.7° | OSM way 64947296 |
| Terrace, top storey, roof ridge | 28.3 m, 31.6 m, 33.5 m | IGN LiDAR HD sections |
| Domes | slate to 38.7 m, tip about 44 m | IGN LiDAR HD; tip scaled on a photograph |
| Old wings | 18–20 m deep | IGN LiDAR HD and OSM |
| Later wings | 27.2 m and 24.2 m high | IGN LiDAR HD |

Replaced provider ways: 64947296, 64947224, 64947742, 64947841. 

## Modelling choices and limits

Twenty-one bays on the sea front are counted on two photographs: the arched gables stand over the first, ninth, thirteenth and last. The flanks repeat the same bay. The height map was flown while scaffolds and site huts stood round the hotel; these are ignored.

The hotel name on the parapet and the towers, flags, awnings and garden are left out. The wings added behind in 2023 are plain volumes, because no free photograph shows them; the low block along rue d’Antibes stays as mapped.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks carlton-cannes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/carlton-cannes/carlton-cannes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids carlton-cannes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 34,544 | 9 | 410,096 |
| far | 8,239 | 6 | 92,248 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**

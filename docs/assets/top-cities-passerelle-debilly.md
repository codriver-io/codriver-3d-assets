# Passerelle Debilly

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The steel footbridge of the 1900 world fair beside the Eiffel Tower: one high lattice arch over the river, two half arches to the banks, a timber deck hung between them, and four stone bank towers with green tiles.

Jean Résal (1854–1919), Amédée Alby (1862–1942) and André-Louis Lion, engineers, 1900.

- [Passerelle Debilly, Wikipedia (dates, dimensions, engineers)](https://fr.wikipedia.org/wiki/Passerelle_Debilly)
- [OSM mapped footway of the bridge](https://www.openstreetmap.org/way/183944559)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [P1030770 Paris XVI passerelle Debilly rwk.JPG — Mbzt — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1030770_Paris_XVI_passerelle_Debilly_rwk.JPG)
- [Cross the Bridge (4198925417).jpg — Alex Proimos from Sydney, Australia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cross_the_Bridge_(4198925417).jpg)
- [Debilly Footbridge 德比力行人橋 - panoramio.jpg — lienyuan lee — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Debilly_Footbridge_%E5%BE%B7%E6%AF%94%E5%8A%9B%E8%A1%8C%E4%BA%BA%E6%A9%8B_-_panoramio.jpg)
- [Paris Seine River (9811762114).jpg — Gary Todd from Xinzheng, China — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Seine_River_(9811762114).jpg)
- [Avenue de New-York, Paris 16e 9.jpg — Polymagou — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Avenue_de_New-York,_Paris_16e_9.jpg)
- [Paris Passerelle Debilly Gradins Jeux olympiques 2024 240.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Passerelle_Debilly_Gradins_Jeux_olympiques_2024_240.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.297,48.86265]. Local y=0 is the low quay; the Seine is about 2.6 m below and the deck about 7 m above. Metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 125 m between the banks | published dimensions and LiDAR |
| Main arch | 75 m span, crown about 15.6 m above the low quay | published span and LiDAR |
| Deck | 6.6 m at the banks, 7.6 m in the middle | LiDAR |
| Width | 8 m deck between arches | published dimensions and LiDAR |

Deck and bank towers along OSM way 183944559: none. 

## Modelling choices and limits

Pedestrians only, so the bridge has no road layer and is finished here.

Rivets, tile patterns and temporary event structures are left out. The steps at both ends come down to flat ground.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks passerelle-debilly`
- Focused test: `node --test src/peregrine/landmarks/top-cities/passerelle-debilly/passerelle-debilly.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids passerelle-debilly --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7616 | 7 | 122200 |
| far | 2192 | 4 | 39804 |

**Cityscape: verified. Full 3D world: verified.**

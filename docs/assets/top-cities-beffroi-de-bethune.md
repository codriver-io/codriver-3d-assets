# Beffroi de Béthune

Original procedural exterior, Béthune, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The sandstone belfry alone in the middle of the Grand-Place, a World Heritage site: a battered foot, paired and single bell windows, a crown on corbels with four corner turrets and big gilded clocks, and a dark slate steeple with a gallery and a dragon vane.

**Architect:** City work of 1346, rebuilt in stone in 1388; steeple rebuilt after the First World War.

- [Beffroi de Béthune (Wikipédia)](https://fr.wikipedia.org/wiki/Beffroi_de_B%C3%A9thune)
- [OSM mapped outline (way 136658442)](https://www.openstreetmap.org/way/136658442)
- [Beffroi de Béthune (Vue de l'ouest).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune%20%28Vue%20de%20l'ouest%29.jpg)
- [Beffroi de Béthune (Vue du nord-ouest).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune%20%28Vue%20du%20nord-ouest%29.jpg)
- [Bethune beffroi 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Bethune%20beffroi%201.jpg)
- [Beffroi de Béthune.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune.jpg)
- [Beffroi de Béthune (02).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune%20%2802%29.jpg)
- [Beffroi de Béthune (Vue du sud-est).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune%20%28Vue%20du%20sud-est%29.jpg)
- [Beffroi de Béthune (03).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi%20de%20B%C3%A9thune%20%2803%29.jpg)
- [Le Beffroi de Béthune.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Le%20Beffroi%20de%20B%C3%A9thune.jpg)
- [Bethune beffroi et mairie 1544x778.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Bethune%20beffroi%20et%20mairie%201544x778.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.63924, 50.531]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Stone tower | 33 m | OSM height tag |
| Whole tower | 47 m | published height |
| Shaft | 9.4 m square | OSM way 136658442, photographs |
| Crown | 10.1 m square, turrets 3.1 m wide | photographs, aerial photograph |

Replaced provider ways: 136658442.

## Modelling choices and limits

The dragon on the vane is a small gilded plate. Small openings in the foot are placed after the photographs of the south-west and north-west sides and repeated on the opposite sides.

The clock numerals, floodlights, the glazed lift entrance and street furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-de-bethune`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-de-bethune/beffroi-de-bethune.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-de-bethune --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3374 | 6 | 54696 |
| far | 688 | 6 | 20352 |

**Cityscape: verified. Full 3D world: verified.**

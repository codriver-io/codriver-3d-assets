# Sun Life Building

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Sun Life's former head office on Dorchester Square, a wedding cake of pale Stanstead granite stepping from a colonnaded base to a tower crowned by a second great colonnade.

Architect and year: Darling, Pearson and Cleveland, built 1913–1933 in three stages; all partners dead.

- [Sun Life Building (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89difice_Sun_Life)
- [OSM mapped outline (way 19898460)](https://www.openstreetmap.org/way/19898460)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Edifice Sun Life Montreal 02.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Sun_Life_Montreal_02.jpg)
- [Edifice Sun Life Montreal 16.JPG — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Sun_Life_Montreal_16.JPG)
- [Edifice Sun Life Montreal 08.jpg — Jean Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Sun_Life_Montreal_08.jpg)
- [Edifice Sun Life Montreal 03.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Sun_Life_Montreal_03.jpg)
- [Edifice Sun Life Montreal 01.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Sun_Life_Montreal_01.jpg)
- [980, rue Sainte-Catherine Ouest.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:980,_rue_Sainte-Catherine_Ouest.JPG)
- [17-08-Wikimania-Montreal-Impressionen-vorab-RalfR-DSC 3575.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:17-08-Wikimania-Montreal-Impressionen-vorab-RalfR-DSC_3575.jpg)
- [17-08-08-Montreal-RalfR-DSC 3576.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:17-08-08-Montreal-RalfR-DSC_3576.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5702, 45.5002]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Base block with giant columns | 33 m, about 127 × 64 m | LiDAR; OSM outline w19898460 |
| Set-back storeys and wings | 40 m and 54 m | LiDAR |
| Tower with the upper colonnade | to 95 m, about 74 × 52 m with notched corners | LiDAR; OSM building parts for the plan |
| Upper steps | 105 m, 113 m and 121 m | LiDAR |
| Top of cresting | 122 m | LiDAR; OSM height=122; French Wikipedia 122 m |
| Light court | about 12 × 29 m, floor at 17 m | LiDAR |
| Columns | about 110 of the building's 114 | counted by proportion from photographs; French Wikipedia gives 114 |

Replaced provider objects: 19898460.

## Modelling choices and limits

One rigid frame turned 33.5° to the mapped walls. Real free-standing columns stand in front of recessed window bays at the base, on both wing ends at 40–54 m and on all four faces of the tower at 80–91 m. Office windows are flat panes between proud pilasters. Cornices, balustrades and cresting mark every setback.

Column counts per face are read from photographs by proportion, and the rear (north-east) base has pilasters instead of columns because no photograph of it was available. Capitals are plain blocks; carving, pediments and rosettes are suggested only. The base front is drawn as one straight face (the map has steps of up to 2 m). Flagpoles are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks sun-life-building-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/sun-life-building-montreal/sun-life-building-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids sun-life-building-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16174 | 7 | 216056 |
| far | 4802 | 4 | 66764 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**

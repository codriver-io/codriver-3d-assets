# Cathedral Church of St. James

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Toronto’s Gothic Revival cathedral of St. James on King Street: yellow brick with sandstone trim, a buttressed tower with three tall louvres and a gabled clock on every side, and a slender green copper spire of 93 m with two galleries; behind it the copper-roofed nave with its aisles, side gables, turrets and polygonal apse.

- [Cathedral Church of St. James (Toronto) (Wikipedia)](https://en.wikipedia.org/wiki/Cathedral_Church_of_St._James_%28Toronto%29)
- [OSM mapped outline (way 35154281)](https://www.openstreetmap.org/way/35154281)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [2018 - The Cathedral Church of St. James - 05.jpg — Oleg Yunakov — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2018_-_The_Cathedral_Church_of_St._James_-_05.jpg)
- [2018 - The Cathedral Church of St. James - 10.jpg — Oleg Yunakov — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2018_-_The_Cathedral_Church_of_St._James_-_10.jpg)
- [Cathedral Church of St. James 2022.JPG — Canmenwalker — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St._James_2022.JPG)
- [Cathedral Church of St James - Flickr - S. Rae.jpg — S. Rae from Scotland, UK — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St_James_-_Flickr_-_S._Rae.jpg)
- [Cathedral Church of St. James, Toronto, Ontario, 2025-08-25 01.jpg — Chris Woodrich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St._James%2C_Toronto%2C_Ontario%2C_2025-08-25_01.jpg)
- [Cathedral Church of St. James, Toronto, Ontario, 2025-08-25 05.jpg — Chris Woodrich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St._James%2C_Toronto%2C_Ontario%2C_2025-08-25_05.jpg)
- [Cathedral Church of St. James, Toronto, Ontario, 2025-08-25 09.jpg — Chris Woodrich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St._James%2C_Toronto%2C_Ontario%2C_2025-08-25_09.jpg)
- [Cathedral Church of St James (15548551157).jpg — Mike from Vancouver, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Church_of_St_James_%2815548551157%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.37389, 43.65028]. Rigid local ground plane y=0 at the south porch; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 32 m across the front gables, 62 m from the south porch to the apse | OSM outline and parts |
| Top of the vane | 92.9 m | OSM height, matching the published height |
| Tower | 9.5 m square without its buttresses, clock gables to 48.6 m, pinnacles to 55.9 m | OSM parts; photographs 9 and 10 |
| Spire galleries | 61.7 m and 73.7 m | measured on photograph 10 between the ground and the vane |
| Nave | eave 19.5 m, ridge 27.5 m, 16.6 m wide | OSM parts |
| Aisles and front gables | 10.6 m to 15 m; ridge 17.4 m | OSM parts; photograph 8 |
| Apse | eave 17 m, ridge 24 m | OSM parts |

Replaced provider outlines: 35154281. 

## Modelling choices and limits

The triple lancets, turrets and gabled doors follow the photographs in rhythm and number per bay; foliage, heads and tracery are left out. Mapped heights were used because the open elevation service did not answer on the day.

The apse and the vestry are laid out from the orthophoto and the mapped parts, not from photographs. The fountain monument in the garden and the parish house next door are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks st-james-cathedral-toronto`
- Focused test: `node --test src/peregrine/landmarks/top-cities/st-james-cathedral-toronto/st-james-cathedral-toronto.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids st-james-cathedral-toronto --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 27746 | 9 | 354960 |
| far | 4096 | 6 | 65964 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**

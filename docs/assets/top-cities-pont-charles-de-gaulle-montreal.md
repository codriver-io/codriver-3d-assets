# Pont Charles-De Gaulle

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal – Terrebonne, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Kilometre-long bridge of autoroute 40 over the Rivière des Prairies at the eastern tip of the island of Montréal, 1967: ochre steel plate girders on concrete walls with four tapered columns.

Architect and year: Built 1967 as the pont de Lachenaie, renamed in 1985. No designer named in the sources used.

- [Pont Charles-De Gaulle (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_Charles-De_Gaulle_(Montr%C3%A9al))
- [Pont Charles-De Gaulle, Montréal (encyclopedia, fr)](https://fr.wikipedia.org/wiki/Pont_Charles-De_Gaulle_(Montr%C3%A9al))
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Pont Charles-De Gaulle Montreal.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Charles-De_Gaulle_Montreal.jpg)
- [Charles de Gaulle Bridge (Montreal).JPG — Blanchardb -Me•MyEars•MyMouth- timed — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Charles_de_Gaulle_Bridge_(Montreal).JPG)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5088, 45.7023]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 1,013 m | OSM ways 20944661 and 20944678 |
| Spans | one of 37 m, then sixteen of 61 m | deduced from the three road joints and the lamp posts on the aerial picture; piers hidden under the deck: ±3 m |
| Road level | 10.3 m over the river at the Montréal end, 15.5 m mid-way, 11 m at the Terrebonne end | LiDAR |
| Width | 28 m, two carriageways of three lanes | OSM outline 544552268 |

Replaced provider objects: none.

## Modelling choices and limits

The ochre girder with vertical ribs that crowd over every pier and leave plain panels in mid-span, under a grey parapet, and the wall piers with four tapering columns rising from them, are what a driver on the river road sees on photo 2. Rib spacing is read off that one photo.

Only two photos were found, both from the banks. Girder depth and pier shapes are scaled from photo 2. On the flat map the road comes down over 160 m at each end; the real banks are nearly as high as the deck.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-charles-de-gaulle-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-charles-de-gaulle-montreal/pont-charles-de-gaulle-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-charles-de-gaulle-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 26092 | 8 | 731056 |
| far | 11386 | 8 | 341088 |

**Cityscape and Full 3D world: looked at in the app, both ends and the middle. Its road is fitted and the bridge is switched on.**

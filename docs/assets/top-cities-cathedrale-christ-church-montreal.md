# Christ Church Cathedral

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Montréal’s Anglican cathedral of 1857–1859 by Frank Wills, finished by Thomas Seaton Scott: grey limestone with cream dressings, a triple-gabled porch front under a rose window between two turrets, steep green copper roofs, and a square crossing tower with its dark aluminium spire rebuilt in 1940.

Architect and year: Frank Wills (1822–1857), completed by Thomas Seaton Scott (1826–1895); tower rebuilt by George Allan Ross 1939–1940. All dead.

- [Christ Church Cathedral (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Christ_Church_de_Montr%C3%A9al)
- [Christ Church Cathedral (Montreal), Wikipedia](https://en.wikipedia.org/wiki/Christ_Church_Cathedral_(Montreal))
- [Cathédrale Christ Church de Montréal, Wikipédia](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Christ_Church_de_Montr%C3%A9al)
- [OSM mapped outline (way 20167895)](https://www.openstreetmap.org/way/20167895)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Christ Church Cathedral Montreal 1.JPG — Laslovarga — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_Montreal_1.JPG)
- [Christ Church Cathedral Montreal 12.JPG — Jean gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_Montreal_12.JPG)
- [Christ Church Cathedral Montreal 28.JPG — Jean gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_Montreal_28.JPG)
- [Cathédrale Christ Church (centre-ville).jpg — Jokodak — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Christ_Church_(centre-ville).jpg)
- [Christ Church Cathedral Montreal 34.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_Montreal_34.jpg)
- [Christ Church Cathedral Montreal 41.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_Montreal_41.jpg)
- [Catedral iglesia de Cristo, Montreal, Canadá, 2017-08-11, DD 42.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Catedral_iglesia_de_Cristo,_Montreal,_Canad%C3%A1,_2017-08-11,_DD_42.jpg)
- [Christ Church Cathedral 1.jpg — Avramescu Marius — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Christ_Church_Cathedral_1.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5701, 45.5037]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| spire top | 70 m above ground | encyclopedia (Wikipedia); LiDAR clips the thin spire at about 59 m |
| spire | 38 m on a stone tower of about 32 m | encyclopedia |
| nave ridge and clerestory eave | 21 m and 13.4 m | NRCan HRDEM LiDAR |
| aisle eaves | 7.4 m | LiDAR |
| plan | 58 × 33 m at the transepts, axis 125° to the front | OSM outline |
| front widths | porch and turrets about 13 m | measured on photos |

Replaced provider objects: 20167895.

## Modelling choices and limits

Real recessed pointed windows and porch arches; stone courses suggested by buttresses and cream dressings; copper roofs with standing seams; octagonal spire with broaches, clock gablets and two tiers of lucarnes.

The roof is green copper in the photos, not slate. Carved ornament, tracery detail and the gargoyles are simplified. The neighbouring Tour KPMG, the little chapter house north of the church and the shopping mall below are not part of the model. The front sits on a short flight of steps; ground is flat on LiDAR (±0.5 m).

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-christ-church-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-christ-church-montreal/cathedrale-christ-church-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-christ-church-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9933 | 10 | 147464 |
| far | 4245 | 6 | 67872 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**

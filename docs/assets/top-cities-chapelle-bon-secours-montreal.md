# Chapelle Notre-Dame-de-Bon-Secours

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Old Montréal’s sailors’ chapel of 1771, remodelled in 1885–1892: a stone front on rue Saint-Paul with a copper-green lantern spire and two turrets, and a harbour-side chevet with a wooden gallery, a tiered tower and the Virgin with outstretched arms.

Architect and year: Stone chapel of 1771–1773; remodelled 1885–1892.

- [Chapelle Notre-Dame-de-Bon-Secours (Wikipédia)](https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame-de-Bon-Secours)
- [Notre-Dame-de-Bon-Secours Chapel (Wikipedia)](https://en.wikipedia.org/wiki/Notre-Dame-de-Bon-Secours_Chapel)
- [Chapelle Notre-Dame-de-Bon-Secours (Montréal), Wikipédia](https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame-de-Bon-Secours_(Montr%C3%A9al))
- [OSM mapped outline (way 87389036)](https://www.openstreetmap.org/way/87389036)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Guide Notre-Dame-de-Bon-Secours Chapel 1.jpg — Jean Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Guide_Notre-Dame-de-Bon-Secours_Chapel_1.jpg)
- [Chapelle Notre-Dame-de-Bon-Secours 12.JPG — Jean Gagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_Notre-Dame-de-Bon-Secours_12.JPG)
- [Chapelle Notre-Dame-de-Bon-Secours 15.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chapelle_Notre-Dame-de-Bon-Secours_15.JPG)
- [Montreal - Towers - Notre-Dame-de-Bon-Secours Chapel au milieu d'un tour de l'église inconnue - panoramio.jpg — Edgar El — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal_-_Towers_-_Notre-Dame-de-Bon-Secours_Chapel_au_milieu_d%27un_tour_de_l%27%C3%A9glise_inconnue_-_panoramio.jpg)
- [Montreal, August 2017 - 160.jpg — Another Believer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal,_August_2017_-_160.jpg)
- [Montreal, August 2017 - 167.jpg — Another Believer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal,_August_2017_-_167.jpg)
- [Day 13 - Notre-Dame-de-Bon-Secours Chapel.jpg — Camelia.boban — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Day_13_-_Notre-Dame-de-Bon-Secours_Chapel.jpg)
- [Notre Dame de Bon Secours -Révolution.jpg — Alainauzas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre_Dame_de_Bon_Secours_-R%C3%A9volution.jpg)
- [Jesus of Montreal - Quebec August 1992.jpg — Infrogmation — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Jesus_of_Montreal_-_Quebec_August_1992.jpg)
- [DSC00260 - Chapel of Notre-Dame-de-Bon-Secours (48152366447).jpg — Dennis G. Jarvis — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:DSC00260_-_Chapel_of_Notre-Dame-de-Bon-Secours_(48152366447).jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.55106, 45.50982]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| front spire | 37 m above rue Saint-Paul | NRCan HRDEM LiDAR |
| nave ridge and eaves | about 22 m and 13.5 m | LiDAR |
| harbour statue top | about 36 m above rue de la Commune | LiDAR |
| front widths and storey levels | facade 20 m, central bay 6.9 m | measured on a straight-on photo, rescaled to the LiDAR spire |
| axis | front faces bearing 286° | OSM outline |

Replaced provider objects: 87389036.

## Modelling choices and limits

Real recessed door, niche, windows, lanterns and gallery arches; one draped silhouette for the harbour statue with two outstretched arms and simple winged figures; copper, slate and two stone tones taken from photos.

The ground falls about 5 m from rue Saint-Paul to the harbour side: each end is modelled with its height above its own street, standing on one flat y=0. Ornament, lettering, ironwork detail and the rear parts not seen in photos are simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chapelle-bon-secours-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chapelle-bon-secours-montreal/chapelle-bon-secours-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chapelle-bon-secours-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10045 | 14 | 149036 |
| far | 4973 | 7 | 75888 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**

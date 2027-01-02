# Palais de justice historique de Lyon

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The law courts on the bank of the Saône, known as the 24 Columns. The model shows the row of twenty-four Corinthian columns on its high podium, the tall panelled attic with palmettes, the stairs between two lamp pedestals, and behind them the tiled wings round six courts and the central hall under three shallow green domes.

Architect: Louis-Pierre Baltard, 1835–1847.

- [Wikipedia: Palais de justice historique de Lyon](https://fr.wikipedia.org/wiki/Palais_de_justice_historique_de_Lyon)
- [OSM mapped outline (r6981666)](https://www.openstreetmap.org/relation/6981666)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [008. Photo prise depuis les toits de la Basilique Notre-Dame de Fourvière.JPG — Otourly — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:008._Photo_prise_depuis_les_toits_de_la_Basilique_Notre-Dame_de_Fourvi%C3%A8re.JPG)
- [20151106 lyon167.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20151106_lyon167.jpg)
- [20151107 lyon005.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20151107_lyon005.jpg)
- [20151107 lyon223.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20151107_lyon223.jpg)
- [Ancien palais de justice depuis la Passerelle du Palais de Justice (Lyon) en juin 2019.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Ancien_palais_de_justice_depuis_la_Passerelle_du_Palais_de_Justice_%28Lyon%29_en_juin_2019.jpg)
- [Ancien palais de justice depuis la Passerelle du Palais de Justice (Lyon) en juin 2019 cropped.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Ancien_palais_de_justice_depuis_la_Passerelle_du_Palais_de_Justice_%28Lyon%29_en_juin_2019_cropped.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.82805556, 45.76194444]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 86 x 73 m without the stairs | mapped outline, checked on the air photograph |
| Podium | 4.2 m high, 73.4 m long | length from LiDAR, height scaled from a frontal photograph |
| Columns | 24 at 3.06 m, 12.2 m tall | scaled from a frontal photograph against the measured cornice |
| Cornice and attic | 19.5 m and 23.1 m | measured on LiDAR |
| Wings | eaves 15.5 to 19.5 m, ridges 17.4 to 22.5 m | measured on LiDAR |
| Domes | 23 m | measured on LiDAR |
| Courts | six | mapped, checked on LiDAR |

Replaced provider ways: r6981666. 

## Modelling choices and limits

The rear wings are separate volumes, set out symmetrically about the colonnade; the real courts differ from side to side by up to a metre and a half, and the northern rear court is wider than mapped.

Column shafts are plain, not fluted, and the Corinthian capitals are reduced to a flared bell and an abacus. The windows of the side and rear wings are an assumed regular rhythm. The clock and the flag are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-justice-historique-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-justice-historique-lyon/palais-de-justice-historique-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-justice-historique-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,864 | 11 | 202,552 |
| far | 4,096 | 8 | 60,496 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**

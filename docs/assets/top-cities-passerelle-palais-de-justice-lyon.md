# Passerelle du Palais de Justice

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The cable-stayed footbridge of 1983 between quai Saint-Antoine and the old law courts of Lyon, officially passerelle Pierre Truche since 2024. The model shows its single red mast, an inverted Y on two concrete feet near the east bank, the fan of stays, the gently cambered red deck and the sculpted anchorage on the quay.

Architect: Gilbert Lamboley, 1983

- [Passerelle du Palais de Justice](https://fr.wikipedia.org/wiki/Passerelle_du_Palais-de-Justice)
- [Passerelle du Palais de Justice, Structurae](https://structurae.net/en/structures/passerelle-du-palais-de-justice)
- [OSM mapped outline (273993961)](https://www.openstreetmap.org/way/273993961)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lyon_-_Passerelle_du_Palais_de_Justice.JPG — Arnaud Fafournoux — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Passerelle_du_Palais_de_Justice.JPG)
- [Ancien_palais_de_justice_depuis_la_Passerelle_du_Palais_de_Justice_(Lyon)_en_juin_2019.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Ancien_palais_de_justice_depuis_la_Passerelle_du_Palais_de_Justice_%28Lyon%29_en_juin_2019.jpg)
- [France_ARA_69_Lyon_Passerelle_du_Palais_de_Justice_01.jpg — Calips — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_ARA_69_Lyon_Passerelle_du_Palais_de_Justice_01.jpg)
- [France_ARA_69_Lyon_Passerelle_du_Palais_de_Justice_02.jpg — Calips — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_ARA_69_Lyon_Passerelle_du_Palais_de_Justice_02.jpg)
- [Lyon_-_Passerelle_du_Palais_de_justice.jpg — Jean-Christophe BENOIST — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_Passerelle_du_Palais_de_justice.jpg)
- [Lyon_Passerelle_du_Palais-de-Justice_1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Passerelle_du_Palais-de-Justice_1.jpg)
- [Lyon_Passerelle_du_Palais-de-Justice_2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Passerelle_du_Palais-de-Justice_2.jpg)
- [Passerelle_du_Palais_de_Justice_(Lyon)_depuis_le_pont_Bonaparte_(septembre_2021).jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_du_Palais_de_Justice_%28Lyon%29_depuis_le_pont_Bonaparte_%28septembre_2021%29.jpg)
- [Passerelle_du_Palais_de_Justice.jpg — Nicolas VIGNERON — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Passerelle_du_Palais_de_Justice.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.83, 45.7615]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Deck, west bank to mast | 126.7 m | mapped, confirmed on the orthophoto |
| Deck level | 9.3 m above the Saône at the crest, 6.95 m at the mast, 6.5 m on the west bank | measured on LiDAR |
| Clear width | 4 m | published |
| Mast | 28.6 m above the quay, about 35 m above the river | estimated from photographs, scaled on the concrete foot |
| Stay anchors | 26, 50, 75 and 104 m from the mast | estimated from photographs |
| Anchorage on the quay | 38.7 m behind the mast, about 6 m across and 2.6 m high | position on the orthophoto, height measured on LiDAR |
| Box girder depth, parapet | 1.75 m, 1.1 m | estimated from photographs |

Replaced provider ways: 273993961. The mapped outline of the bridge deck and its east landing

## Modelling choices and limits

y = 0 is the level of the quays at both ends (6.3 m above the river), so that the deck meets the flat map at its landings. It therefore rises 3.0 m at the crest instead of standing 9.3 m over the water. The anchorage is a plain faceted mound that suggests the sculpture and does not copy it.

Only the top of the mast's concrete feet shows, since the map has no lower water level. In the Full 3D world the river lies 6.3 m lower: a small pad of ground is raised under the mast's feet. The east stairs are drawn as a slope. The anchorage lies outside the mapped outline. Lamp posts are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks passerelle-palais-de-justice-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/passerelle-palais-de-justice-lyon/passerelle-palais-de-justice-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids passerelle-palais-de-justice-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8672 | 8 | 123196 |
| far | 1324 | 6 | 30736 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**

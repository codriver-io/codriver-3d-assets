# Tour Swiss Life

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The 82 m mirror-glass office tower at the south end of the Part-Dieu, finished in 1989–1990. The model shows the plain rectangular shaft with its reflecting grid of panes, the dark joint with a pale rib that splits each front in two, the raised roof slabs and the glazed entrance halls.

Architect: Christian Batton (Batton-Roustit), 1989–1990, by the infobox of the article; its text names Charles Delfante instead. Recent architect either way.

- [Wikipedia: Tour Swiss Life](https://en.wikipedia.org/wiki/Tour_Swiss_Life)
- [Skyscraper Center: Tour Swiss Life](https://www.skyscrapercenter.com/building/tour-swiss-life/22437)
- [OSM mapped outline (62339403, 667277401)](https://www.openstreetmap.org/way/62339403)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tour Swiss Life (Lyon, 2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Swiss_Life_%28Lyon,_2026%29.jpg)
- [Nacelle laveurs de carreaux Tour Swiss Life (Lyon) en mai 2019.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Nacelle_laveurs_de_carreaux_Tour_Swiss_Life_%28Lyon%29_en_mai_2019.jpg)
- [Nacelle laveurs de carreaux Tour Swiss Life (Lyon) en mai 2019 et cheminée de la chaufferie.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Nacelle_laveurs_de_carreaux_Tour_Swiss_Life_%28Lyon%29_en_mai_2019_et_chemin%C3%A9e_de_la_chaufferie.jpg)
- [Signature d'une sculpture localisée près de la Tour Swiss Life côté Rue de Bonnel (Lyon).jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Signature_d%27une_sculpture_localis%C3%A9e_pr%C3%A8s_de_la_Tour_Swiss_Life_c%C3%B4t%C3%A9_Rue_de_Bonnel_%28Lyon%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.858386, 45.762976]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Shaft | 34.2 × 29.0 m, turned 7.4° from the grid | mapped outline, checked on LiDAR |
| Roof | parapet 78.9 m, raised slabs 80 m above the street | measured on LiDAR (77.1–78 m edge, 79.5–80 m inside) |
| Published height | 82 m, 21 floors | Wikipedia, Skyscraper Center, OSM; the model counts a tall hall and 20 floors of 3.65 m |
| Joints | 2.7 m wide, 1.7 m deep, one per front | estimated from photographs and the roof cross in the air photograph |
| Pane grid | 2.65 m bays, one row a floor | estimated from photographs |

Replaced provider ways: 62339403, 667277401. The tower and its low south entrance hall.

## Modelling choices and limits

y=0 is the pavement round the tower. The sunken court about 4 m deep that rings it, and the two footbridges over it, are not dug into the flat map: the hall comes down to the street instead.

The sunken court and its bridges are left out. The entrance halls, roof plant and antennas are simplified. Only one front shows well in free photographs; the others are taken to match it. The company sign on the roof edge is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-swiss-life-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-swiss-life-lyon/tour-swiss-life-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-swiss-life-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5,144 | 10 | 82,372 |
| far | 4,596 | 7 | 60,700 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**

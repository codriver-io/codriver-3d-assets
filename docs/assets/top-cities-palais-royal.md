# Palais-Royal

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The former palace of Cardinal Richelieu and the Orléans family, now the seat of the Conseil d’État: the main building between its two courts, the slate-roofed ranges and porticoes of the court of honour, the open double colonnades of the Galerie d’Orléans and the arcaded screen on the place du Palais-Royal.

Jacques Lemercier, Pierre Contant d’Ivry, Victor Louis and Pierre Fontaine (all died before 1860).

- [Palais-Royal, Wikipedia (building history, architects)](https://fr.wikipedia.org/wiki/Palais-Royal)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Jardin et Palais Royal.JPG — Stockholm — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Jardin_et_Palais_Royal.JPG)
- [Columns at the Palais-Royal, Paris 5 March 2011.jpg — Paris-Sharing from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Columns_at_the_Palais-Royal,_Paris_5_March_2011.jpg)
- [DOMAINE NATIONAL DU PALAIS-ROYAL-Pierre-François-Léonard Fontaine- la galerie d’Orléans.jpg — jsmaur — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:DOMAINE_NATIONAL_DU_PALAIS-ROYAL-Pierre-Fran%C3%A7ois-L%C3%A9onard_Fontaine-_la_galerie_d%E2%80%99Orl%C3%A9ans.jpg)
- [F5572 Paris 1er Place Colette entree du Palais Royal rwk.jpg — Mbzt — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:F5572_Paris_1er_Place_Colette_entree_du_Palais_Royal_rwk.jpg)
- [Palais-Royal. 2026 02.jpg — Мандрівниця — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal._2026_02.jpg)
- [Palais-Royal. 2026 05.jpg — Мандрівниця — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal._2026_05.jpg)
- [Palais-Royal. 2026 07.jpg — Мандрівниця — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal._2026_07.jpg)
- [Palais-Royal. 2026 10.jpg — Мандрівниця — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal._2026_10.jpg)
- [Palais-Royal. 2026 14.jpg — Мандрівниця — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal._2026_14.jpg)
- [Palais-Royal, Paris (82720).jpg — Cactus0625 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Palais-Royal,_Paris_(82720).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3371,48.8638]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Court of honour | 72 m between the side ranges | LiDAR |
| Side ranges | eaves 16.4 m, ridges 20.9 and 22.6 m | LiDAR |
| Porticoes | 6.6 m, with a balustrade | LiDAR 6.7–7 |
| Main building | 19.6 m eaves, 24 m ridge | LiDAR |
| Staircase dome | 25.5 m | LiDAR |

Ground owned by the model, set out on the LiDAR ranges: none. 

## Modelling choices and limits

The porticoes are real rows of columns under a flat terrace. The garden court stays open so that its paving comes from the base map.

The striped columns by Daniel Buren (1986) and the ball fountains by Pol Bury (1985) are recent artworks and are left out on purpose. The long garden galleries, the theatre of the Comédie-Française and the trees stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-royal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-royal/palais-royal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-royal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 48760 | 10 | 623084 |
| far | 11195 | 8 | 141580 |

**Cityscape: verified. Full 3D world: verified.**

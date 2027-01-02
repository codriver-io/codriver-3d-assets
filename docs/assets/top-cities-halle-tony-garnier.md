# Halle Tony Garnier

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

The cattle market hall of the former La Mouche abattoirs, built 1909-1914 by Tony Garnier and a concert hall today: one 214 m by 81 m steel-framed nave under eleven stepped roofs. The model shows the stepped gables with their seven arched windows, ochre stone panels in a pale concrete frame, the glazed risers between the roofs, the corner turrets and the low side wings.

- [Halle Tony Garnier](https://fr.wikipedia.org/wiki/Halle_Tony_Garnier)
- [Wikimedia Commons photographs](https://commons.wikimedia.org/wiki/Category:Halle_Tony_Garnier)
- [IGN LiDAR HD and BD ORTHO](https://geoservices.ign.fr)
- [OSM mapped outline (439376756)](https://www.openstreetmap.org/way/439376756)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Halle_Tony_Garnier_(3071100776).jpg — Leandro Neumann Ciuffo from Rio de Janeiro, Brazil — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_Tony_Garnier_%283071100776%29.jpg)
- [Halle_Tony_Garnier_-_Lyon_VII_(FR69)_-_2025-08-20_-_1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_Tony_Garnier_-_Lyon_VII_%28FR69%29_-_2025-08-20_-_1.jpg)
- [Halle_Tony_Garnier_-_Lyon_VII_(FR69)_-_2025-08-20_-_4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_Tony_Garnier_-_Lyon_VII_%28FR69%29_-_2025-08-20_-_4.jpg)
- [Halle_Tony_Garnier_-_Lyon.JPG — Myrelingues — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_Tony_Garnier_-_Lyon.JPG)
- [Halle_Tony_Garnier_Façade_4.jpg — Alexmar983 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_Tony_Garnier_Fa%C3%A7ade_4.jpg)
- [Halles_façade_nord.jpg — CHABERT Louis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halles_fa%C3%A7ade_nord.jpg)
- [Halles_façade_sud.jpg — CHABERT Louis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halles_fa%C3%A7ade_sud.jpg)
- [Lyon_7e_-_Avenue_Tony_Garnier,_arrière_de_la_halle.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Avenue_Tony_Garnier%2C_arri%C3%A8re_de_la_halle.jpg)
- [Lyon_7e_-_Halle_Tony_Garnier,_bâtiment_au_nord-ouest.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Halle_Tony_Garnier%2C_b%C3%A2timent_au_nord-ouest.jpg)
- [Lyon_7e_-_Halle_Tony_Garnier,_bâtiment_central_au_nord.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Halle_Tony_Garnier%2C_b%C3%A2timent_central_au_nord.jpg)
- [Lyon_7e_-_Halle_Tony_Garnier,_façade_nord_depuis_la_grille_d'entrée.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Halle_Tony_Garnier%2C_fa%C3%A7ade_nord_depuis_la_grille_d'entr%C3%A9e.jpg)
- [Lyon_7e_-_Halle_Tony_Garnier,_façade_sud.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_7e_-_Halle_Tony_Garnier%2C_fa%C3%A7ade_sud.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.825055, 45.729953]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 214.4 × 81.2 m, axis 2.1° off north | mapped (OSM way 439376756), checked on LiDAR |
| Roof steps | 9.1, 12.1, 15.1, 18.1, 21.0 and 23.9 m | measured on LiDAR |
| Gable steps | 9.5 to 24.6 m | measured on LiDAR |
| Corner turrets | 12.7 m high | measured on LiDAR |
| Low wings | 60 × 4.4 m, 4.4 m high | mapped and measured on LiDAR |
| Gable windows, doors and stone panels | seven arched windows, heads at 7.3 to 19.2 m | scaled from photographs |

Replaced provider ways: 439376756. The hall with its wings and turrets (one OSM way). The entrance pavilions of the old abattoirs in front are left to the base map.

## Modelling choices and limits

y=0 is the forecourt level.

Window bars are drawn as four uprights a window. The long sides are drawn as an even row of high windows over stone panels: their exact rhythm is estimated. The steel arches inside, the pavilions, the light column and the ticket offices are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks halle-tony-garnier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/halle-tony-garnier/halle-tony-garnier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids halle-tony-garnier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16480 | 9 | 204348 |
| far | 4100 | 6 | 50324 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**

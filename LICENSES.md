# Licenses

Copyright © 2026 9570-6198 Québec inc. (Codriver) and contributors.
Individual model manifests and catalog entries retain their creators’ copyright and credit.

| What | Where | Licence |
| --- | --- | --- |
| Viewer, site, build tools, tests | `src/*.js`, `site/`, `prototypes/`, `scripts/` | [MIT](LICENSE) |
| Helpers several landmarks share | the files named [below](#the-scripts-that-draw-a-landmark) | [MIT](LICENSE) |
| Builder skill and documentation | `.agents/`, `.claude/`, `docs/`, the texts beside this file | [MIT](LICENSE) |
| 3D models | `public/models/` | [CC BY 4.0](LICENSE-MODELS.txt) |
| Scripts that draw a landmark | every other file under `src/peregrine/landmarks/` | [CC BY 4.0](LICENSE-MODELS.txt) |
| Landmarks shown for viewing only, model and scripts | [listed below](#landmarks-shown-for-viewing-only) | none granted |
| OpenStreetMap and other open data | in the scripts, manifests and models | their own, see below |

`license` (the model) and `codeLicense` (its script) in `prototypes/assets3d/catalog.json` say it for each landmark.

## Models: CC BY 4.0

The original 3D models under `public/models/`, except those shown for viewing only, are released under
[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
(CC BY 4.0). You may share, modify and use them commercially under that license.
Keep appropriate credit, link the license, and indicate your changes.
The full terms are in [LICENSE-MODELS.txt](LICENSE-MODELS.txt).

Credit the creator(s) listed in each model manifest. For the original Codriver collection, suggested credit is:

> “[Model name]” by Codriver / 9570-6198 Québec inc., CC BY 4.0.
> https://3d-assets.codriver.io/ — geographic data © OpenStreetMap
> contributors, https://www.openstreetmap.org/copyright. [Describe any changes.]

## The scripts that draw a landmark

Since 2 January 2027 the scripts that draw a landmark have the licence of its model, CC BY 4.0, where Codriver is
their only author. They are the files in a landmark's own folder
(`src/peregrine/landmarks/{calgary,quebec,san-francisco,top-cities,toronto}/<landmark>/`) and the generators,
alignments, footprints and profiles that lie directly in `src/peregrine/landmarks/`. Credit them like the model.

- **Copies taken before that day stay MIT.** Until then these scripts were published under the MIT License. Whoever
  took a copy under MIT keeps those rights; the change does not take them back.
- **Scripts by outside contributors stay MIT**, as the [Contributor License Agreement](CONTRIBUTOR-LICENSE.md) says.
  Their catalog entry has `"codeLicense": "MIT"`. There are none so far.
- **Helpers several landmarks share stay MIT:** in `src/peregrine/landmarks/`, `asset-geometry.js`,
  `bridge-profile.js`, `ground-approach.js`, `landmark-loader.js`, `model-frame.js`, `paris-architecture.js`,
  `paris-fidelity.test.js`, `quantized-bounds.js` and `street-bridge.js`; `authoring.js` and `registry.js` in each
  city folder; `paris-monuments-bridges.js` and `paris-monuments-kit.js` in `top-cities/`.

## Landmarks shown for viewing only

The architects of these landmarks are living, died less than 70 years ago or are not known. Their models can be seen
in the viewer and are not offered for download. Codriver grants no licence to copy or reuse these models or the
scripts that draw them: not MIT, not CC BY. Rights in the building may belong to its architect.

Their mark is `"license": "LicenseRef-Codriver-View-Only"` in the catalog, the manifest and the GLB, and in the first
lines of each script. Map, elevation and other open data in them keep their own licences and credits.

<!-- view-only -->
**180 landmarks:** `1250-rene-levesque-montreal`, `aerogare-du-bourget`, `aeroport-bordeaux-merignac`, `aeroport-caen-carpiquet`, `aeroport-chambery-savoie`, `aeroport-de-perpignan`, `aeroport-de-rennes`, `aeroport-grenoble-alpes-isere`, `aeroport-lille-lesquin`, `aeroport-lyon-saint-exupery`, `aeroport-marseille-provence`, `aeroport-montpellier`, `aeroport-nantes-atlantique`, `aeroport-nice-cote-d-azur`, `aeroport-pau-pyrenees`, `aeroport-quebec-jean-lesage`, `aeroport-roland-garros-reunion`, `aeroport-strasbourg`, `aeroport-toulouse-blagnac`, `aeroportul-henri-coanda`, `aga-khan-museum`, `allianz-riviera`, `amphitheatre-de-frejus`, `ascenseur-strepy-thieu`, `basilique-sainte-therese-lisieux`, `bastille-grenoble`, `beffroi-arras`, `beffroi-de-charleroi`, `berlaymont`, `biblioteca-centrala-universitara-bucuresti`, `billy-bishop-airport-terminal`, `biserica-kretzulescu`, `bmo-field`, `brussels-airport`, `brussels-south-charleroi-airport`, `canada-life-building-toronto`, `carlton-cannes`, `cathedrale-de-la-resurrection-evry`, `cathedrale-notre-dame-et-saint-vaast-arras`, `cdg-terminal-1`, `cdg-terminal-2`, `centre-videotron`, `cite-des-sciences-geode`, `cite-radieuse-marseille`, `cnit-la-defense`, `coeur-defense`, `court-philippe-chatrier`, `croix-du-mont-royal`, `edifice-aldred`, `estacade-champlain`, `euroairport-basel-mulhouse`, `galeries-lafayette-haussmann`, `gare-aix-en-provence-tgv`, `gare-avignon-tgv`, `gare-belfort-montbeliard-tgv`, `gare-d-aix-les-bains`, `gare-d-annecy`, `gare-d-arras`, `gare-de-bruxelles-midi`, `gare-de-cannes`, `gare-de-chambery`, `gare-de-colmar`, `gare-de-douai`, `gare-de-grenoble`, `gare-de-l-est`, `gare-de-lens`, `gare-de-luxembourg`, `gare-de-lyon-part-dieu`, `gare-de-marne-la-vallee-chessy`, `gare-de-mons`, `gare-de-mulhouse`, `gare-de-namur`, `gare-de-nancy`, `gare-de-nantes`, `gare-de-rennes`, `gare-de-strasbourg`, `gare-de-trouville-deauville`, `gare-de-valenciennes`, `gare-jean-talon-montreal`, `gare-lille-europe`, `gare-lyon-saint-exupery-tgv`, `gare-montparnasse`, `gare-montpellier-saint-roch`, `gare-montpellier-sud-de-france`, `gare-saint-charles-marseille`, `grand-theatre-de-quebec`, `grande-bibliotheque-montreal`, `grande-halle-de-la-villette`, `grande-mosquee-de-paris`, `grande-pyramide-la-grande-motte`, `groupama-stadium`, `halle-olympique-albertville`, `hamilton-go-centre`, `hotel-de-la-marine`, `hotel-de-region-montpellier`, `hotel-de-ville-montpellier`, `hotel-le-concorde-quebec`, `l-tower-toronto`, `la-piscine-roubaix`, `la-samaritaine`, `la-seine-musicale`, `la-station-ile-des-soeurs`, `ldlc-arena`, `le-silo-marseille`, `les-champs-libres-rennes`, `les-horizons-rennes`, `lisbon-airport-terminal-1`, `louvre-lens`, `manege-militaire-quebec`, `matmut-atlantique`, `mc2-grenoble`, `meca-bordeaux`, `mediatheque-jose-cabanis`, `montreal-trudeau-airport`, `musee-de-grenoble`, `musee-de-la-civilisation`, `musee-de-la-romanite-nimes`, `musee-unterlinden-colmar`, `notre-dame-de-la-treille`, `nouvelle-route-littoral-reunion`, `opera-de-marseille`, `orly-terminal-4`, `palais-d-iena`, `palais-de-l-europe-strasbourg`, `palais-de-la-mediterranee-nice`, `palais-de-tokyo`, `palais-des-festivals-cannes`, `palais-des-sports-grenoble`, `paris-la-defense-arena`, `passerelle-deux-rives-strasbourg`, `passerelle-palais-de-justice-lyon`, `passerelle-simone-de-beauvoir`, `philharmonie-de-paris`, `place-des-arts-montreal`, `plan-incline-de-ronquieres`, `pont-charles-de-gaulle-montreal`, `pont-de-chevire`, `pont-de-la-concorde-montreal`, `pont-de-leurope-strasbourg`, `pont-de-neuilly`, `pont-de-saint-nazaire`, `pont-des-arts`, `pont-du-garigliano`, `pont-francois-mitterrand-bordeaux`, `pont-gouin`, `pont-ile-d-orleans`, `pont-jacques-chaban-delmas`, `pont-olivier-charbonneau`, `pont-saint-jean-bordeaux`, `princes-gates`, `rc-harris-water-treatment-plant`, `roazhon-park`, `roy-thomson-hall`, `silo-no-5-montreal`, `stade-bollaert-delelis`, `stade-de-la-beaujoire`, `stade-de-la-meinau`, `stade-ernest-wallon`, `stade-geoffroy-guichard`, `stade-marcel-michelin`, `stade-michel-d-ornano`, `stade-percival-molson-montreal`, `stade-saputo-montreal`, `stadium-de-toulouse`, `station-brossard-rem`, `terminal-yhu-saint-hubert`, `theatre-antique-d-orange`, `toronto-pearson-terminal-1`, `toronto-pearson-terminal-3`, `tour-cibc-montreal`, `tour-de-la-bourse-montreal`, `tour-hekla`, `tour-majunga`, `tour-swiss-life-lyon`, `tour-thiers-nancy`, `tour-to-lyon`, `tour-zamansky`, `tours-duo`, `tours-ile-verte-grenoble`, `velodrome-national-saint-quentin-en-yvelines`.
<!-- /view-only -->

## Geographic data and references

Geographic data derived from OpenStreetMap remains under ODbL 1.0. MIT and
CC BY do not relicense third-party data. The extracted alignments, footprints
and site coordinates are available in the source repository; preserve their
attribution and comply with the ODbL when redistributing the data or a derivative
database. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Additional permission for Codriver products

Outside contributors expressly accepting the [Contributor License Agreement](CONTRIBUTOR-LICENSE.md) grant Codriver separate commercial and sublicensing rights without individual contributor attribution in its apps, products or marketing. They retain ownership and receive recognition in the public 3D asset library. This permission applies only to identified contributions and rights covered by an accepted grant; see the [acceptance procedure](docs/contribution-acceptance.md).

The agreement does not rewrite MIT or CC BY, waive a third party’s rights, or apply retroactively. People using public models under CC BY still provide that license’s attribution. Codriver must separately comply with OSM and other third-party terms; the agreement removes no notices or credits owed to those parties.

Reference links identify material studied while modeling. Photographs, plans,
simulator archives, names, trademarks and underlying architectural works are
not relicensed by this release. No reference photographs or simulator meshes
are included. The models are visual approximations, not surveys or engineering
documents. The model license covers each contributor’s rights in their original contributions.
The Codriver helmet identifies the project; its inclusion does not grant trademark rights or imply endorsement.

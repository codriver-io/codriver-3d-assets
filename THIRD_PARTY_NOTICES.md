# Third-party notices

## OpenStreetMap

Geographic alignments, mapped footprints and site coordinates contain data
© OpenStreetMap contributors, available under the Open Database License 1.0:

- https://www.openstreetmap.org/copyright
- https://opendatacommons.org/licenses/odbl/1-0/

The data is included alongside its consuming generators. In particular:

- `src/peregrine/landmarks/champlain-alignment.js`
- `src/peregrine/landmarks/montreal-alignments.js`
- `src/peregrine/landmarks/pont-honore-mercier-alignment.js`
- `src/peregrine/landmarks/five-roses-footprint.js`
- `src/peregrine/landmarks/basilique-notre-dame-footprint.js`
- `src/peregrine/landmarks/oratoire-saint-joseph-site.js`
- Mapped origin/placement coordinates in the landmark `*-config.js`, profile
  modules and model manifests.

The OSM-derived data retains ODbL 1.0; original surrounding code is MIT.
Model metadata and the public catalog carry OSM attribution. For geographic
data changes, retain the applicable source attribution and data license.

## Three.js

The viewer and generators use Three.js, © 2010–2024 Three.js Authors, under MIT.
The site includes the full notice at `/licenses/three.txt`. The installed
package's `LICENSE` is copied during each build. Repository builds install it
from the pinned package and lockfile.

## Research references

Each model's catalog entry and documentation link its structural, dimensional
and photographic references. Those materials remain with their respective
authors. They are not bundled or offered for download here. The collection
contains original procedural models, with no converted Flight Simulator assets.

## Stories

The stories under `stories/` are original text. What they draw on stays with its owners:

- **Sources.** Each place's page links the documents its facts come from.
  They are not bundled, quoted at length or relicensed.
- **Photos.** Credited and linked to their Wikimedia Commons pages, each under
  its own license (CC0, public domain, CC BY or CC BY-SA). No photo file is
  included.
- **Wikidata.** Identifiers and some coordinates, CC0 1.0
  (https://www.wikidata.org/wiki/Wikidata:Licensing).
- **OpenStreetMap.** Story areas simplified from OSM outlines (Nuns' Island)
  are © OpenStreetMap contributors, ODbL 1.0, like the alignments above.
- **Voice.** The narration audio in the `stories-montreal-audio.zip` release
  asset is generated with Supertonic 3 by Supertone, under the OpenRAIL-M
  license (https://huggingface.co/Supertone/supertonic-3), which requires its
  output to be disclosed as machine-generated. The clips are not anyone's
  recorded voice.

## polygon-clipping

Some landmark generators (for example `top-cities/bank-of-america-plaza-dallas`) use polygon-clipping, © Mike Fogel, under MIT. It is bundled into the inspector's procedural preview with those generators and is not part of the exported GLBs.

## meshoptimizer

The inspectors include the meshopt decoder distributed with Three.js, © 2016–2022 Arseny Kapoulkine, under MIT. The build uses meshoptimizer 0.22.0, © 2016–2024 Arseny Kapoulkine, to encode compact GLB geometry. The full MIT license is copied to `/licenses/meshoptimizer.txt` during the build.

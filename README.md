# NeuroUnbox

An interactive neuroanatomy workbook for residents. Start with the brachial plexus. The learner reconstructs the graph from memory, checks a prediction, then revises errors.

## Run locally

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000/. For a quick offline preview, open docs/index.html directly. Run `node --test` with Node 20 or newer for baseline checks. No npm install or API key is needed.

## Project map

- docs/index.html is the topic landing page for the workbook.
- [Lumbosacral plexus](docs/lumbosacral-plexus.html) offers lumbar, sacral and combined builds and 21 browser-local flashcards. [Model](docs/ls-model.js) and [controls](docs/ls.js) work offline.
- Scope: six major [lumbar](https://teachmeanatomy.info/lower-limb/nerves/lumbar-plexus/) and five [sacral](https://teachmeanatomy.info/lower-limb/nerves/sacral-plexus/) nerves, omitting T12 contributions and variants. The [lumbosacral trunk](https://www.ncbi.nlm.nih.gov/books/NBK539878/) represents a bundle, not uniform fiber distribution. Root cards specify contributions separately. Independent anatomy review pending.
- docs/brachial-plexus.html contains the Brachial plexus practice menu.
- docs/game.html contains the expanded puzzle with 11 collateral branches.
- docs/core.html contains the 22-node version.
- docs/tiles.html provides pre-drawn connections. docs/practice.html provides guided rounds.
- docs/cards.html contains 100 cards. Progress is local to the browser and origin. A new host will not inherit progress from the old one.
- data/brachial-plexus.json is the extracted graph for future games. The current HTML still embeds its own data. The baseline test compares them.
- FIRST_TASK.md contains the first Codex assignment. AGENTS.md carries ongoing project instructions.

## Release

The docs directory is the static site. Keep relative paths so it can run under a GitHub Pages repository subpath. Local work does not update the existing hosted prototype. Publish only when requested. Keep student identifiers and private clinical material out of the project.

## Roadmap

1. Missing Link. Share the graph and test missing connections.
2. Find the Impostor. Replace one valid edge with a plausible incorrect one. Have learners identify and repair it.
3. Trace the Signal. Add reviewed, fiber-specific routes and muscle targets.
4. Predict deficits and localize lesions. Add reviewed clinical scenarios with competing localizations and spared functions.
5. Optional review cards generated locally from repeated errors. Preserve the current deck in the meantime.

The graph describes the standard teaching model and selected branches. It has not undergone independent clinical review.

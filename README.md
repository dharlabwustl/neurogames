
# NeuroUnbox
https://dharlabwustl.github.io/neurogames/ 
An interactive neuroanatomy workbook for residents. Start with the brachial plexus. The learner reconstructs the graph from memory, checks a prediction, then revises errors.

## Run locally

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000/. For a quick offline preview, open docs/index.html directly. Run `node --test` with Node 20 or newer for baseline checks. No npm install or API key is needed.

## Mobile and offline use

At widths up to 1024 CSS pixels, games use a compact board. Each box shows a position number; an arrow followed by numbers identifies its outgoing connections. Use **Names** to open the tray and **More** for additional controls, including **Diagram** to pan the original board or **List** to return. Browser pinch zoom remains enabled. Full screen is offered when the browser supports it. Switching views or rotating keeps the current attempt; reloading starts a new one.

On HTTPS or localhost the service worker caches the workbook after a successful online visit. Use the browser's Install or Add to Home Screen option where supported. Open once online before going offline. Direct file access does not register the worker. No progress is uploaded.

## Upper-limb learning tracks

The [brachial menu](docs/brachial-plexus.html) shows one topic at a time.
Search spans the selected track. Changing tracks keeps the topic.
Neurology Essentials uses the 22-structure core, five terminal nerves,
10 examination movements and 12 representative muscle entries. Detailed
Anatomy includes 33 structures, all 51 muscle entries and the original builders
under Motor → All motor builders. Both retain the blank builder and two-stage
plexus challenge. Direct links without a track keep their original scope.

The seven motor exercises use the same direct relationships across Learn,
Practice and Challenge within a track. Essentials uses deltoid, biceps,
triceps, extensor carpi radialis brevis, both wrist flexors named flexor
carpi, extensor digitorum and dorsal interossei as selected targets for
their actions, retaining both deep finger flexor territories. These are
teaching choices, not isolated tests. Movement roots combine only selected
muscle contributions; the integrated board ends in whole-nerve levels.
See the UAMS, MRC and clinical references below. Full matching rounds record
completion by track, exercise and mode in browser storage. Partial attempts
remain in memory. Review decks are shared; their old progress keys are unchanged.

Essentials samples five cutaneous sites from the existing peripheral map.
Both tracks separately teach three dorsal proximal digit landmarks from
[ASIA key sensory points](https://asia-spinalinjury.org/wp-content/uploads/2016/02/Key_Sensory_Points.pdf).
These are not exclusive borders. Reflex root matching uses the
[Merck examination convention](https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes):
biceps C5–C6, brachioradialis C6 and triceps C7, not every possible
contribution. Detailed reflex matching adds the muscle, not a complete
afferent/efferent arc. Localisation uses the existing six fictional cases.
Independent clinical review remains pending.

## Project map

- [Phase 2: motor connections](docs/motor.html) uses arrow-matching builders for movement → muscles, muscle → nerves, movement → nerves, movement → nerve roots and muscle → nerve roots, plus a five-stage Grand Challenge. Each builder starts empty, mixes correct names with distractors and grades directed relationships independently. The 51 entries include grouped muscles and separately scored heads or digit territories. Selected actions and usual supply follow the [UAMS upper limb tables](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-upper-limb/). Distal branches use parent nerve names; the short thumb flexor and deep finger flexor splits vary, and secondary radial supply to brachialis is omitted. Plexus routes and roots refer only to nerves, not muscle-specific contributions or deficits. Independent anatomy review pending.
- [Movement cues](docs/motor-cues.js) precede the [image prompts](motor-drafts/gpt2.jsonl). Generated offline for the site using the image CLI generate-batch, gpt-image-2, low, 1024×1024, WebP compression 78, no prompt augmentation. Eleven illustrations are used; opposition uses a schematic because the draft missed fingertip contact. No credentials or API calls are needed by players.

- docs/index.html is the topic landing page for the workbook.
- [Lumbosacral plexus](docs/lumbosacral-plexus.html) offers lumbar, sacral and combined builds and 21 browser-local flashcards. [Model](docs/ls-model.js) and [controls](docs/ls.js) work offline.
- Scope: six major [lumbar](https://teachmeanatomy.info/lower-limb/nerves/lumbar-plexus/) and five [sacral](https://teachmeanatomy.info/lower-limb/nerves/sacral-plexus/) nerves, omitting T12 contributions and variants. The [lumbosacral trunk](https://www.ncbi.nlm.nih.gov/books/NBK539878/) represents a bundle, not uniform fiber distribution. Root cards specify contributions separately. Independent anatomy review pending.
- docs/brachial-plexus.html contains the Brachial plexus practice menu.
- docs/game.html contains the expanded puzzle with 11 collateral branches.
  Its answer view shows typical spinal contributions for the five terminal nerves per [TeachMeAnatomy](https://teachmeanatomy.info/upper-limb/nerves/brachial-plexus/). Routes exclude variable median C5 and ulnar C7 contributions. Cord membership alone does not establish fiber supply. Independent review pending.
- [Trace the Nerve](docs/trace.html) covers five terminal nerves and eleven collateral branches, including paths leaving roots or the upper trunk. The builder’s answer view shows spinal levels for all 33 structures using the same [root sets](docs/plexus-model.js). Trace one root at a time. Progress lasts for the open round.
- docs/core.html contains the 22-node version.
- docs/tiles.html provides pre-drawn connections. docs/practice.html provides guided rounds.
- docs/cards.html contains 100 cards. Progress is local to the browser and origin. A new host will not inherit progress from the old one.
- data/brachial-plexus.json is the extracted graph for future games. The current HTML still embeds its own data. The baseline test compares them.
- FIRST_TASK.md contains the first Codex assignment. AGENTS.md carries ongoing project instructions.

Detailed practice adds 20-, 27- and 46-structure boards and a separate 21-card deck. The basic boards and original progress key remain available. Detailed builds use the [UAMS muscular pattern](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-abdominal-region/), [lumbar divisions](https://pmc.ncbi.nlm.nih.gov/articles/PMC2813498/) and [sacral divisions](https://www.kenhub.com/en/library/anatomy/sacral-plexus). See the menu's scope notes for variants and grouped trunk contributions. No clinical inference or independent review.

## Phase 1 · Brachial plexus

Connect the Plexus opens [Learn](docs/anatomy.html?learn) for one root-to-target
route at a time. [Practice](docs/anatomy.html?practice) groups direct arrows
by subdivision. Both also support region=lumbar, sacral or combined. Use the
searchable chooser to switch exercises without losing arrows on the open page.
Full map retains the original labeled board; Challenge opens the existing
free builder. Routes use the explicit contribution models below, not clinical
predictions. Parallel paths are identified by their penultimate structure.

[Choose from eight anatomy games](docs/brachial-plexus.html). Arrange uses 22 structures in Essentials and 33 in Detailed Anatomy. Connect, Pack, Follow and Find the Mistake use the selected subset of the [33-node teaching model](docs/plexus-model.js). The Grand Challenge starts with the selected builder and unlocks a separate root recall board. Game attempts are in memory, not saved on reload. Flashcard storage is unchanged.

Root sets follow the terminal conventions above and [Kenhub's plexus anatomy](https://www.kenhub.com/en/library/anatomy/brachial-plexus) for the collateral pattern, with C6–C8 for thoracodorsal (C6 is variable; some descriptions list C7–C8 only). See also [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK500016/). Both divisions use their parent trunk's typical levels. Follow grades explicit spinal contributions, not all branches reachable through a cord. Prefixed/postfixed patterns, additional branches and clinical inference are excluded. Independent anatomy review pending.

## Lumbosacral anatomy games

The [lumbosacral menu](docs/lumbosacral-plexus.html) offers eight games each for lumbar, sacral and combined anatomy. The detailed models above supply 20, 27 and 46 structures respectively. Build and Grand Challenge use the existing builder; the other boards share controls with brachial practice. Grand Challenge unlocks root recall after a correct build. Attempts are in memory. The original basic and detailed links and both flashcard storage keys remain available.

[Route data](docs/ls-rounds.js) follows the detailed scope and references above. Trace includes direct muscular branches and separate routes through each sciatic component. S2 reaches the posterior femoral cutaneous nerve via both divisions in this pattern. L4 contributes to lumbar divisions and the trunk, but not to the inferior gluteal nerve or nerve to obturator internus. Pack and Follow test explicit level sets without connection hints. Variants are not graded; independent anatomy review pending.

## [Phase 5: Myotomes & Root Localisation](docs/myotomes.html)

Beginner uses 13 selected predominant associations from clinical studies of
[C5–C7](https://pubmed.ncbi.nlm.nih.gov/33748550/) and
[C8–T1](https://pubmed.ncbi.nlm.nih.gov/25227217/). These are study conventions,
not exclusive supply. Advanced reverses the same sample using contributing roots.
Elementary and Intermediate cover all 51 muscle entries. Direct Motor root drills
use these same contributions; movement answers combine the listed muscles, not
all roots of their peripheral nerves.

Teaching sets draw on the [MRC examination tables](https://www.ukri.org/wp-content/uploads/2021/12/MRC-011221-AidsToTheExaminationOfThePeripheralNervousSystem.pdf#page=66)
and clinical studies above. Charts vary: we include C4 for rhomboids, use C6–C7
for extensor carpi radialis brevis and C8–T1 for the deep finger and thumb flexors.
Expert uses six fictional [root versus nerve localisation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4942461/)
examples. These are best fits among choices, not diagnostic rules. Independent
clinical review of the mappings and cases is pending.

## Motor regions

Motor, sensory and reflex connections default to Learn (one starting item
and one relationship layer at a time). Practice uses small regional sets
with distractors. Both give immediate feedback and count remaining links.
Challenge keeps the complete board and manual grading. Use the URL parameter
mode=learn, mode=practice or mode=challenge. The original drills are unchanged.

[Upper-limb strength exam](docs/motor.html?exam=1) selects shoulder abduction,
elbow and wrist flexion and extension, finger MCP extension, DIP flexion,
finger abduction and adduction, and thumb palmar abduction. This teaching
subset combines common screening and focused hand tests, not a standardized
protocol. Exam selection varies with presentation. All three modes cover the same muscles, including assistants.
[Movement → roots](docs/motor.html?level=actionRoot) and
[Muscle → roots](docs/motor.html?level=muscleRoot) use the contributing roots
described above, with optional joint and exam filters. Movement answers combine
the listed muscles' roots, not a single predominant clinical myotome.
Clinical review pending. References: [Mount Sinai](https://medinfo.mssm.edu/Neuro)
and [Washington University](https://neurology.wustl.edu/Portals/Neurology/Education/PDFs/neurologic-exam-lecture.pdf#page=31).

Muscle names use the same preview controls as movements. The [atlas prompts](motor-drafts/muscles.jsonl)
produce individual GPT Image 2 plates for 51 entries, including separate muscle
parts and groups. Red identifies the intended muscle, not its nerve supply.
These illustrations are orientation aids pending anatomical review, not
validated drawings of attachment sites or anatomical variants.

Right-click a movement, tap its camera or use Shift+F10 to preview it without editing arrows. Eleven original WebPs are supplemented by 24 schematic start/finish diagrams in [motor-images.js](docs/motor-images.js), including opposition. These illustrate the selected actions from the UAMS table above, not measured ranges of motion. Independent review pending.

All four motor levels have optional joint filters. Beginner matches movements directly to muscles. Elementary adds nerves. Intermediate connects whole nerves to roots. Advanced follows explicit Phase 1 routes through cords, divisions and trunks to roots, skipping absent layers for early branches. Nerve roots do not establish muscle-specific fiber paths. Older Expert links open Advanced. Separate area drills remain available.

[Area → muscles](docs/motor.html?assignment=areaMuscle) and [Area → supplying nerves](docs/motor.html?assignment=areaNerve) sample three of 16 teaching groups. Search the motor menu to practice muscle → nerve within one group. The original five-stage challenge is unchanged.

These are regional study groups, not all fascial compartments. Only the workbook's 51 entries count. Follow [TeachMeAnatomy’s regional guide](https://teachmeanatomy.info/upper-limb/muscles/) and the UAMS table above. The [anterior forearm](https://teachmeanatomy.info/upper-limb/muscles/anterior-forearm/) has three layers; the [posterior forearm](https://teachmeanatomy.info/upper-limb/muscles/posterior-forearm/) includes anconeus and brachioradialis in the superficial group. In the [hand](https://teachmeanatomy.info/upper-limb/muscles/hand/), adductor pollicis and palmaris brevis are grouped separately from the thenar and hypothenar trios. Nerve matches use listed muscle supply only, not sensory territory or passage through an area. Variants follow Phase 2 above; independent review pending.

## Sensory anatomy · Beginner

The [sensory board](docs/sensory.html) traces 40 representative sites through
cutaneous branches to parent nerves or directly to the medial cord in six
regional exercises and a combined challenge. Digital branches are grouped
by parent nerve. The dorsal proximal digits use the conventional lateral
3½ / medial 1½ split; nail beds follow palmar digital supply. These are
not dermatomes or exclusive sensory boundaries: adjacent
territories overlap and branching varies. The axilla and proximal medial arm
are excluded to avoid intercostobrachial overlap. Proximal tracing to roots is
not graded at this level. Educational content pending clinical review.
Each site in [the model](docs/sensory-model.js) pairs a local anatomical view
with a [teal skin patch](docs/sensory-images.js) keyed by stable ID. The five
views were generated with GPT Image 2 ([prompts](sensory-drafts/gpt2.jsonl)).
The outlines locate example sites, not exact nerve borders. No API is used during play.
Sources: [UAMS upper limb nerves](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/nerve-tables/nerves-of-the-upper-limb/)
and [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/).

## Beginner reflexes

[Reflex matching](docs/reflexes.html) uses typical biceps, triceps and
brachioradialis tap sites and parent nerves, not a full reflex arc or a
localization test. Technique and response vary. Clinical review pending.
Sources: [SIU exam guide](https://www.siumed.edu/sites/default/files/2024-01/HEAD%20to%20TOE%20Guidelines%202023-2024.pdf#page=15)
and [UAMS upper limb nerves](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/nerve-tables/nerves-of-the-upper-limb/).

## Release

The docs directory is the static site. Keep relative paths so it can run under a GitHub Pages repository subpath. Local work does not update the existing hosted prototype. Publish only when requested. Keep student identifiers and private clinical material out of the project.

## Roadmap

1. Missing Link. Share the graph and test missing connections.
2. Find the Impostor. Replace one valid edge with a plausible incorrect one. Have learners identify and repair it.
3. Trace the Signal. Add reviewed, fiber-specific routes and muscle targets.
4. Predict deficits and localize lesions. Add reviewed clinical scenarios with competing localizations and spared functions.
5. Optional review cards generated locally from repeated errors. Preserve the current deck in the meantime.

The graph describes the standard teaching model and selected branches. It has not undergone independent clinical review.

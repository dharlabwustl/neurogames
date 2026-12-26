
# NeuroUnbox
[https://dharlabwustl.github.io/neurogames/](https://dharlabwustl.github.io/neurogames/)
An interactive neuroanatomy workbook for residents. Start with the brachial plexus. The learner reconstructs the graph from memory, checks a prediction, then revises errors.

## Resident Essentials

Ten dedicated cranial exam builders show 15 core exercises. The remaining
23 rows use [a shared builder](docs/cranial-build.html?id=saccades) with
one anatomy puzzle and one paired localization exercise per row. The
selected branches extend the existing trace labs and use the exam table’s
row-specific references. For HINTS see [GRACE-3](https://www.saem.org/publications/grace/grace-3).
Detailed
boards remain in source. Arrows indicate selected anatomical routes or,
in cases, the sequence of observations and inferences, not necessarily
single synapses. The flashlight case models left optic neuritis with
intact motor responses; symmetric afferent loss is a separate scenario.
See the individual page references and the [bedside examination guide](https://pmc.ncbi.nlm.nih.gov/articles/PMC6126320/).
Clinical examples await faculty review and are not diagnostic algorithms.

## Run locally

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000/. For a quick offline preview, open docs/index.html directly. Run `node --test` with Node 20 or newer for baseline checks. No npm install or API key is needed.

## Mobile and offline use

At widths up to 1024 CSS pixels, games use a compact board. Each box shows a position number; an arrow followed by numbers identifies its outgoing connections. Use **Names** to open the tray and **More** for additional controls, including **Diagram** to pan the original board or **List** to return. Browser pinch zoom remains enabled. Full screen is offered when the browser supports it. Switching views or rotating keeps the current attempt; reloading starts a new one.

On HTTPS or localhost the service worker caches the workbook after a successful online visit. Use the browser's Install or Add to Home Screen option where supported. Open once online before going offline. Direct file access does not register the worker. No progress is uploaded.

## Upper-limb goals

[Brachial movement flashcards](docs/ls-cards.html?region=brachial) pair each movement name and visual with selected muscles, supplying nerves or contributing roots. The three decks follow the direct drills (10 Neurology or 35 Anatomy movements). Ratings and position are saved separately by region, goal and deck.

The [brachial menu](docs/brachial-plexus.html) has twelve games and two atlases per goal:
blank construction, sequential movement → muscle → nerve → roots, direct
movement → roots, direct muscle → roots, sequential plexus tracing,
[named tests](docs/named-tests.html) and three map games (named nerves,
dermatomes and mixed localisation), plus a sensory atlas and the reflex module below.
Neurology uses 22 structures, 10 movements and 12 representative muscle
entries; Anatomy uses 33 structures, 35 movements and 51 muscle entries.
Sequential motor rounds teach shared links once and end in **whole-nerve**
contributions. Direct movement answers combine the selected muscles’ roots.
Direct muscle answers use their own contributions. These relationships do
not imply deficits. The clinical selection is a teaching subset, not a protocol.

Both goals use [Froment sign](https://www.ncbi.nlm.nih.gov/medgen/713325),
[OK sign](https://pmc.ncbi.nlm.nih.gov/articles/PMC9547755/) (thumb flexion,
anterior interosseous branch of median) and [wall push-up](https://pmc.ncbi.nlm.nih.gov/articles/PMC13426878/).
Anatomy adds [Jobe and Gerber tests](https://pmc.ncbi.nlm.nih.gov/articles/PMC4935057/).
Tap the test name or camera, right-click, or use Shift+F10 to open the
[illustrated positions](docs/test-images/) without changing answers.
These five AI-generated illustrations show the setup, not a positive
finding, and await clinical review.
Grade target muscle contributions from the existing motor tables, not
exclusive root tests. The lift-off exercise uses both subscapular nerves.
Tendon disease and other causes of winging limit specificity. Independent
clinical review pending. Full matching rounds record completion by goal and
mode locally; partial attempts last for the open page. Older exercises below
are outside both goals; legacy URLs and saved progress are retained.

## Project map

- [Phase 2: motor connections](docs/motor.html) uses arrow-matching builders for movement → muscles, muscle → nerves, movement → nerves, movement → nerve roots and muscle → nerve roots, plus a five-stage Grand Challenge. Each builder starts empty, mixes correct names with distractors and grades directed relationships independently. The 51 entries include grouped muscles and separately scored heads or digit territories. Selected actions and usual supply follow the [UAMS upper limb tables](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-upper-limb/). Distal branches use parent nerve names; the short thumb flexor and deep finger flexor splits vary, and secondary radial supply to brachialis is omitted. Plexus routes and roots refer only to nerves, not muscle-specific contributions or deficits. Independent anatomy review pending.
- [Movement cues](docs/motor-cues.js) precede the [image prompts](motor-drafts/movements-gpt-image-2.jsonl). The twelve movement illustrations use the same precise two-panel start/finish style as the elbow-flexion teaching plate, regenerated individually with the image CLI and GPT Image 2 at medium quality, 1024×1024, WebP compression 78, without prompt augmentation. Opposition uses a schematic because the draft missed fingertip contact. No credentials or API calls are needed by players.

- docs/index.html is the topic landing page for the workbook.
- [Lumbosacral plexus](docs/lumbosacral-plexus.html) offers lumbar, sacral and combined builds and 23 basic browser-local flashcards. [Model](docs/ls-model.js) and [controls](docs/ls.js) work offline.
- Scope: six major [lumbar](https://teachmeanatomy.info/lower-limb/nerves/lumbar-plexus/) and five [sacral](https://teachmeanatomy.info/lower-limb/nerves/sacral-plexus/) nerves, including a [variable T12 contribution](https://pubmed.ncbi.nlm.nih.gov/21509811/) to the iliohypogastric nerve. The [lumbosacral trunk](https://www.ncbi.nlm.nih.gov/books/NBK539878/) represents a bundle, not uniform fiber distribution. Root cards specify contributions separately. Independent anatomy review pending.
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

Legacy arrangement, root recall and repair exercises remain accessible only outside the goal menus.

Root sets follow the terminal conventions above and [Kenhub's plexus anatomy](https://www.kenhub.com/en/library/anatomy/brachial-plexus) for the collateral pattern, with C6–C8 for thoracodorsal (C6 is variable; some descriptions list C7–C8 only). See also [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK500016/). Both divisions use their parent trunk's typical levels. Follow grades explicit spinal contributions, not all branches reachable through a cord. Prefixed/postfixed patterns, additional branches and clinical inference are excluded. Independent anatomy review pending.

## Lumbosacral anatomy games

[Movement flashcards](docs/ls-cards.html) show the movement and its illustration on the front. Choose selected muscles, distinct nerve supplies (including direct branches), or main clinical movement roots on the back. The decks reuse the study tables below, not whole-nerve root ranges. Each deck saves its place and ratings separately by goal in this browser.

Both movement drills use [two-panel illustrations](docs/ls-images/movements/) for all 20 topics, including trunk lateral flexion. Read left to right, from start to finish. The [prompts](motor-drafts/lower-movements.jsonl) use GPT Image 2 via the image CLI (medium, 1024×1024 WebP). The poses illustrate direction, not measured ranges. Independent clinical review is pending.

The [lumbosacral menu](docs/lumbosacral-plexus.html) replaces the regional lists with the same twelve games and two atlases as the upper limb. Construction retains the three regions and both previous flashcard progress keys. Old mode URLs redirect to the builder. Rounds are local to the page; completion is recorded separately per goal, activity and mode.

Neurology has 17 selected movements and 34 muscle entries; Anatomy has 20 movements and 48 muscle entries. [Motor study](docs/ls-study-model.js) uses representative actions, not every synergist. Direct movement and named test answers use main clinical levels. Muscle recall uses selected segmental contributions. Sequential rounds group muscles by supply and grade each nerve or division separately. Heel walking, toe walking, Trendelenburg and the adductor squeeze are representative functional tasks, not specific lesion tests. The movement and muscle plates are schematic cues, not insertion maps. See [UAMS](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-lower-limb/), [OHSU](https://www.ohsu.edu/sites/default/files/2022-11/MSK22-1-Carlson-Cognative%20MSK%20Exam.pdf), [medial plantar convention](https://www.kenhub.com/en/library/anatomy/medial-muscles-of-the-sole-of-the-foot) and [superficial fibular convention](https://www.kenhub.com/en/library/anatomy/superficial-fibular-peroneal-nerve).

Both goals use [direct L1–L3 branches for psoas major](https://www.kenhub.com/en/library/anatomy/psoas-major-muscle). Pectineus is graded by its usual femoral supply; obturator contributions vary. The [two parts of adductor magnus](https://www.kenhub.com/en/library/anatomy/the-hip-adductors) and biceps femoris heads are separate. Root ranges are study conventions, not exclusive maps: see [Zhu](https://pubmed.ncbi.nlm.nih.gov/25377383/), [Hashimoto](https://pubmed.ncbi.nlm.nih.gov/37249375/) and [foot drop localisation](https://pmc.ncbi.nlm.nih.gov/articles/PMC6637663/). Independent clinical review pending.

Both goals include quadratus lumborum for trunk lateral flexion (subcostal nerve and direct L1–L4 branches), the [T12 sensory landmark](https://asia-spinalinjury.org/wp-content/uploads/2016/02/Key_Sensory_Points.pdf) at the midpoint of the inguinal ligament, and the shared lower abdominal reflex (T10–T12). The subcostal contribution to the lumbar plexus varies and is not required for the abdominal reflex.

[Seven aligned surfaces](docs/ls-sensory.html) compare [cutaneous fields](https://teachmeanatomy.info/lower-limb/nerves/cutaneous-innervation/) and representative [dermatomes](https://www.kenhub.com/en/library/anatomy/dermatomes). The obturator patch is variable, foot borders overlap and pelvic/perineal sensation is outside this set. [Reflex games](docs/ls-reflexes.html) use [L3–L4 for the knee jerk](https://www.merckmanuals.com/professional/multimedia/table/symptoms-of-common-radiculopathies-by-cord-level) (especially L4) and S1 for the ankle jerk; both goals also include adductor, medial and lateral hamstring, and tibialis posterior reflexes. Anatomy grades broader segmental ranges. See [techniques](https://pmc.ncbi.nlm.nih.gov/articles/PMC8075597/) and [patellar arc](https://www.ncbi.nlm.nih.gov/books/NBK539854/). Generated examination illustrations and clinical conventions require independent review.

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

Right-click a movement, tap its camera or use Shift+F10 to preview it without editing arrows. Twelve original WebPs are supplemented by 23 schematic start/finish diagrams in [motor-images.js](docs/motor-images.js), including opposition. These illustrate the selected actions from the UAMS table above, not measured ranges of motion. Independent review pending.

All four motor levels have optional joint filters. Beginner matches movements directly to muscles. Elementary adds nerves. Intermediate connects whole nerves to roots. Advanced follows explicit Phase 1 routes through cords, divisions and trunks to roots, skipping absent layers for early branches. Nerve roots do not establish muscle-specific fiber paths. Older Expert links open Advanced. Separate area drills remain available.

[Area → muscles](docs/motor.html?assignment=areaMuscle) and [Area → supplying nerves](docs/motor.html?assignment=areaNerve) sample three of 16 teaching groups. Search the motor menu to practice muscle → nerve within one group. The original five-stage challenge is unchanged.

These are regional study groups, not all fascial compartments. Only the workbook's 51 entries count. Follow [TeachMeAnatomy’s regional guide](https://teachmeanatomy.info/upper-limb/muscles/) and the UAMS table above. The [anterior forearm](https://teachmeanatomy.info/upper-limb/muscles/anterior-forearm/) has three layers; the [posterior forearm](https://teachmeanatomy.info/upper-limb/muscles/posterior-forearm/) includes anconeus and brachioradialis in the superficial group. In the [hand](https://teachmeanatomy.info/upper-limb/muscles/hand/), adductor pollicis and palmaris brevis are grouped separately from the thenar and hypothenar trios. Nerve matches use listed muscle supply only, not sensory territory or passage through an area. Variants follow Phase 2 above; independent review pending.

## Sensory anatomy

The [atlas](docs/sensory.html) uses aligned anterior, posterior, lateral,
medial, palmar, dorsal and shoulder surfaces. Neurology groups branches by
parent nerve; Anatomy names individual cutaneous branches. Shaded regions
are illustrative, not exclusive fields or diagnostic predictions. The
[ASIA landmarks](https://asia-spinalinjury.org/wp-content/uploads/2016/02/Key_Sensory_Points.pdf)
are points, not borders. Compare [dermatome conventions](https://www.kenhub.com/en/library/anatomy/dermatomes)
and [peripheral territories](https://www.kenhub.com/en/library/anatomy/neurovasculature-of-the-upper-limb).
Finger splits, forearm transitions and shoulder margins vary; views simplify
digital detail outside the enlarged hands. The overlay samples visible
polygons, not nerve root contributions. Independent clinical review pending.
The five underlying illustrated
views were generated with GPT Image 2 ([prompts](sensory-drafts/gpt2.jsonl)).
The outlines locate example sites, not exact nerve borders. No API is used during play.
Sources: [UAMS upper limb nerves](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/nerve-tables/nerves-of-the-upper-limb/)
and [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/).

## Brachial plexus reflexes

The [reflex atlas](docs/reflexes.html) and three games cover roots, nerves and ordered pathways. Neurology uses [Merck bedside levels](https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes) for biceps, brachioradialis and triceps. Anatomy adds deltoid and uses [broader ranges](https://pmc.ncbi.nlm.nih.gov/articles/PMC8075597/). The [direct arc](https://www.ncbi.nlm.nih.gov/books/NBK541028/) excludes the parallel inhibitory branch from sequential grading. Technique and ranges vary. Generated illustrations and clinical content await independent review.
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

## Clinical reflexes

The [shared module](docs/clinical-reflexes.html) covers twelve stretch reflexes, eight superficial or sacral responses, eight signs and seven localisation cases. [Geigel](https://www.ncbi.nlm.nih.gov/books/NBK513348/) and [gluteal](https://pmc.ncbi.nlm.nih.gov/articles/PMC10917600/) responses are taught without requiring disputed segmental assignments. Plantar mapping uses L5–S1 with S2 added in Anatomy; reference ranges vary. Case answers use [sacral exam limitations](https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/) and [variable reflex sensitivity](https://pmc.ncbi.nlm.nih.gov/articles/PMC5324296/), not single-test diagnoses. Amber rings mark contact on original schematic diagrams.
The [tendon review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8075597/) and
[medial hamstring study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6123850/)
inform the extra tendon examples. L5 is a bedside emphasis. Abdominal
segment boundaries overlap; T7–T9 and T10–T12 are teaching groups.
[Cremasteric afferents](https://www.ncbi.nlm.nih.gov/books/NBK606133/)
are grouped, and [sacral pathways](https://pmc.ncbi.nlm.nih.gov/articles/PMC6946808/)
represent specified stimuli rather than every variant. The adult flexor
plantar arc is separate from [five methods of eliciting an extensor response](https://www.ncbi.nlm.nih.gov/books/NBK397/).
[Clinical signs](https://www.aafp.org/afp/2020/1215/p740) are contextual findings,
not standalone diagnoses. Clinical and illustration review pending.

### Sensory map conventions
The study maps use stable colours across views; quiz colours are shuffled. The ring finger is split longitudinally, with [median digital supply](https://teachmeanatomy.info/upper-limb/nerves/median%20nerve/) extending to the radial fingertips. The superficial radial margin is variable. The posterior leg includes adjacent dorsal ramus territories (superior and middle cluneal nerves); [inferior cluneal branches](https://pubmed.ncbi.nlm.nih.gov/28236130/) are grouped with posterior femoral cutaneous in Neurology. The schematic [dermatome fields](https://www.kenhub.com/en/library/anatomy/dermatomes) are not isolated root tests; S4 points toward the perianal field. Boundaries and overlap vary. Independent clinical review pending.

## Swallowing

[Swallowing](docs/swallowing.html) includes six ordered sequences, neural control,
phase and mechanics drills, nine fictional localisation cases, a searchable atlas
and 32 self-rated cards. Solved items and known cards are stored by activity in
this browser. Unfinished sequences last for the open page. Review again puts a
card at the end of the queue.
Previous and Next preserve choices and feedback within the open round. Next
returns to skipped items before the round can finish.

[Functional routes](docs/swallow-model.js) simplify parallel pathways, not direct
synapses. Four phases describe a typical single swallow; phases and sensory fields
overlap, and trigger location varies. Cases are authored best fits, not inferred
deficits, diagnostic criteria or feeding guidance. Independent clinical review pending.
Sources: [CPG](https://doi.org/10.1002/9781119599692.ch5),
[central networks](https://doi.org/10.1007/s00455-023-10613-x),
[mechanics](https://doi.org/10.1186/s13054-019-2400-2),
[stroke](https://pubmed.ncbi.nlm.nih.gov/33318164/),
[Parkinson disease](https://doi.org/10.1007/s00455-022-10459-9)
and [assessment](https://pubmed.ncbi.nlm.nih.gov/37579785/).

The [illustrated atlas](docs/swallowing.html?game=atlas) uses an AI-generated
[four-phase plate](docs/swallow-phases.png) to illustrate bolus location, not
exact tissue geometry or timing. See [Matsuo and Palmer](https://pmc.ncbi.nlm.nih.gov/articles/PMC2597750/).
Two interactive diagrams simplify the [central network](https://doi.org/10.1007/s00455-023-10613-x)
and medullary circuit. Intermediate relays, including trigeminal sensory relays,
are omitted. The atlas also includes a **Nuclei locations** view connecting
approximate pons and medulla landmarks to the named trigeminal, facial, solitary,
dorsal motor vagal, hypoglossal and ambiguus nuclei. The dorsal and ventral
swallowing groups are functional regions rather than single nuclei. The drawing
is a teaching schematic, not a cross-section; sources are the brainstem and
central-network references above. Illustrations and labels await independent
anatomy review.

[Unbox a swallow](docs/swallowing.html?game=flow) is the original 11-box anatomy reveal
chart. The branches show selected functional influences and overlapping events,
not a serial reflex arc. Oral sensory feedback begins before oral transit ends.
The chart uses the swallowing references above and awaits clinical review.

[Swinging flashlight · RAPD](docs/swing-build.html) is a five-round directed build:
shared afferent drive, interpreting the swing, lesion localisation, the 53:47
crossing bias and reverse RAPD with a fixed pupil. It compares total input from
the illuminated eye; it does not infer a deficit from graph reachability.

[Near response · near triad](docs/near-build.html) is a five-round directed build:
the cortical trigger, light–near dissociation, accommodation mechanics,
convergence versus INO and Adie/presbyopia modifiers. The near response is a
teaching model of a cortically triggered, midbrain-executed synkinesis; it is not
a standalone diagnostic algorithm.

[Pupils and eyelids · autonomic localisation](docs/lids-build.html) is a
five-round directed build covering dark-versus-bright anisocoria, the uncrossed
three-neuron sympathetic chain, Horner lesion levels, pupil/lid muscles and
compressive versus pupil-sparing CN III palsy.

[Smooth pursuit](docs/pursuit-build.html) is a five-round directed build covering
the cortico-ponto-cerebello-vestibular loop, H-pattern interpretation, the two
crossings that produce ipsilateral pursuit, VOR suppression and the III/IV/VI
final common pathway.

[Depression in adduction · CN IV](docs/trochlear-build.html) is a five-round
directed build covering the crossed trochlear pathway, superior-oblique actions,
head tilt, the Parks–Bielschowsky three-step test and skew/localization mimics.

The swallowing chart also offers [Essentials](docs/swallowing.html?game=flow&view=essentials)
and [Clinical localisation](docs/swallowing.html?game=flow&view=clinical).
Clinical arrows group reasoning prompts, not obligatory sequences or diagnostic rules.
See the swallowing sources above. Independent clinical review pending.

## Olfactory pathway

[Essentials](docs/olfactory.html?view=essentials) condenses the pathway into seven boxes, separating the first bulb relay from later thalamic connections.

[Unbox the smell of coffee](docs/olfactory.html) follows orthonasal and retronasal
input, receptor transduction, CN I, bulb coding, centrifugal control, striae and
cortical networks. [Clinical localisation](docs/olfactory.html?view=clinical)
uses separate reasoning prompts, not deficits inferred from connectivity.
The two-stria scheme simplifies overlapping projections; glomerular convergence
is a mammalian teaching model. Test norms vary. Independent clinical review pending.
Sources: [Benarroch](https://pubmed.ncbi.nlm.nih.gov/20855854/),
[McLaren and Kawaja](https://doi.org/10.3233/JAD-231377),
[odour perception](https://pmc.ncbi.nlm.nih.gov/articles/PMC3722866/),
[assessment](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909939/) and
[neurodegeneration](https://doi.org/10.1007/s11882-018-0796-4).

## Cranial nerve examinations

The [examination table](docs/cranial-exam.html) pairs 33 prompts with independently
hidden circuits. Search uses only visible manoeuvre names and instructions.
Filtering retains revealed answers; Hide all resets even filtered rows.
Arrows summarise selected pathways, not exclusive nerve tests. Trunk levels,
reflex expression and supranuclear contributions vary. The sternocleidomastoid
rotates the face away from its supplying XI. Coma reflexes are anatomy examples,
not death determination or bedside procedure instructions. Independent clinical
review pending. See [Merck](https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves),
[brainstem circuits](https://doi.org/10.1186/s13054-019-2718-9),
[Clinical Methods](https://www.ncbi.nlm.nih.gov/books/NBK387/) and the row references.

Each revealed cell links to its own Essentials and Advanced views.
[Visual acuity](docs/cranial-pathway.html?id=acuity) has two guided charts and
eight localisation prompts. The arrows order study topics, not exclusive synapses;
letter acuity emphasises but does not isolate parvocellular function. Other rows
pair a circuit summary with a follow-up question. Clinical review pending.
Sources: [retinal streams](https://pubmed.ncbi.nlm.nih.gov/33832683/),
[visual anatomy](https://pubmed.ncbi.nlm.nih.gov/23733119/),
[feedback](https://doi.org/10.1002/cne.24423) and
[visual loss](https://pmc.ncbi.nlm.nih.gov/articles/PMC10564074/).

[Visual acuity: trace it from memory](docs/acuity-lab.html) is a separate
neurology lesson linked below the original acuity explanation. It follows a
point just off fixation in either hemifield, not a whole letter assigned to one
hemisphere. The diagram is schematic, not a calibrated optotype. The nine-step
drill follows the principal geniculostriate route; orienting and pupillary
branches are real but outside that route. Independent clinical review pending.
Sources: [Webvision](https://www.ncbi.nlm.nih.gov/books/NBK11509/),
[Clinical Methods](https://www.ncbi.nlm.nih.gov/books/NBK220/) and
[homonymous hemianopia](https://pmc.ncbi.nlm.nih.gov/articles/PMC4181645/).

Advanced in the acuity lab uses a separate retinotopy exercise. Select one eye
and one of four field quadrants to trace a representative parvocellular input.
LGN layer pairs are alternatives, not serial synapses. The final prediction
assumes whole-tract loss, not a deficit inferred from a single fibre.
See [LGN anatomy](https://www.ncbi.nlm.nih.gov/books/NBK541137/) and
[Meyer loop](https://pmc.ncbi.nlm.nih.gov/articles/PMC7089649/).

The original visual acuity page pairs its Study view with an Assignment:
[five ordered routes](docs/cranial-pathway.html?id=acuity&mode=assignment)
and [ten two-part cases](docs/cranial-pathway.html?id=acuity&level=advanced&mode=assignment).
Cases ask for the best site and mechanism among the options, not a definitive
diagnosis. Attempts persist between questions and Study on the current page.
Sources and clinical review status are the same as for the original chapter.

## Cranial nerve memory labs

Reveal a row in the [examination table](docs/cranial-exam.html), then choose
**Trace it from memory**. The original acuity lab is unchanged. The other 32
[guided labs](docs/cranial-lab.html?id=blink) each follow one named branch or
structural sequence. Essentials includes stepwise recall and two distractors.
Advanced compares two authored examples with separate answers at three stations.
Navigation retains work while the page is open. These comparisons are not
diagnoses inferred from connectivity. Fibre crossings and cortical contributions
are selected teaching patterns; individual boundaries and innervation vary.
The fundus exercise follows anatomy rather than a reflex; balance samples one
sensory contribution. No coma procedure or feeding protocol is implied.

See the row sources plus Clinical Methods on [eye movements](https://www.ncbi.nlm.nih.gov/books/NBK406/),
[trigeminal](https://www.ncbi.nlm.nih.gov/books/NBK384/),
[facial and taste](https://www.ncbi.nlm.nih.gov/books/NBK385/),
[IX and X](https://www.ncbi.nlm.nih.gov/books/NBK386/),
[vestibular reflexes](https://www.ncbi.nlm.nih.gov/books/NBK10987/) and
[vestibulocochlear anatomy](https://www.ncbi.nlm.nih.gov/books/NBK537359/).
Independent anatomy and clinical review pending.

### Trace labs · prediction maps

The 32 companion labs use authored questions, a memory cue and a separate
prediction exercise. For light, swinging light, blink and gag, vary stimulus
side independently of the modelled impairment. The arcs assume paired output
and otherwise intact connections; real gag responses vary. The swinging-light
model compares relative drive, not pupil diameter or a complete afferent block.
Other labs contrast two selected signals, tasks or lesion patterns. The numbered
sketches separate landmarks for readability, not anatomical scale, tract position
or complete bilateral projections. Only explicitly named sides encode laterality.
The original route drill is independent of the comparison exercises.

See the chapter sources above and the [Merck Manual cranial nerve examination](https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves).
The predictions, illustrations and clinical examples require independent specialist
review before clinical teaching use. They are not instructions for performing tests.

### Visual acuity · free build

The link in the visual acuity cell opens [Essentials and four detailed builds](docs/acuity-build.html).
Essentials follows the central/foveal route from light and optical focusing through
the midget/parvocellular-biased retinal pathway, LGN, optic radiations, V1 and
visual association cortex, with plausible parallel-path distractors.
They use the saved acuity lesson and assignment: a simplified optical and
ventral route with parallel retinal targets, bilateral macular hemifields,
representative geniculate streams, and the near triad. Arrows indicate ordered
relationships; a branch from a bundle does not imply that every axon reaches
that target. The chiasm marks the region of the retinohypothalamic departure,
not a synapse. Eye-specific layers refer to the primate LGN; koniocellular
targets vary. See [LGN anatomy](https://www.ncbi.nlm.nih.gov/books/NBK541137/),
[retinal streams](https://pubmed.ncbi.nlm.nih.gov/33832683/) and the references
in the advanced acuity lesson. Independent anatomy review pending.

### Colour vision · free build

[Colour vision](docs/colour-build.html) shares the acuity board controls.
Essentials follows the main Ishihara route. Four builds unpack retinal
centre–surround processing, three parallel primate streams, chiasmal sorting
and the distinction between matching, naming and reading. The S-ON example
does not model S-OFF variants. Stream labels describe biases, and the selected
V1–V2 projection is not an exclusive serial human colour pathway. See
[retinal circuits](https://pubmed.ncbi.nlm.nih.gov/33832683/),
[LGN anatomy](https://www.ncbi.nlm.nih.gov/books/NBK541137/) and
[primate colour domains](https://pmc.ncbi.nlm.nih.gov/articles/PMC2657473/).
This is not a colour test. Independent clinical and anatomy review pending.

### Confrontation fields · free build

[Confrontation fields](docs/fields-build.html) uses patient coordinates.
Essentials traces an upper-right target through both eyes. Detailed builds
cover retinal bundles, binocular chiasmal sorting, retinotopic LGN sectors
and a separately authored bedside comparison, not diagnoses inferred from edges.
The diagrams omit intermediate synapses and variable fibre trajectories.
Congruity and compression patterns are clues, not absolute rules. See
[visual pathway anatomy](https://pmc.ncbi.nlm.nih.gov/articles/PMC8053434/),
[chiasmal and retrochiasmal lesions](https://pmc.ncbi.nlm.nih.gov/articles/PMC10564022/)
and [confrontation accuracy](https://pubmed.ncbi.nlm.nih.gov/20385890/).
Independent clinical and anatomy review pending.

### Olfaction · free build

[Smell](docs/smell-build.html) follows one nostril to cortex, then explores
ciliary signalling, glomerular coding and centrifugal modulation, selected
strial projections, and smell versus taste and trigeminal irritation.
Receptor groups are a simplified mammalian model. The striae have overlapping
targets; the selected commissural route is not an obligatory crossing.
See [transduction](https://www.ncbi.nlm.nih.gov/books/NBK11039/),
[central pathways](https://doi.org/10.3233/JAD-231377) and
[clinical assessment](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909939/).
Independent anatomy and clinical review pending.

### Pupillary light reflex · free build

[Light reflex](docs/light-build.html) starts with left illumination and both
pupils. The four-neuron convention starts at retinal ganglion cells. Timing
biases overlap. The posterior commissure represents a selected crossed route;
not every axon crosses twice. Clinical comparisons are authored independently
of graph connectivity. Pupil sparing cannot exclude aneurysm.
See [retinal inputs](https://pmc.ncbi.nlm.nih.gov/articles/PMC5872002/),
[pretectal circuits](https://pmc.ncbi.nlm.nih.gov/articles/PMC8869431/),
[Edinger–Westphal neurons](https://pmc.ncbi.nlm.nih.gov/articles/PMC6957570/)
and [third nerve palsy](https://pmc.ncbi.nlm.nih.gov/articles/PMC8727561/).
Independent anatomy and clinical review pending.

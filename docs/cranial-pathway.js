// Each step is an active recall prompt, a short label and its explanation.
const acuitySteps = {
  essentials: [
    ['focus','What must happen before a letter can be resolved?', 'Focus the image',
      'The cornea and lens bring light to a sharp focus on the fovea, the centre of the macula.'],
    ['cones','Why look directly at the smallest letter?', 'Foveal cones',
      'Closely packed cones pass fine detail through midget bipolar cells to midget ganglion cells with little pooling.'],
    ['nerve','How does central detail leave one eye?', 'Papillomacular bundle → optic nerve (II)',
      'Macular ganglion cell axons converge on the temporal side of the optic disc and enter the optic nerve.'],
    ['cross','How does the brain combine the two eyes’ views?', 'Chiasm → optic tract',
      'Nasal retinal fibres cross; temporal fibres stay on the same side. Each tract now carries the opposite half of the visual field from both eyes.'],
    ['relay','Which thalamic relay carries fine spatial detail?', 'Lateral geniculate nucleus (LGN)',
      'The parvocellular channel is especially important for resolving the narrow gaps and edges of small letters.'],
    ['pole','Where is the centre of the visual field represented?', 'Optic radiations → primary visual cortex (V1)',
      'Macular fibres reach the occipital pole. A large area of cortex represents the small region around fixation.'],
    ['read','Is resolving the lines enough to name the letter?', 'Recognition and attention',
      'Ventral visual networks recognise the shape. The task also needs steady fixation, attention and a way to report the answer.']
  ],
  advanced: [
    ['optics','Which structures must transmit light before it reaches the retina?', 'Optical media',
      'Tear film → cornea → aqueous humour → pupil → lens → vitreous → retina. The cornea provides about two-thirds of the refractive power. Corneal scarring, cataract or vitreous haemorrhage can degrade the image before neural processing.'],
    ['near','Why might the near card be harder than a distance chart?', 'Accommodation',
      'Cortical near drive → Edinger–Westphal nucleus → parasympathetic III → ciliary ganglion → short ciliary nerves → ciliary muscle. Contraction reduces zonular tension so the lens rounds. Presbyopia limits this change.'],
    ['pinhole','What does a pinhole change?', 'Reduce the blur circle',
      'Blocking peripheral rays reduces defocus. Improvement favours a refractive component. Lack of improvement does not by itself distinguish dense media opacity, macular disease or neural disease.'],
    ['foveola','What makes the foveola suited to fine sampling?', 'Dense cones, little convergence',
      'The central foveola is rod-free. Inner retinal layers are displaced away from the light path. Near fixation, a cone can feed a midget bipolar cell and then a midget ganglion cell with minimal pooling, preserving spatial differences.'],
    ['bundle','Where do macular ganglion cell axons enter the disc?', 'Papillomacular bundle',
      'These fine axons run toward the temporal disc. Toxic, nutritional and mitochondrial optic neuropathies can preferentially injure them. Examples include ethambutol toxicity, vitamin B12 deficiency and Leber hereditary optic neuropathy.'],
    ['segments','Follow the optic nerve from disc to chiasm. Where does myelin begin?', 'Intraocular → orbital → canalicular → intracranial',
      'Axons traverse the lamina cribrosa and acquire myelin behind it. The optic nerve is a meningeal-covered central nervous system tract. It passes through the optic canal before reaching the chiasm.'],
    ['crossing','What happens to fibres from the nasal half of the macula?', 'Partial crossing at the optic chiasm',
      'They cross with other nasal retinal fibres. Temporal retinal fibres remain ipsilateral. The left optic tract therefore combines left temporal retina with right nasal retina to represent the right visual field.'],
    ['branches','Why can pupils react even when both visual cortices are damaged?', 'Parallel retinal outputs',
      'Most image-forming fibres target the LGN. Retinal projections also reach the pretectum for the light reflex, superior colliculus for orienting and suprachiasmatic nucleus for circadian timing. The light reflex does not require V1.'],
    ['layers','How does the thalamus keep eye of origin separate?', 'Six principal LGN layers',
      'Contralateral eye → layers 1, 4 and 6. Ipsilateral eye → 2, 3 and 5. The macula has a disproportionately large representation. Eye of origin and visual hemifield are different properties.'],
    ['channels','Which parallel channel matters most for a small static letter?', 'Parvocellular, magnocellular and koniocellular streams',
      'Midget cells → parvocellular layers 3–6 → V1 layer 4Cβ: fine detail and red–green signals. Parasol cells → magnocellular layers 1–2 → 4Cα: rapid changes and luminance contrast. Koniocellular relays between layers include blue–yellow signals and project in part to layers 2–3. Acuity is not a pure test of one channel.'],
    ['radiations','Where do the macular fibres travel after the LGN?', 'Geniculocalcarine pathway',
      'Central optic radiation fibres run beside the ventricular trigone and occipital horn toward the occipital pole. Temporal Meyer loop carries upper field information to the lower calcarine bank; parietal fibres carry lower field information to the upper bank.'],
    ['magnification','Why is so much cortex devoted to the point of fixation?', 'Striate cortex · V1 · Brodmann area 17',
      'Cortical magnification gives the central few degrees a large share of posterior V1. Orientation-sensitive responses help resolve letter strokes. Circuits beyond the main input layers combine signals from the two eyes.'],
    ['feedback','Does the LGN simply forward everything it receives?', 'Corticogeniculate feedback',
      'Layer 6 of V1 projects back to the LGN and sends collaterals to the thalamic reticular nucleus. These circuits modulate relay activity, helping adjust visual processing to context and attention.'],
    ['sparing','How can a homonymous field defect spare fixation?', 'Occipital pole and blood supply',
      'The calcarine branch of the posterior cerebral artery supplies V1. The occipital pole may retain middle cerebral artery collateral supply. Preserved posterior cortex can explain macular sparing in some infarcts; it is not universal.'],
    ['recognition','Why might someone see individual letters but struggle to read words?', 'Ventral stream and fixation',
      'V1 → V2 → V4 → inferior temporal networks support shape recognition. Left ventral occipitotemporal regions, including the fusiform visual word form area, contribute to learned letter strings. Frontal eye fields, brainstem and cerebellum help stabilise gaze. Attention, language and crowding also affect reading.']
  ]
}

const acuityClues = [
  ['Better with a pinhole','A refractive component is likely. This does not exclude coexisting disease.'],
  ['Straight lines look bent on an Amsler grid','Consider the macula: degeneration, oedema, central serous chorioretinopathy or a macular hole. Examine the fundus and optical coherence tomography (OCT).'],
  ['Washed-out colour and a central or cecocentral blind spot','Consider optic neuropathy, including neuritis or compression. A relative afferent pupillary defect (RAPD) supports asymmetric afferent dysfunction; symmetric bilateral disease may lack one. Temporal pallor and ganglion cell or temporal nerve fibre thinning on OCT may appear later.'],
  ['Central loss in one eye and a superotemporal defect in the other','A junctional scotoma suggests the optic nerve–chiasm junction.'],
  ['Temporal fields missing in both eyes','Consider the chiasm. Central acuity can remain good despite major field loss.'],
  ['Same side of the field missing in both eyes','Look behind the chiasm on the opposite side: tract, LGN, radiations or V1. Monocular acuity often remains good if fixation is spared.'],
  ['Severe bilateral loss with reactive pupils and normal fundi','Bilateral occipital dysfunction is possible. Normal pupils and fundi alone do not establish the cause or prove functional loss.'],
  ['Single letters clear but words or crowded letters difficult','Consider higher visual processing, attention and eye movements. Alexia or posterior cortical atrophy can affect reading despite preserved single-letter acuity.']
]

// A second reasoning step for each of the other examination pathways.
const deeper = {
  smell:['Why test each nostril separately?', 'Early projections are predominantly ipsilateral. The intact side can mask unilateral loss. A pungent stimulus may activate trigeminal endings even when smell is impaired.'],
  colour:['What does comparing the two eyes add?', 'An acquired interocular difference, especially with red desaturation and a central field defect, raises concern for optic nerve dysfunction. Congenital colour deficits and retinal disease can also affect results.'],
  fields:['Which side of the pathway would you inspect for missing upper right fields in both eyes?', 'A right homonymous upper quadrantanopia suggests left retrochiasmal involvement, including temporal optic radiations or lower calcarine cortex. It does not uniquely identify Meyer loop.'],
  fundus:['Can the disc look normal in optic neuropathy?', 'Yes. In retrobulbar optic neuritis, damage behind the visible nerve head can impair colour and acuity before the disc appears abnormal.'],
  light:['How do you separate the two limbs?', 'If neither pupil constricts to left illumination but both respond to right illumination, suspect left afferent dysfunction. If the left pupil never constricts but the right responds to either light, consider the left efferent pathway or iris.'],
  swing:['Why might severe bilateral loss produce no RAPD?', 'The test compares afferent drive. Equally reduced signals can be symmetric. Severe asymmetric retinal injury can also produce a relative defect.'],
  near:['Why compare near and light responses?', 'The commands reaching the parasympathetic motor system differ. A preserved near response with poor light responses is light–near dissociation, not proof of one specific disease.'],
  lids:['Which pupil is behaving abnormally?', 'Greater asymmetry in darkness suggests poor dilation of the smaller pupil. Greater asymmetry in bright light suggests poor constriction of the larger one. Compare ptosis and eye movements as well.'],
  pursuit:['Why change horizontal eye position before testing elevation?', 'In abduction, vertical rectus actions are easier to assess; in adduction, the obliques contribute more to vertical movement. Mechanical restriction can also limit motion.'],
  oblique:['Why distinguish a nuclear lesion from a nerve lesion?', 'Trochlear fibres cross before leaving the midbrain. A nuclear lesion affects the opposite superior oblique; a peripheral IV lesion affects the muscle on the same side.'],
  saccades:['What does the left MLF carry during right gaze?', 'Internuclear signals from the right VI nucleus to the left III medial rectus pool. A left MLF lesion can impair left adduction on right gaze while convergence remains possible.'],
  cover:['Which movement suggests a manifest deviation?', 'If the uncovered eye shifts to take up fixation when its partner is covered, it was misaligned during binocular viewing. Alternating cover disrupts fusion and can reveal additional latent deviation.'],
  vor:['How do the eyes compensate for a rightward head turn?', 'The right horizontal canal drives the left abducens nucleus. Left lateral rectus and right medial rectus move the eyes left in the compensatory slow phase. Sedation and ear disease can alter responses.'],
  sensation:['Why compare the angle of the jaw with the chin?', 'The chin is supplied by the mental branch of V3. Skin over the mandibular angle is mainly supplied by the great auricular nerve from C2–C3, so it can be spared in trigeminal loss.'],
  blink:['What if only the right eyelid fails to close regardless of the cornea stimulated?', 'That pattern favours right facial motor or eyelid dysfunction. Loss of both blinks only when the right cornea is stimulated instead suggests a right afferent problem.'],
  jaw:['Why can the jaw deviate toward a weak side on opening?', 'The stronger lateral pterygoid advances its side of the mandible more effectively, pushing the chin toward the weaker side. Joint disease may confound the finding.'],
  jerk:['What is unusual about this sensory neuron?', 'Its primary sensory cell body lies inside the brainstem in the mesencephalic trigeminal nucleus, rather than in the trigeminal ganglion.'],
  face:['How could a pontine lesion weaken the entire ipsilateral face?', 'Damage to the facial nucleus or fascicle interrupts lower motor output after cortical inputs converge. A central anatomical location can therefore produce a lower motor neuron pattern.'],
  taste:['Can touch remain intact when taste is lost?', 'Yes. Taste from the anterior tongue travels with VII via chorda tympani; touch returns through the lingual branch of V3. The two fibre populations share only part of their course.'],
  hearing:['Why does unilateral cortical damage rarely cause complete deafness in one ear?', 'Above the cochlear nuclei, ascending auditory input is widely bilateral. Marked unilateral loss more often suggests an ear or nerve problem than a single auditory cortical lesion.'],
  fork:['Why can air conduction exceed bone conduction despite hearing loss?', 'Sensorineural impairment reduces both routes. Air can still outperform bone, so a positive Rinne test does not establish normal hearing.'],
  hints:['What does a corrective saccade reveal?', 'The eyes did not remain on target during the head movement. This suggests deficient vestibulo-ocular compensation but does not independently exclude a central cause.'],
  balance:['Why compare eyes open with eyes closed?', 'Removing vision exposes reliance on visual compensation for impaired proprioceptive or vestibular input. Severe instability even with eyes open makes the classic Romberg comparison less informative.'],
  palate:['Why can the uvula move away from the weak side?', 'The stronger half of the palate elevates and pulls the midline toward it. Look at the entire palatal arch rather than interpreting uvular position alone.'],
  gag:['Why does a normal gag not exclude aspiration?', 'Pharyngeal stimulation and coordinated laryngeal protection are different tasks. A gag does not establish timely airway closure, effective bolus clearance or intact laryngeal sensation.'],
  voice:['How does pitch differ from glottic closure?', 'The external superior laryngeal branch supplies cricothyroid, which changes vocal fold tension. Recurrent laryngeal fibres supply the main adductors needed for glottic closure.'],
  airway:['Why might a cough be weak despite preserved airway sensation?', 'Force requires inspiration, glottic closure and coordinated expiration. Weak respiratory muscles, impaired laryngeal closure or sedatives can reduce the observed response.'],
  swallow:['How can poor upper sphincter opening coexist with normal relaxation?', 'Relaxation removes resistance, but forward hyolaryngeal traction also helps open the sphincter. Weak propulsion or reduced traction can leave pharyngeal residue.'],
  shrug:['Why might the shoulder still move with accessory nerve injury?', 'Levator scapulae can assist elevation. Look for trapezius wasting, shoulder droop and impaired upward scapular rotation rather than relying on movement alone.'],
  turn:['Which movements might both weaken in a proximal right XI lesion?', 'Right shoulder elevation and leftward head rotation: right trapezius elevates the shoulder while right sternocleidomastoid turns the face left. A more distal lesion can spare the latter.'],
  tongue:['Why does the protruded tongue point toward a weak genioglossus?', 'The stronger muscle pushes the tongue toward the weaker side. Right XII injury therefore tends to cause rightward deviation; wasting and fasciculations support denervation.'],
  speech:['What does irregular rhythm add to the examination?', 'Poor timing across several syllables can reflect impaired coordination rather than isolated weakness. Compare conversational speech, strength, speed and regularity before localising.']
}

function acuityFlow(level) {
  const steps = acuitySteps[level]
  return steps.map(([id,question,title,answer],row)=>({
    id,question,title,answer,row,column:'both',targets:row+1<steps.length?[steps[row+1][0]]:[]
  }))
}

function mountPathway() {
  const params = new URLSearchParams(location.search)
  const row = examRows.find(item=>item.id===params.get('id'))
  const panel = document.querySelector('#detail')
  const tabs = document.querySelector('nav')
  if(!row) {
    tabs.remove()
    document.querySelector('h1').textContent = 'Choose a pathway from the examination table'
    return
  }
  const level = params.get('level')==='advanced'?'advanced':'essentials'
  document.querySelector('#back').href += '#'+row.id
  document.title = row.name+' · NeuroUnbox'
  document.querySelector('h1').textContent = row.name
  document.querySelector('#prompt').textContent = row.prompt
  for(const link of tabs.children) {
    const name = link.textContent.toLowerCase()
    link.href = '?id='+row.id+'&level='+name
    if(level===name) link.setAttribute('aria-current','page')
  }
  const sources = row.refs.map(n=>examSources[n-1])
  if(row.id==='acuity') {
    const advanced = level==='advanced'
    mountRevealFlow(panel,acuityFlow(level),advanced?'From optics to letter recognition':'Follow a single letter',
      'Arrows show the order of study, including supporting systems and side branches, not a chain of direct synapses.',
      'Now trace the signal from light to recognition without looking.')
    if(advanced) {
      panel.insertAdjacentHTML('beforeend','<h2>Where could acuity be lost?</h2><p>Select a finding to compare possible sites.</p>'+
        acuityClues.map(([finding,site])=>'<details><summary>'+finding+'</summary><p>'+site+'</p></details>').join(''))
    }
    mountAcuityAssignment(panel,level)
    sources.push(['Retinal streams','https://pubmed.ncbi.nlm.nih.gov/33832683/'],
      ['Visual anatomy','https://pubmed.ncbi.nlm.nih.gov/23733119/'],
      ['Fields and OCT','https://pubmed.ncbi.nlm.nih.gov/34488042/'],
      ['Cortical feedback','https://doi.org/10.1002/cne.24423'],
      ['Visual loss','https://pmc.ncbi.nlm.nih.gov/articles/PMC10564074/'],
      ['Higher visual function','https://doi.org/10.1007/s11910-022-01186-7'])
  } else {
    panel.innerHTML = '<article><small>Pathway tested</small><p>'+row.pathway+'</p></article>'
    if(level==='advanced') {
      const [question,answer] = deeper[row.id]
      panel.insertAdjacentHTML('beforeend','<h2>'+question+'</h2><details><summary>Reveal the explanation</summary><p>'+answer+'</p></details>')
    }
    if(row.id==='smell'||row.id==='swallow') {
      const url = row.id==='smell'?'olfactory.html?':'swallowing.html?game=flow&'
      panel.insertAdjacentHTML('beforeend','<a href="'+url+'view='+(level==='advanced'?'anatomy':'essentials')+'">Open interactive flowchart →</a>')
    }
  }
  document.querySelector('#references').innerHTML = sources.map(([label,url])=>'<a href="'+url+'">'+label+'</a>').join('')
}
if(typeof module!=='undefined') module.exports = {acuityFlow,acuityClues,deeper}
else if(document.getElementById('detail')) mountPathway()

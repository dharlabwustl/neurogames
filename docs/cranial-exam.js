const examSources = [
  ['Merck Manual · How to assess the cranial nerves','https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-the-cranial-nerves'],
  ['Brainstem dysfunction in critically ill patients','https://doi.org/10.1186/s13054-019-2718-9'],
  ['Clinical Methods · The spinal accessory nerve','https://www.ncbi.nlm.nih.gov/books/NBK387/'],
  ['Benarroch · Functional organisation of olfaction','https://pubmed.ncbi.nlm.nih.gov/20855854/'],
  ['StatPearls · Neurologic exam','https://www.ncbi.nlm.nih.gov/books/NBK557589/'],
  ['ASHA · Adult dysphagia','https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/'],
  ['A guide to cranial nerve testing for musculoskeletal clinicians','https://pmc.ncbi.nlm.nih.gov/articles/PMC8725776/']
]

// The prompt and pathway stay separate so search cannot disclose hidden anatomy.
const examRows = [
  ['smell','Smell','“Close your eyes. What is this smell?” Coffee or soap, one nostril at a time.',
    'Olfactory epithelium → CN I fila through the cribriform plate → olfactory bulb → tract and lateral stria → piriform and entorhinal regions. Orbitofrontal networks contribute to identification.', [1,4]],
  ['acuity','Visual acuity','“Read the smallest line you can.” Snellen or near card, each eye separately.',
    'Cornea and lens focus light on the fovea → retinal ganglion cells → optic nerve (II) → chiasm → optic tract → lateral geniculate nucleus (LGN) → optic radiations → macular representation in primary visual cortex (V1).',[1]],
  ['colour','Colour vision','“What number or pattern do you see?” Ishihara plates, each eye separately.',
    'Cone photoreceptors → retinal colour-opponent circuits → CN II → geniculocortical visual pathway. Ishihara mainly screens red–green discrimination. Acquired asymmetry may suggest optic neuropathy but is not specific.',[1]],
  ['fields','Confrontation fields','“Look at my nose. Tell me when you see my finger move.” Compare quadrants in each eye.',
    'Retina → II → chiasm (nasal retinal fibres cross) → tract → LGN → optic radiations → V1. Temporal Meyer loop carries the opposite upper visual field; parietal radiations carry the opposite lower field.',[1,5]],
  ['fundus','Ophthalmoscopy','Inspect the optic disc and retina.',
    'Direct structural inspection rather than a reflex arc. Examine the optic nerve head for swelling or pallor and the retina for lesions. Papilledema specifically means disc swelling from raised intracranial pressure.',[1,5]],
  ['light','Pupillary light reflex','Shine light into each eye in turn. Observe both pupils.',
    'Retina → II → pretectal nuclei → both Edinger–Westphal nuclei → parasympathetic fibres in III → ciliary ganglia → short ciliary nerves → sphincter pupillae. Bilateral drive explains direct and consensual constriction.',[1,2]],
  ['swing','Swinging flashlight','Alternate illumination between the eyes and compare the pupil responses.',
    'Compares afferent input from the two retinas and optic nerves. Relative dilation of both pupils when light moves to the weaker side suggests a relative afferent pupillary defect (RAPD), often from optic neuropathy or substantial retinal disease.',[1]],
  ['near','Near response','“Look into the distance. Now focus on my finger up close.”',
    'Visual and frontal cortical networks → midbrain near-response circuits → III motor nuclei → medial recti for convergence. Edinger–Westphal → III → ciliary ganglion → ciliary muscle for accommodation and iris sphincter for miosis. Near responses can persist despite poor light responses.',[1,5]],
  ['lids','Pupils and eyelids','Compare pupil size in dim and bright light. Inspect lid position.',
    'Hypothalamus → ciliospinal centre (C8–T2) → superior cervical ganglion → internal carotid plexus → iris dilator and superior tarsal muscle. Horner syndrome causes miosis and mild ptosis. A III palsy can cause ptosis with a dilated pupil, but may spare the pupil.',[1,2]],
  ['pursuit','Smooth pursuit','“Keep your head still and follow my finger with your eyes.” Trace an H.',
    'Visual motion and parieto-occipital networks → pontine, cerebellar and gaze circuits → III (medial, superior and inferior recti; inferior oblique), IV (superior oblique), VI (lateral rectus). The H pattern samples actions, not isolated nerves.',[1,7]],
  ['oblique','Depression in adduction','“Look down and in.” Compare vertical alignment with head tilt (Bielschowsky test).',
    'Trochlear nucleus in midbrain → fibres cross before exiting dorsally → CN IV → superior oblique. It depresses the adducted eye and intorts it. Head tilt tests a coordinated response, not IV alone.',[1,7]],
  ['saccades','Rapid saccades','“Look at my finger, now my fist.” Switch rapidly between targets.',
    'Frontal eye fields and superior colliculus recruit gaze centres. Horizontal: paramedian pontine reticular formation → VI nucleus → ipsilateral lateral rectus and, via the medial longitudinal fasciculus (MLF), opposite III medial rectus neurons. Vertical: rostral interstitial nucleus of the MLF → III/IV. MLF injury can cause internuclear ophthalmoplegia.',[2,5]],
  ['cover','Cover and uncover','Ask the patient to fixate. Observe each eye during covering and uncovering.',
    'Binocular visual input and fusion → ocular motor coordination through III, IV and VI. Refixation of the uncovered eye when its partner is covered suggests a manifest deviation. Movement on uncovering may reveal a latent deviation.',[1,7]],
  ['vor','Vestibulo-ocular reflex in coma','Observe oculocephalic (doll’s eyes) or caloric responses during specialist assessment.',
    'Horizontal semicircular canals → vestibular VIII → vestibular nuclei → VI nucleus → lateral rectus and, through the MLF, opposite III → medial rectus. This samples pontine–midbrain circuitry, not all brainstem function. Avoid head rotation if cervical injury is possible.',[2]],
  ['sensation','Facial sensation','“Do you feel this? Sharp or dull?” Compare forehead, cheek and jaw on both sides.',
    'V1, V2 and V3 → trigeminal ganglion → principal sensory nucleus for discriminative touch or spinal trigeminal nucleus for pain and temperature → predominantly crossed trigeminothalamic fibres → ventral posteromedial thalamus → primary somatosensory cortex.',[1,5]],
  ['blink','Corneal reflex','Observe both eyelids when a clinician gently stimulates one cornea with a cotton wisp.',
    'Corneal endings → nasociliary branch of V1 → trigeminal ganglion → spinal trigeminal nucleus → interneurons to both facial nuclei → VII → orbicularis oculi. A unilateral stimulus normally produces bilateral blinking.',[1,2]],
  ['jaw','Jaw strength','“Clench your teeth.” Palpate masseter and temporalis. “Open your jaw against my hand.”',
    'Bilateral corticobulbar drive → trigeminal motor nucleus in pons → motor root of V travelling with V3 through foramen ovale → jaw closers including masseter and temporalis. Lateral pterygoids assist opening and protrusion.',[1,7]],
  ['jerk','Jaw jerk','Tap the chin with the mouth slightly open.',
    'Jaw-closing muscle spindles → V3 → sensory cell bodies in mesencephalic V nucleus → trigeminal motor nucleus → V3 → jaw closers. A markedly brisk response can support bilateral corticobulbar dysfunction.',[1,5]],
  ['face','Facial movements','“Raise your eyebrows, squeeze your eyes shut, show your teeth and puff out your cheeks.”',
    'Corticobulbar drive → facial motor nucleus in pons → VII → facial muscles. Upper face receives substantial bilateral drive; lower face predominantly contralateral drive. Relative forehead sparing favours a supranuclear pattern but is not absolute.',[1,7]],
  ['taste','Taste','Identify sugar or salt on the anterior two-thirds of the tongue.',
    'Taste buds → lingual nerve carrying chorda tympani fibres (VII) → geniculate ganglion → rostral solitary nucleus → gustatory thalamus (VPM) → insula and frontal operculum. General sensation here is through V3.',[1,5]],
  ['hearing','Hearing screen','Compare a whispered voice or finger rub at each ear.',
    'Cochlear hair cells → spiral ganglion → cochlear VIII → cochlear nuclei → bilateral ascending pathways including superior olivary complex and lateral lemniscus → inferior colliculus → medial geniculate nucleus → primary auditory cortex.',[1,5]],
  ['fork','Weber and Rinne','Compare a tuning fork at the vertex, then air versus bone conduction at each ear.',
    'Air conduction uses the outer and middle ear; bone conduction bypasses them. Both reach the cochlea and VIII. Weber typically lateralises toward conductive loss or away from sensorineural loss. Bone at least as loud as air on Rinne suggests conductive loss, with exceptions.',[1,7]],
  ['hints','Head impulse, nystagmus and test of skew','Observe gaze positions, compensatory eye movement during head impulse and vertical refixation on alternate cover.',
    'Labyrinth → VIII → vestibular nuclei → MLF and ocular motor nuclei. Gaze holding and skew also sample cerebellar and central otolith pathways. HINTS interpretation requires trained examiners and an appropriate acute vestibular syndrome, not any dizziness.',[1,5]],
  ['balance','Romberg and tandem gait','Compare stance with eyes open and closed, then heel-to-toe walking with fall precautions.',
    'Vision, dorsal column proprioception and vestibular input converge with cerebellar and postural motor systems. Worsening on eye closure suggests reliance on vision. Neither manoeuvre isolates VIII.',[5]],
  ['palate','Palatal elevation','“Say ahh.” Observe the soft palate and uvula.',
    'Corticobulbar drive → nucleus ambiguus → X via pharyngeal plexus → levator veli palatini. With unilateral palatal weakness the uvula may pull toward the stronger side.',[1]],
  ['gag','Gag reflex','Observe the response to posterior pharyngeal stimulation on each side.',
    'Predominantly IX afferents → solitary nucleus and related medullary sensory circuits → nucleus ambiguus → X → pharyngeal contraction. The gag can be absent in healthy people; a present gag does not establish safe swallowing.',[1,2,6]],
  ['voice','Voice and voluntary cough','“Cough.” Listen to the voice and ask for “ka-ka.”',
    'Cortical drive → brainstem motor networks including nucleus ambiguus → X. Recurrent laryngeal branches control most intrinsic laryngeal muscles; external superior laryngeal supplies cricothyroid. Cough also needs respiratory muscles. “Ka” recruits posterior tongue and palate.',[1,5]],
  ['airway','Reflex cough in coma','Observe cough during clinically indicated tracheal suction by trained staff.',
    'Airway sensory endings → vagal afferents (X) → medullary cough network → vagal laryngeal output plus spinal motor drive to the diaphragm, chest and abdominal muscles.',[2]],
  ['swallow','Swallow screen','“Take a sip of water.” Only when appropriate under a supervised screening protocol.',
    'Corticobulbar drive and sensory input from V, IX and X → medullary swallowing network → coordinated motor output through V, VII, IX, X, XII and cervical motor pools. A bedside screen can miss silent aspiration.',[6]],
  ['shrug','Shoulder elevation','“Shrug your shoulders against my hands.”',
    'Descending motor drive → spinal accessory nucleus (approximately C1–C5) → ipsilateral XI → upper trapezius. Compare elevation and resistance on both sides.',[3]],
  ['turn','Head rotation','“Turn your head against my hand.” Compare both directions.',
    'Descending drive → spinal accessory nucleus → XI → sternocleidomastoid on the same side as the nerve. The muscle rotates the face to the opposite side: turning left recruits the right sternocleidomastoid.',[3]],
  ['tongue','Tongue movement','Inspect at rest. “Stick out your tongue. Push into your cheek.”',
    'Predominantly crossed corticobulbar drive to genioglossus neurons → hypoglossal nucleus → ipsilateral XII → tongue muscles. A unilateral lower motor lesion can cause wasting, fasciculations and deviation toward the weak side on protrusion.',[1,5]],
  ['speech','Articulation','“Say la-la-la, pa-pa-pa, ka-ka-ka.” Compare clarity and rhythm.',
    'Corticobulbar and coordinating networks → XII for tongue-tip placement (“la”), VII for lip closure (“pa”), and XII with vagal palatal control for posterior tongue–velum contact (“ka”). These syllables sample coordinated movements, not individual nerves in isolation.',[1,5]]
].map(([id,name,prompt,pathway,refs])=>({id,name,prompt,pathway,refs}))

function matchesExam(row,query) {
  return (row.name+' '+row.prompt).toLowerCase().includes(query.trim().toLowerCase())
}

const dedicatedBuilders=["smell","acuity","colour","fields","light","swing","near","lids","pursuit","oblique"]
function mountExam() {
  const body = document.querySelector('tbody')
  const search = document.querySelector('input')
  const reset = document.querySelector('#reset')
  const status = document.querySelector('[role=status]')
  const open = new Set()
  for(const [label,url] of examSources) {
    document.querySelector('#sources').insertAdjacentHTML('beforeend',
      '<li><a href="'+url+'">'+label+'</a></li>')
  }
  const entries = examRows.map(row=>{
    const tr = body.insertRow()
    const refs = row.refs.map(n=>'<a href="'+examSources[n-1][1]+'" aria-label="Reference '+n+'">['+n+']</a>').join(' ')
    tr.innerHTML = '<th scope="row"><b>'+row.name+'</b>'+row.prompt+'</th>'+
      '<td><button type="button"></button></td><td>'+refs+'</td>'
    const button = tr.querySelector('button')
    tr.id = row.id
    const destinations = dedicatedBuilders.includes(row.id) ? [
      [row.id==='swing'?'swing-build.html':row.id==='near'?'near-build.html':row.id==='lids'?'lids-build.html':row.id==='pursuit'?'pursuit-build.html':row.id==='oblique'?'trochlear-build.html':row.id+"-build.html",row.name+" · Build the pathway →"]
    ] : [
      ["cranial-build.html?id="+row.id,row.name+" · Build the pathway →"],
      ["cranial-pathway.html?id="+row.id,"Explore "+row.name+" →"],
      ["cranial-lab.html?id="+row.id,row.name+" · Trace it from memory →"]
    ]
    const links = destinations.map(([href,text],i)=>{
      const link = document.createElement("a")
      link.href = href
      link.textContent = text
      if(i) link.className = "lesson-link"
      button.parentElement.append(link)
      return link
    })
    function render() {
      const expanded = open.has(row.id)
      for(const link of links) link.hidden = !expanded
      button.setAttribute('aria-expanded',expanded)
      button.textContent = expanded ? row.pathway : 'Reveal pathway'
      if(expanded) button.insertAdjacentHTML('beforeend','<small>Hide pathway</small>')
      else button.setAttribute('aria-label','Reveal pathway: '+row.name)
      if(expanded) button.removeAttribute('aria-label')
    }
    button.onclick = ()=>{
      if(open.has(row.id)) open.delete(row.id)
      else open.add(row.id)
      render()
      update()
    }
    render()
    return {row,tr,render}
  })
  function update() {
    let count = 0
    for(const {row,tr} of entries) {
      tr.hidden = !matchesExam(row,search.value)
      if(!tr.hidden) count++
    }
    status.textContent = count+' of '+entries.length+' shown · '+open.size+' open overall'
    document.querySelector('#empty').hidden = count!==0
    reset.disabled = open.size===0
  }
  search.oninput = update
  reset.onclick = ()=>{
    open.clear()
    entries.forEach(entry=>entry.render())
    update()
    search.focus()
  }
  update()
}

if(typeof module!=='undefined') module.exports = {examRows,examSources,matchesExam,dedicatedBuilders}
else if(document.querySelector('tbody')) mountExam()

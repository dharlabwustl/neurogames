// The arrows describe functional influences and coordinated events, not individual axons.
const swallowFlow = [
  ['intent',0,'both','What starts a deliberate swallow?',
    'Cortex sets the goal','Sensorimotor cortex, operculum and insula help plan the act. Basal ganglia and cerebellar circuits help scale and time it.', ['oral','drive']],
  ['oral',1,'left','How do you form a bite into a bolus?',
    'Oral preparation','V powers chewing. VII seals the lips and keeps food between the teeth. XII moves the tongue to gather the food.', ['transit']],
  ['drive',1,'right','How does the plan reach the brainstem?',
    'Descending drive','Corticobulbar fibres travel through the corona radiata and internal capsule to influence brainstem swallowing circuits.', ['dorsal']],
  ['transit',2,'left','What propels the bolus backward?',
    'Oral transit','The tongue presses against the palate from front to back. The hypoglossal nerve (XII) supplies most tongue muscles.', ['sense']],
  ['sense',3,'left','How does the brainstem know what is moving?',
    'Sensory feedback','V carries oral touch, IX samples the oropharynx and the internal superior laryngeal branch of X senses the supraglottis. Feedback begins during preparation.', ['dorsal']],
  ['dorsal',4,'both','Where do the plan and sensory information meet?',
    'Dorsal swallowing group','In and around the nucleus tractus solitarius (NTS), this part of the medullary central pattern generator integrates inputs and helps organise the pharyngeal sequence. Bolus size and texture tune the response.', ['ventral']],
  ['ventral',5,'both','How does one sequence reach many muscles?',
    'Ventral swallowing group','Premotor neurons near nucleus ambiguus distribute the pattern to motor pools of V, VII, IX/X, XII and C1–C3. Two jobs must now happen together.', ['airway','push']],
  ['airway',6,'left','How is the airway protected?',
    'Close the airway','The larynx rises, true and false vocal folds close, and the arytenoids approach the epiglottis. Breathing briefly pauses.', []],
  ['push',6,'right','How is pressure directed toward the esophagus?',
    'Pharyngeal propulsion','The soft palate seals the nose. The tongue base retracts and pharyngeal constrictors squeeze the bolus downward.', ['opening']],
  ['opening',7,'right','How does the upper sphincter open?',
    'Relaxation and traction','The cricopharyngeus relaxes. Upward and forward movement of the hyoid and larynx helps pull the upper esophageal sphincter open.', ['transport']],
  ['transport',8,'both','What moves the bolus the rest of the way?',
    'Esophageal transport','Peristalsis moves the bolus toward the stomach. Nucleus ambiguus drives proximal striated muscle. The dorsal motor nucleus of X and enteric neurons coordinate distal smooth muscle. The lower sphincter relaxes ahead of the bolus.', []]
].map(([id,row,column,question,title,answer,targets])=>({id,row,column,question,title,answer,targets}))

const swallowEssentials = [
  ['start',0,'both','What starts a deliberate swallow?',
    'Cortex','Cortical networks initiate the swallow. Corticobulbar fibres carry the plan toward the brainstem.', ['mouth','input']],
  ['mouth',1,'left','How is the bolus formed and moved?',
    'Oral phase','V powers chewing, VII seals the lips and XII moves the tongue to propel the bolus backward.', ['pattern']],
  ['input',1,'right','Which nerves report what is in the mouth and throat?',
    'Sensory input','V, IX and X carry signals from the mouth, oropharynx and larynx that help trigger and adjust the swallow.', ['pattern']],
  ['pattern',2,'both','Where is the pharyngeal sequence organised?',
    'Medullary pattern generator','The dorsal swallowing group integrates inputs. The ventral group distributes the sequence to motor nuclei.', ['protect','transfer']],
  ['protect',3,'left','How is the airway protected?',
    'Airway closure','The larynx rises and closes while breathing briefly pauses.'],
  ['transfer',3,'right','How does the bolus enter the esophagus?',
    'Pharyngeal transfer','The pharynx contracts. Sphincter relaxation and forward laryngeal movement open the upper esophageal sphincter.', ['transport']],
  ['transport',4,'both','What carries the bolus to the stomach?',
    'Esophageal phase','Peristalsis drives the bolus downward as the lower esophageal sphincter relaxes ahead of it.']
]

const swallowClinical = [
  ['history',0,'both','Does the difficulty occur when starting the swallow or after it begins?',
    'Localise the first difficulty','Ask what happens to a typical mouthful. The timing of the first problem is often more informative than where the patient points.', ['chest','throat']],
  ['chest',1,'left','What if swallowing starts easily but food sticks behind the sternum?',
    'Esophageal pattern','Delayed sticking suggests impaired esophageal transit. Symptoms alone cannot distinguish obstruction from a motility disorder.'],
  ['throat',1,'right','What if there is trouble starting, choking or nasal escape?',
    'Oropharyngeal pattern','Consider oral control, sensory triggering and pharyngeal movement. Absence of cough does not exclude silent aspiration.', ['phenotype']],
  ['phenotype',2,'both','Which findings help narrow the level of dysfunction?',
    'Combine timing with the examination','Look for impaired planning, delayed triggering, spasticity, weakness or fatigue. Compare associated neurological signs rather than localising from one swallowing symptom.', ['central','peripheral']],
  ['central',3,'left','What suggests a central control problem?',
    'Planning, timing or tone','Neglect, apraxia, bradykinesia or a brisk jaw jerk suggest different forms of central dysfunction. Sudden vertigo and hoarseness point toward the brainstem.', ['stroke']],
  ['peripheral',3,'right','What suggests a problem with motor output?',
    'Weakness and fatigability','Examine the tongue for wasting and fasciculations. Ask whether strength declines during a meal or weakness is persistent.', ['bulbar']],
  ['stroke',4,'left','How do hemispheric and lateral medullary strokes differ?',
    'Containment versus triggering','Neglect and early spillage favour hemispheric dysfunction. Pharyngeal sensory loss, delayed triggering and hoarseness favour lateral medullary involvement.', ['scaling']],
  ['bulbar',4,'right','What distinguishes bulbar from pseudobulbar weakness?',
    'Lower versus upper motor signs','Tongue wasting and fasciculations suggest lower motor involvement. Spastic speech and a brisk jaw jerk favour bilateral corticobulbar disease. ALS may combine both.', ['fatigue']],
  ['scaling',5,'left','What does repeated tongue pumping with rigidity suggest?',
    'Parkinsonian pattern','Small, repetitive attempts at propulsion with bradykinesia suggest impaired movement scaling. Pharyngeal residue alone is nonspecific.', ['study']],
  ['fatigue',5,'right','Does weakness improve after rest?',
    'Junction versus muscle','Fatigable swallowing with fluctuating ptosis suggests myasthenia gravis. Persistent dysphagia with finger flexor and quadriceps weakness suggests inclusion body myositis.', ['study']],
  ['study',6,'both','How can you observe the suspected mechanism?',
    'Instrumental assessment','Endoscopic evaluation (FEES) shows secretions, residue and airway entry around the swallow. Videofluoroscopy shows bolus movement and upper sphincter opening. Neither test alone identifies the lesion.']
]

function flowNodes(rows) {
  return rows.map(([id,row,column,question,title,answer,targets=[]])=>
    ({id,row,column,question,title,answer,targets}))
}
const swallowViews = {
  essentials: {label:'Essentials',title:'A swallow in seven boxes',nodes:flowNodes(swallowEssentials)},
  anatomy: {label:'Anatomy & physiology',title:'Unbox a swallow',nodes:swallowFlow},
  clinical: {label:'Clinical localisation',title:'Localise dysphagia',nodes:flowNodes(swallowClinical)}
}

function mountSwallowFlow(root) {
  const view = new URLSearchParams(location.search).get('view')
  const active = Object.hasOwn(swallowViews,view) ? view : 'anatomy'
  const {nodes,title} = swallowViews[active]
  const clinical = active==='clinical'
  mountRevealFlow(root, nodes, title,
    clinical ? 'Arrows connect questions to consider, not diagnostic rules.' :
      'Arrows show influence or movement, not a strict timeline. The two branches can work at the same time.',
    clinical ? 'Explain which findings help distinguish the possible sites.' : 'Now explain the whole swallow from memory.')
  root.querySelector('.reveal-chart').id = 'swallow-chart'
  const tabs = document.createElement('nav')
  tabs.setAttribute('aria-label','Flowcharts')
  for(const [id,item] of Object.entries(swallowViews)) {
    const link = document.createElement('a')
    link.href = id==='anatomy' ? '?game=flow' : '?game=flow&view='+id
    link.textContent = item.label
    if(id===active) link.setAttribute('aria-current','page')
    tabs.append(link)
  }
  root.prepend(tabs)
}
if(typeof module!=='undefined') module.exports = swallowViews

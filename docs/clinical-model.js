// Shared tendon data, plus examination-specific teaching conventions.
function clinicalDeck(arc,detail){
  const cards=[]
  for(const lower of [false,true]){
    const bedside=arc.deck(false,lower)
    for(const c of arc.deck(true,lower)){
      const roots=(!detail&&bedside.find(b=>b.id===c.id)?.roots)||c.roots
      cards.push({...c,roots,group:'stretch',input:c.nerve,output:c.nerve,
        image:c.image,
        path:arc.pathway({...c,roots},detail),
        note:c.note||'Compare sides. A reduced response can reflect interruption of the reflex arc; it does not identify the lesion by itself.'})
    }
  }
  function add(id,name,group,levels,input,output,tap,muscle,movement,note,site){
    const roots=levels.split(' ')
    const stretch=group==='stretch'
    const path=[stretch?'Tap · '+site:'Stimulus · '+site,
      stretch?'Spindle stretch · '+muscle:'Cutaneous receptors · '+site,
      (stretch?'Ia afferent · ':'Cutaneous afferent · ')+input,
      ...(detail||stretch?['Dorsal root ganglion · sensory cell body']:[]),'Dorsal root entry',
      (stretch?'Monosynaptic Ia connection in anterior horn · ':'Spinal interneuron network · ')+roots.join('–'),
      'Alpha motor neuron','Ventral root exit','Motor output · '+output,muscle+' contraction',movement]
    cards.push({id,name,group,roots,input,output,tap,muscle,movement,note,path})
  }
  const finger='Median and ulnar nerves',pec='Medial and lateral pectoral nerves'
  add('finger','Finger flexor','stretch','C8 T1',finger,finger,
    'Rest your fingers across the relaxed palmar fingers and tap your own fingers.',
    'Long finger flexors','Finger flexion','The muscles recruited vary with the digits tested. Distinguish this tendon response from a Hoffmann sign.','Palmar fingers')
  add('pectoral','Pectoralis','stretch','C5 C6 C7 C8 T1',pec,pec,
    'Tap a finger resting on the pectoralis major tendon near the anterior axillary fold.',
    'Pectoralis major','Arm adduction and internal rotation','Broad segmental supply; this range is not a single localising level.','Pectoralis major tendon')
  for(const upper of [true,false]){
    const nerve=upper?'Upper thoracoabdominal nerves':'Lower thoracoabdominal and subcostal nerves'
    add(upper?'upper':'lower',(upper?'Upper':'Lower')+' abdominal','skin',upper?'T7 T8 T9':'T10 T11 T12',nerve,nerve,
      'Lightly stroke a quadrant '+(upper?'above':'below')+' the umbilicus from lateral to medial.',
      'Ipsilateral abdominal wall','Umbilicus moves '+(upper?'up':'down')+' toward the stimulated side',
      'Segmental boundaries overlap. Bilateral absence can occur without neurological disease.',(upper?'Upper':'Lower')+' abdominal skin')
  }
  add('cremaster','Cremasteric','skin','L1 L2','Ilioinguinal / femoral branch of genitofemoral nerve',
    'Genital branch of genitofemoral nerve','Lightly stroke the upper inner thigh.',
    'Cremaster','Elevation of the ipsilateral testis','Sensory contributions vary. Absence alone is a poor localiser; age and local groin disease can affect this response.','Upper medial thigh')
  add('plantar','Plantar','skin',detail?'L5 S1 S2':'L5 S1','Tibial plantar branches; sural at lateral border','Tibial nerve',
    'Use a blunt stimulus along the lateral sole from heel to forefoot, then curve medially.',
    'Flexor hallucis longus, flexor digitorum longus and intrinsic toe flexors','Downward toe flexion','This exercise uses L5–S1 with possible S2 contribution. Other maps emphasise S1–S2. A mute response is not a Babinski sign.','Lateral sole')
  add('anal','Anal wink','skin','S2 S3 S4','Inferior rectal branch of pudendal nerve','Inferior rectal branch of pudendal nerve',
    'Lightly stimulate the perianal mucocutaneous junction.','External anal sphincter','Visible anal wink',
    'A sacral reflex, distinct from voluntary anal contraction.','Perianal skin')
  add('bulbo','Bulbocavernosus','skin','S2 S3 S4','Dorsal nerve of penis or clitoris · pudendal','Pudendal · perineal and inferior rectal branches',
    'Gentle glans or clitoral compression in a clinical sacral examination.',
    'Bulbospongiosus and external anal sphincter','Palpable perineal or anal contraction',
    'Sacral motor neurons include Onuf’s nucleus. Perineal branches supply bulbospongiosus; inferior rectal branches supply the external anal sphincter. Absence alone cannot distinguish conus from cauda equina injury or predict recovery.','Genital skin')
  // Rare responses: do not score a disputed segment or motor branch as uniquely correct.
  cards.push(
    {id:'geigel',group:'skin',name:'Geigel (inguinal)',tap:'Lightly stroke the upper medial thigh in a female patient.',
      movement:'A contraction above the inguinal ligament',muscle:'Muscle fibres near the inguinal ligament',
      note:'Described as a counterpart of the cremasteric reflex. Upper lumbar input is proposed; exact segment and branch assignments are not graded.'},
    {id:'gluteal',group:'skin',name:'Gluteal',tap:'Lightly stroke the skin over one buttock.',
      movement:'Local gluteal contraction',muscle:'Gluteus maximus',input:'Cluneal branches, dependent on site',output:'Inferior gluteal nerve',
      note:'An infrequently tested cutaneous response. The motor example is gluteus maximus. Segmental descriptions vary; the full nerve range is not a reflex key.'})
  function sign(id,name,tap,movement,note,variants){
    cards.push({id,name,group:'sign',tap,movement,note,variants})
  }
  const hand='May support corticospinal hyperexcitability; an isolated finding is not diagnostic.'
  sign('hoffmann','Hoffmann sign','Flick the distal middle fingernail downward and release.','Involuntary thumb flexion or adduction, often with index flexion',hand)
  sign('tromner','Trömner sign','Tap upward on the palmar surface of the distal middle finger.','Reflex thumb and finger flexion',hand)
  sign('inverted','Inverted supinator sign','Tap the brachioradialis tendon near the radial wrist.','Reduced elbow response with finger flexion','Can suggest segmental C5–C6 dysfunction with brisk reflexes below, as in cervical myelopathy.')
  sign('babinski','Babinski sign','Stroke the lateral sole from the heel, then curve medially.','Slow great toe extension, with or without toe fanning',
    'Supports corticospinal dysfunction in an adult. Extensor hallucis longus acts via the deep fibular (peroneal) nerve, predominantly L5. Distinguish withdrawal; extension may be physiological in infancy.',
    {Babinski:'Stroke the lateral sole from the heel, then curve medially.',Chaddock:'Stroke around the lateral malleolus toward the outer foot.',Oppenheim:'Apply downward pressure along the medial tibial border.',Gordon:'Compress the calf muscles.',Schaefer:'Compress the Achilles tendon.'})
  for(const [id,name,tap,site] of [
    ['digits','Finger','Rapidly extend the relaxed fingers and maintain the stretch.','fingers'],
    ['ankle','Ankle','Briskly dorsiflex the relaxed foot and maintain dorsiflexion.','ankle'],
    ['knee','Patellar','Displace the relaxed patella downward and maintain pressure.','patella']]){
    sign(id,name+' clonus',tap,'Rhythmic repeated oscillations of the '+site,
      'Sustained clonus suggests upper motor neuron hyperexcitability. A single twitch is not clonus.')
  }
  sign('withdrawal','Flexor withdrawal and spasms','Observe the response to a reported noxious or minor cutaneous trigger.',
    'Hip and knee flexion with ankle dorsiflexion (triple flexion)',
    'Withdrawal is protective. Exaggerated or recurrent flexor spasms can follow spinal cord injury and are not equivalent to isolated great toe extension.')
  return cards
}
// Cases test the most defensible interpretation, not a single lesion diagnosis.
clinicalDeck.cases=[
  ['patellar','Knee jerk absent','One knee jerk is absent. The ankle jerk, hip adduction and adductor reflex are preserved.',
    'Femoral involvement is plausible; compare L3–L4 and lumbar plexus findings.',
    'The adductors use the obturator nerve. Weak adductors as well as quadriceps would make an isolated femoral lesion less likely.'],
  ['achilles','Ankle jerk absent','One ankle jerk is absent, with weak plantarflexion and a preserved knee jerk.',
    'Assess S1 and the sciatic–tibial pathway.',
    'The ankle jerk alone cannot distinguish a root lesion from a peripheral lesion. Bilateral loss with distal sensory changes suggests considering polyneuropathy.'],
  ['anal','Saddle sensory loss','New saddle anaesthesia accompanies loss of anal wink and bulbocavernosus responses.',
    'Urgently assess the conus and cauda equina; the sacral arcs may be interrupted.',
    'S2–S4 pathways can be affected at either site. Neither preserved nor absent reflexes alone separate these syndromes. New saddle sensory loss requires emergency evaluation.'],
  ['ankle','Brisk leg reflexes','Both legs have brisk tendon reflexes, sustained ankle clonus and extensor plantar responses.',
    'Consider upper motor neuron dysfunction above the involved segments.',
    'Reduced descending inhibition can exaggerate stretch responses. This pattern does not establish a precise cord level.'],
  ['cremaster','Isolated absent response','The cremasteric reflex is absent without other motor or sensory findings.',
    'Localisation is uncertain; assess local factors and the L1–L2 arc.',
    'Age, local groin disease and technique can affect the finding. It does not establish an L2 radiculopathy.'],
  ['hamstring','Possible L5 involvement','Great toe extension, inversion and hip abduction are weak. Both routine leg jerks are present.',
    'L5 involvement remains possible; compare medial hamstring responses.',
    'There is no consistently reliable routine L5 reflex. Normal knee and ankle jerks do not exclude L5 disease.'],
  ['bulbo','Acute spinal cord injury','An early bulbocavernosus response is absent after acute spinal cord injury. What can it predict?',
    'Do not infer long-term recovery from this response alone.',
    'Timing and integrity of the sacral arc matter. Interpret serial examinations alongside the full neurological assessment.']
].map(([plate,name,tap,answer,note])=>({id:'case-'+plate,plate,group:'cases',name,tap,answer,note}))
if(typeof module!=='undefined')module.exports=clinicalDeck

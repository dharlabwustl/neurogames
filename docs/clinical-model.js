// Shared tendon data, plus examination-specific teaching conventions.
function clinicalDeck(arc,detail){
  const cards=[]
  for(const lower of [false,true]){
    const bedside=arc.deck(false,lower)
    for(const c of arc.deck(true,lower)){
      const roots=(!detail&&bedside.find(b=>b.id===c.id)?.roots)||c.roots
      cards.push({...c,roots,group:'stretch',input:c.nerve,output:c.nerve,
        image:(lower?'ls-images/':'reflex-images/')+c.id+'.png',
        path:arc.pathway({...c,roots},detail),
        note:'Compare sides. A reduced response can reflect interruption of the reflex arc; it does not identify the lesion by itself.'})
    }
  }
  function add(id,name,group,levels,input,output,tap,muscle,movement,note,site){
    const roots=levels.split(' ')
    const stretch=group==='stretch'
    const path=[stretch?'Tap · '+site:'Stimulus · '+site,
      stretch?'Spindle stretch · '+muscle:'Cutaneous receptors · '+site,
      (stretch?'Ia afferent · ':'Sensory input · ')+input,
      ...(detail?['Dorsal root ganglion · sensory cell body']:[]),'Dorsal root entry',
      (stretch?'Spinal synapse · ':'Spinal interneuron network · ')+roots.join('–'),
      'Alpha motor neuron','Ventral root exit','Motor output · '+output,muscle+' contraction',movement]
    cards.push({id,name,group,roots,input,output,tap,muscle,movement,note,path})
  }
  const finger='Median and ulnar nerves',pec='Medial and lateral pectoral nerves',ham='Tibial division of sciatic nerve'
  add('finger','Finger flexor','stretch','C8 T1',finger,finger,
    'Rest your fingers across the relaxed palmar fingers and tap your own fingers.',
    'Long finger flexors','Finger flexion','The muscles recruited vary with the digits tested. Distinguish this tendon response from a Hoffmann sign.','Palmar fingers')
  add('pectoral','Pectoralis','stretch','C5 C6 C7 C8 T1',pec,pec,
    'Tap a finger resting on the pectoralis major tendon near the anterior axillary fold.',
    'Pectoralis major','Arm adduction and internal rotation','Broad segmental supply; this range is not a single localising level.','Pectoralis major tendon')
  add('hamstring','Medial hamstring','stretch','L5',ham,ham,
    'Support the flexed knee and tap over the semitendinosus tendon at the posteromedial knee.',
    'Semitendinosus','Knee flexion or a palpable medial hamstring twitch','L5 is the principal examination level, not the full motor supply. The response can be subtle.','Semitendinosus tendon')
  for(const upper of [true,false]){
    const nerve=upper?'Upper thoracoabdominal nerves':'Lower thoracoabdominal and subcostal nerves'
    add(upper?'upper':'lower',(upper?'Upper':'Lower')+' abdominal','skin',upper?'T7 T8 T9':'T10 T11 T12',nerve,nerve,
      'Lightly stroke a quadrant '+(upper?'above':'below')+' the umbilicus from lateral to medial.',
      'Ipsilateral abdominal wall','Umbilicus moves '+(upper?'up':'down')+' toward the stimulated side',
      'Segmental boundaries overlap. Bilateral absence can occur without neurological disease.',(upper?'Upper':'Lower')+' abdominal skin')
  }
  add('cremaster','Cremasteric','skin','L1 L2','Ilioinguinal / femoral branch of genitofemoral nerve',
    'Genital branch of genitofemoral nerve','Lightly stroke the upper inner thigh.',
    'Cremaster','Elevation of the ipsilateral testis','The two sensory routes are grouped because their contributions vary.','Upper medial thigh')
  add('plantar','Plantar','skin','S1 S2','Tibial nerve','Tibial nerve',
    'Use a blunt stimulus along the lateral sole from heel to forefoot, then curve medially.',
    'Toe flexors','Downward toe flexion','Adult flexor response. A mute response is not a Babinski sign. The extensor response has different motor recruitment.','Lateral sole')
  add('anal','Anal wink','skin','S2 S3 S4','Inferior rectal branch of pudendal nerve','Inferior rectal branch of pudendal nerve',
    'Light perianal skin stimulation.','External anal sphincter','Visible anal wink',
    'A sacral reflex, distinct from voluntary anal contraction.','Perianal skin')
  add('bulbo','Bulbocavernosus','skin','S2 S3 S4','Dorsal genital branch of pudendal nerve','Pudendal motor branches',
    'Gentle glans or clitoral compression in a clinical sacral examination.',
    'Bulbospongiosus and external anal sphincter','Palpable perineal or anal contraction',
    'This example uses genital sensory input, not the alternative catheter stimulus.','Genital skin')
  function sign(id,name,tap,movement,note,variants){
    cards.push({id,name,group:'sign',tap,movement,note,variants})
  }
  const hand='May support corticospinal hyperexcitability; an isolated finding is not diagnostic.'
  sign('hoffmann','Hoffmann sign','Flick the distal middle fingernail downward and release.','Involuntary thumb flexion or adduction, often with index flexion',hand)
  sign('tromner','Trömner sign','Tap upward on the palmar surface of the distal middle finger.','Reflex thumb and finger flexion',hand)
  sign('inverted','Inverted supinator sign','Tap the brachioradialis tendon near the radial wrist.','Reduced elbow response with finger flexion','Can suggest segmental C5–C6 dysfunction with brisk reflexes below, as in cervical myelopathy.')
  sign('babinski','Babinski sign','Stroke the lateral sole from the heel, then curve medially.','Slow great toe extension, with or without toe fanning',
    'Supports corticospinal dysfunction in an adult. Distinguish purposeful withdrawal; an extensor response can be physiological in infancy.',
    {Babinski:'Stroke the lateral sole from the heel, then curve medially.',Chaddock:'Stroke around the lateral malleolus toward the outer foot.',Oppenheim:'Apply downward pressure along the medial tibial border.',Gordon:'Compress the calf muscles.',Schaefer:'Compress the Achilles tendon.'})
  for(const [id,name,tap,site] of [
    ['digits','Finger','Rapidly extend the relaxed fingers and maintain the stretch.','fingers'],
    ['ankle','Ankle','Briskly dorsiflex the relaxed foot and maintain dorsiflexion.','ankle'],
    ['knee','Patellar','Displace the relaxed patella downward and maintain pressure.','patella']]){
    sign(id,name+' clonus',tap,'Rhythmic repeated oscillations of the '+site,
      'Sustained clonus suggests upper motor neuron hyperexcitability. A single twitch is not clonus.')
  }
  return cards
}
if(typeof module!=='undefined')module.exports=clinicalDeck

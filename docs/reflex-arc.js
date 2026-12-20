const ReflexArc=(()=>{
  const cards=[
    {id:'biceps',name:'Biceps',muscle:'Biceps brachii',nerve:'Musculocutaneous',key:['C5','C6'],levels:['C5','C6'],
      tap:'Support the partly flexed elbow, palm up. Tap your thumb over the biceps tendon in the elbow crease.',
      movement:'Elbow flexion',arrow:'M46 82 Q21 74 25 42',opposite:'triceps'},
    {id:'brachioradialis',name:'Brachioradialis',muscle:'Brachioradialis',nerve:'Radial',key:['C6'],levels:['C5','C6'],
      tap:'Support the relaxed forearm with the thumb up. Tap the radial side a few centimetres above the wrist.',
      movement:'Elbow flexion, sometimes with supination',arrow:'M108 37 Q104 16 78 13',opposite:'triceps'},
    {id:'triceps',name:'Triceps',muscle:'Triceps brachii',nerve:'Radial',key:['C7'],levels:['C7','C8'],
      tap:'Support the upper arm and let the forearm hang. Tap the tendon just above the tip of the elbow.',
      movement:'Elbow extension',arrow:'M91 82 Q127 76 136 43',opposite:'elbow flexors'},
    {id:'deltoid',name:'Deltoid',muscle:'Deltoid',nerve:'Axillary',levels:['C5','C6'],
      tap:'Relax the shoulder. Tap a finger placed over the deltoid insertion on the outside of the upper arm.',
      movement:'Slight shoulder abduction',arrow:'M72 90 Q93 89 106 74',opposite:'shoulder adductors'}
  ]
  const lowerCards=[
    {id:'patellar',name:'Patellar',muscle:'Quadriceps femoris',nerve:'Femoral',key:['L4'],levels:['L2','L3','L4'],
      tap:'Let the lower leg hang freely. Tap the patellar ligament between the kneecap and tibial tuberosity.',
      movement:'Knee extension',arrow:'M97 80 Q120 68 124 46',opposite:'hamstrings'},
    {id:'achilles',name:'Achilles',muscle:'Triceps surae',nerve:'Tibial',key:['S1'],levels:['S1','S2'],
      tap:'Support the forefoot in slight dorsiflexion. Tap the Achilles tendon just above the heel.',
      movement:'Ankle plantarflexion',arrow:'M120 59 Q131 45 111 34',opposite:'ankle dorsiflexors'},
    {id:'adductor',name:'Hip adductor',muscle:'Hip adductors',nerve:'Obturator',levels:['L2','L3','L4'],
      tap:'With the thighs relaxed and slightly apart, tap a finger over the adductor tendon just above the medial knee.',
      movement:'Hip adduction',arrow:'M30 30 Q49 39 68 36',opposite:'hip abductors'}
  ]
  function deck(detail,lower=false){
    return (lower?lowerCards:cards).filter(c=>detail||c.key).map(c=>({...c,roots:detail?c.levels:c.key}))
  }
  const tapSites={
    biceps:'Biceps tendon at the elbow',
    brachioradialis:'Brachioradialis tendon above the wrist',
    triceps:'Triceps tendon above the olecranon',
    deltoid:'Deltoid insertion on the humerus',
    patellar:'Patellar ligament below the kneecap',
    achilles:'Achilles tendon above the heel',
    adductor:'Adductor tendon above the medial knee'
  }
  function pathway(c,detail){
    const muscle=c.id==='achilles'?'Triceps surae (gastrocnemius and soleus)':c.muscle
    const steps=['Tap · '+tapSites[c.id],'Spindle stretch · '+muscle,'Ia afferent · '+c.nerve+' nerve',
      ...(detail?['Dorsal root ganglion · sensory cell body']:[]),'Dorsal root entry',
      'Spinal synapse · '+c.roots.join('–'),'Alpha motor neuron','Ventral root exit',
      'Motor axon · '+c.nerve+' nerve',c.muscle+' contraction',c.movement]
    return steps
  }
  function grade(expected,picks,ordered){
    if(ordered){
      const index=expected.findIndex((s,i)=>s!==picks[i])
      if(index<0&&picks.length>expected.length)return "The pathway ends at the movement. Undo extra steps."
      if(index>=0)return 'Step '+(index+1)+' should be '+expected[index]+'.'
    }
    const missing=expected.filter(s=>!picks.includes(s))
    const extra=picks.filter(s=>!expected.includes(s))
    return [missing.length?'Missing: '+missing.join(', '):'',extra.length?'Not required: '+extra.join(', '):''].filter(Boolean).join('. ')
  }
  function nextPending(rounds,current){
    for(let offset=1;offset<rounds.length;offset++){
      const i=(current+offset)%rounds.length
      if(!rounds[i].done)return i
    }
    return -1
  }
  return {deck,pathway,grade,nextPending}
})()
if(typeof module!=='undefined')module.exports=ReflexArc


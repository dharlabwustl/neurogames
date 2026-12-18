const Myotomes=(()=>{
  const motor=typeof module==='undefined'?Motor:require('./motor-model.js')
  const {muscleRoot,actionMuscle}=motor.relations
  // Selected dominant patterns in the two clinical/EMG studies linked on the page.
  const predominant={
    'muscle-deltoid':'c5','muscle-infraspinatus':'c5','muscle-biceps-brachii':'c5',
    'muscle-brachioradialis':'c5','muscle-extensor-carpi-radialis-brevis':'c6',
    'muscle-pronator-teres':'c6','muscle-triceps-brachii':'c7','muscle-flexor-carpi-radialis':'c7',
    'muscle-flexor-carpi-ulnaris':'c8','muscle-extensor-digitorum':'c8',
    'muscle-flexor-digitorum-superficialis':'t1','muscle-abductor-pollicis-brevis':'t1',
    'muscle-flexor-pollicis-longus':'t1'
  }
  const cases={
    neckArm:['Neck pain into the middle finger; weak elbow extension and wrist flexion, reduced triceps reflex.','c7',
      'Triceps and flexor carpi radialis have different nerves but share C7. An isolated radial lesion does not explain weak wrist flexion.'],
    wristDrop:['Wrist and finger drop after upper-arm compression. Elbow extension and wrist flexion are spared; dorsal first web space is numb.','radial',
      'Extensor weakness with dorsal first web sensory loss and preserved triceps fits a radial lesion in the arm.'],
    medialHand:['After sustained elbow pressure, weak finger spreading and little-finger tip flexion. Little finger numb; thumb tip flexion preserved.','ulnar',
      'The interossei and little-finger deep flexor share ulnar supply. Preserved median-innervated thumb flexion supports a focal lesion.'],
    lowerNeck:['Neck pain radiates to the little finger. Weak little-finger tip flexion and index extension, with paraspinal denervation at the corresponding level.','c8',
      'Weakness crosses ulnar and radial territories. The distribution and paraspinal findings support a C8 root pattern over an isolated ulnar lesion.'],
    thenar:['Nocturnal thumb and index tingling, weak palmar thumb abduction, normal thenar skin sensation and preserved thumb tip flexion.','median',
      'A median lesion at the wrist can spare the palmar cutaneous branch and the forearm flexors.'],
    shoulderInjury:['After shoulder dislocation, weak deltoid and reduced sensation over its lower lateral surface. Biceps and infraspinatus are spared.','axillary',
      'Deltoid and this sensory patch share axillary supply. Sparing of other C5 muscles favors a focal lesion.']
  }
  const levels={
    Beginner:'Muscle → Predominant root',
    Elementary:'Muscle → Contributing roots',
    Intermediate:'Movement → Muscle → Contributing roots',
    Advanced:'Root → Muscles across nerves',
    Expert:'Weakness pattern → Likely lesion'
  }
  function board(level){
    const roots=['c5','c6','c7','c8','t1']
    const ids=Object.keys(predominant)
    const column=(title,ids)=>({title,ids})
    const single=(source,targets)=>new Map(source.map(id=>[id,[targets(id)]]))
    if(level==='Beginner')return {
      columns:[column('Muscle',ids),column('Predominant root',roots)],
      expected:single(ids,id=>predominant[id])
    }
    if(level==='Advanced')return {
      columns:[column('Contributing root',roots),column('Muscle · parent nerve',ids)],
      expected:new Map(roots.map(r=>[r,ids.filter(id=>muscleRoot[id].includes(r))]))
    }
    if(level==='Expert')return {
      columns:[column('Clinical pattern',Object.keys(cases)),column('Best fit',['c7','c8','radial','ulnar','median','axillary'])],
      expected:single(Object.keys(cases),id=>cases[id][1])
    }
    const columns=[column('Muscle',Object.keys(muscleRoot)),column('Contributing roots',['c4',...roots])]
    const expected=new Map(Object.entries(muscleRoot))
    if(level==='Intermediate'){
      columns.unshift(column('Movement',Object.keys(actionMuscle)))
      for(const [id,targets] of Object.entries(actionMuscle))expected.set(id,targets)
    }
    return {columns,expected}
  }
  return {levels,board,cases,predominant}
})()
if(typeof module!=='undefined')module.exports=Myotomes

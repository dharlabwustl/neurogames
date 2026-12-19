const Reflexes=(()=>{
  const sites={
    front:['Front of elbow','Tendon in the front elbow crease','bicepsReflex','Biceps reflex','musculocutaneous'],
    backElbow:['Back of elbow','Tendon just above the tip of the elbow (olecranon)','tricepsReflex','Triceps reflex','radial'],
    distal:['Distal forearm','Thumb side of the forearm, just above the radial styloid','brachioradialisReflex','Brachioradialis reflex','radial']
  }
  const labels={}
  for(const [id,[,site,reflex,name]] of Object.entries(sites)){
    labels[id]=site
    labels[reflex]=name
  }
  function board(focus){
    const ids=focus?[focus]:Object.keys(sites)
    const reflexes=Object.values(sites).map(row=>row[2])
    const expected=new Map(reflexes.map(id=>[id,[]]))
    for(const id of ids){
      const [,,reflex,,nerve]=sites[id]
      expected.set(id,[reflex])
      expected.set(reflex,[nerve])
    }
    return {expected,columns:[
      {title:'Tap site',ids},
      {title:'Tendon reflex',ids:reflexes},
      {title:'Peripheral nerve',ids:['radial','musculocutaneous','median','ulnar']}
    ]}
  }
  function rootBoard(){
    const expected=new Map([['bicepsReflex',['c5','c6']],['brachioradialisReflex',['c6']],['tricepsReflex',['c7']]])
    return {expected,columns:[{title:'Reflex',ids:[...expected.keys()]},
      {title:'Key spinal levels',ids:['c5','c6','c7','c8','t1']}]}
  }
  function detailedBoard(){
    const result=board()
    const muscles={bicepsReflex:'muscle-biceps-brachii',tricepsReflex:'muscle-triceps-brachii',
      brachioradialisReflex:'muscle-brachioradialis'}
    for(const [reflex,muscle] of Object.entries(muscles)){
      result.expected.set(muscle,result.expected.get(reflex))
      result.expected.set(reflex,[muscle])
    }
    result.columns.splice(2,0,{title:'Muscle',ids:Object.values(muscles)})
    return result
  }
  return {detailedBoard,rootBoard,sites,labels,board}
})()
if(typeof module!=='undefined')module.exports=Reflexes

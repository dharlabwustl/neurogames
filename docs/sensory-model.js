// IDs double as permanent illustration keys, independent of wording and order.
const Sensory = (() => {
  const regions={
    arm:'Shoulder & arm', forearm:'Forearm', hand:'Palm & back of hand',
    digits:'Palmar digits', dorsal:'Dorsal digits', tips:'Pads & nail beds',
    all:'All territories'
  }
  const branches={
    upperLateral:['Superior lateral brachial cutaneous nerve','axillary'],
    lowerLateral:['Inferior lateral brachial cutaneous nerve','radial'],
    posteriorArm:['Posterior brachial cutaneous nerve','radial'],
    medial_arm:['Medial brachial cutaneous nerve','medial_cord'],
    lateralForearm:['Lateral antebrachial cutaneous nerve','musculocutaneous'],
    medial_forearm:['Medial antebrachial cutaneous nerve','medial_cord'],
    posteriorForearm:['Posterior antebrachial cutaneous nerve','radial'],
    radialSkin:['Superficial branch of radial nerve','radial'],
    ulnarSkin:['Dorsal cutaneous branch of ulnar nerve','ulnar'],
    medianPalm:['Palmar cutaneous branch of median nerve','median'],
    ulnarPalm:['Palmar cutaneous branch of ulnar nerve','ulnar'],
    medianDigital:['Median palmar digital nerves','median'],
    ulnarDigital:['Ulnar palmar digital nerves','ulnar']
  }
  const sites=[]
  function add(region,id,name,branch,view){
    sites.push({region,id,name,branch,view,image:'sensory-images/'+view+'.webp'})
  }
  add('arm','deltoidPatch','Lateral shoulder · lower deltoid patch','upperLateral','lateral')
  add('arm','outerArm','Distal lateral arm · above elbow','lowerLateral','lateral')
  add('arm','backArm','Posterior arm · over triceps','posteriorArm','posterior')
  add('arm','innerArm','Distal medial arm · above elbow','medial_arm','anterior')
  add('forearm','outerForearm','Lateral forearm · thumb-side border','lateralForearm','lateral')
  add('forearm','frontOuter','Anterolateral forearm','lateralForearm','anterior')
  add('forearm','rearOuter','Posterolateral forearm','lateralForearm','posterior')
  add('forearm','innerForearm','Anteromedial forearm','medial_forearm','anterior')
  add('forearm','rearInner','Posteromedial forearm','medial_forearm','posterior')
  add('forearm','backForearm','Posterior forearm · central strip','posteriorForearm','posterior')
  add('hand','thenar','Thenar eminence · base of thumb','medianPalm','palmar')
  add('hand','hypothenar','Hypothenar eminence · heel of hand','ulnarPalm','palmar')
  add('hand','radialPalm','Proximal palm · thumb side of midline','medianPalm','palmar')
  add('hand','firstWeb','First dorsal web space · thumb to index','radialSkin','dorsal')
  add('hand','radialHand','Back of hand · over second metacarpal','radialSkin','dorsal')
  add('hand','handBorder','Back of hand · over fifth metacarpal','ulnarSkin','dorsal')
  for(const [key,name,ulnar] of [
    ['thumb','Thumb'],['index','Index finger'],['middle','Middle finger'],
    ['ringOuter','Ring finger · radial half (toward middle)'],
    ['ringInner','Ring finger · ulnar half (toward little)',true],
    ['little','Little finger',true]
  ]){
    const digital=ulnar?'ulnarDigital':'medianDigital'
    add('digits',key.startsWith('ring')?key:key+'Base',name+' · palmar proximal phalanx',digital,'palmar')
    add('dorsal',key+'Back',name+' · dorsal proximal phalanx',ulnar?'ulnarSkin':'radialSkin','dorsal')
    add('tips',key+'Pad',name+' · fingertip pad',digital,'palmar')
    add('tips',key+'Nail',name+' · nail bed',digital,'dorsal')
  }
  const labels=Object.fromEntries(sites.map(s=>[s.id,s.name]))
  for(const [id,[name]] of Object.entries(branches))labels[id]=name

  function board(region='all'){
    const selected=sites.filter(s=>region==='all'||s.region===region)
    const expected=new Map(selected.map(s=>[s.id,[s.branch]]))
    const used=[...new Set(selected.map(s=>s.branch))]
    for(const id of used)expected.set(id,[branches[id][1]])
    const columns=[
      {title:'Skin territory',ids:selected.map(s=>s.id)},
      {title:'Cutaneous nerve or branch',ids:used},
      {title:'Parent nerve or cord',ids:['median','ulnar','radial','axillary','musculocutaneous',
        'medial_cord','long_thoracic','thoracodorsal','dorsal_scapular']}
    ]
    return {columns,expected}
  }
  function clinical(dermatomes){
    const points=dermatomes?['thumbBack','middleBack','littleBack']:
      ['deltoidPatch','outerForearm','firstWeb','indexPad','littlePad']
    const levels=['c6','c7','c8']
    const expected=new Map(points.map((id,i)=>{
      const branch=sites.find(site=>site.id===id).branch
      return [id,[dermatomes?levels[i]:branches[branch][1]]]
    }))
    return {expected,columns:[{title:'Examination site',ids:points},
      {title:dermatomes?'Dermatome':'Peripheral nerve',ids:dermatomes?
        ['c5',...levels,'t1']:[...expected.values()].flat()}]}
  }
  return {clinical,labels,regions,sites,board}
})()
if(typeof module!=='undefined')module.exports=Sensory

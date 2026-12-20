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
  const plexus=typeof module==='undefined'?Plexus:require('./plexus-model.js')
  const landmarks=[
    {id:'lateralElbow',name:'Lateral elbow crease · just above the elbow'},
    {id:'medialElbow',name:'Medial elbow crease · just above the medial epicondyle'}
  ].map(point=>({...point,view:'anterior',image:'sensory-images/anterior.webp'}))
  // Keep the original 40-site board and saved links separate from the goal decks.
  const goalRegions={...regions,boundary:'Shoulder & axilla',digital:'Proper digital nerves'}
  Object.assign(branches,{
    shoulderBranch:['Lateral supraclavicular branches','supraclavicular'],
    clavicleBranch:['Intermediate supraclavicular branches','supraclavicular'],
    intercostobrachial:['Intercostobrachial nerve','secondIntercostal']
  })
  const externalLevels={supraclavicular:['c3','c4'],secondIntercostal:['t2']}
  labels.supraclavicular='Supraclavicular nerves'
  labels.secondIntercostal='Second intercostal nerve'
  const boundary=[
    ['acJoint','Shoulder tip · acromioclavicular joint','shoulderBranch'],
    ['clavicle','Skin over the middle of the clavicle','clavicleBranch'],
    ['upperChest','Upper chest just below the middle of the clavicle','clavicleBranch'],
    ['axilla','Apex of the axilla','intercostobrachial'],
    ['proximalArm','Proximal medial arm · next to the axilla','intercostobrachial'],
    ['neckFossa','Supraclavicular fossa · above the midclavicle']
  ].map(([id,name,branch])=>({id,name,branch,region:'boundary',view:'anterior',image:'sensory-images/shoulder.svg'}))
  const digital=[]
  for(const finger of ['Index','Middle','Ring','Little']){
    for(const side of ['Radial','Ulnar']){
      const id=finger+side
      const branch='proper'+id
      const ulnar=finger==='Little'||(finger==='Ring'&&side==='Ulnar')
      branches[branch]=[side+' proper palmar digital nerve of '+finger.toLowerCase()+' finger',ulnar?'ulnar':'median']
      digital.push({id,name:finger+' finger · '+side.toLowerCase()+' edge of palmar middle phalanx',
        branch,region:'digital',view:'palmar',image:'sensory-images/palmar.webp'})
    }
  }
  const peripheral=[...sites,...boundary.filter(point=>point.branch),...digital]
  const illustrated=[...sites,...landmarks,...boundary,...digital]
  for(const point of illustrated)labels[point.id]=point.name
  for(const [id,[name]] of Object.entries(branches))labels[id]=name
  const clinicalIds=['deltoidPatch','outerForearm','firstWeb','indexPad','littlePad',
    'innerArm','backArm','innerForearm','backForearm','thenar','hypothenar','handBorder',
    'ringOuter','ringInner','indexBack','indexNail','acJoint','axilla']
  // ASIA key points are independent of the peripheral supply of nearby skin.
  const keyLevels={acJoint:'c4',lateralElbow:'c5',thumbBack:'c6',middleBack:'c7',littleBack:'c8',medialElbow:'t1',axilla:'t2'}
  const regionalLevels={neckFossa:'c3',upperChest:'c4',outerArm:'c5',outerForearm:'c6',
    thumbPad:'c6',backForearm:'c7',middlePad:'c7',littlePad:'c8',innerForearm:'t1',proximalArm:'t2'}
  const drills={
    sensoryPath:'Skin → Roots · Sequential',
    skinNerve:'Skin → Nerve · Direct',
    skinRoot:'Skin → Roots · Direct'
  }
  function curriculum(kind,essential,region='all'){
    if(kind==='skinRoot'){
      const levels=essential?keyLevels:{...keyLevels,...regionalLevels}
      const expected=new Map(Object.entries(levels).map(([id,level])=>[id,[level]]))
      return {expected,columns:[{title:'Examination landmark',ids:[...expected.keys()]},
        {title:'Dermatome',ids:[...new Set(Object.values(levels))]}]}
    }
    const selected=essential?clinicalIds.map(id=>peripheral.find(site=>site.id===id)):
      peripheral.filter(site=>region==='all'||site.region===region)
    const ids=selected.map(site=>site.id)
    const expected=new Map()
    const columns=[{title:'Skin territory',ids}]
    function connect(title,target){
      for(const id of columns.at(-1).ids)expected.set(id,target(id))
      columns.push({title,ids:[...new Set(columns.at(-1).ids.flatMap(id=>expected.get(id)))]})
    }
    const branchOf=Object.fromEntries(selected.map(site=>[site.id,site.branch]))
    if(kind==='skinNerve'){
      connect('Peripheral nerve',id=>{
        const branch=branchOf[id]
        const parent=branches[branch][1]
        return [parent==='medial_cord'||branch==='intercostobrachial'?branch:parent]
      })
    }else{
      connect('Cutaneous branch',id=>[branchOf[id]])
      connect('Parent nerve or cord',id=>[branches[id][1]])
      connect('Bundle roots',id=>externalLevels[id]||plexus.byId[id].levels)
    }
    return {expected,columns}
  }
  return {clinical,labels,goalRegions,regions,sites,board,illustrated,drills,curriculum}
})()
if(typeof module!=='undefined')module.exports=Sensory

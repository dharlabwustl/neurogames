const Motor = (() => {
  const plexus = typeof module === 'undefined' ? Plexus : require('./plexus-model.js')
  const trace = typeof module === 'undefined' && typeof route === 'function' ? route : typeof module !== 'undefined' ? require('./trace-model.js').route : null
  const actions = {
    protract:'Scapular protraction', retract:'Scapular retraction', rotate:'Upward scapular rotation',
    depress:'Clavicle depression', shoulder:'Shoulder abduction', adduct:'Shoulder adduction',
    internal:'Shoulder internal rotation', external:'Shoulder external rotation',
    forward:'Shoulder flexion', back:'Shoulder extension', elbow:'Elbow flexion',
    straighten:'Elbow extension', prone:'Forearm pronation', supine:'Forearm supination',
    wrist:'Wrist extension', flex:'Wrist flexion', radialShift:'Wrist radial deviation',
    ulnarShift:'Wrist ulnar deviation', pip:'Finger middle joint (PIP) flexion',
    dip:'Finger end joint (DIP) flexion', knuckle:'Finger knuckle (MCP) extension',
    thumbTip:'Thumb end joint flexion', thumbOpen:'Thumb end joint extension',
    opposition:'Thumb opposition', pinch:'Thumb adduction', lift:'Thumb palmar abduction',
    spread:'Finger abduction', close:'Finger adduction', curl:'Finger MCP flexion with IP extension',
    little:'Little finger opposition', littleFlex:'Little finger MCP flexion',
    palm:'Wrinkling skin of the hypothenar eminence'
  }
  // Selected actions, not an exhaustive biomechanics model. Branches grouped by parent.
  const rows = [
    ['Rhomboid major','dorsal_scapular','retract','backGroup'],
    ['Rhomboid minor','dorsal_scapular','retract','backGroup'],
    ['Serratus anterior','long_thoracic','protract rotate','pectoral'],
    ['Subclavius','subclavius','depress','pectoral'],
    ['Pectoralis minor','medial_pectoral','protract','pectoral'],
    ['Pectoralis major','lateral_pectoral medial_pectoral','adduct internal forward','pectoral'],
    ['Latissimus dorsi','thoracodorsal','back adduct internal','backGroup'],
    ['Supraspinatus','suprascapular','shoulder','cuff'],
    ['Infraspinatus','suprascapular','external','cuff'],
    ['Subscapularis','upper_subscapular lower_subscapular','internal adduct','cuff'],
    ['Teres major','lower_subscapular','adduct internal back','otherShoulder'],
    ['Teres minor','axillary','external','cuff'],
    ['Deltoid','axillary','shoulder forward back internal external','otherShoulder'],
    ['Coracobrachialis','musculocutaneous','forward adduct','armFront'],
    ['Biceps brachii','musculocutaneous','elbow supine forward','armFront'],
    ['Brachialis (primary supply)','musculocutaneous','elbow','armFront'],
    ['Triceps brachii','radial','straighten back adduct','armBack'],
    ['Anconeus','radial','straighten','backSurface'],
    ['Brachioradialis','radial','elbow','backSurface'],
    ['Supinator','radial','supine','backDeep'],
    ['Pronator teres','median','prone elbow','frontSurface'],
    ['Pronator quadratus','median','prone','frontDeep'],
    ['Flexor carpi radialis','median','flex radialShift','frontSurface'],
    ['Palmaris longus','median','flex','frontSurface'],
    ['Flexor carpi ulnaris','ulnar','flex ulnarShift','frontSurface'],
    ['Extensor carpi radialis longus','radial','wrist radialShift','backSurface'],
    ['Extensor carpi radialis brevis','radial','wrist radialShift','backSurface'],
    ['Extensor carpi ulnaris','radial','wrist ulnarShift','backSurface'],
    ['Flexor digitorum superficialis','median','pip','frontMiddle'],
    ['Flexor digitorum profundus (digits 2–3)','median','dip','frontDeep'],
    ['Flexor digitorum profundus (digits 4–5)','ulnar','dip','frontDeep'],
    ['Flexor pollicis longus','median','thumbTip','frontDeep'],
    ['Extensor digitorum','radial','knuckle','backSurface'],
    ['Extensor indicis','radial','knuckle','backDeep'],
    ['Extensor digiti minimi','radial','knuckle','backSurface'],
    ['Extensor pollicis longus','radial','thumbOpen','backDeep'],
    ['Extensor pollicis brevis','radial','thumbMcp','backDeep'],
    ['Abductor pollicis longus','radial','thumbRadial','backDeep'],
    ['Abductor pollicis brevis','median','lift','thenar'],
    ['Flexor pollicis brevis (superficial head)','median','thumbBend','thenar'],
    ['Flexor pollicis brevis (deep head)','ulnar','thumbBend','thenar'],
    ['Opponens pollicis','median','opposition','thenar'],
    ['Adductor pollicis','ulnar','pinch','otherPalm'],
    ['Lumbricals 1–2','median','curl','central'],
    ['Lumbricals 3–4','ulnar','curl','central'],
    ['Dorsal interossei','ulnar','spread curl','interossei'],
    ['Palmar interossei','ulnar','close curl','interossei'],
    ['Abductor digiti minimi','ulnar','spread','hypothenar'],
    ['Opponens digiti minimi','ulnar','little','hypothenar'],
    ['Flexor digiti minimi brevis','ulnar','littleFlex','hypothenar'],
    ['Palmaris brevis','ulnar','palm','otherPalm']
  ]
  Object.assign(actions, {thumbMcp:'Thumb MCP extension', thumbRadial:'Thumb radial abduction',
    thumbBend:'Thumb MCP flexion'})
  const muscles = rows.map(([name,n,a,area])=>{
    const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'-')
    return {
      area, name, id:'muscle-'+slug, nerves:n.split(' '), actions:a.split(' '),
      image:'muscles/'+slug.replace(/-$/,'')+'.webp'
    }
  })
  const nerves = [...new Set(muscles.flatMap(m=>m.nerves))]
  const labels = Object.fromEntries([...plexus.nodes,...muscles].map(x=>[x.id,x.name]))
  Object.assign(labels,actions)
  const paths = trace ? nerves.flatMap(n=>plexus.byId[n].levels.map(root=>trace(n,root))).filter(Boolean) : []
  function matches(field,id) {
    return muscles.filter(m=>m[field].includes(id)).map(m=>m.id)
  }
  const chains = Object.fromEntries(Object.keys(actions).map(action=>{
    const muscleIds=matches('actions',action)
    return [action,{muscles:muscleIds,nerves:[...new Set(muscleIds.flatMap(id=>muscles.find(m=>m.id===id).nerves))]}]
  }))
  const relation = (from, target) => Object.fromEntries(from.map(item=>[item.id, target(item)]))
  const actionMuscle = Object.fromEntries(Object.keys(actions).map(action=>[action,matches('actions',action)]))
  const muscleNerve = relation(muscles, m=>m.nerves)
  const actionNerve = Object.fromEntries(Object.keys(actions).map(action=>[
    action,[...new Set(actionMuscle[action].flatMap(id=>muscleNerve[id]))]
  ]))
  const nerveRoots = relation(plexus.nodes.filter(n=>n.from.length), n=>n.levels)
  // Teaching sets by muscle, independent of the parent nerve's bundle levels.
  // Keys are the stable muscle slugs, including split bellies (see README).
  const contributions={
    'c4 c5':'rhomboid-major rhomboid-minor',
    'c5 c6':'subclavius supraspinatus infraspinatus subscapularis teres-minor deltoid biceps-brachii brachialis-primary-supply brachioradialis extensor-carpi-radialis-longus',
    'c5 c6 c7':'serratus-anterior teres-major coracobrachialis',
    'c5 c6 c7 c8 t1':'pectoralis-major',
    'c6 c7':'supinator pronator-teres flexor-carpi-radialis extensor-carpi-radialis-brevis',
    'c6 c7 c8':'latissimus-dorsi triceps-brachii',
    'c7 c8':'anconeus extensor-carpi-ulnaris extensor-digitorum extensor-indicis extensor-digiti-minimi extensor-pollicis-longus extensor-pollicis-brevis abductor-pollicis-longus palmaris-longus',
    'c7 c8 t1':'flexor-digitorum-superficialis flexor-carpi-ulnaris',
    'c8 t1':[
      'pectoralis-minor pronator-quadratus flexor-pollicis-longus',
      'flexor-digitorum-profundus-digits-2-3 flexor-digitorum-profundus-digits-4-5',
      'abductor-pollicis-brevis flexor-pollicis-brevis-superficial-head flexor-pollicis-brevis-deep-head',
      'opponens-pollicis adductor-pollicis lumbricals-1-2 lumbricals-3-4 dorsal-interossei palmar-interossei',
      'abductor-digiti-minimi opponens-digiti-minimi flexor-digiti-minimi-brevis palmaris-brevis'
    ].join(' ')
  }
  const bySlug=Object.fromEntries(Object.entries(contributions).flatMap(([levels,slugs])=>
    slugs.split(' ').map(slug=>[slug,levels.split(' ')])))
  const muscleRoot=relation(muscles,m=>bySlug[m.id.slice(7).replace(/-$/,'')])
  const actionRoot=Object.fromEntries(Object.entries(actionMuscle).map(([id,ids])=>
    [id,[...new Set(ids.flatMap(m=>muscleRoot[m]))]]))
  const areas = {
    backGroup:'Posterior axioappendicular group',
    pectoral:'Pectoral region',
    cuff:'Shoulder · rotator cuff',
    otherShoulder:'Shoulder · other intrinsic muscles',
    armFront:'Anterior arm',
    armBack:'Posterior arm',
    frontSurface:'Anterior forearm · superficial',
    frontMiddle:'Anterior forearm · intermediate',
    frontDeep:'Anterior forearm · deep',
    backSurface:'Posterior forearm · superficial',
    backDeep:'Posterior forearm · deep',
    thenar:'Hand · thenar muscles',
    hypothenar:'Hand · hypothenar muscles',
    central:'Hand · lumbricals',
    interossei:'Hand · interossei',
    otherPalm:'Hand · other intrinsic muscles'
  }
  Object.assign(labels,areas)
  const areaMuscle = Object.fromEntries(Object.keys(areas).map(id=>[
    id,muscles.filter(m=>m.area===id).map(m=>m.id)
  ]))
  const areaNerve = Object.fromEntries(Object.entries(areaMuscle).map(([id,ids])=>[
    id,[...new Set(ids.flatMap(m=>muscleNerve[m]))]
  ]))
  const relations = {areaMuscle,areaNerve,actionMuscle,muscleNerve,actionNerve,actionRoot,muscleRoot}
  const base = ['Movement','Muscle','Nerve']
  const levels = {
    Beginner:base.slice(0,2),
    Elementary:base,
    Intermediate:[...base,'Root'],
    Advanced:[...base,'Cord','Division','Trunk','Root']
  }
  const groups = {
    Cord:['lateral_cord','posterior_cord','medial_cord'],
    Division:plexus.parts.filter(n=>/_ant$|_post$/.test(n.id)).map(n=>n.id),
    Trunk:['upper','middle','lower'],
    Root:plexus.roots
  }
  function unbox(action,level){
    const steps=[]
    const movements=Array.isArray(action)?action:[action]
    const collect=field=>[...new Set(movements.flatMap(id=>chains[id][field]))]
    const chain={muscles:collect('muscles'),nerves:collect('nerves')}
    function add(title,sources,targets,pool){
      steps.push({title,pool,expected:new Map(sources.map(id=>[id,targets(id)]))})
    }
    add('Movement → Muscle',movements,id=>actionMuscle[id],muscles.map(m=>m.id))
    if(level==='Beginner')return steps
    add('Muscle → Nerve',chain.muscles,id=>muscleNerve[id],nerves)
    if(level==='Intermediate')add('Nerve → Root',chain.nerves,id=>nerveRoots[id],plexus.roots)
    if(level!=='Advanced')return steps

    // Reverse only explicit nerve routes. Early branches bypass some layers.
    const routes=paths.filter(path=>chain.nerves.includes(path.at(-1)))
    for(const kind of ['Nerve','Cord','Division','Trunk']){
      const links=new Map()
      for(const path of routes){
        const i=path.findIndex(id=>(kind==='Nerve'?nerves:groups[kind]).includes(id))
        if(i<1)continue
        if(!links.has(path[i]))links.set(path[i],new Set())
        links.get(path[i]).add(path[i-1])
      }
      if(!links.size)continue
      const parents=[...links.values()].flatMap(set=>[...set])
      const types=Object.keys(groups).filter(k=>groups[k].some(id=>parents.includes(id)))
      add(kind+' → '+types.join(' / '),[...links.keys()],id=>[...links.get(id)],types.flatMap(k=>groups[k]))
    }
    return steps
  }
  const joints={
    girdle:['Shoulder girdle','protract','retract','rotate','depress'],
    shoulder:['Shoulder','shoulder','adduct','internal','external','forward','back'],
    elbow:['Elbow','elbow','straighten'],
    forearm:['Radioulnar','prone','supine'],
    wrist:['Wrist','wrist','flex','radialShift','ulnarShift'],
    mcp:['Finger MCP','knuckle','spread','close','curl','littleFlex'],
    pip:['Finger PIP','pip','curl'],
    dip:['Finger DIP','dip','curl'],
    thumbBase:['Thumb CMC','opposition','pinch','lift','thumbRadial'],
    thumbMcp:['Thumb MCP','thumbMcp','thumbBend'],
    thumbIp:['Thumb IP','thumbTip','thumbOpen'],
    hand:['Hypothenar region','little','littleFlex','palm']
  }
  // Selected bedside strength movements, not an isolated myotome map.
  const examGroups={
    proximal:['Shoulder & elbow','shoulder','elbow','straighten'],
    wrist:['Wrist','wrist','flex'],
    hand:['Fingers & thumb','knuckle','dip','spread','close','lift']
  }
  function board(level,joint,exam=false){
    const ids={Movement:Object.keys(actions),
      Muscle:muscles.map(m=>m.id),Nerve:nerves,...groups}
    if(exam)ids.Movement=(joint?[examGroups[joint]]:Object.values(examGroups)).flatMap(group=>group.slice(1))
    else if(joint)ids.Movement=joints[joint].slice(1)
    const expected=new Map(unbox(ids.Movement,level).flatMap(step=>[...step.expected]))
    const active=new Set([...expected.keys(),...[...expected.values()].flat()])
    const columns=levels[level].map(title=>({title,ids:ids[title].filter(id=>(!joint&&!exam)||active.has(id))}))
    return {columns,expected}
  }
  function rootBoard(kind,joint,exam=false){
    const movements=board('Beginner',joint,exam).columns[0].ids
    const ids=kind==='actionRoot'?movements:
      joint||exam?[...new Set(movements.flatMap(id=>actionMuscle[id]))]:muscles.map(m=>m.id)
    const expected=new Map(ids.map(id=>[id,relations[kind][id]]))
    const roots=[...new Set([...expected.values()].flat())]
    return {columns:[{title:kind==='actionRoot'?'Movement':'Muscle',ids},{title:'Root',ids:roots}],expected}
  }
  // Representative examination targets, not an exhaustive list of synergists.
  const focus={
    shoulder:['deltoid'],elbow:['biceps-brachii'],straighten:['triceps-brachii'],
    wrist:['extensor-carpi-radialis-brevis'],flex:['flexor-carpi-radialis','flexor-carpi-ulnaris'],
    knuckle:['extensor-digitorum'],spread:['dorsal-interossei']
  }
  const drills={
    actionMuscle:['Movement','Muscle'],muscleNerve:['Muscle','Nerve'],
    actionNerve:['Movement','Nerve'],actionRoot:['Movement','Root'],
    muscleRoot:['Muscle','Root'],nerveRoot:['Nerve','Root'],
    integrated:['Movement','Muscle','Nerve','Root']
  }
  function curriculum(kind,essential,joint){
    const groups=essential?examGroups:joints
    const Movement=joint?groups[joint].slice(1):essential?
      Object.values(groups).flatMap(row=>row.slice(1)):Object.keys(actions)
    const targets=id=>essential && focus[id]?focus[id].map(slug=>'muscle-'+slug):actionMuscle[id]
    const union=(ids,lookup)=>[...new Set(ids.flatMap(lookup))]
    const Muscle=union(Movement,targets)
    const Nerve=union(Muscle,id=>muscleNerve[id])
    const ids={Movement,Muscle,Nerve,Root:[]}
    const lookup={
      Movement:id=>kind==='actionRoot'?union(targets(id),m=>muscleRoot[m]):
        kind==='actionNerve'?union(targets(id),m=>muscleNerve[m]):targets(id),
      Muscle:id=>kind==='muscleRoot'?muscleRoot[id]:muscleNerve[id],
      Nerve:id=>nerveRoots[id]
    }
    const expected=new Map()
    const columns=drills[kind].map((title,i,path)=>{
      if(i<path.length-1)for(const id of ids[title])expected.set(id,lookup[title](id))
      else if(title==='Root')ids.Root=union(ids[path[i-1]],id=>expected.get(id))
      return {title,ids:ids[title]}
    })
    return {columns,expected}
  }
  function movementCards(essential){
    const muscles=curriculum('actionMuscle',essential).expected
    const nerves=curriculum('actionNerve',essential).expected
    const roots=curriculum('actionRoot',essential).expected
    return [...muscles.keys()].map(id=>({
      id,name:actions[id],
      muscles:muscles.get(id).map(m=>labels[m]),
      nerves:nerves.get(id).map(n=>labels[n]),
      roots:roots.get(id).map(root=>root.toUpperCase()).sort()
    }))
  }
  return {movementCards,drills,curriculum,rootBoard,areas,actions,muscles,nerves,labels,paths,matches,chains,relations,levels,joints,examGroups,unbox,board}
})()
if (typeof module !== 'undefined') module.exports = Motor

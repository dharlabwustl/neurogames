const {actions,muscles,nerves:motorNerves,labels,relations} = Motor
const rootIds = Plexus.roots
const rootDistractors = ['c1','c2','c3','c4','t2','t3','t4','t5']
const rootLabels = Object.fromEntries([...rootIds,...rootDistractors].map(id=>[id,Plexus.byId[id]?.name||({'c1':'Cervical 1 (C1)','c2':'Cervical 2 (C2)','c3':'Cervical 3 (C3)','c4':'Cervical 4 (C4)','t2':'Thoracic 2 (T2)','t3':'Thoracic 3 (T3)','t4':'Thoracic 4 (T4)','t5':'Thoracic 5 (T5)'}[id])]))
const pools = {area:Object.keys(Motor.areas),action:Object.keys(actions),muscle:muscles.map(m=>m.id),nerve:motorNerves,root:[...rootIds,...rootDistractors]}
const specs = {
  areaMuscle:{title:'Area → muscles',from:'area',to:'muscle',relation:relations.areaMuscle,fromLabel:'areas and layers',toLabel:'muscles'},
  areaNerve:{title:'Area → supplying nerves',from:'area',to:'nerve',relation:relations.areaNerve,fromLabel:'areas and layers',toLabel:'motor nerves'},
  actionMuscle:{title:'Movement → muscles',from:'action',to:'muscle',relation:relations.actionMuscle,fromLabel:'movement names',toLabel:'muscle names'},
  muscleNerve:{title:'Muscle → nerves',from:'muscle',to:'nerve',relation:relations.muscleNerve,fromLabel:'muscle names',toLabel:'nerve names'},
  actionNerve:{title:'Movement → nerves',from:'action',to:'nerve',relation:relations.actionNerve,fromLabel:'movement names',toLabel:'nerve names'},
  actionRoot:{title:'Movement → nerve roots',from:'action',to:'root',relation:relations.actionRoot,fromLabel:'movement names',toLabel:'nerve roots'},
  muscleRoot:{title:'Muscle → nerve roots',from:'muscle',to:'root',relation:relations.muscleRoot,fromLabel:'muscle names',toLabel:'nerve roots'}
}
const app=document.querySelector('#app'),query=new URLSearchParams(location.search)
const sensory=typeof Sensory!=='undefined'
const reflexes=typeof Reflexes!=='undefined'
const myotomes=typeof Myotomes!=='undefined'
const exam=!myotomes && !sensory && !reflexes && query.get('exam')==='1'
const essential=query.get('track')==='essentials'
const drill=query.get('drill')
const motorDrill=!myotomes&&!sensory&&!reflexes&&Object.hasOwn(Motor.drills,drill)
const sensoryDrill=sensory&&Object.hasOwn(Sensory.drills,drill)
const regionalSensory=sensoryDrill&&!essential&&drill!=='skinRoot'
const dermatomes=sensory&&drill==='dermatomes'
const detailedReflex=reflexes&&query.get('track')==='detail'&&drill!=='reflexRoots'
const focused=sensoryDrill||detailedReflex||motorDrill||(sensory&&(essential||dermatomes))||(reflexes&&drill==='reflexRoots')
const groups=reflexes?Reflexes.sites:exam||motorDrill&&essential?Motor.examGroups:Motor.joints
const sensoryRegions=sensory&&(regionalSensory?Sensory.goalRegions:Sensory.regions)
let region=sensory && Object.hasOwn(sensoryRegions,query.get('region'))?query.get('region'):'all'
const depth=query.get('level')
const directRoots=!myotomes && !sensory && !reflexes && ['actionRoot','muscleRoot'].includes(depth)
const level=motorDrill?drill:directRoots?depth:myotomes?(Object.hasOwn(Myotomes.levels,depth)?depth:'Beginner'):sensory||reflexes?'Beginner':depth==='Expert'?'Advanced':Object.hasOwn(Motor.levels,depth)?depth:exam?'Elementary':null
let joint=!myotomes && !sensory && level && Object.hasOwn(groups,query.get('joint'))?query.get('joint'):null
const drafts=new Map()
const modes={learn:'Learn',practice:'Practice',challenge:'Challenge'}
let mode=Object.hasOwn(modes,query.get('mode'))?query.get('mode'):'learn'
const guided=()=>level && mode!=='challenge'
const requested=query.get('assignment'),challenge=query.get('challenge')==='1',grand=query.get('grand')==='1'
const focusArea=!grand && requested==='muscleNerve' && pools.area.includes(query.get('area')) ? query.get('area') : null
function myotomeLabel(id){
  if(Myotomes.cases[id])return Myotomes.cases[id][0]
  if(level==='Expert' && rootLabels[id])return rootLabels[id]+' root'
  if(level==='Advanced' && relations.muscleNerve[id])
    return labels[id]+' · '+relations.muscleNerve[id].map(n=>labels[n]).join(' / ')
}
const label=id=>(myotomes && myotomeLabel(id))||(reflexes && (Reflexes.labels[id] || Plexus.byId[id]?.name))||(sensory && (Sensory.labels[id] || Plexus.byId[id]?.name))||labels[id]||rootLabels[id]||id
const shuffle=items=>{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
const scoreKey=name=>'neuro.motor.builder.'+(motorDrill?query.get('track')+'.'+(joint||'all')+'.':'')+(exam?'exam.'+(joint||'all')+'.':'')+name+(focusArea?'.'+focusArea:'')
function best(name){try{return localStorage.getItem(scoreKey(name))||'—'}catch{return'—'}}
function setBest(name,percent){try{localStorage.setItem(scoreKey(name),Math.max(parseInt(best(name))||0,percent)+'%')}catch{}}
function menu(){
  const tiles=Object.entries(specs).map(([id,s])=>`<a class="tile" href="motor.html?assignment=${id}"><small>${s.fromLabel.toUpperCase()} → ${s.toLabel.toUpperCase()} · BEST ${best(id)}</small><strong>${s.title}</strong><span>Draw every directed match from the left list to the mixed name bank.</span></a>`).join('')
  app.innerHTML=`<h1>Motor connections</h1><p>Build the relationships from memory. Start with no arrows, choose a left-hand name, then choose its matching name on the right. Distractors are intentionally mixed into the bank.</p><section class="grid">${tiles}<a class="tile" href="motor.html?grand=1"><small>01 · BEST ${best('grand')}</small><strong>Grand Challenge</strong><span>Complete all five relationship builders in sequence.</span></a></section><details><summary>Study guide · Search motor names</summary><input type="search" aria-label="Search motor reference" placeholder="Try deltoid, wrist or radial nerve"><div id="guide"></div></details>`
  app.querySelector('.grid').insertAdjacentHTML('afterend',`
    <h2>Practice by area</h2>
    <p>Match each muscle in one group to its supplying nerve or nerves.</p>
    <input id="area-search" type="search" aria-label="Search areas" placeholder="Try forearm, shoulder or hand">
    <div id="areas" class="grid">${pools.area.map(id=>
      `<a class="button" href="motor.html?assignment=muscleNerve&area=${id}">${label(id)}</a>`).join('')}</div>
    <p id="empty" hidden>No matching areas.</p>`)
  get('area-search').oninput=e=>{
    const terms=e.target.value.toLowerCase().trim().split(/\s+/)
    for(const link of get('areas').children){
      link.hidden=!terms.every(term=>link.textContent.toLowerCase().includes(term))
    }
    get('empty').hidden=!!get('areas').querySelector('a:not([hidden])')
  }
  const search=app.querySelector('details input'),guide=app.querySelector('#guide'),entries=[...pools.action,...pools.muscle,...pools.nerve,...pools.root]
  const render=()=>guide.innerHTML=entries.filter(id=>label(id).toLowerCase().includes(search.value.trim().toLowerCase())).map(id=>`<article><strong>${label(id)}</strong></article>`).join('')||'No matching entries.'
  search.oninput=render;render()
  const drills=document.createElement('details')
  drills.innerHTML='<summary>Individual drills, area practice and Grand Challenge</summary>'
  drills.append(...app.childNodes)
  app.innerHTML=`<small>PHASE 2 · UPPER LIMB</small><h1>Motor connections</h1>
    <a class="tile" href="myotomes.html"><strong>Myotomes &amp; Root Localisation →</strong><span>Learn muscle-specific roots and compare clinical patterns.</span></a>
    <a class="tile" href="motor.html?exam=1"><small>NEUROLOGICAL EXAM</small><strong>Upper-limb strength testing →</strong><span>Match 10 selected movements to their muscles and nerves. Practice together or by region.</span></a>
    <section class="grid">
      <a class="tile" href="motor.html?level=actionRoot"><strong>Movement → roots</strong><span>Match each movement to the combined roots of its listed muscles.</span></a>
      <a class="tile" href="motor.html?level=muscleRoot"><strong>Muscle → roots</strong><span>Match each muscle to its contributing spinal roots.</span></a>
    </section>
    <p>Choose a depth below. Learn one movement at a time, practice in small sets or take the full challenge.</p>
    <a class="tile" href="motor.html?mode=practice&level=Advanced&joint=shoulder"><strong>Practice by joint →</strong><span>Trace one joint or region at a time, from movements to roots.</span></a>
    <section class="depth">
      <div><b>Difficulty</b><b>Unboxing depth</b></div>
      ${Object.entries(Motor.levels).map(([name,path])=>
        `<a href="motor.html?level=${name}"><strong>${name}</strong><span>${path.join(' → ')}</span></a>`).join('')}
    </section>
    <p>Nerve → Root links refer to whole nerves. Direct muscle and movement drills use muscle-specific roots. Advanced follows each nerve back to its origin, skipping layers where appropriate.</p>`
  drills.querySelector('h1').remove()
  app.append(drills)
}
function assignmentDeck(id,isChallenge){
  const spec=specs[id]
  const count=spec.from==='area'?3:isChallenge?8:12
  const sources=focusArea ? shuffle(relations.areaMuscle[focusArea]) : shuffle(pools[spec.from]).slice(0,count)
  const expected=new Map(sources.map(source=>[source,spec.relation[source]]))
  const needed=[...new Set(sources.flatMap(source=>expected.get(source)))]
  const extras=spec.from==='area'||focusArea?4:isChallenge?5:8
  const distractors=shuffle(pools[spec.to].filter(id=>!needed.includes(id))).slice(0,extras)
  return {id,spec,sources,targets:shuffle([...needed,...distractors]),expected}
}
function grandDeck(){return Object.keys(specs).filter(id=>specs[id].from!=='area').map(id=>assignmentDeck(id,true))}
let rounds,roundIndex,edges,marked,studyMode,score
function myotomeNav(){
  const tips={
    Beginner:'Choose one predominant root per muscle using the study conventions below. Other roots may contribute.',
    Elementary:'Select every typical contributing root for the muscle, not for the whole peripheral nerve.',
    Intermediate:'Match movements to muscles, then each muscle to its own contributing roots.',
    Advanced:'Choose every listed muscle that receives a contribution from this root. Compare their different peripheral nerves.',
    Expert:'Choose the best fit among the options. These fictional cases illustrate localisation, not a diagnosis.'
  }
  if(query.has('track'))return '<p>'+tips[level]+'</p>'
  return '<nav id="depths" aria-label="Myotome difficulty">'+Object.keys(Myotomes.levels).map(d=>
    d===level?'<strong aria-current="page">'+d+'</strong>':'<a class="button" href="myotomes.html?level='+d+'&mode='+mode+'">'+d+'</a>'
  ).join('')+'</nav><p>'+tips[level]+'</p>'
}
function focusedDeck(){
  const board=sensoryDrill?Sensory.curriculum(drill,essential,region):
    detailedReflex?Reflexes.detailedBoard():reflexes?Reflexes.rootBoard():sensory?Sensory.clinical(dermatomes):
    Motor.curriculum(drill,essential,joint)
  const title=sensoryDrill?Sensory.drills[drill]:board.columns.map(c=>c.title).join(' → ')
  if(sensoryDrill)document.title=title+' · NeuroUnbox'
  const spec={title}
  if(guided()){
    const pool=sensoryDrill?Sensory.curriculum(drill,essential):motorDrill?Motor.curriculum(drill,essential):board
    if(motorDrill && pool.columns.at(-1).title==='Root'){
      pool.columns.at(-1).ids=[...new Set([...pool.columns.at(-1).ids,...rootIds,'c4','t2'])]
    }
    return Guided.build(board,pool,[board.columns[0].ids],mode,shuffle,{uniqueSources:motorDrill||sensoryDrill})
      .map(stage=>({...stage,id:level,spec}))
  }
  for(const column of board.columns)column.ids=shuffle(column.ids)
  return [{...board,id:level,spec}]
}
function levelDeck(){
  if(focused)return focusedDeck()
  if(directRoots){
    const board=Motor.rootBoard(level,joint,exam)
    const spec=specs[level]
    if(guided()){
      const pool=Motor.rootBoard(level)
      pool.columns[1].ids=[...new Set([...pool.columns[1].ids,...pools.root])]
      return Guided.build(board,pool,[board.columns[0].ids],mode,shuffle)
        .map(stage=>({...stage,id:level,spec}))
    }
    for(const column of board.columns)column.ids=shuffle(column.title==='Root'?
      [...new Set([...column.ids,...rootIds])]:column.ids)
    return [{...board,id:level,spec}]
  }
  if(myotomes){
    const board=Myotomes.board(level)
    const spec={title:Myotomes.levels[level]}
    if(!guided()){
      for(const c of board.columns)c.ids=shuffle(c.ids)
      return [{...board,id:level,spec}]
    }
    const ids=board.columns[0].ids
    const regions=level==='Advanced'?ids.map(id=>[id]):[ids]
    return Guided.build(board,board,regions,mode,shuffle).map(stage=>({...stage,id:level,spec}))
  }
  const {columns,expected}=reflexes?Reflexes.board(joint):sensory?Sensory.board(region):Motor.board(level,joint,exam)
  const title=exam?'Upper-limb strength exam':reflexes?'Beginner · Tendon reflexes':sensory?'Beginner · Sensory connections':level+' · '+(joint?groups[joint][0]:'Motor connections')
  if(guided()){
    const pool=reflexes?Reflexes.board():sensory?Sensory.board():Motor.board(level)
    let regions=[columns[0].ids]
    if(sensory && region==='all'){
      regions=Object.keys(Sensory.regions).filter(k=>k!=='all').map(k=>Sensory.board(k).columns[0].ids)
    }else if(!sensory && !reflexes && !joint){
      // Combine adjacent small joints for regional practice, but leave the
      // individual tabs available for more focused work.
      const clusters=exam?[['proximal'],['wrist'],['hand']]:[
        ['girdle'],['shoulder'],['elbow','forearm'],['wrist'],
        ['mcp','pip','dip','hand'],['thumbBase','thumbMcp','thumbIp']
      ]
      regions=clusters.map(keys=>[...new Set(keys.flatMap(k=>groups[k].slice(1)))])
    }
    return Guided.build({columns,expected},pool,regions,mode,shuffle)
      .map(stage=>({...stage,id:level,spec:{title}}))
  }
  for(const column of columns){
    const extras=!exam && !joint && column.title==='Root'?shuffle(rootDistractors).slice(0,4):[]
    column.ids=shuffle([...column.ids,...extras])
  }
  return [{id:level,spec:{title},columns,expected}]
}
function start(){
  rounds=level?levelDeck():grand?grandDeck():[assignmentDeck(requested||'actionMuscle',challenge)]
  roundIndex=score=0
  renderRound()
}
let selected, observer
const undoStack=[]
const get=id=>document.getElementById(id)
const visibleEdges=()=>studyMode ? expectedEdges(rounds[roundIndex]) : edges

function guideMatch(round,id,side){
  const left=round.columns[0].ids
  if(side==='from'){
    selected=id
    const count=Guided.remaining(round,edges,id)
    setMessage(count?label(id)+' · '+count+' left. Choose a match on the right.':'Already complete. Choose another name or use Undo.')
  }else if(!selected){
    setMessage('Select a name on the left first.')
  }else if(!round.expected.get(selected).includes(id)){
    const other=left.find(a=>round.expected.get(a).includes(id))
    setMessage('Not a match for '+label(selected)+'. '+label(id)+(other?' belongs with '+label(other)+'.':' is unused in this step.')+' Try again.')
  }else if(edges.some(([a,b])=>a===selected && b===id)){
    setMessage('Already matched. Choose another option.')
  }else{
    undoStack.push(edges.slice())
    edges.push([selected,id])
    const rationale=myotomes && Myotomes.cases[selected]?.[2]
    const pair=label(selected)+' → '+label(id)
    if(!Guided.remaining(round,edges,selected)){
      selected=mode==='learn'?left.find(a=>Guided.remaining(round,edges,a)):null
    }
    const complete=edges.length===expectedEdges(round).length
    setMessage(rationale?'✓ '+label(id)+'. '+rationale:'✓ '+pair+(complete?' · Step complete.':selected?' · Continue with '+label(selected)+'.':' · Choose another name.'))
  }
  paint()
}
function selectNode(id,side){
  const round=rounds[roundIndex]
  if(guided()&&!studyMode)return guideMatch(round,id,side)
  if(level && !studyMode){
    const origin=round.columns.findIndex(c=>c.ids.includes(selected))
    const target=round.columns.findIndex(c=>c.ids.includes(id))
    const forward=target===origin+1 || (!myotomes && level==='Advanced' && round.columns[origin]?.title==='Nerve' && ['Trunk','Root'].includes(round.columns[target]?.title))
    side=selected && forward?'to':target<round.columns.length-1?'from':'to'
    if(selected && side==='to' && !forward){
      setMessage(reflexes?'Connect the tap site to a reflex first.':sensory?'Choose a match in the next column.':'Connect to the next column. Only early nerve branches can skip layers.')
      return
    }
  }
  if(studyMode || side==='from'){
    selected=selected===id ? null : id
    if(level && !studyMode)setMessage(selected?'Choose a destination to the right.':'Selection cleared.')
    paint()
    return
  }
  if(!selected){
    get('help').textContent='Choose a left-hand name first.'
    return
  }
  const index=edges.findIndex(([a,b])=>a===selected && b===id)
  undoStack.push(edges.slice())
  if(index<0) edges.push([selected,id])
  else edges.splice(index,1)
  get('help').textContent=(index<0?'Added: ':'Removed: ')+label(selected)+' → '+label(id)
  selected=null
  marked=false
  paint()
}
function undo(){
  if(studyMode || !undoStack.length)return
  edges=undoStack.pop()
  selected=guided()&&mode==='learn'?rounds[roundIndex].columns[0].ids.find(a=>Guided.remaining(rounds[roundIndex],edges,a)):null
  marked=false
  setMessage('Last change undone. Arrows on board: '+edges.length)
  paint()
}
function setMessage(message){get('help').textContent=message}
function expectedEdges(round){return [...round.expected].flatMap(([source,targets])=>targets.map(target=>[source,target]))}
function correctEdges(round){const answer=new Set(expectedEdges(round).map(([a,b])=>a+'>'+b));return edges.filter(([a,b])=>answer.has(a+'>'+b))}
function explain(round){
  if(focused || exam || myotomes || directRoots){
    const wrong=edges.find(([a,b])=>!round.expected.get(a).includes(b))
    if(wrong){
      const [a,b]=wrong
      if(myotomes && level==='Expert')return Myotomes.cases[a][2]
      return label(a)+' does not match '+label(b)+' here. Expected: '+round.expected.get(a).map(label).join(', ')+'.'
    }
    const missing=expectedEdges(round).find(([a,b])=>!edges.some(([x,y])=>x===a&&y===b))
    return missing?'Check the connections from '+label(missing[0])+'.':''
  }
  if(sensory || reflexes){
    const wrong=edges.find(([a,b])=>!round.expected.get(a).includes(b))
    if(wrong){
      const [a,b]=wrong
      if(!round.expected.get(a).length)return label(a)+' is not tested at this tap site. Remove its arrow.'
      return label(a)+': '+'connect to '+label(round.expected.get(a)[0])+', not '+label(b)+'.'
    }
    const missing=[...round.expected.keys()].find(a=>round.expected.get(a).length && !edges.some(edge=>edge[0]===a))
    return missing?'Still unmatched: '+label(missing)+'.':''
  }
  const right=new Set(expectedEdges(round).map(([a,b])=>a+'>'+b)),missing=expectedEdges(round).filter(([a,b])=>!edges.some(edge=>edge[0]===a&&edge[1]===b)),extra=edges.filter(([a,b])=>!right.has(a+'>'+b)),bits=[];if(extra.length)bits.push('Red arrows are not part of this assignment.');if(missing.length)bits.push('At least one expected arrow is still missing.');return bits.join(' ')}
function check(){marked=true;const round=rounds[roundIndex],answer=expectedEdges(round),correct=correctEdges(round);setMessage((correct.length===answer.length&&edges.length===answer.length?'Complete! Every directed relationship is correct.':`${correct.length} correct · ${edges.length-correct.length} incorrect · ${answer.length-correct.length} connections still needed.`)+' '+explain(round));paint()}
function reveal(){
  studyMode=!studyMode
  selected=!studyMode&&guided()&&mode==='learn'?rounds[roundIndex].columns[0].ids.find(a=>Guided.remaining(rounds[roundIndex],edges,a)):null
  get('reveal').textContent=studyMode?'Resume build':'Show answer'
  setMessage(studyMode?'Study view: select a name to isolate its arrows.':'Your arrows are restored.')
  paint()
}
function next(){const round=rounds[roundIndex],answer=expectedEdges(round),complete=correctEdges(round).length===answer.length&&edges.length===answer.length;if(studyMode || !marked || !complete)return;if(!studyMode)score++;if(roundIndex+1>=rounds.length){finish();return}roundIndex++;edges=[];marked=false;studyMode=false;selected=null;renderRound()}
function finish(){
  observer.disconnect()
  if(query.has('track') && !joint && region==='all' && (focused||myotomes||reflexes||sensory)){
    const path=location.pathname.split('/').pop()
    const lesson=drill?'?drill='+drill:myotomes?'?level='+level:''
    try{localStorage.setItem('neuro.track.'+query.get('track')+'.'+path+lesson+'.'+mode,'complete')}catch{}
  }
  if(guided()){
    const count=rounds.at(-1).sets
    app.innerHTML=`<h1>${modes[mode]} complete</h1><p>${count} ${count===1?'set':'sets'} completed.</p>
      <button id="again">Repeat</button> <button id="advance">Try ${mode==='learn'?'Practice':'Challenge'} →</button>`
    get('again').onclick=start
    get('advance').onclick=()=>switchJoint(joint,mode==='learn'?'practice':'challenge')
    get('advance').focus()
    return
  }
  if(myotomes){
    app.innerHTML='<h1>'+level+' complete</h1>'+myotomeNav()+'<button id="again">Repeat</button>'
    get('again').onclick=start
    get('again').focus()
    return
  }
  if(focused){
    app.innerHTML='<h1>'+rounds[0].spec.title+' complete</h1><button id="again">Repeat</button>'
    get('again').onclick=start
    get('again').focus()
    return
  }
  if(reflexes){
    app.innerHTML='<h1>Reflex connections complete</h1><button id="again">Practice again</button> <a href="reflexes.html">All reflexes</a>'
    get('again').onclick=start
    get('again').focus()
    return
  }
  if(sensory){
    app.innerHTML='<h1>All '+rounds[0].columns[0].ids.length+' territories matched</h1><button id="again">Practice again</button> <a href="brachial-plexus.html">Brachial plexus</a>'
    get('again').onclick=start
    get('again').focus()
    return
  }
  const percent=Math.round(score/rounds.length*100);if(!challenge&&!grand)setBest(rounds[0].id,percent);if(grand)setBest('grand',percent);app.innerHTML=`<h1>Round complete</h1><article><h2>${score} / ${rounds.length} builders completed</h2><p>Best score: ${grand?best('grand'):best(rounds[0].id)}</p><div class="bar"><button class="primary" id="again">New round</button><a class="button" href="motor.html">All motor builders</a></div></article>`;app.querySelector('#again').onclick=start}

const muscleImages=new Map(muscles.map(m=>[m.id,m.image]))
function illustration(id){
  if(sensory)return sensoryIllustrations.preview(Sensory.illustrated.find(s=>s.id===id))
  if(muscleImages.has(id)){
    return {
      html:`<img src="${muscleImages.get(id)}" alt="${label(id)} highlighted in red">`,
      cue:'Red marks the target muscle or group. AI illustration for orientation only; anatomical review pending.'
    }
  }
  return movementImage(id,cues)
}

function attachPreview(button,id){
  const icon=document.createElement('span')
  icon.className='photo'
  icon.textContent='📷'
  icon.setAttribute('aria-hidden','true')
  button.append(icon)
  button.setAttribute('aria-describedby','image-hint')
  button.setAttribute('aria-keyshortcuts','Shift+F10')
  function preview(event){
    event.preventDefault()
    event.stopPropagation()
    if(get('preview').open)return
    const {html,cue}=illustration(id)
    get('preview-title').textContent=label(id)
    get('picture').innerHTML=html
    get('caption').textContent=cue
    get('preview').showModal()
  }
  icon.onclick=preview
  button.oncontextmenu=preview
  button.onkeydown=e=>{
    if(e.key==='ContextMenu'||(e.shiftKey && e.key==='F10'))preview(e)
  }
}

function jointTabs(){
  const tabs=[['',[reflexes?'All reflexes':level==='muscleRoot'||level==='muscleNerve'?'All muscles':level==='nerveRoot'?'All nerves':'All movements']],...Object.entries(groups)]
  return '<nav class="joints" aria-label="Practice by joint or region">'+tabs.map(([key,[name]])=>
    `<button data-joint="${key}" aria-pressed="${key===(joint||'')}">${name}</button>`).join('')+'</nav>'
}
function examNav(){
  return `<nav class="joints" aria-label="Exam difficulty">${[...Object.keys(Motor.levels),'actionRoot','muscleRoot'].map(name=>
    name===level?`<strong aria-current="page">${specs[name]?.title||name}</strong>`:
    `<a class="button" href="motor.html?exam=1&mode=${mode}&level=${name}${joint?'&joint='+joint:''}">${specs[name]?.title||name}</a>`).join('')}</nav>
    ${directRoots?'':'<p>Include assisting muscles in every mode. Nerve → root links describe whole nerves, not the primary myotome tested.</p>'}`
}
function updateAddress(){
  const url=new URL(location.href)
  url.searchParams.set('mode',mode)
  if(motorDrill)url.searchParams.set('drill',drill)
  if(sensory)url.searchParams.set('region',region)
  if(joint)url.searchParams.set('joint',joint)
  else url.searchParams.delete('joint')
  history.replaceState(null,'',url)
}
function draftKey(){return drill+':'+mode+':'+(sensory?region:joint)}
function switchJoint(key,newMode=mode,newRegion=region){
  if(key===joint && newMode===mode && region===newRegion)return
  drafts.set(draftKey(),{rounds,roundIndex,score,edges,history:undoStack.slice(),selected:studyMode?null:selected})
  joint=key
  mode=newMode
  region=newRegion
  updateAddress()
  const saved=drafts.get(draftKey())
  rounds=saved?.rounds || levelDeck()
  roundIndex=saved?.roundIndex||0
  score=saved?.score||0
  renderRound()
  if(saved){
    edges=saved.edges
    selected=saved.selected
    undoStack.push(...saved.history)
    setMessage('Your connections are restored.')
    paint()
  }
  app.querySelector('[data-mode][aria-pressed=true]').focus({preventScroll:true})
}
function focusNote(){
  if(detailedReflex)return 'Connect each tap site to the reflex, muscle and peripheral nerve. These are associations, not the direction of impulse travel.'
  if(reflexes)return 'Use the key levels in the Merck examination convention, not every contributing fiber.'
  if(sensoryDrill){
    if(drill==='skinRoot')return essential?'Match ASIA key points from C4 to T2. Adjacent dermatomes overlap.':
      'Match C3–T2 using ASIA key points and typical regional patterns. Maps vary and overlap.'
    if(drill==='skinNerve')return 'Choose the peripheral nerve. For the axilla, choose the named cutaneous nerve, not its intercostal parent.'
    return 'Match adjacent columns. Roots describe the entire parent nerve or cord, not the dermatome of the skin site.'
  }
  if(sensory)return dermatomes?'Match dorsal proximal finger landmarks to ASIA sensory levels, not peripheral nerves.':'Match the illustrated site to its peripheral nerve, not a dermatome.'
  if(drill==='nerveRoot')return 'Match the roots of the whole nerve, not a single muscle.'
  const scope=essential?'Use representative exam muscles, not every assistant. ':'Use all listed contributors. '
  if(drill==='actionRoot')return scope+'Combine their contributing roots, not just the predominant myotome.'
  if(drill==='integrated'){
    if(!guided())return 'Connect adjacent columns independently. Roots describe the whole nerve.'
    const source=rounds[roundIndex].columns[0].title
    if(source==='Nerve')return 'Choose the roots of the whole nerve, not just those of one muscle.'
    if(source==='Muscle')return 'Match each muscle to its supplying nerve.'
  }
  if(drill==='muscleRoot')return 'Select every contributing root of the muscle, not the whole nerve.'
  if(drill==='muscleNerve')return 'Match each muscle to its supplying nerve.'
  return scope
}
function motorHeader(round){
  const path=Motor.drills[drill]
  const full=drill==='integrated'
  const heading=full?'Movement → Roots · Sequential':
    drill==='actionRoot'?'Movement → Roots · Direct':drill==='muscleRoot'?'Muscle → Roots · Direct':path.join(' → ')
  document.title=heading+' · NeuroUnbox'
  const step=round.columns.map(c=>c.title)
  const route=path.map(title=>step.includes(title)?'<b>'+title+'</b>':title).join(' → ')
  return `<div class="motor-title"><h1 tabindex="-1">${heading}</h1></div>
    ${full?'<div class="route-line">'+route+'</div>':''}`
}
function modeBar(){
  const hint=mode==='learn'?'Follow the selected name. Choose its matches on the right.':
    mode==='practice'?'Pick a left name, then its matches. Leave unrelated options unused.':'Build the whole board, then check your work.'
  return `<nav class="modes" aria-label="Learning mode">${Object.entries(modes).map(([id,name])=>
    `<button data-mode="${id}" aria-pressed="${mode===id}">${name}</button>`).join('')}</nav>
    ${motorDrill?'':'<p class="mode-hint">'+hint+'</p>'}`
}
function renderRound(){
  if(myotomes)document.body.classList.toggle('cases',level==='Expert')
  observer?.disconnect()
  const round=rounds[roundIndex]
  edges=[]
  undoStack.length=0
  marked=studyMode=false
  selected=guided()&&mode==='learn'?round.columns[0].ids[0]:null
  app.innerHTML=`
    ${motorDrill?motorHeader(round):`<h1 tabindex="-1">${grand?'Grand Challenge · ':''}${round.spec.title}</h1>`}
    ${myotomes?myotomeNav():''}
    ${level?modeBar():''}
    ${focused?'<p class="mode-hint">'+focusNote()+'</p>':''}
    ${exam?examNav():''}
    ${directRoots?'<p>Match all contributing roots '+(level==='actionRoot'?'across the listed muscles for each movement':'for each muscle')+', not just the predominant myotome. These are teaching associations, not diagnostic rules.</p>':''}
    ${motorDrill?'<details class="filter"><summary>'+(joint?groups[joint][0]:'Filter by region')+'</summary>'+jointTabs()+'</details>':
      level && !myotomes && !sensory && !focused?jointTabs():''}
    ${reflexes&&!focused&&!guided()?'<p>Choose a tap site, then its reflex. Select that reflex again and connect it to its nerve. A nerve can serve more than one reflex. Leave unused options blank. Repeat a pair to remove it.</p>':''}
    ${regionalSensory?'<details class="filter"><summary>'+sensoryRegions[region]+'</summary><nav aria-label="Sensory assignments">'+Object.entries(sensoryRegions).map(([id,name])=>
      '<button data-region="'+id+'" aria-pressed="'+(region===id)+'">'+name+'</button>').join('')+'</nav></details>':''}
    ${sensory&&!focused?`<nav aria-label="Sensory assignments">${Object.entries(sensoryRegions).map(([key,name])=>
        '<button data-region="'+key+'" aria-pressed="'+(key===region)+'">'+name+'</button>').join('')}</nav>
      ${guided()?'':'<p>Match each skin territory to its cutaneous nerve or branch. Then select that branch again and connect it to its parent nerve or cord. Shared branches need only one outgoing arrow. Leave unrelated choices unused. Repeat a pair to remove it.</p>'}`:level&&!focused&&!myotomes&&!reflexes&&!guided()?`<p>${round.columns.map(c=>c.title).join(' → ')}</p>
      <p>Start in any column except the last. Select a name, then its match in the next column. Repeat a pair to remove it.
      ${level==='Advanced'?'Early nerves can connect directly to a trunk or root.':''}
      ${round.columns.length>2?'Match each pair independently. A nerve’s roots do not necessarily supply every muscle it serves.':''}</p>`:''}
    ${focusArea?`<h2>${label(focusArea)}</h2>`:''}
    ${round.spec.from==='area'?`<p>Match each group to every ${round.id==='areaNerve'?'nerve supplying a listed muscle in that group, not nerves just passing through':'listed muscle in that group'}.</p>`:''}
    ${level?'':`<div class="bar"><small>${roundIndex+1} / ${rounds.length}</small><span>Builders complete · ${score}</span></div>
    <progress value="${roundIndex}" max="${rounds.length}"></progress>
    <p>Choose a left name, then a right name. Repeat a pair to remove its arrow. Leave unrelated names unused.</p>`}
    ${drill!=='nerveRoot' && !reflexes && level!=='Expert' && (level || [round.spec.from,round.spec.to].some(kind=>['muscle','action'].includes(kind)))?
      '<small id="image-hint">Image: right-click, tap 📷 or Shift+F10</small>':''}
    ${guided()?`<div class="stage" tabindex="-1"><strong>Set ${round.set}/${round.sets} · Step ${round.step}/${round.steps}</strong>
      ${motorDrill?'':round.columns.map(c=>c.title).join(' → ')}
      ${round.step>1?'<small>'+round.starts.map(label).join(' · ')+'</small>':''}</div>`:''}
    <div class="controls"><nav><button id="undo" disabled>↶ Undo</button>
    <button id="check">Check build</button><button id="reveal">Show answer</button>
    <button id="next" disabled>Next →</button></nav>
    ${level?'<input id="find-name" type="search" aria-label="Find a name" placeholder="Find a name · Enter to jump"><div id="position"></div>':''}
    <div id="help" role="status">Choose a name to start.</div></div>
    <div class="viewport"><main id="board"><svg aria-hidden="true"></svg></main></div>`
  for(const tab of app.querySelectorAll('[data-joint]'))tab.onclick=()=>switchJoint(tab.dataset.joint||null)
  for(const tab of app.querySelectorAll('[data-region]'))tab.onclick=()=>switchJoint(null,mode,tab.dataset.region)
  for(const tab of app.querySelectorAll('[data-mode]'))tab.onclick=()=>switchJoint(joint,tab.dataset.mode)
  if(guided()){
    get('check').hidden=true
    get('find-name').hidden=true
    get('board').classList.add('guided')
    setMessage(selected?'Choose a match for '+label(selected)+'.':'Choose a name on the left.')
    if(roundIndex===rounds.length-1)get('next').textContent='Finish →'
    else if(round.step===round.steps)get('next').textContent='Next set →'
  }
  get('check').onclick=check
  get('undo').onclick=undo
  get('reveal').onclick=reveal
  get('next').onclick=next
  if(level){
    const search=get('find-name')
    search.oninput=()=>{
      const term=search.value.trim().toLowerCase()
      const nodes=[...get('board').querySelectorAll('.node')]
      for(const node of nodes)node.classList.toggle('found',!!term && node.textContent.toLowerCase().includes(term))
      const count=get('board').querySelectorAll('.found').length
      setMessage(term?count+' matches · Enter to jump to the first':'Choose a name.')
    }
    search.onkeydown=e=>{
      if(e.key!=='Enter')return
      const match=get('board').querySelector('.found')
      if(match){
        match.focus()
        match.scrollIntoView({block:'center'})
      }
    }
  }
  if(roundIndex===rounds.length-1)get('next').textContent='Finish →'
  observer=new ResizeObserver(draw)
  observer.observe(get('board'))
  const columns=round.columns || [{ids:round.sources},{ids:round.targets}]
  if(level){
    get('board').classList.add('sequence')
    if(columns.length===2)get('board').classList.add('pair')
    else get('board').style.minWidth='min-content'
  }
  for(const [index,{title,ids}] of columns.entries()){
    const side=index===0?'from':'to'
    const column=document.createElement('div')
    if(level){
      column.className='column'
      column.innerHTML=`<strong>${title}</strong>`
    }else column.id=side
    get('board').append(column)
    for(const id of ids){
      const button=document.createElement('button')
      button.className='node'
      button.dataset.id=id
      button.textContent=label(id)
      if(!reflexes && (sensory ? Sensory.illustrated.some(site=>site.id===id) : Object.hasOwn(actions,id)||muscleImages.has(id)))attachPreview(button,id)
      if(guided() && index===0){
        const count=document.createElement('span')
        count.className='remaining'
        button.append(count)
      }
      button.onclick=()=>selectNode(id,side)
      button.onpointerenter=button.onfocus=()=>highlight(id)
      button.onpointerleave=button.onblur=()=>highlight(selected)
      column.append(button)
      observer.observe(button)
    }
  }
  const activeTab=app.querySelector('[data-joint][aria-pressed=true],[data-region][aria-pressed=true]')
  if(activeTab)activeTab.parentElement.scrollLeft=activeTab.offsetLeft-activeTab.parentElement.offsetLeft-10
  if(guided() && roundIndex>0){
    const stage=app.querySelector('.stage')
    stage.focus({preventScroll:true})
    stage.scrollIntoView({block:'start'})
  }else app.querySelector('h1').focus()
  paint()
}

function highlight(id){
  const peers=new Set()
  for(const path of get('board').querySelectorAll('path')){
    const pair=path.dataset.pair.split(':')
    const match=pair.includes(id)
    if(match) peers.add(pair.find(x=>x!==id))
    path.classList.toggle('lit',match)
    path.classList.toggle('dim',!!id && !match)
  }
  for(const node of get('board').querySelectorAll('.node')){
    node.classList.toggle('related',peers.has(node.dataset.id))
  }
}

function draw(){
  const svg=app.querySelector('#board svg')
  if(!svg)return
  // Without a viewBox one SVG unit equals one CSS pixel, even after reflow.
  const origin=svg.getBoundingClientRect()
  const points={}
  for(const node of get('board').querySelectorAll('.node')){
    const r=node.getBoundingClientRect()
    points[node.dataset.id]=[r.left-origin.left+r.width/2,r.top-origin.top+r.height/2,r.width/2]
  }
  const visible=visibleEdges()
  const detours=new Map()
  // Route early branches in the clear lane below the column headings.
  if(!myotomes && !guided() && level==='Advanced'){
    const {columns}=rounds[roundIndex]
    const bypass=visible.filter(([a,b])=>columns[2].ids.includes(a) && !columns[3].ids.includes(b))
    bypass.forEach(([a,b],i)=>{
      const key=a+':'+b
      const lane=52+36*(i+1)/(bypass.length+1)
      const gap=12+33*(i+1)/(bypass.length+1)
      detours.set(key,{lane,gap})
    })
  }
  const curves=brachialArrows(visible,points,64,24,detours)
  const expected=rounds[roundIndex].expected
  svg.innerHTML=arrowTip('context-stroke')+visible.map(([a,b])=>{
    const key=a+':'+b
    const status=studyMode||guided()?'yes':!marked?'raw':expected.get(a).includes(b)?'yes':'no'
    return `<path data-pair="${key}" class="${status}" d="${curves[key]}" marker-end="url(#arrow-tip)"/>`
  }).join('')
  highlight(studyMode || !guided()?selected:null)
}
function paint(){
  if(level){
    get('position').textContent=visibleEdges().length+' / '+expectedEdges(rounds[roundIndex]).length+' arrows'+
      (selected && level!=='Expert'?' · Selected: '+label(selected):'')
  }
  for(const node of get('board').querySelectorAll('.node')){
    const active=selected===node.dataset.id
    if(guided()){
      const count=node.querySelector('.remaining')
      if(count){
        const n=Guided.remaining(rounds[roundIndex],visibleEdges(),node.dataset.id)
        count.textContent=n?n+' left':'✓ Complete'
        node.classList.toggle('done',n===0)
        node.classList.toggle('muted',mode==='learn' && !!selected && !active && !studyMode)
      }
    }
    node.classList.toggle('sel',active)
    node.setAttribute('aria-pressed',active)
  }
  const round=rounds[roundIndex]
  if(guided()){
    marked=true
    get('board').classList.toggle('choosing',!!selected && !studyMode)
  }
  get('next').disabled=studyMode || !marked || edges.length!==expectedEdges(round).length ||
    correctEdges(round).length!==edges.length
  get('check').disabled=studyMode
  get('undo').disabled=studyMode || !undoStack.length
  draw()
}
if(Object.hasOwn(specs,requested)||grand||level)start()
else menu()

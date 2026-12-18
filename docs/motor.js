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
const groups=reflexes?Reflexes.sites:Motor.joints
const region=sensory && Object.hasOwn(Sensory.regions,query.get('region'))?query.get('region'):'all'
const level=sensory||reflexes?'Beginner':query.get('level')==='Expert'?'Advanced':Object.hasOwn(Motor.levels,query.get('level'))?query.get('level'):null
let joint=!sensory && level && Object.hasOwn(groups,query.get('joint'))?query.get('joint'):null
const drafts=new Map()
const requested=query.get('assignment'),challenge=query.get('challenge')==='1',grand=query.get('grand')==='1'
const focusArea=!grand && requested==='muscleNerve' && pools.area.includes(query.get('area')) ? query.get('area') : null
const label=id=>(reflexes && (Reflexes.labels[id] || Plexus.byId[id]?.name))||(sensory && (Sensory.labels[id] || Plexus.byId[id]?.name))||labels[id]||rootLabels[id]||id
const shuffle=items=>{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
const scoreKey=name=>'neuro.motor.builder.'+name+(focusArea?'.'+focusArea:'')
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
    <p>All ${pools.action.length} movements share one board. Choose a depth and connect the columns in any order.</p>
    <a class="tile" href="motor.html?level=Advanced&joint=shoulder"><strong>Practice by joint →</strong><span>Trace one joint or region at a time, from movements to roots.</span></a>
    <section class="depth">
      <div><b>Difficulty</b><b>Unboxing depth</b></div>
      ${Object.entries(Motor.levels).map(([name,path])=>
        `<a href="motor.html?level=${name}"><strong>${name}</strong><span>${path.join(' → ')}</span></a>`).join('')}
    </section>
    <p>Roots refer to whole nerves. Advanced follows each nerve back to its origin, skipping layers where appropriate.</p>`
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
function levelDeck(){
  const {columns,expected}=reflexes?Reflexes.board(joint):sensory?Sensory.board(region):Motor.board(level,joint)
  for(const column of columns){
    const extras=!joint && column.title==='Root'?shuffle(rootDistractors).slice(0,4):[]
    column.ids=shuffle([...column.ids,...extras])
  }
  const title=reflexes?'Beginner · Tendon reflexes':sensory?'Beginner · Sensory connections':level+' · '+(joint?Motor.joints[joint][0]:'Motor connections')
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

function selectNode(id,side){
  const round=rounds[roundIndex]
  if(level && !studyMode){
    const origin=round.columns.findIndex(c=>c.ids.includes(selected))
    const target=round.columns.findIndex(c=>c.ids.includes(id))
    const forward=target===origin+1 || (level==='Advanced' && round.columns[origin]?.title==='Nerve' && ['Trunk','Root'].includes(round.columns[target]?.title))
    side=selected && forward?'to':target<round.columns.length-1?'from':'to'
    if(selected && side==='to' && !forward){
      setMessage(reflexes?'Connect the tap site to a reflex first.':sensory?'Select a cutaneous nerve before its parent.':'Connect to the next column. Only early nerve branches can skip layers.')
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
  selected=null
  marked=false
  setMessage('Last change undone. Arrows on board: '+edges.length)
  paint()
}
function setMessage(message){get('help').textContent=message}
function expectedEdges(round){return [...round.expected].flatMap(([source,targets])=>targets.map(target=>[source,target]))}
function correctEdges(round){const answer=new Set(expectedEdges(round).map(([a,b])=>a+'>'+b));return edges.filter(([a,b])=>answer.has(a+'>'+b))}
function explain(round){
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
  selected=null
  get('reveal').textContent=studyMode?'Resume build':'Show answer'
  setMessage(studyMode?'Study view: select a name to isolate its arrows.':'Your arrows are restored.')
  paint()
}
function next(){const round=rounds[roundIndex],answer=expectedEdges(round),complete=correctEdges(round).length===answer.length&&edges.length===answer.length;if(studyMode || !marked || !complete)return;if(!studyMode)score++;if(roundIndex+1>=rounds.length){finish();return}roundIndex++;edges=[];marked=false;studyMode=false;selected=null;renderRound()}
function finish(){
  observer.disconnect()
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
  if(sensory)return sensoryIllustrations.preview(Sensory.sites.find(s=>s.id===id))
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
  button.title='Right-click, tap the camera or press Shift+F10 for an illustration'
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
  const tabs=[['',[reflexes?'All reflexes':'All movements']],...Object.entries(groups)]
  return '<nav class="joints" aria-label="Practice by joint or region">'+tabs.map(([key,[name]])=>
    `<button data-joint="${key}" aria-pressed="${key===(joint||'')}">${name}</button>`).join('')+'</nav>'
}
function switchJoint(key){
  if(key===joint)return
  drafts.set(joint,{rounds,edges,history:undoStack.slice()})
  joint=key
  const url=new URL(location.href)
  if(joint)url.searchParams.set('joint',joint)
  else url.searchParams.delete('joint')
  history.replaceState(null,'',url)
  const saved=drafts.get(joint)
  rounds=saved?.rounds || levelDeck()
  renderRound()
  if(saved){
    edges=saved.edges
    undoStack.push(...saved.history)
    paint()
  }
  app.querySelector('[data-joint][aria-pressed=true]').focus()
}
function renderRound(){
  observer?.disconnect()
  const round=rounds[roundIndex]
  edges=[]
  undoStack.length=0
  marked=studyMode=false
  selected=null
  app.innerHTML=`
    <h1 tabindex="-1">${grand?'Grand Challenge · ':''}${round.spec.title}</h1>
    ${level && !sensory?jointTabs():''}
    ${reflexes?'<p>Choose a tap site, then its reflex. Select that reflex again and connect it to its nerve. A nerve can serve more than one reflex. Leave unused options blank. Repeat a pair to remove it.</p>':''}
    ${sensory?`<nav aria-label="Sensory assignments">${Object.entries(Sensory.regions).map(([key,name])=>
        key===region?'<strong aria-current="page">'+name+'</strong>':'<a class="button" href="sensory.html?region='+key+'">'+name+'</a>').join('')}</nav>
      <p>Match each skin territory to its cutaneous nerve or branch. Then select that branch again and connect it to its parent nerve or cord. Shared branches need only one outgoing arrow. Leave unrelated choices unused. Repeat a pair to remove it.</p>`:level&&!reflexes?`<p>${Motor.levels[level].join(' → ')}</p>
      <p>Start in any column except the last. Select a name, then its match in the next column. Repeat a pair to remove it.
      ${level==='Advanced'?'Early nerves can connect directly to a trunk or root.':''}
      ${round.columns.length>2?'Match each pair independently. A nerve’s roots do not necessarily supply every muscle it serves.':''}</p>`:''}
    ${focusArea?`<h2>${label(focusArea)}</h2>`:''}
    ${round.spec.from==='area'?`<p>Match each group to every ${round.id==='areaNerve'?'nerve supplying a listed muscle in that group, not nerves just passing through':'listed muscle in that group'}.</p>`:''}
    ${level?'':`<div class="bar"><small>${roundIndex+1} / ${rounds.length}</small><span>Builders complete · ${score}</span></div>
    <progress value="${roundIndex}" max="${rounds.length}"></progress>
    <p>Choose a left name, then a right name. Repeat a pair to remove its arrow. Leave unrelated names unused.</p>`}
    ${!sensory && !reflexes && (level || [round.spec.from,round.spec.to].some(kind=>['muscle','action'].includes(kind)))?
      '<p>Right-click a movement or muscle, tap 📷 or press Shift+F10 for an illustration.</p>':''}
    ${sensory?'<p>Skin landmarks: right-click a territory, tap 📷 or press Shift+F10.</p>':''}
    <div class="controls"><nav><button id="undo" disabled>↶ Undo</button>
    <button id="check">Check build</button><button id="reveal">Show answer</button>
    <button id="next" disabled>Next →</button></nav>
    ${level?'<input id="find-name" type="search" aria-label="Find a name" placeholder="Find a name · Enter to jump"><div id="position"></div>':''}
    <div id="help" role="status">Choose a name to start.</div></div>
    <div class="viewport"><main id="board"><svg aria-hidden="true"></svg></main></div>`
  for(const tab of app.querySelectorAll('[data-joint]'))tab.onclick=()=>switchJoint(tab.dataset.joint||null)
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
      if(sensory ? index===0 : Object.hasOwn(actions,id)||muscleImages.has(id))attachPreview(button,id)
      button.onclick=()=>selectNode(id,side)
      button.onpointerenter=button.onfocus=()=>highlight(id)
      button.onpointerleave=button.onblur=()=>highlight(selected)
      column.append(button)
      observer.observe(button)
    }
  }
  app.querySelector('h1').focus()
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
  if(level==='Advanced'){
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
    const status=studyMode?'yes':!marked?'raw':expected.get(a).includes(b)?'yes':'no'
    return `<path data-pair="${key}" class="${status}" d="${curves[key]}" marker-end="url(#arrow-tip)"/>`
  }).join('')
  highlight(selected)
}
function paint(){
  if(level){
    get('position').textContent=visibleEdges().length+' / '+expectedEdges(rounds[roundIndex]).length+' arrows'+
      (selected?' · Selected: '+label(selected):'')
  }
  for(const node of get('board').querySelectorAll('.node')){
    const active=selected===node.dataset.id
    node.classList.toggle('sel',active)
    node.setAttribute('aria-pressed',active)
  }
  const round=rounds[roundIndex]
  get('next').disabled=studyMode || !marked || edges.length!==expectedEdges(round).length ||
    correctEdges(round).length!==edges.length
  get('check').disabled=studyMode
  get('undo').disabled=studyMode || !undoStack.length
  draw()
}
if(Object.hasOwn(specs,requested)||grand||level)start()
else menu()

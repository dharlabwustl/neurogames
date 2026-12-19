const region = new URLSearchParams(location.search).get('region')
const lower = ['lumbar','sacral','combined'].includes(region)
const essential=!lower && new URLSearchParams(location.search).get('track')==='essentials'
const model = lower ? lowerModel(region) : essential ? Plexus.core() : Plexus
const {nodes,byId,roots,parts,links,destinations,height=765} = model
const {compare} = Plexus
const $ = id => document.getElementById(id)
if (lower) {
  document.body.className = 'lower'
  $('board').style.height = height+'px'
  document.querySelector('svg').setAttribute('viewBox','0 0 960 '+height)
  const back = document.querySelector('header a')
  back.href = 'lumbosacral-plexus.html#'+region
  back.textContent = '← Lumbosacral plexus'
  document.querySelector('footer').innerHTML = 'Detailed teaching model · Contributions vary. Independent review pending. <a href="lumbosacral-plexus.html">Scope and references</a>'
}
const games = {
  learn:['Learn a pathway','The starting structure is selected. Choose the next step from the bright labels. Other valid branches may lead elsewhere.'],
  practice:['Practice connections','Choose a teal-outlined origin, then a direct destination in this subdivision. The number beside each origin counts remaining matches.'],
  arrange:['Arrange the Plexus','Choose a name, then a numbered slot. Select a filled slot with no name chosen to return its label.'],
  trace:['Trace the Nerve','Choose a target. Select a contributing root and each step to the target. Trace each distinct route, including parallel paths.'],
  connect:['Connect the Plexus','Select an origin, then its destination. Repeat a pair to remove its arrow. Connect all '+links.length+' pairs.'],
  pack:['Pack the Roots','Select a structure, then toggle its spinal levels above. Fill all '+parts.length+' structures.'],
  follow:['Follow the Root','Mark every trunk, division, cord and branch carrying the chosen root. Check all '+roots.length+' roots.'],
  fix:['Find the Mistake','One item in the highlighted structure is wrong. Repair its incoming arrows or its root labels, then check.'],
  grand:['Grand Challenge · 2 of 2','Assign spinal levels to all '+parts.length+' structures from memory. No hints. Check the full set when ready.']
}
const mode = location.search.slice(1).split('&')[0] || 'pack'
const [title,instructions] = games[mode] || games.pack
document.querySelector('h1').textContent = document.title = lower ? title+' · '+region : title
$('instructions').textContent = instructions
const follow = mode === 'follow'
const fix = mode === 'fix'
const lessonMode=mode==='learn'||mode==='practice'
const connect = mode === 'connect'||lessonMode
if(connect){
  $('paths').hidden=false
  for(const [key,text] of Object.entries({learn:'Learn',practice:'Practice',challenge:'Challenge',connect:'Full map'})){
    const a=document.createElement('a')
    a.href=key==='challenge'?(lower?'lumbosacral-plexus.html?mode='+region+'&detail':essential?'core.html':'game.html'):
      'anatomy.html?'+key+(lower?'&region='+region:'')
    a.textContent=text
    if(key===mode)a.setAttribute('aria-current','page')
    $('paths').append(a)
  }
}
const grand = mode === 'grand'
const buttons = {}
const tokens = {}
const random = list => list[Math.floor(Math.random()*list.length)]
const toggle = (items,id) => items.includes(id) ? items.filter(x=>x!==id) : [...items,id]
let state, historyStack, reviewing, checked, message, round, question, wiring, solved
let completed = new Set()
let questions = []

function start() {
  reviewing = checked = solved = false
  historyStack = []
  message = ''
  question = questions[round]
  wiring = connect || (fix && round%2 === 0)
  state = {
    active: follow ? roots[round] : fix ? question.id : null,
    arrows: connect ? [] : [...links],
    values: Object.fromEntries(parts.map(n=>[n.id,fix ? [...n.levels] : []])),
    marked: follow ? [...selections[roots[round]]] : []
  }
  if (fix) {
    const {id,from,levels} = question
    if (wiring) {
      // Root branches can sit to the left of every other box.
      const bad = random(nodes.filter(n=>(!n.from.length || n.x<question.x) && !from.includes(n.id)))
      state.arrows[state.arrows.indexOf(random(from)+':'+id)] = bad.id+':'+id
    } else {
      const other = roots.filter(r=>!levels.includes(r))
      state.values[id] = other.length ? toggle(levels,random(other)) : toggle(levels,random(levels))
    }
  }
  render()
}

function edit() {
  historyStack.push(JSON.stringify(state))
  message = ''
  checked = solved = false
  if (follow) completed.delete(state.active)
}

function select(id) {
  if (reviewing) return
  if (connect) {
    if (state.active && state.active !== id) {
      edit()
      state.arrows = toggle(state.arrows,state.active+':'+id)
      state.active = null
    } else state.active = state.active === id ? null : id
  } else if (follow) {
    edit()
    state.marked = toggle(state.marked,id)
  } else if (wiring) {
    edit()
    state.arrows = toggle(state.arrows,id+':'+question.id)
  } else if (!fix) state.active = id
  render()
}

function changeRoot(root) {
  if (follow) {
    round = roots.indexOf(root)
    start()
    state.marked = [...selections[root]]
    solved = completed.has(root)
  } else {
    edit()
    state.values[state.active] = toggle(state.values[state.active],root)
  }
  render()
}

const selections = Object.fromEntries(roots.map(r=>[r,[]]))
function grade() {
  checked = true
  const ids = fix ? [question] : parts
  if (wiring) {
    const {missing,extra,ok,correct} = compare(links,state.arrows)
    solved = ok
    message = correct+' / '+links.length+' correct · '+extra.length+' extra. '
    if (!ok) {
      const [a,b] = (extra[0] || missing[0]).split(':')
      const origins = byId[b].from.map(x=>byId[x].name)
      message += byId[a].name+' → '+byId[b].name+(extra.length?' is incorrect. ':' is missing. ') +
        (origins.length ? 'Direct origin(s): '+origins.join(', ')+'.' : 'A spinal root has no incoming arrow.')
    }
  } else if (follow) {
    const {missing,extra,ok,correct} = compare(destinations(state.active),state.marked)
    solved = ok
    if (ok) completed.add(state.active)
    const n = byId[extra[0] || missing[0]]
    message = correct+' correct · '+missing.length+' missing (+ add) · '+extra.length+' wrong (× remove). '
    if (n) message += n.name+' carries '+n.levels.join(', ').toUpperCase()+'.'
  } else {
    const errors = ids.filter(n=>!compare(n.levels,state.values[n.id]).ok)
    solved = !errors.length
    message = (ids.length-errors.length)+' / '+ids.length+' correct. '
    if (!solved && !grand) {
      const n = errors.find(n=>n.id===state.active) || errors[0]
      const {missing,extra} = compare(n.levels,state.values[n.id])
      message += n.name+': '+[missing.length && 'add '+missing.join(', ').toUpperCase(),
        extra.length && 'remove '+extra.join(', ').toUpperCase()].filter(Boolean).join('; ')+'. '
      if (n.from.some(id=>id.endsWith('_cord'))) message += 'Not every cord fiber enters this branch.'
    }
  }
  if (solved) message = grand ? '✓ Grand Challenge complete: '+links.length+' connections and '+parts.length+' root sets.' :
    follow && completed.size===roots.length ? '✓ All roots complete!' :
    fix && round===9 ? '✓ All 10 repairs complete!' : '✓ Correct! '+message
  render()
}

function makeButton(parent,id,label,action) {
  const b = document.createElement('button')
  b.id = id
  b.textContent = label
  b.onclick = action
  $(parent).append(b)
  return b
}
const prompt = document.createElement('strong')
$('controls').append(prompt)
for (const r of roots) tokens[r] = makeButton('controls','pick-'+r,r.toUpperCase(),()=>changeRoot(r))
for (const n of nodes) {
  const b = buttons[n.id] = makeButton('board',n.id,n.name,()=>select(n.id))
  b.style.left = n.x/9.6+'%'
  b.style.top = 100*n.y/height+'%'
}

function listConnections(arrows) {
  const list = $('connections')
  if (!list) return
  list.hidden = !arrows.length || !(connect || mode==='arrange' || (fix && wiring))
  if (!list.hidden) {
    const label = id => mode==='arrange' ? buttons[id].textContent : byId[id].name
    $('pairs').replaceChildren(...arrows.map(pair=>{
      const item = document.createElement('li')
      item.textContent = pair.split(':').map(label).join(' → ')
      return item
    }))
  }
}

function emphasize(id) {
  for (const path of $('board').querySelectorAll('path[data-pair]')) {
    const match = path.dataset.pair.split(':').includes(id)
    path.classList.toggle('dim',!!id && !match)
    path.classList.toggle('incident',match)
  }
}
for (const b of Object.values(buttons)) {
  b.onmouseenter = b.onfocus = () => emphasize(b.id)
  b.onmouseleave = b.onblur = () => emphasize('')
}
function draw(arrows) {
  listConnections(arrows)
  if (!connect && !fix && mode!=='arrange' && mode!=='trace') {
    document.querySelector('svg').replaceChildren()
    return
  }
  const curves = lower ? lowerCurves(arrows,byId,80) :
    brachialArrows(arrows.map(pair=>pair.split(':')),Object.fromEntries(nodes.map(n=>[n.id,[n.x,n.y]])),67,26)
  const paths = arrows.map(pair=>{
    const [a,b] = pair.split(':').map(id=>byId[id])
    const dx=b.x-a.x, dy=b.y-a.y
    const f=1/Math.max(Math.abs(dx)/(lower?78:66),Math.abs(dy)/(lower?35:24))
    const color = checked && !links.includes(pair) ? '#ff987d' : wiring ? '#83ecd2' : '#557a99'
    let d = 'M'+(a.x+dx*f)+' '+(a.y+dy*f)+' L'+(b.x-dx*f)+' '+(b.y-dy*f)
    if (curves[pair]) d=lower ? curves[pair].d : curves[pair]
    return '<path data-pair="'+pair+'" d="'+d+'" stroke="'+color+'" stroke-width="2.5" marker-end="url(#tip)"/>'
  })
  document.querySelector('svg').innerHTML =
    '<defs><marker id="tip" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto"><path fill="#afd5e8" d="M0 0 L5 2.5 L0 5Z"/></marker></defs><g fill="none">'+paths.join('')+'</g>'
}

function render() {
  const {active,arrows,values} = state
  if (follow) selections[active] = state.marked
  const marked = follow && reviewing ? destinations(active) : state.marked
  const feedback = follow && checked && !reviewing ? compare(destinations(active),marked) : null
  const displayed = grand ? [] : reviewing ? links : arrows
  const count = parts.filter(n=>values[n.id].length).length
  $('score').textContent = fix ? 'Repair '+(round+1)+' / 10' : follow ? completed.size+' / '+roots.length+' roots complete' :
    connect ? arrows.length+' / '+links.length+' arrows' : count+' / '+parts.length+' filled'
  prompt.textContent = connect ? active ? byId[active].name+' → choose destination' : 'Choose an origin' :
    follow ? 'Follow '+active.toUpperCase()+' · '+marked.length+' marked' :
    wiring ? 'Toggle origins for '+question.name : active ? byId[active].name : 'Choose a structure'
  for (const r of roots) {
    const b = tokens[r]
    b.hidden = wiring
    b.disabled = reviewing || !active
    b.textContent = (completed.has(r)?'✓ ':'')+r.toUpperCase()
    b.setAttribute('aria-pressed',String(follow ? active===r : !wiring && !!active && (reviewing ? byId[active].levels : values[active]).includes(r)))
  }
  for (const n of nodes) {
    const b = buttons[n.id]
    const fixed = fix ? !wiring || n.id===active : !connect && !n.from.length
    b.disabled = fixed || reviewing
    b.className = b.disabled ? 'fixed' : ''
    const chosen = follow ? marked.includes(n.id) : fix && wiring ? displayed.includes(n.id+':'+active) : n.id===active
    b.classList.toggle('chosen',chosen)
    b.classList.toggle('active',active===n.id)
    b.setAttribute('aria-pressed',String(chosen))
    const levels = reviewing ? n.levels : values[n.id]
    const wrong = checked && !reviewing && !grand && (wiring ?
      !compare(n.from,arrows.filter(p=>p.endsWith(':'+n.id)).map(p=>p.split(':')[0])).ok :
      follow ? feedback.extra.includes(n.id) :
      levels && !compare(n.levels,levels).ok)
    const missing = feedback?.missing.includes(n.id)
    b.classList.toggle('wrong',!!wrong)
    b.classList.toggle('missing',!!missing)
    b.textContent = (wrong && !follow?'! ':chosen && !wrong?'✓ ':'') + n.name
    if (missing || (follow && wrong)) {
      const cue = document.createElement('small')
      cue.textContent = missing ? '+ Missing' : '× Wrong'
      b.classList.add('correction')
      b.append(cue)
    }
    if (!wiring && !follow && levels?.length) {
      const tag = document.createElement('small')
      tag.textContent = roots.filter(r=>levels.includes(r)).join(' ').toUpperCase()
      b.append(tag)
    }
  }
  draw(displayed)
  $('feedback').textContent = reviewing ? 'Answer view · Your work is preserved.' : message
  $('answer').hidden = grand
  $('answer').textContent = reviewing ? 'Resume' : 'Show answer'
  $('check').disabled = $('reset').disabled = reviewing
  $('undo').disabled = reviewing || !historyStack.length
  $('next').hidden = reviewing || !solved || !(fix && round<9 || follow && completed.size<roots.length)
  $('next').textContent = fix ? 'Next repair' : 'Next root'
}

function resetGame() {
  completed.clear()
  round = 0
  questions = []
  const pool = [...parts]
  while (questions.length<10) questions.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
  roots.forEach(r=>selections[r]=[])
  start()
}
$('answer').onclick = () => { reviewing = !reviewing; render() }
$('check').onclick = grade
$('undo').onclick = () => {
  state = JSON.parse(historyStack.pop())
  checked = solved = false
  if (follow) completed.delete(state.active)
  message = ''
  render()
}
$('next').onclick = () => {
  if (follow) changeRoot(roots.find(r=>!completed.has(r)))
  else { round++; start() }
}
$('reset').onclick = () => { if (confirm('Restart this game and clear your answers?')) resetGame() }
if(lessonMode){
  wiring=true
  playLessons(mode==='learn',model,buttons,draw)
}
else if(!lower && mode==='arrange'){
  playLower(mode,{...model,nameGroups:[['Structures',nodes.map(n=>n.id).sort((a,b)=>byId[a].name.localeCompare(byId[b].name))]]},buttons,draw)
}
else if (lower && (mode==='arrange' || mode==='trace')) playLower(mode,model,buttons,draw)
else resetGame()

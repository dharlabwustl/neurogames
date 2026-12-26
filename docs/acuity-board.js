const get=id=>document.getElementById(id)
const hints={
  box:'Choose a name, then a + to place it. You can also place empty boxes first.',
  link:'Choose the origin box, then the destination. Select an arrow to remove it.',
  move:'Choose a box and then its new position. Arrows move with it.',
  erase:'Select a box to return its name and remove its arrows.'
}
function button(label,handler){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=handler
  return b
}
function fresh(model){
  const order=Object.keys(model.labels)
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return {cells:Array(36).fill(null),edges:[],order,history:[],mode:'box',first:null,label:null,checked:false}
}
const attempts=boards.map(fresh)
let index=0, model=boards[0], state=attempts[0], study=false
let level=typeof levelRanges!=='undefined'?'essentials':null
const visibleIndexes=()=>level?levelRanges[level]:[0]
function select(i){
  index=i
  model=boards[i]
  state=attempts[i]
  study=false
  get('search').value=''
  get('task').textContent=model.task
  if(typeof renderFieldVisual==='function')renderFieldVisual(model)
  const visible=visibleIndexes()
  get('previous').disabled=i===visible[0]
  get('next').disabled=i===visible[visible.length-1]
  Array.from(get('rounds').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  paint()
}
function save(){
  state.history.push({cells:state.cells.slice(),edges:state.edges.slice()})
  state.checked=false
}
function tool(mode){
  state.first=state.label=null
  state.mode=mode
  paint()
}
function choose(id){
  state.mode='box'
  state.first=null
  state.label=id
  paint('Place '+model.labels[id]+' on a + or replace an existing label.')
}
function tray(){
  const terms=get('search').value.toLowerCase().trim().split(/\s+/)
  get('bank').replaceChildren()
  for(const id of state.order){
    const name=model.labels[id]
    if(state.cells.includes(id)||!terms.every(term=>name.toLowerCase().includes(term)))continue
    const b=button(name,()=>choose(id))
    b.classList.toggle('sel',state.label===id)
    b.draggable=true
    b.ondragstart=e=>e.dataTransfer.setData('text/plain',id)
    get('bank').append(b)
  }
}
function removeArrow(k){
  if(study)return
  save()
  state.edges.splice(k,1)
  tool(state.mode)
}
function act(i){
  const {cells,edges,mode,first:a,label}=state
  if(mode==='box'){
    if(cells[i]!==null&&!label)return paint('Select an unused name to label this box.')
    if(cells[i]===null&&cells.filter(v=>v!==null).length>=Object.keys(model.layout).length)return paint('Every box is placed. Replace a name or move a box.')
    save()
    cells[i]=label||''
    get('search').value=''
  }else if(mode==='erase'){
    if(cells[i]===null)return
    save()
    cells[i]=null
    state.edges=edges.filter(pair=>!pair.includes(i))
  }else if(a===null){
    if(cells[i]===null)return paint('Select a placed box first.')
    state.first=i
    return paint(mode==='link'?'Now select the destination.':'Select the new position.')
  }else if(a===i)return tool(mode)
  else if(mode==='move'){
    save()
    ;[cells[a],cells[i]]=[cells[i],cells[a]]
    state.edges=edges.map(pair=>pair.map(n=>n===i?a:n===a?i:n))
  }else{
    if(cells[i]===null)return paint('Connect to a placed box.')
    if(edges.some(pair=>pair.includes(i)&&pair.includes(a)))return paint('Already linked. Remove the old arrow to reverse it.')
    if(edges.length===model.arrows.size)return paint('All arrows used. Remove one to try another connection.')
    save()
    edges.push([a,i])
  }
  tool(mode)
}
function reference(){
  const cells=Array(36).fill(null)
  Object.assign(cells,model.layout)
  return {cells,edges:[...model.arrows].map(key=>key.split(':').map(id=>cells.indexOf(id)))}
}
function paint(message){
  const {cells,edges}=study?reference():state
  const count=Object.keys(model.layout).length
  const marked=state.checked||study
  const result=gradeBuild(model,cells,edges)
  const name=i=>model.labels[cells[i]]||'Box '+(i+1)
  const correct=([a,b])=>result.hits.has(cells[a]+':'+cells[b])
  document.body.classList.toggle('study',study)
  get('reveal').textContent=study?'Resume puzzle':'Show answer'
  get('status').textContent=study?'Study · '+count+' structures · '+edges.length+' arrows':
    (count-cells.filter(x=>x!==null).length)+' boxes left · '+cells.filter(Boolean).length+' / '+count+' labelled · '+(model.arrows.size-edges.length)+' arrows left'
  get('total').textContent=state.order.length+' NAMES · USE '+count
  get('undo').disabled=!state.history.length
  for(const mode in hints)get(mode).setAttribute('aria-pressed',state.mode===mode)
  get('msg').textContent=study?model.lesson:message||(marked?
    (result.complete?'✓ Complete. '+model.lesson:result.hits.size+' correct · '+(edges.length-result.hits.size)+' incorrect · '+result.missing.length+' missing. '+result.hint):hints[state.mode])
  tray()
  const grid=get('grid')
  const points=cells.map((_,i)=>[80+160*(i%6),45+90*Math.floor(i/6)])
  const paths=brachialArrows(edges,points,68,28)
  const colors={raw:'#e7bb71',yes:'#59ecca',no:'#ff7878'}
  const defs=Object.entries(colors).map(([id,color])=>'<marker id="'+id+'" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto"><polygon points="0,0 5,2.5 0,5" fill="'+color+'"/></marker>').join('')
  grid.innerHTML='<svg aria-hidden="true" viewBox="0 0 960 540" preserveAspectRatio="none"><defs>'+defs+'</defs></svg>'
  get('lines').replaceChildren()
  edges.forEach(([a,b],k)=>{
    const key=a+':'+b
    const kind=marked?(correct([a,b])?'yes':'no'):'raw'
    const path=document.createElementNS('http://www.w3.org/2000/svg','path')
    path.dataset.pair=key
    path.setAttribute('class',kind)
    path.setAttribute('d',paths[key])
    // Route long horizontal links in the gap between rows, clear of intervening labels.
    const [x,y]=points[a], [u,v]=points[b]
    if(y===v&&Math.abs(u-x)>160){
      const dir=Math.sign(u-x), lane=y+(y>270?-42:42)
      const start=x+dir*68, end=u-dir*68
      path.setAttribute("d",`M${start} ${y} Q${start+dir*12} ${y} ${start+dir*12} ${lane} H${end-dir*12} Q${end-dir*12} ${y} ${end} ${y}`)
    }
    path.setAttribute('stroke',colors[kind])
    path.setAttribute('marker-end','url(#'+kind+')')
    if(!study)path.setAttribute('onclick','removeArrow('+k+')')
    grid.firstChild.append(path)
    const line=button((study?'':'Remove · ')+name(a)+' → '+name(b)+(marked?(kind==='yes'?' ✓':' ×'):''),()=>removeArrow(k))
    line.disabled=study
    get('lines').append(line)
  })
  cells.forEach((id,i)=>{
    if(study&&id===null)return
    const b=button(id===null?'+':model.labels[id]||'□',()=>{
      if(study){
        const related=edges.filter(pair=>pair.includes(i)).map(([a,b])=>name(a)+' → '+name(b))
        get('msg').textContent=related.join(' · ')+'. '+model.lesson
      }else{
        act(i)
        get(String(i))?.focus({preventScroll:true})
      }
    })
    b.id=String(i)
    b.dataset.slot=i
    b.className='node'
    b.classList.toggle('empty',id===null)
    b.classList.toggle('sel',!study&&state.first===i)
    const missing=marked&&id!==null&&(!id||Object.hasOwn(model.distractors,id)||result.missing.some(key=>key.split(':').includes(id)))
    b.classList.toggle('missing',missing)
    b.setAttribute('aria-label',(i+1)+' · '+(id===null?'Place box':name(i))+(missing?' · incomplete':''))
    b.style.left=points[i][0]/9.6+'%'
    b.style.top=points[i][1]/5.4+'%'
    if(!study){
      b.ondragover=e=>e.preventDefault()
      b.ondrop=e=>{
        e.preventDefault()
        const value=e.dataTransfer.getData('text/plain')
        if(state.order.includes(value)&&!cells.includes(value)){choose(value);act(i)}
      }
    }
    grid.append(b)
  })
}
for(const mode in hints)get(mode).onclick=()=>tool(mode)
boards.forEach((b,i)=>get('rounds').append(button(i ? i+' · '+b.title : b.title,()=>select(i))))
if(level){
  const levelButtons=get('levels').querySelectorAll('button')
  function setLevel(name){
    level=name
    levelButtons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.level===name))
    const visible=visibleIndexes()
    Array.from(get('rounds').children).forEach((b,i)=>b.hidden=!visible.includes(i))
    select(visible[0])
  }
  levelButtons.forEach(b=>b.onclick=()=>setLevel(b.dataset.level))
  setLevel(level)
}
get('previous').onclick=()=>select(index-1)
get('next').onclick=()=>select(index+1)
get('search').oninput=tray
get('check').onclick=()=>{state.checked=true;tool(state.mode)}
get('undo').onclick=()=>{
  if(state.history.length)Object.assign(state,state.history.pop())
  state.checked=false
  tool(state.mode)
}
get('reset').onclick=()=>{
  if(confirm('Clear this build and reshuffle its names?')){attempts[index]=fresh(model);select(index)}
}
get('reveal').onclick=()=>{study=!study;paint()}
highlightArrows(get('grid'),'.node',b=>b.dataset.slot)
if(!level){
  Array.from(get('rounds').children).forEach((b,i)=>b.hidden=i!==0)
  select(0)
}

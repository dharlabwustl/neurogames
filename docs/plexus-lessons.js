// Only follow routes carrying the specified spinal level at every step.
function plexusLessons(model,learn){
  const {nodes,byId,links,roots}=model
  const lower=!!model.routes
  const targets=model.targets || nodes.filter(n=>!nodes.some(child=>child.from.includes(n.id))).map(n=>n.id)
  function layer(id){
    if(roots.includes(id))return 'Roots'
    if(lower){
      if(id==='trunk')return 'Lumbosacral trunk'
      if(/^(ant|post)(Trunk|[LS]\d)$/.test(id))return 'Divisions'
      if(id==='sciatic')return 'Sciatic nerve'
      return 'Branches'
    }
    if(/_cord$/.test(id))return 'Cords'
    if(/_(ant|post)$/.test(id))return 'Divisions'
    return targets.includes(id)?'Branches':'Trunks'
  }
  if(learn){
    const trace=typeof module==='undefined'?route:require('./trace-model.js').route
    return targets.flatMap(target=>{
      const paths=lower?model.routes(target):byId[target].levels.map(root=>trace(target,root))
      return paths.map((path,i)=>{
        const parallel=paths.some(other=>other!==path && other[0]===path[0])
        const via=parallel?' via '+byId[path.at(-2)].name:''
        const title=byId[path[0]].name+' → '+byId[target].name+via+' · '+(i+1)+'/'+paths.length
        return {title,path,edges:path.slice(1).map((id,j)=>path[j]+':'+id)}
      })
    })
  }
  const groups=new Map()
  for(const edge of links){
    const title=edge.split(':').map(layer).join(' → ')
    if(!groups.has(title))groups.set(title,[])
    groups.get(title).push(edge)
  }
  const lessons=[]
  for(const [title,edges] of groups){
    const sources=[...new Set(edges.map(edge=>edge.split(':')[0]))]
    const size=edges.length>8?1:4
    for(let i=0;i<sources.length;i+=size){
      const ids=sources.slice(i,i+size)
      const subset=edges.filter(edge=>ids.includes(edge.split(':')[0]))
      const suffix=sources.length>size?' · '+(size===1?byId[ids[0]].name:i/size+1):''
      lessons.push({title:title+suffix,edges:subset,sources:ids})
    }
  }
  return lessons
}
if(typeof module!=='undefined')module.exports=plexusLessons

function playLessons(learn,model,buttons,draw){
  const lessons=plexusLessons(model,learn)
  const get=id=>document.getElementById(id)
  const name=id=>model.byId[id].name
  const attempts=lessons.map(()=>[])
  // Stable choices within each attempt; do not reshuffle when an arrow appears.
  const order=model.parts.map(n=>n.id)
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  let index=0,selected=null,study=false
  const selector=document.createElement('details')
  selector.id='lessons'
  const summary=document.createElement('summary')
  const search=document.createElement('input')
  search.type='search'
  search.placeholder=learn?'Find a nerve or root':'Find a subdivision'
  search.setAttribute('aria-label',search.placeholder)
  const choices=document.createElement('nav')
  selector.append(summary,search,choices)
  get('panel').before(selector)
  const items=lessons.map((lesson,i)=>{
    const item=document.createElement('button')
    item.onclick=()=>openLesson(i)
    choices.append(item)
    return item
  })
  search.oninput=()=>{
    const words=search.value.toLowerCase().trim().split(/\s+/)
    items.forEach((item,i)=>item.hidden=!words.every(w=>lessons[i].title.toLowerCase().includes(w)))
  }
  const remaining=(id,edges)=>lessons[index].edges.filter(edge=>edge.startsWith(id+':')&&!edges.includes(edge)).length
  function openLesson(i){
    index=i
    study=false
    selected=null
    selector.open=false
    render()
    summary.focus()
  }
  function choose(id){
    const lesson=lessons[index],edges=attempts[index]
    if(study){emphasize(id);return}
    if(edges.length===lesson.edges.length)return
    if(!learn && lesson.sources.includes(id)){
      selected=id
      render()
      return
    }
    const source=learn?lesson.path[edges.length]:selected
    if(!source)return render('Choose a highlighted origin first.')
    const edge=source+':'+id
    if(edges.includes(edge))return render('Already connected. Choose another destination.')
    const correct=learn?lesson.edges[edges.length]===edge:lesson.edges.includes(edge)
    if(!correct){
      const reason=model.links.includes(edge)?'A real connection, but outside this exercise.':
        model.links.includes(id+':'+source)?'That connection runs in the opposite direction.':
        name(id)+' is not a direct destination of '+name(source)+'.'
      return render(reason+' Try again.')
    }
    edges.push(edge)
    if(!learn && !remaining(source,edges))selected=null
    render('✓ '+name(source)+' → '+name(id))
  }
  function render(note=''){
    const lesson=lessons[index],edges=attempts[index]
    const done=edges.length===lesson.edges.length
    const shown=study?lesson.edges:edges
    const current=study||done?null:learn?lesson.path[edges.length]:selected
    const origins=learn?[]:lesson.sources
    const visible=new Set(shown.flatMap(edge=>edge.split(':')))
    if(current)visible.add(current)
    const candidates=new Set()
    if(!study&&!done){
      const pending=learn?[lesson.edges[edges.length]]:lesson.edges
      for(const pair of pending)candidates.add(pair.split(':')[1])
      const extras=order.filter(id=>!visible.has(id)&&!origins.includes(id)&&!candidates.has(id))
      for(const id of extras.slice(0,3))candidates.add(id)
    }
    const completed=lessons.filter((l,i)=>attempts[i].length===l.edges.length).length
    get('score').textContent=completed+' / '+lessons.length+' completed'
    summary.textContent=(learn?'Choose route':'Choose subdivision')+' · '+lesson.title
    items.forEach((item,i)=>{
      item.textContent=(attempts[i].length===lessons[i].edges.length?'✓ ':'')+lessons[i].title
      item.setAttribute('aria-pressed',String(i===index))
    })
    get('controls').textContent=study?'Answer · '+lesson.title:done?'✓ '+lesson.title:
      (learn?'To '+name(lesson.path.at(-1))+' · ':'')+
      (current?name(current)+' → '+(learn?'choose the next step':remaining(current,edges)+' left'):'Choose a highlighted origin')+
      ' · '+edges.length+'/'+lesson.edges.length
    get('feedback').textContent=study?'Select a name to highlight direct links.':done?
      (completed===lessons.length?'All complete. Try Challenge.':'Complete. Continue to the next set.'):note
    get('answer').textContent=study?'Resume':'Show answer'
    get('undo').disabled=study||!edges.length
    get('reset').disabled=study||!edges.length
    get('next').hidden=study||!done||completed===lessons.length
    get('next').textContent=learn?'Next route →':'Next set →'
    for(const [id,b] of Object.entries(buttons)){
      const origin=origins.includes(id)
      // Keep the fixed diagram intact. Only completed links and active
      // origins are emphasized; no hidden answer determines arrow spacing.
      b.classList.toggle('active',id===current)
      b.classList.toggle('origin',!study&&origin&&remaining(id,edges)>0)
      const faded=!visible.has(id)&&!origin&&!candidates.has(id)
      b.classList.toggle('faded',faded)
      b.disabled=faded
      b.setAttribute('aria-label',name(id)+(origin&&!study?' · '+remaining(id,edges)+' remaining':''))
      b.setAttribute('aria-pressed',String(id===current))
      b.textContent=name(id)
      if(!study&&origin)b.textContent+=' · '+(remaining(id,edges)||'✓')
      b.onclick=()=>choose(id)
    }
    draw(shown)
  }
  get('check').hidden=true
  get('answer').onclick=()=>{study=!study;render()}
  get('undo').onclick=()=>{selected=attempts[index].pop().split(':')[0];render('Last arrow undone.')}
  get('reset').textContent='Reset set'
  get('reset').onclick=()=>{attempts[index]=[];openLesson(index)}
  get('next').onclick=()=>{
    let i=(index+1)%lessons.length
    while(i!==index && attempts[i].length===lessons[i].edges.length)i=(i+1)%lessons.length
    openLesson(i)
  }
  render()
}

'use strict'
const $=id=>document.getElementById(id)
const {views,names,regions,grade}=Atlas
const query=new URLSearchParams(location.search)
const titles={explore:'Sensory atlas',nerve:'Territory → Named nerve',root:'Territory → Root',localise:'Sensory localisation'}
const game=Object.hasOwn(titles,query.get('map'))?query.get('map'):
  ({skinRoot:'root',skinNerve:'nerve'}[query.get('drill')]||'explore')
const detail=query.get('track')==='detail'
const track=detail?'detail':'essentials'
const modes={learn:'Learn',practice:'Practice',challenge:'Challenge'}
let mode=Object.hasOwn(modes,query.get('mode'))?query.get('mode'):'learn'
let view=Object.hasOwn(views,query.get('view'))?query.get('view'):'anterior'
let display='split',focusKey='',review=false
const palette=['#f6b35f','#6fc0f4','#b99af4','#70d9ae','#fa8699','#e5d85f','#7ed7de','#efa1dc','#9abd66','#ff9870','#81a0ff','#c9ba92']
// Keep landmarks comparable across study views. Quiz colours remain shuffled.
const rootsByLevel={
  C3:'#f6b35f',C4:'#7ed7de',C5:'#e5d85f',C6:'#81a0ff',C7:'#70d9ae',C8:'#efa1dc',
  T1:'#ff9870',T2:'#b99af4',T10:'#7ed7de',T11:'#efa1dc',T12:'#f6b35f',
  L1:'#d7f3c8',L2:'#77d576',L3:'#309e64',L4:'#c4e6f7',L5:'#63b4de',
  S1:'#4084a9',S2:'#f5ddf6',S3:'#d69ae0',S4:'#ae62c2'
}
const nerveColours=Atlas.page?{
  ant:'#78c354',lat:'#399ba4',obt:'#71e1dc',post:'#fa7376',lc:'#f7df53',sap:'#68cee9',
  sf:'#b7d961',df:'#8396ff',sur:'#ac8bc6',heel:'#f388a2',mp:'#7ed7de',lp:'#f6b35f',
  superior:'#cfd2e6',middle:'#909da5',inferior:'#ffaf81',gen:'#df76b2',inguinal:'#ff9751',
  subcostal:'#f6b35f',hypogastric:'#b99af4',abdominal:'#70d9ae'
}:{
  med:'#80bcff',md:'#80bcff',mp:'#80bcff',uln:'#a1ebca',ud:'#a1ebca',up:'#a1ebca',du:'#a1ebca',
  sr:'#ce88cd',lower:'#85c8ed',upper:'#f5dd57',supra:'#54acb7',icb:'#d96a99',
  ma:'#dfafcf',mf:'#c4d79b',lf:'#edaa82',post:'#b99af4',pf:'#ff9870'
}
const studyColour=id=>rootsByLevel[id]||nerveColours[id]
const rounds=new Map()
const shuffle=list=>{
  const copy=[...list]
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
const explore=()=>game==='explore'||review
const areas=layer=>regions(view,layer,detail)
function round(){
  const key=mode+view
  if(!rounds.has(key)){
    const mixed=game==='localise'
    const layer=mixed?(Math.random()<.5?'nerves':'roots'):game==='root'?'roots':'nerves'
    const pool=areas(layer)
    const items=mixed?[shuffle(pool)[0]]:mode==='learn'?pool:shuffle(pool)
    const choices=mixed?areas('roots').concat(areas('nerves')):pool
    const ids=new Set(choices.map(a=>a.answer))
    if(ids.size===1&&Atlas.distractors)for(const id of Atlas.distractors)ids.add(id)
    const answers=shuffle([...ids])
    rounds.set(key,{items,answers,picks:{},active:items[0].key,colors:shuffle(palette),checked:false,done:false})
  }
  return rounds.get(key)
}
function button(parent,label,action,on=false){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=action
  if(on){b.className='on';b.setAttribute('aria-pressed','true')}
  $(parent).append(b)
  return b
}
function change(next,level=mode){
  view=next
  mode=level
  focusKey=''
  review=false
  $('zoom').value=100
  const url=new URL(location.href)
  url.searchParams.set('view',view)
  if(game!=='explore')url.searchParams.set('mode',mode)
  history.replaceState(null,'',url)
  render()
}
// Sample the visible (topmost) polygons, not their bounding boxes.
const intersections=new Map()
function overlaps(){
  if(!intersections.has(view)){
    const ctx=document.createElement('canvas').getContext('2d')
    const outline=new Path2D(views[view].outline)
    const layers=['nerves','roots'].map(layer=>areas(layer).reverse().map(a=>({...a,path:new Path2D(a.d)})))
    const pairs=new Set()
    for(let x=1;x<512;x+=3)for(let y=1;y<512;y+=3){
      if(!ctx.isPointInPath(outline,x,y))continue
      const [n,r]=layers.map(list=>list.find(a=>ctx.isPointInPath(a.path,x,y)))
      pairs.add(n.key+' '+r.key)
    }
    intersections.set(view,[...pairs].map(pair=>pair.split(' ')))
  }
  return new Set(overlapsForKey(intersections.get(view),focusKey))
}
function overlapsForKey(pairs,key){return pairs.filter(pair=>pair.includes(key)).flat()}
function select(key){
  if(explore())focusKey=focusKey===key?'':key
  else round().active=key
  render()
}
function drawMap(layers,index,shown,lit){
  const v=views[view], r=round(), studying=explore()
  const figure=document.createElement('figure')
  const clip='outline'+index
  const mixed=!studying&&game==='localise'
  let content='<defs><clipPath id="'+clip+'"><path d="'+v.outline+'"/></clipPath></defs>'
  const image='<image href="sensory-images/'+view+(view==='shoulder'?'.svg':'.webp')+'" width="512" height="512" pointer-events="none"/>'
  content+='<g clip-path="url(#'+clip+')">'
  for(const layer of layers){
    const roots=layer==='roots'&&!mixed
    const alpha=layers.length===2&&roots?$('opacity').value/100:1
    content+='<g opacity="'+alpha+'">'
    for(const [i,a] of areas(layer).entries()){
      const visible=shown.some(item=>item.key===a.key)
      const muted=!visible||lit&&!lit.has(a.key)
      const color=muted?'#c7d2db':studying?studyColour(a.id):mixed?'#14c2a4':r.colors[i]
      const stroke=mixed?color:roots?'#482d68':'#20384b'
      content+='<path d="'+a.d+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="1.6" '+
        (roots?'stroke-dasharray="5 3" ':'')+(visible?'data-area="'+a.key+'" ':'')+'/>'
    }
    content+='</g>'
  }
  content+=v.lines?'<path fill="none" stroke="#364954" pointer-events="none" d="'+v.lines+'"/>':
    '<g opacity=".46" style="mix-blend-mode:multiply">'+image+'</g>'
  content+='</g><path d="'+v.outline+'" fill="none" stroke="#244157" pointer-events="none"/>'
  const size=v.large||view==='palmar'||view==='dorsal'||view==='shoulder'?15:10
  for(const [i,a] of shown.entries()){
    if(!layers.includes(a.layer)||studying&&(!$('labels').checked||lit&&!lit.has(a.key)))continue
    const active=studying?a.key===focusKey:a.key===r.active
    const status=!studying&&r.checked?grade([a],r.picks)[0]:''
    const fill=active?'#ffdf73':status==='correct'?'#79edba':status==='wrong'?'#ff9f98':'#102439'
    const label=studying&&a.layer==='roots'?a.id:i+1
    const dx=layers.length===2?(a.layer==='roots'?15:-15):0
    content+='<g transform="translate('+a.x+' '+a.y+')" data-area="'+a.key+'" tabindex="0" role="button" aria-label="Area '+(i+1)+': '+a.site+
      (studying?', '+names[a.answer]:r.picks[a.key]?', selected '+names[r.picks[a.key]]:'')+'">'+
      (dx?'<path d="M0 0h'+dx+'" stroke="#182c40"/>':'')+
      '<circle cx="'+dx+'" r="'+size+'" fill="'+fill+'" stroke="white" stroke-width="1.5"/>'+
      '<text x="'+dx+'" y=".34em" text-anchor="middle" font-size="'+size+'" font-weight="bold" fill="'+(fill==='#102439'?'white':'#081522')+'">'+label+'</text></g>'
  }
  figure.innerHTML='<div class="surface"><svg viewBox="'+v.box+'" aria-label="'+v.name+' surface">'+content+'</svg></div>'+
    (layers.length===1&&studying?'<figcaption>'+(layers[0]==='roots'?'Roots · dashed':'Nerves · solid')+'</figcaption>':'')
  $('maps').append(figure)
  figure.querySelectorAll('[data-area]').forEach(el=>{
    el.onclick=()=>select(el.dataset.area)
    el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
  })
}
function answer(id){
  const r=round()
  if(!r.active)return
  r.picks[r.active]=id
  r.checked=mode==='learn'
  r.done=false
  const next=r.items.find(a=>!r.picks[a.key])
  const correction=r.items.find(a=>r.picks[a.key]&&r.picks[a.key]!==a.answer)
  r.active=(r.checked&&correction||next)?.key||''
  if(!next&&mode!=='challenge')check()
  else render()
}
function check(){
  const r=round()
  if(mode==='challenge'&&r.items.some(a=>!r.picks[a.key])){
    $('feedback').textContent='Connect all numbered areas before checking this view.'
    return
  }
  r.checked=true
  r.done=grade(r.items,r.picks).every(s=>s==='correct')
  if(Object.keys(views).every(v=>rounds.get(mode+v)?.done)){
    try{localStorage.setItem('neuro.track.'+track+'.'+(Atlas.page||'sensory.html')+'?map='+game+'.'+mode,'complete')}catch{}
  }
  render()
}
function play(r){
  $('hint').textContent=game==='localise'?'Which named nerve or dermatome fits the coloured pattern?':
    'Select a numbered area, then its '+(game==='root'?'root.':'nerve. Answers may repeat.')
  for(const id of r.answers){
    const b=button('bank',names[id],()=>answer(id),r.picks[r.active]===id)
    b.dataset.answer=id
    const nums=r.items.flatMap((a,i)=>r.picks[a.key]===id?[i+1]:[])
    if(nums.length)b.innerHTML+='<em>№ '+nums.join(', ')+'</em>'
  }
  const results=grade(r.items,r.picks)
  const current=r.items.find(a=>a.key===r.active)
  const messages=[]
  if(current)messages.push('Area '+(r.items.indexOf(current)+1)+' · '+current.site)
  else if(!r.checked)messages.push('All areas connected. Check your answers or select an area to revise it.')
  if(r.checked){
    messages.push(results.filter(s=>s==='correct').length+' / '+results.length+' correct')
    results.forEach((s,i)=>{
      const a=r.items[i]
      if(s==='wrong')messages.push((i+1)+'. '+a.site+': you chose '+names[r.picks[a.key]]+'. This map shows '+names[a.answer]+'.')
      if(s==='missing'&&mode!=='learn')messages.push((i+1)+'. '+a.site+': not connected.')
    })
  }
  $('feedback').textContent=messages.join('\n')
  if(!r.done&&mode!=='learn')button('actions','Check answers',check).className='primary'
  if(r.checked&&(mode!=='challenge'||r.items.every(a=>r.picks[a.key])))
    button('actions','Compare maps',()=>{review=true;display='split';focusKey=(current||r.items[0]).key;render()})
  button('actions','Retry view',()=>{rounds.delete(mode+view);change(view)})
  if(r.done){
    const keys=Object.keys(views)
    const next=keys.find(v=>!rounds.get(mode+v)?.done)
    if(next)button('actions','Next · '+views[next].name,()=>change(next)).className='primary'
    else $('feedback').textContent+='\nAll '+keys.length+' views complete.'
  }
}
function study(shown,lit){
  $('hint').textContent='Select a region to isolate it and see which territories cross it.'
  for(const [key,title] of Object.entries({nerves:'Nerves',roots:'Roots',split:'Side by side',overlay:'Overlay'}))
    button('layers',title,()=>{display=key;focusKey='';render()},display===key)
  $('opacity').parentElement.hidden=display!=='overlay'
  let layer=''
  for(const [i,a] of shown.entries()){
    if(lit&&!lit.has(a.key))continue
    if(layer!==a.layer){
      layer=a.layer
      $('bank').insertAdjacentHTML('beforeend','<small>'+(layer==='roots'?'Dermatomes · dashed':'Peripheral nerves · solid')+'</small>')
    }
    const b=button('bank','',()=>select(a.key),focusKey===a.key)
    const roots=layer==='roots'
    const color=studyColour(a.id)
    b.innerHTML='<b style="background:'+color+'">'+(roots?a.id:i+1)+'</b>'+($('labels').checked?names[a.answer]+' · ':'')+a.site
  }
  if(lit)$('feedback').textContent=['split','overlay'].includes(display)?
    'Showing the selected region and intersecting territories on the other map.':'Showing the selected region.'
  if(review)button('actions','Return to answers',()=>{review=false;focusKey='';render()}).className='primary'
}
function render(){
  const old=[...document.querySelectorAll('.surface')].map(s=>[s.scrollLeft,s.scrollTop])
  const focused=document.activeElement
  const previous=focused.dataset.area||focused.dataset.answer
  for(const id of ['modes','views','maps','bank','feedback','actions','layers','links'])$(id).replaceChildren()
  const r=round(), studying=explore()
  $('controls').hidden=!studying
  $('work').classList.toggle('compare',studying&&display==='split')
  if(game!=='explore'&&!review)for(const [id,label] of Object.entries(modes))
    button('modes',label,()=>change(view,id),mode===id)
  if(!review)for(const [id,v] of Object.entries(views))
    button('views',v.name+(!studying&&rounds.get(mode+id)?.done?' ✓':''),()=>change(id),view===id)
  const layers=studying?(['split','overlay'].includes(display)?['nerves','roots']:[display]):[r.items[0].layer]
  const shown=studying?layers.flatMap(areas):mode==='learn'?
    r.items.filter(a=>a.key===r.active||r.picks[a.key]):r.items
  const lit=studying&&focusKey?overlaps():null
  if(studying&&display==='split')layers.forEach((layer,i)=>drawMap([layer],i,shown,lit))
  else drawMap(layers,0,shown,lit)
  if(studying)study(shown,lit)
  else play(r)
  zoom()
  const surfaces=[...document.querySelectorAll('.surface')]
  surfaces.forEach((s,i)=>{
    s.scrollTo(...(old[i]||old[0]||[0,0]))
    s.onscroll=()=>{surfaces.forEach(t=>{if(t!==s)t.scrollTo(s.scrollLeft,s.scrollTop)});arrows()}
  })
  if(previous)document.querySelector('g[data-area="'+previous+'"],[data-answer="'+previous+'"]')?.focus({preventScroll:true})
  arrows()
}
function zoom(){
  for(const svg of document.querySelectorAll('.surface svg'))svg.style.width=svg.style.height=$('zoom').value+'%'
  arrows()
}
function arrows(){
  if(explore())return
  const frame=$('work').getBoundingClientRect()
  const bounds=$('maps').getBoundingClientRect()
  let html='<defs><marker id="head" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="#47b8ab"/></marker></defs>'
  const used={}
  for(const [key,id] of Object.entries(round().picks)){
    const src=document.querySelector('g[data-area="'+key+'"] circle').getBoundingClientRect()
    const dst=document.querySelector('[data-answer="'+id+'"]').getBoundingClientRect()
    const x=src.right-frame.left,y=src.top+src.height/2-frame.top
    if(src.right>bounds.right||src.right<bounds.left||src.top<bounds.top||src.bottom>bounds.bottom)continue
    const end=dst.left-frame.left-2
    const count=Object.values(round().picks).filter(v=>v===id).length
    used[id]=(used[id]||0)+1
    const bottom=dst.top-frame.top+dst.height*used[id]/(count+1)
    html+='<path d="M'+x+' '+y+' C'+(x+end)/2+' '+y+' '+(x+end)/2+' '+bottom+' '+end+' '+bottom+'" fill="none" stroke="#248e87" stroke-width="2" marker-end="url(#head)"/>'
  }
  $('links').innerHTML=html
}
$('home').href+='?track='+track
$('home').textContent+=' · '+(detail?'Anatomy':'Neurology')
document.title=(document.querySelector('h1').textContent=titles[game])+' · NeuroUnbox'
$('opacity').oninput=$('labels').onchange=render
$('reset').onclick=()=>{focusKey='';render()}
$('zoom').oninput=zoom
window.addEventListener('resize',arrows)
window.addEventListener('scroll',arrows)
render()

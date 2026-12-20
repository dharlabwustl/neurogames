'use strict'
const $=id=>document.getElementById(id)
const q=new URLSearchParams(location.search)
const games={atlas:'Atlas',roots:'Roots',nerves:'Afferent → Efferent',path:'Pathway',response:'Normal response',interpret:'Interpret signs',cases:'Localisation'}
const categories={stretch:'Tendon reflexes',skin:'Superficial & sacral',sign:'Clinical signs'}
const goals={essentials:'Neurology',detail:'Anatomy'}
const modes={learn:'Learn',practice:'Practice',challenge:'Challenge'}
const setting=(key,options)=>Object.hasOwn(options,q.get(key))?q.get(key):Object.keys(options)[0]
const game=setting('game',games),track=setting('track',goals),mode=setting('mode',modes)
const atlas=game==='atlas',signs=game==='interpret',ordered=game==='path'||game==='nerves'
const cases=game==='cases'
const group=cases?'cases':signs?'sign':q.get('group')==='sign'&&!atlas?'skin':setting('group',categories)
const all=clinicalDeck(ReflexArc,track==='detail')
const cards=cases?clinicalDeck.cases:all.filter(c=>c.group===group&&
  (game!=='path'||c.path)&&(game!=='roots'||c.roots)&&(game!=='nerves'||c.input&&c.output))
const title=document.querySelector('h2'),prompt=document.querySelector('h3')
function url(changes){
  const args=new URLSearchParams({game,track,group,mode,...changes})
  if(args.get('group')==='cases')args.set('group','stretch')
  if(args.get('game')==='interpret')args.set('group','sign')
  else if(args.get('game')!=='atlas'&&args.get('group')==='sign')args.set('group','skin')
  return 'clinical-reflexes.html?'+args
}
function links(parent,options,key,active){
  for(const [id,text] of Object.entries(options)){
    const a=document.createElement('a')
    a.href=url({[key]:id})
    a.textContent=text
    if(id===active)a.setAttribute('aria-current','page')
    $(parent).append(a)
  }
}
links('goals',goals,'track',track)
links('games',games,'game',game)
if(!signs&&!cases)links('groups',atlas?categories:{stretch:categories.stretch,skin:categories.skin},'group',group)
if(!atlas)links('modes',modes,'mode',mode)
for(const id of ['arm','leg'])$(id).href+='?track='+track
function mix(values){
  const a=[...new Set(values)]
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function expected(c){
  if(cases)return [c.answer]
  if(game==='roots')return c.roots
  if(game==='nerves')return ['In · '+c.input,'Out · '+c.output]
  if(game==='path')return c.path
  if(signs)return [c.note]
  return [c.movement]
}
function round(c){
  const key=expected(c)
  let bank=[]
  if(!atlas){
    const alternatives=mix(cards.flatMap(expected)).filter(a=>!key.includes(a))
    if(game==='roots')bank=mix(cards.flatMap(expected))
    else if(game==='nerves'){
      const other=mix(cards.filter(x=>x.input!==c.input)).slice(0,3)
      bank=mix([...key,...other.flatMap(expected)])
    }else bank=mix([...key,...alternatives.slice(0,3)])
  }
  return {c,key,bank,picks:[],done:false,variant:'Babinski'}
}
const rounds=(atlas||mode==='learn'?cards:mix(cards)).map(round)
let index=Math.max(0,rounds.findIndex(r=>r.c.id===q.get('topic'))),hidden=false
function button(parent,label,fn,on=false){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=fn
  if(on)b.className='on'
  $(parent).append(b)
  return b
}
function go(i){
  index=i
  $('chooser').open=false
  render()
  title.focus()
}
function topics(){
  $('topics').replaceChildren()
  const term=$('search').value.trim().toLowerCase()
  rounds.forEach(({c,done},i)=>{
    if([c.name,c.tap,...Object.keys(c.variants||{})].join(' ').toLowerCase().includes(term))
      button('topics',(done?'✓ ':'')+c.name,()=>{
        const r=rounds[i]
        if(term&&c.variants)r.variant=Object.keys(c.variants).find(k=>k.toLowerCase().includes(term))||r.variant
        go(i)
      },i===index)
  })
  if(!$('topics').children.length)$('topics').textContent='No match in this category.'
}
$('search').oninput=topics
function describe(c){
  const list=document.createElement('dl')
  const rows=cases?[['Interpretation',c.answer]]:c.group==='sign'?[['Positive finding',c.movement]]:
    [['Expected response',c.movement],['Effector',c.muscle],['Spinal levels',c.roots?.join(' · ')],['Afferent · in',c.input],['Efferent · out',c.output]]
  for(const [term,value] of [...rows,['Clinical context',c.note]]){
    if(!value)continue
    const dt=document.createElement('dt'),dd=document.createElement('dd')
    dt.textContent=term
    dd.textContent=value
    list.append(dt,dd)
  }
  $('description').append(list)
  if(c.group==='stretch'){
    const explanation=document.createElement('p')
    explanation.textContent='Parallel circuit: Ia input recruits an inhibitory interneuron that reduces antagonist activity. Descending pathways modulate reflex gain.'
    $('description').append(explanation)
  }
  if(c.path){
    const details=document.createElement('details')
    details.innerHTML='<summary>Trace the pathway</summary>'
    const ol=document.createElement('ol')
    for(const label of c.path){
      const li=document.createElement('li')
      li.textContent=label
      ol.append(li)
    }
    details.append(ol)
    $('description').append(details)
  }
}
function render(){
  const r=rounds[index],{c,key,picks,bank,done}=r
  topics()
  for(const id of ['description','answers','feedback','actions','pick','variants'])$(id).replaceChildren()
  $('count').textContent=(categories[group]||'Localisation')+' · '+(index+1)+' / '+rounds.length
  title.textContent=atlas&&hidden?'Identify the technique':c.name
  $('figure').innerHTML=clinicalPlate(cases?all.find(a=>a.id===c.plate):c,r.variant)
  $('stimulus').textContent=(atlas&&hidden?'':c.variants?.[r.variant]||c.tap)+(signs?' Finding: '+c.movement+'.':'')
  if(c.variants&&!hidden)for(const name of Object.keys(c.variants))
    button('variants',name,()=>{r.variant=name;render()},name===r.variant)
  $('type').textContent=atlas?'Study plate':games[game]+' · '+rounds.filter(x=>x.done).length+' complete'
  prompt.textContent=atlas?'Examination':({cases:'Which interpretation best fits?',roots:'Select all teaching levels.',nerves:'Choose the sensory input, then the motor output.',path:'Build the arc from stimulus to response.',response:'What response is expected in an adult?',interpret:'What does this finding suggest?'})[game]
  if(atlas||done){
    if(!hidden)describe(c)
    if(atlas)button('actions',hidden?'Show labels':'Hide labels',()=>{hidden=!hidden;render()})
    else{
      prompt.textContent=rounds.every(x=>x.done)?'All topics complete':'Correct'
      $('pick').textContent=key.join(ordered?' → ':' · ')
      button('actions','Retry',()=>{rounds[index]=round(c);render()})
    }
  }else{
    $('pick').textContent=picks.map((a,i)=>(ordered?(i+1)+'. ':'')+a).join(ordered?'\n':' · ')
    for(const [i,item] of bank.entries()){
      const selected=picks.includes(item)
      const b=button('answers',item,()=>{
        if(selected)picks.splice(picks.indexOf(item),1)
        else if(mode==='learn'&&(ordered?key[picks.length]!==item:!key.includes(item))){
          $('feedback').textContent=ordered?'Next: '+key[picks.length]:'Review the stimulus. '+c.note
          return
        }else if(!ordered&&game!=='roots')picks.splice(0,picks.length,item)
        else picks.push(item)
        render()
        const choices=[...$('answers').children]
        ;(choices.slice(i).find(b=>!b.disabled)||choices.find(b=>!b.disabled)||$('actions').firstChild).focus({preventScroll:true})
      },selected)
      b.disabled=ordered&&selected
      b.setAttribute('aria-pressed',String(selected))
    }
    button('actions','Check',()=>{
      const error=ReflexArc.grade(key,picks,ordered)
      if(error){$('feedback').textContent=error+'\n'+c.note;return}
      r.done=true
      if(rounds.every(x=>x.done)){
        try{localStorage.setItem(['neuro.clinical',track,game,group,mode].join('.'),'complete')}catch{}
      }
      render()
      title.focus()
    }).className='primary'
    if(picks.length)button('actions','Undo',()=>{picks.pop();render()})
    if(mode!=='challenge')button('actions','Show answer',()=>{$('feedback').textContent=key.join(ordered?' → ':' · ')})
  }
  button('actions','Next topic →',()=>{
    const next=done?ReflexArc.nextPending(rounds,index):-1
    go(next<0?(index+1)%rounds.length:next)
  })
  const sequence=Object.keys(games)
  button('actions','Next activity →',()=>location.href=url({game:sequence[(sequence.indexOf(game)+1)%sequence.length]}))
}
render()

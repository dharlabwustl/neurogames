'use strict'
const $=id=>document.getElementById(id)
const query=new URLSearchParams(location.search)
const titles={integrated:'Movement → Roots · Sequential',actionRoot:'Movement → Roots · Direct',
  muscleRoot:'Muscle → Roots · Direct',trace:'Plexus · Sequential',tests:'Named tests → Nerves & roots'}
const drill=Object.hasOwn(titles,query.get('drill'))?query.get('drill'):'integrated'
const mode=['practice','challenge'].includes(query.get('mode'))?query.get('mode'):'learn'
const detail=query.get('track')==='detail'
const track=detail?'detail':'essentials'
const page='ls-study.html?drill='+drill
function shuffle(list){
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
}
const rounds=drill==='trace'?LowerStudy.trace(detail,plexus,lowerModel('combined')):LowerStudy.motor(drill,detail)
if(mode!=='learn')shuffle(rounds)
for(const round of rounds){
  round.pos=0
  for(const step of round.steps){
    step.picks=new Set()
    shuffle(step.bank)
  }
}
let index=Math.max(0,rounds.findIndex(r=>r.name===query.get('topic')))
const done=r=>r.pos===r.steps.length
$('home').href+='?track='+track
$('home').textContent+=' · '+(detail?'Anatomy':'Neurology')
document.title=(document.querySelector('h1').textContent=titles[drill])+' · NeuroUnbox'
for(const m of ['learn','practice','challenge']){
  const a=document.createElement('a')
  a.href=page+'&track='+track+'&mode='+m
  a.textContent=m[0].toUpperCase()+m.slice(1)
  if(mode===m)a.setAttribute('aria-current','page')
  $('modes').append(a)
}
function button(parent,label,fn){
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=fn
  $(parent).append(b)
  return b
}
function filter(parent,input){
  const normalize=value=>value.toLowerCase().replace(/peroneus/g,'fibularis').replace(/peroneal/g,'fibular')
  const terms=normalize($(input).value).trim().split(/\s+/)
  for(const b of $(parent).children)b.hidden=!terms.every(t=>normalize(b.textContent).includes(t))
}
$('find').oninput=()=>filter('topics','find')
$('filter').oninput=()=>filter('choices','filter')
function go(i){
  index=i
  $('browse').open=false
  render()
  document.querySelector('h2').focus()
}
function moveStep(delta){
  const r=rounds[index]
  if(delta<0){
    if(r.pos>0)r.pos--
    else if(index>0){
      index--
      rounds[index].pos=Math.max(0,rounds[index].steps.length-1)
    }else return
  }else if(r.pos<r.steps.length-1)r.pos++
  else if(index<rounds.length-1){
    index++
    rounds[index].pos=0
  }else if(r.pos<r.steps.length)r.pos++
  else return
  render()
  document.querySelector('h3').focus()
}
function check(r,s){
  const missing=s.answers.filter(a=>!s.picks.has(a))
  const extra=[...s.picks].filter(a=>!s.answers.includes(a))
  if(missing.length||extra.length){
    $('feedback').textContent=mode==='challenge'?missing.length+' missing · '+extra.length+' incorrect. Revise your choices.':
      [missing.length?'Missing: '+missing.join(', '):'',extra.length?'Not in this group: '+extra.join(', '):''].filter(Boolean).join('\n')
    return
  }
  r.pos++
  if(rounds.every(done)){
    try{localStorage.setItem('neuro.track.'+track+'.'+page+'.'+mode,'complete')}catch{}
  }
  render()
  document.querySelector('h3').focus()
}
function render(){
  const r=rounds[index],s=r.steps[r.pos]
  for(const id of ['topics','choices','actions','feedback','selected'])$(id).replaceChildren()
  rounds.forEach((item,i)=>button('topics',(done(item)?'✓ ':'')+item.name,()=>go(i)))
  filter('topics','find')
  $('position').textContent='Topic '+(index+1)+' of '+rounds.length+' · '+rounds.filter(done).length+' complete'
  document.querySelector('h2').textContent=r.name
  $('hint').textContent=r.hint
  if(!s&&r.note)$('feedback').textContent=r.note
  const diagram=$('diagram')
  diagram.innerHTML=drill==='muscleRoot'?LowerPlates.muscle(r.name):''
  if(['integrated','actionRoot'].includes(drill)){
    const plate=LowerPlates.movementImage(r.name)
    if(plate){
      const img=new Image()
      img.alt=r.name+' · Start on left, finish on right'
      img.onerror=()=>{
        if(img.parentNode!==diagram)return
        diagram.innerHTML=LowerPlates.movement(r.name)
        diagram.append(caption)
      }
      img.src=plate.src
      diagram.append(img)
      const caption=document.createElement('small')
      caption.textContent=plate.cue
      diagram.append(caption)
    }else diagram.innerHTML=LowerPlates.movement(r.name)
  }
  $('plate').hidden=!r.image
  if(r.image){
    $('plate').src='ls-images/'+r.image+'.png'
    $('plate').alt=r.name+' · '+r.hint
  }
  $('trail').textContent=r.steps.slice(0,r.pos).map(step=>'✓ '+step.title+'\n'+step.answers.join(' · ')).join('\n\n')
  $('filter').hidden=!s||s.bank.length<9
  $('filter').value=''
  $('phase').textContent=s?'Step '+(r.pos+1)+' of '+r.steps.length+' · Select all that apply':'✓ Correct'
  document.querySelector('h3').textContent=s?s.title:rounds.every(done)?'All topics complete':'Topic complete'
  if(s){
    function update(){
      $('selected').textContent=s.picks.size?'Selected: '+[...s.picks].join(' · '):''
      for(const b of $('choices').children){
        const on=s.picks.has(b.textContent)
        b.classList.toggle('on',on)
        b.setAttribute('aria-pressed',on)
      }
    }
    for(const text of s.bank)button('choices',text,()=>{
      $('feedback').textContent=''
      if(s.picks.has(text))s.picks.delete(text)
      else if(mode==='learn'&&!s.answers.includes(text)){
        $('feedback').textContent=r.pos===0&&r.assistants?.includes(text)?
          text+' can contribute, but is covered in Anatomy rather than this core set.':
          s.title==='Main movement levels'?text+' is not a main level in this exercise. '+r.note:
          text+' is not a match for '+s.title+' in this teaching pattern.'
      }
      else s.picks.add(text)
      update()
    })
    update()
    const back=button('actions','← Back',()=>moveStep(-1))
    back.disabled=index===0&&r.pos===0
    button('actions','Check',()=>check(r,s)).className='primary'
    const next=button('actions','Next step →',()=>moveStep(1))
    next.disabled=index===rounds.length-1&&r.pos===r.steps.length
    if(mode!=='challenge')button('actions','Show answer',()=>{$('feedback').textContent=s.answers.join(' · ')})
  }
  button('actions','Next topic →',()=>{
    let next=(index+1)%rounds.length
    if(!s&&!rounds.every(done))while(done(rounds[next]))next=(next+1)%rounds.length
    go(next)
  })
  if(!s)button('actions','Retry topic',()=>{r.pos=0;r.steps.forEach(step=>step.picks.clear());render()})
}
for(const el of document.querySelectorAll('h2,h3'))el.tabIndex=-1
render()

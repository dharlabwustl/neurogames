'use strict'
const $=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const detail=params.get('track')==='detail'
const track=detail?'detail':'essentials'
const titles={atlas:'Reflex atlas',roots:'Reflex → Roots',nerve:'Reflex → Nerve',path:'Reflex → Pathway'}
const game=Object.hasOwn(titles,params.get('game'))?params.get('game'):
  params.get('drill')==='reflexRoot'?'roots':'atlas'
const mode=['practice','challenge'].includes(params.get('mode'))?params.get('mode'):'learn'
const atlas=game==='atlas', ordered=game==='path'
const shuffle=items=>{
  const list=[...new Set(items)]
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
}
const lower=document.querySelector('main').hasAttribute('data-lower')
const page=lower?'ls-reflexes.html':'reflexes.html'
if(lower)$('localise').href+='&track='+track+'&mode='+mode
const deck=ReflexArc.deck(detail,lower)
const rounds=(atlas||mode==='learn'?deck:shuffle(deck)).map(c=>{
  const expected=ordered?ReflexArc.pathway(c,detail):game==='nerve'?[c.nerve]:c.roots
  const other=deck.find(x=>x.nerve!==c.nerve)
  const pool=ordered?[...expected,...ReflexArc.pathway(other,detail).slice(0,2),
    'Motor axon · '+other.nerve+' nerve','Ia afferent · '+other.nerve+' nerve',other.movement]:
    lower?(game==='nerve'?[...deck.map(card=>card.nerve),'Common fibular','Superior gluteal']:['L2','L3','L4','L5','S1','S2']):
    game==='nerve'?['Axillary','Median','Ulnar','Radial','Musculocutaneous']:['C5','C6','C7','C8','T1']
  return {c,expected,bank:shuffle(pool),picks:[],done:false}
})
let index=Math.max(0,rounds.findIndex(r=>r.c.id===params.get('topic'))),labels=true
$('home').href+='?track='+track
$('home').textContent+=' · '+(detail?'Anatomy':'Neurology')
document.querySelector('h1').textContent=titles[game]
document.title=titles[game]+' · NeuroUnbox'
function link(id,title,g,m,active){
  const a=document.createElement('a')
  a.href=page+'?game='+g+'&track='+track+'&mode='+m
  a.textContent=title
  if(active)a.setAttribute('aria-current','page')
  $(id).append(a)
}
for(const [g,title] of Object.entries(titles))link('games',title,g,mode,g===game)
const clinical=document.createElement('a')
clinical.href='clinical-reflexes.html?group=skin&track='+track+'&mode='+mode
clinical.textContent='Clinical reflexes & signs →'
$('games').append(clinical)
if(!atlas)for(const m of ['learn','practice','challenge'])link('modes',m[0].toUpperCase()+m.slice(1),game,m,m===mode)
function button(id,text,action,on=false){
  const b=document.createElement('button')
  b.textContent=text
  b.onclick=action
  if(on)b.className='on'
  $(id).append(b)
  return b
}
function render(){
  const {c,picks,expected,bank,done}=rounds[index]
  const reveal=atlas?labels:done
  for(const id of ['options','commands','cards','info','route','result'])$(id).replaceChildren()
  $('picture').src=c.image
  $('picture').alt=c.tap
  $('motion').setAttribute('d',reveal&&c.arrow?c.arrow:'')
  $('progress').textContent=(atlas?'PLATE ':'REFLEX ')+(index+1)+' / '+rounds.length
  document.querySelector('h2').textContent=atlas&&!labels?'Identify the reflex':c.name+' reflex'
  if(atlas){
    rounds.forEach(({c},i)=>button('cards',labels?c.name:'Plate '+(i+1),()=>{index=i;render()},i===index))
    button('commands',labels?'Hide labels':'Show labels',()=>{labels=!labels;render()})
    button('commands','Next →',()=>{index=(index+1)%rounds.length;render()})
    if(!labels)return
    $('info').innerHTML='<p>'+c.tap+'</p><dl><dt>Response ↗</dt><dd>'+c.movement+'</dd><dt>Muscle</dt><dd>'+c.muscle+'</dd><dt>Peripheral nerve</dt><dd>'+c.nerve+' nerve</dd><dt>'+(detail?'Segmental range':'Key examination levels')+'</dt><dd>'+c.roots.join('–')+'</dd></dl>'
    if(c.note)$('info').innerHTML+='<p>'+c.note+'</p>'
    if(detail)$('info').innerHTML+='<p>Parallel circuit: Ia input activates an inhibitory interneuron, reducing motor drive to the '+c.opposite+'.</p>'
    return
  }
  const pending=ReflexArc.nextPending(rounds,index)
  const nextGame={roots:'nerve',nerve:'path',path:'roots'}[game]
  function navigation(){
    if(!done||pending!==-1){
      button('commands','Next reflex →',()=>{
        index=done?pending:(index+1)%rounds.length
        render()
        $('commands').firstChild.focus({preventScroll:true})
      })
    }
    button('commands','Next game: '+titles[nextGame].split(' → ')[1]+' →',()=>{
      location.href=page+'?game='+nextGame+'&track='+track+'&mode='+mode
    })
  }
  $('info').textContent=ordered?'Start with the tap site, then choose the muscle whose spindles stretch. Continue to the movement.':
    game==='nerve'?'Which nerve or division pattern carries this reflex?':
    detail?'Select all levels in the anatomical reflex range.':'Select the key bedside level or levels.'
  if(mode==='learn')$('info').textContent+=' '+c.tap
  if(ordered)for(const step of picks){
    const li=document.createElement('li')
    li.textContent=step
    if(done||mode==='learn')li.className=expected.indexOf(step)<expected.indexOf('Alpha motor neuron')?'in':'out'
    $('route').append(li)
  }
  if(done){
    $('result').textContent='Correct · '+c.nerve+' nerve · '+c.roots.join('–')+'\n'+c.movement
    if(c.note)$('result').textContent+='\n'+c.note
    if(ordered)$('result').textContent+='\nParallel pathway: Ia afferent → inhibitory interneuron → reduced drive to '+c.opposite+'.'
    if(pending===-1){
      $('result').textContent+='\nAll '+rounds.length+' reflexes complete.'
      try{localStorage.setItem('neuro.track.'+track+'.'+page+'?game='+game+'.'+mode,'complete')}catch{}
      button('commands','Play again',()=>location.reload())
    }
    navigation()
    return
  }
  for(const [i,item] of bank.entries()){
    const selected=picks.includes(item)
    const b=button('options',item,()=>{
      if(mode==='learn'&&!selected&&(ordered?expected[picks.length]!==item:!expected.includes(item))){
        $('result').textContent=ordered?'Next: '+expected[picks.length]+'.':item+' is not a match. Review the '+c.muscle+' supply.'
        return
      }
      if(selected)picks.splice(picks.indexOf(item),1)
      else picks.push(item)
      render()
      const buttons=$('options').children
      const next=[...buttons].find((b,j)=>j>=i&&!b.disabled)||[...buttons].find(b=>!b.disabled)
      ;(next||$('commands').firstChild).focus({preventScroll:true})
    },selected)
    b.setAttribute('aria-pressed',selected)
    b.disabled=ordered&&selected
  }
  button('commands','Check',()=>{
    const error=ReflexArc.grade(expected,picks,ordered)
    if(error){$('result').textContent=error;return}
    rounds[index].done=true
    render()
    $('commands').firstChild.focus()
  }).className='primary'
  if(picks.length)button('commands','Undo',()=>{picks.pop();render()})
  if(mode!=='challenge')button('commands','Show answer',()=>{$('result').textContent=expected.join(ordered?' → ':', ')})
  navigation()
}
render()

const {muscles,actions,labels,matches,paths} = Motor
const modes = [
  ['Name the movement','Read the poses from left to right, or use the movement cue.'],
  ['Muscle → movement','Recall the selected actions of one muscle.'],
  ['Movement → muscles','Find the muscles that work together.'],
  ['Muscle → nerve','Identify the supply, including dual innervation.'],
  ['Nerve → muscles','Collect the muscle groups supplied by one nerve.'],
  ['Pack the roots','Recall the typical spinal contributions to each nerve.'],
  ['Trace the supply','Rebuild the route to a motor nerve, then identify its muscles.'],
  ['Grand Challenge','Combine movement, muscle, nerve and root recall in one round.']
]
const app = document.querySelector('#app')
const mode = Number(location.search.slice(1))-1
const key = i=>'neuro.motor.best.'+i
const list = ids=>ids.map(id=>labels[id]).join(' · ')
const pool = muscles.map(m=>m.id)
const moves = Object.keys(actions)
function shuffle(items) {
  const a = [...items]
  for(let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function best(i) {
  try { return localStorage.getItem(key(i)) || '—' } catch { return '—' }
}
function menu() {
  app.innerHTML = `<h1>Motor anatomy</h1><p>Phase 2 · 51 muscle entries, 35 actions and 14 motor nerves. Choose a short round. Best first-try scores stay on this device.</p>
    <section class="grid">${modes.map(([title,desc],i)=>`
      <a class="tile" href="motor.html?${i+1}"><small>0${i+1} · BEST ${best(i)}</small>
      <strong>${title}</strong><span>${desc}</span></a>`).join('')}</section>
    <details><summary>Study guide · Find a muscle, action or nerve</summary>
    <input type="search" aria-label="Search motor reference" placeholder="Try deltoid, wrist or radial nerve">
    <div id="guide"></div></details>`
  const search=app.querySelector('input')
  function reference() {
    const cards=muscles.map(m=>`<article><strong>${m.name}</strong><p>${list(m.actions)}</p>
      ${m.nerves.map(n=>labels[n]+' · nerve roots: '+Plexus.byId[n].levels.join(', ').toUpperCase()).join('<br>')}</article>`)
    document.getElementById('guide').innerHTML=cards.filter(card=>card.toLowerCase().includes(search.value.trim().toLowerCase())).join('') || 'No matching entries.'
  }
  search.oninput=reference
  reference()
}
function question(title,task,answer,bank,visual) {
  const others = shuffle(bank.filter(id=>!answer.includes(id))).slice(0,Math.max(3,6-answer.length))
  return {title,task,answer,options:shuffle([...answer,...others]),visual}
}
function deck(i) {
  switch(i) {
    case 0: return Object.keys(cues).map(id=>question('What movement is shown?','Choose one action.',[id],moves,id))
    case 1: return muscles.map(m=>question(m.name,'Select the actions listed for this muscle.',m.actions,moves))
    case 2: return moves.map(id=>question(labels[id],'Select the muscles listed for this action.',matches('actions',id),pool,id))
    case 3: return muscles.map(m=>question(m.name,'Select the supplying nerve(s).',m.nerves,Motor.nerves))
    case 4: return Motor.nerves.map(id=>question(labels[id],'Select the muscles supplied by this nerve.',matches('nerves',id),pool))
    case 5: return Motor.nerves.map(id=>question(labels[id],'Select the roots of the whole nerve, not an individual muscle.',Plexus.byId[id].levels,Plexus.roots))
    case 6: return shuffle(paths).slice(0,4).flatMap(path=>{
      const nerve = path.at(-1)
      const steps = path.slice(1,-1)
      const target = deck(4).find(q=>q.title===labels[nerve])
      if(!steps.length) return [{...target,title:list(path)}]
      return [{...question(list([path[0],nerve]),'Choose intervening structures in order from root to nerve.',steps,
        Plexus.parts.filter(n=>!Object.hasOwn(supplies,n.id)).map(n=>n.id)),ordered:true},target]
    })
    case 7: return shuffle([0,1,2,3,4,5].flatMap(j=>shuffle(deck(j)).slice(0,2)))
  }
}
let rounds,index,score,selected,attempted,solved
function start(retry) {
  rounds = retry || (mode>=6 ? deck(mode) : shuffle(deck(mode)).slice(0,mode===0?12:10))
  index=score=0
  render()
}
function render() {
  const q=rounds[index]
  if(!q) return finish()
  selected=[]
  attempted=solved=false
  const cue=cues[q.visual]
  const picture=cue && q.visual!=='opposition'
  app.innerHTML=`<h1 tabindex="-1">${modes[mode][0]}</h1>
    <div class="bar"><small>${index+1} / ${rounds.length}</small><span>First try · ${score}</span></div>
    <progress value="${index}" max="${rounds.length}"></progress>
    <article><h2>${q.title}</h2>
    ${picture?`<img src="movements/${q.visual}.webp" alt="Start on left, finish on right. ${cue}">`:''}
    ${cue?`<details ${picture?'':'open'}><summary>Movement cue</summary>${cue}</details>`:''}
    <p>${q.task} <b id="count"></b></p>
    ${q.options.length>8?'<input type="search" placeholder="Filter names…" aria-label="Filter names">':''}
    <div class="grid" id="choices"></div>
    <div id="feedback" role="status"></div>
    <div class="bar"><button class="primary" id="check">Check answer</button>
    <button id="show">Show answer</button><button id="next" disabled>Next →</button></div></article>`
  const find=id=>document.getElementById(id)
  const feedback=find('feedback')
  const search=app.querySelector('input')
  const buttons=q.options.map(id=>{
    const b=document.createElement('button')
    find('choices').append(b)
    b.onclick=()=>{
      if(solved) return
      selected=selected.includes(id)?selected.filter(x=>x!==id):q.answer.length===1?[id]:[...selected,id]
      feedback.textContent=''
      paint()
    }
    return b
  })
  function paint(mark=false) {
    find('count').textContent=selected.length+' / '+q.answer.length+' selected'
    buttons.forEach((b,i)=>{
      const id=q.options[i], pos=selected.indexOf(id), expected=q.answer.indexOf(id)
      const chosen=pos>=0
      b.hidden=!!search && !labels[id].toLowerCase().includes(search.value.trim().toLowerCase())
      b.setAttribute('aria-pressed',chosen)
      let prefix=chosen?(q.ordered?(pos+1)+'. ':'✓ '):''
      b.className=''
      if(mark && (chosen || expected>=0)) {
        const status=!chosen?'Missing':expected<0?'Wrong':q.ordered && pos!==expected?'Wrong order':'Correct'
        b.className=status==='Correct'?'good':status==='Missing'?'miss':'bad'
        prefix=status+' · '+prefix
      }
      b.textContent=prefix+labels[id]
    })
  }
  if(search) search.oninput=()=>paint(attempted && !!feedback.textContent)
  function check(reveal) {
    const result=Plexus.compare(q.answer,selected)
    const ok=result.ok && (!q.ordered || q.answer.every((id,i)=>selected[i]===id))
    if(!attempted && !reveal && ok) {score++;q.first=true}
    attempted=true
    solved=ok || reveal
    if(search) {search.value='';search.disabled=solved}
    paint(true)
    feedback.textContent=(reveal?'Answer shown. ':ok?'Correct. ':'Review the marked choices and try again. ')+
      (solved || q.ordered ? q.answer.map(id=>labels[id]).join(q.ordered?' → ':' · '):'')+
      (result.extra.length?' Not in this set: '+list(result.extra)+'.':'')+
      (result.missing.length?' Missing: '+list(result.missing)+'.':'')
    if(solved) {
      const muscle=muscles.find(m=>m.name===q.title)
      if(muscle) feedback.textContent+=' — '+muscle.name+': '+list(muscle.nerves)+' → '+list(muscle.actions)+'.'
      if(q.visual) feedback.textContent+=' — '+labels[q.visual]+': '+list(matches('actions',q.visual))+'.'
      app.querySelector('.bar span').textContent='First try · '+score
      buttons.forEach(b=>b.disabled=true)
      find('show').disabled=find('check').disabled=true
      find('next').disabled=false
      find('next').focus()
    }
  }
  find('check').onclick=()=>check(false)
  find('show').onclick=()=>check(true)
  find('next').onclick=()=>{index++;render()}
  paint()
  app.querySelector('h1').focus()
  window.scrollTo(0,0)
}
function finish() {
  const percent=Math.round(100*score/rounds.length)
  if(!rounds.review) {
    try {localStorage.setItem(key(mode),Math.max(parseInt(best(mode))||0,percent)+'%')} catch {}
  }
  const missed=rounds.filter(q=>!q.first)
  app.innerHTML=`<h1>Round complete</h1><article><h2>${score} / ${rounds.length} on the first try</h2>
    <p>${missed.length} to review · Best full round: ${best(mode)}</p>
    <div class="bar"><button class="primary">New round</button>${missed.length?'<button id="retry">Retry missed</button>':''}</div></article>`
  app.querySelector('button').onclick=()=>start()
  if(missed.length) document.querySelector('#retry').onclick=()=>{missed.review=true;start(missed)}
  app.querySelector('button').focus()
}
if(modes[mode]) start()
else menu()

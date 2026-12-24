function checkTrace(lesson,picks) {
  const {steps,extras}=lesson
  const i=picks.findIndex((value,index)=>value!==steps[index]?.[1])
  if(i>=0) {
    const clue=steps[i] ? steps[i][0]+': '+steps[i][2] : 'The selected route has already ended.'
    return {correct:false,text:'Step '+(i+1)+' · '+picks[i]+(extras.includes(picks[i])?' is outside this route. ':' is out of sequence. ')+clue}
  }
  const correct=picks.length===steps.length
  return {correct,text:correct?'Correct. Now explain why each step belongs here.':'Correct so far. '+(steps.length-picks.length)+' steps remain.'}
}

function gradeStations(example,picks) {
  return example.slice(1,4).map((expected,i)=>picks[i]===undefined?'Unanswered':picks[i]===expected?'Correct':'Reconsider')
}

function shuffled(values) {
  const order=[...values]
  for(let i=order.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}

function labSources(id) {
  const chapters=[
    ['colour fields fundus','Visual pathways','NBK553189'],
    ['light swing near lids pursuit oblique saccades cover','Ocular motor examination','NBK406'],
    ['sensation jaw jerk blink','Trigeminal nerve','NBK384'],
    ['face taste blink','Facial nerve and taste','NBK385'],
    ['hearing fork','Auditory pathways','NBK537359'],
    ['vor hints balance','Vestibular pathways','NBK10987'],
    ['palate voice gag airway swallow','Glossopharyngeal and vagus nerves','NBK386'],
    ['shrug turn','Accessory nerve','NBK387'],
    ['speech tongue','Cranial nerve testing','NBK585066']
  ]
  return chapters.filter(([ids])=>ids.split(' ').includes(id)).map(([,name,code])=>[name,'https://www.ncbi.nlm.nih.gov/books/'+code+'/'])
}

function mountCranialLab() {
  const get=id=>document.getElementById(id)
  const id=new URLSearchParams(location.search).get('id')
  const row=examRows.find(item=>item.id===id)
  if(!row || !Object.hasOwn(labs,id)) {
    document.querySelector('h1').textContent='Choose a lab from the examination table'
    return
  }
  const lesson=labs[id]
  const {steps,task,cases}=lesson
  document.title=row.name+' · Trace it from memory · NeuroUnbox'
  document.querySelector('h1').textContent=row.name
  get('lab').hidden=false
  get('back').href='cranial-exam.html#'+id
  get('explore').href='cranial-pathway.html?id='+id
  get('prompt').textContent=row.prompt
  get('task').textContent=task
  get('drill').textContent=task+' Choose '+steps.length+' steps in order, leaving out two distractors.'
  const sources=new Map([...labSources(id),...row.refs.map(n=>examSources[n-1])].map(([name,url])=>[url,name]))
  for(const [url,name] of sources) {
    const link=document.createElement('a')
    link.href=url
    link.textContent=name
    get('references').append(link)
  }
  function level(advanced) {
    get('essential').hidden=advanced
    get('challenge').hidden=!advanced
    get('advanced').setAttribute('aria-pressed',advanced)
    get('basic').setAttribute('aria-pressed',!advanced)
  }
  get('basic').onclick=()=>level(false)
  get('advanced').onclick=()=>level(true)

  mountPrediction(id,get,shuffled)
  const questions=teaching[id].split('|')
  const memory=questions.pop()
  const reflex=reflexes[id]
  const initial=id==='swing'?1:0
  const modes=reflex?['Stimulate left','Stimulate right']:['Main route',...contrasts[id].conditions]
  const progress=modes.map(()=>({current:0,opened:new Set()}))
  let mode=reflex?initial:0
  const mirror=text=>text.replace(/\b(left|right)\b/gi,s=>({Left:'Right',Right:'Left',left:'right',right:'left'})[s])
  modes.forEach((label,index)=>{
    const b=document.createElement('button')
    b.textContent=label
    b.onclick=()=>{mode=index;showStep(progress[mode].current)}
    get('switches').append(b)
  })
  function showStep(i,focus=false){
    const state=progress[mode]
    state.current=i
    const {opened}=state
    const swap=reflex&&mode!==initial
    const compare=!reflex&&mode>0
    const route=compare?contrasts[id].rows.map(row=>[row[0],row[mode],row[3]]):
      swap?steps.map(step=>step.map(mirror)):steps
    const [cue,name,explanation]=route[i]
    const visible=opened.has(i)
    const total=route.length
    get('task').textContent=compare?'Follow the comparison: '+modes[mode]+'.':swap?mirror(task):task
    get('count').textContent=(compare?'Compare':'Must know')+' · '+(i+1)+' / '+total
    get('question').textContent=compare?modes[mode]+' · '+cue+'?':swap?mirror(questions[i]):questions[i]
    get('explain').innerHTML=visible?'<strong>'+name+'</strong><p>'+explanation+'</p><small>'+(compare?'Contrast: '+modes[3-mode]+' → '+contrasts[id].rows[i][3-mode]:memory)+'</small>':''
    get('reveal').textContent=visible?'Hide answer':'Reveal answer'
    get('reveal').setAttribute('aria-expanded',visible)
    get('prev').disabled=i===0
    get('next').disabled=i===total-1
    Array.from(get('switches').children).forEach((b,j)=>b.setAttribute('aria-pressed',mode===j))
    let stage=0
    while(stage<=i&&opened.has(stage))stage++
    get('drawing').innerHTML=reflex?reflexDrawing(id,mode,0,stage,total):(!compare&&projection(id,opened,i,steps))||stimulusSketch(id,compare?mode-1:0,stage===total)
    get('route').textContent=route.map((r,j)=>opened.has(j)?r[1]:'…').join(' → ')
    get('diagram').replaceChildren()
    route.forEach((r,j)=>{
      const b=document.createElement('button')
      b.textContent=(j+1)+(opened.has(j)?' ✓':'')
      b.dataset.open=opened.has(j)
      b.setAttribute('aria-label','Step '+(j+1)+(opened.has(j)?': '+r[1]:''))
      if(j===i)b.setAttribute('aria-current','step')
      b.onclick=()=>showStep(j,true)
      get('diagram').append(b)
    })
    if(focus)get('question').focus()
  }
  get('reveal').onclick=()=>{
    const {current,opened}=progress[mode]
    if(opened.has(current))opened.delete(current)
    else opened.add(current)
    showStep(current)
  }
  get('prev').onclick=()=>showStep(progress[mode].current-1,true)
  get('next').onclick=()=>showStep(progress[mode].current+1,true)
  get('hide').onclick=()=>{progress[mode].opened.clear();showStep(0,true)}
  showStep(0)

  const names=steps.map(step=>step[1])
  const picks=[]
  function refresh() {
    get('trail').textContent=picks.join(' → ') || 'Your route starts here.'
    get('result').textContent=''
    get('check').disabled=get('undo').disabled=!picks.length
    for(const b of get('bank').children) b.disabled=picks.includes(b.textContent)
  }
  function restart() {
    picks.length=0
    get('bank').replaceChildren()
    for(const name of shuffled([...names,...lesson.extras])) {
      const button=document.createElement('button')
      button.textContent=name
      button.onclick=()=>{picks.push(name);refresh()}
      get('bank').append(button)
    }
    refresh()
  }
  get('undo').onclick=()=>{picks.pop();refresh()}
  get('reset').onclick=restart
  get('answer').onclick=()=>{get('result').textContent='Reference: '+names.join(' → ')}
  get('check').onclick=()=>{get('result').textContent=checkTrace(lesson,picks).text}
  restart()

  const labels=['Best fit','Anatomical explanation','Associated finding']
  const attempts=[[],[]]
  const checked=[false,false]
  let active=0
  const stations=labels.map((label,i)=>{
    const block=document.createElement('div')
    block.className='station'
    block.setAttribute('role','group')
    block.setAttribute('aria-label',label)
    block.innerHTML='<strong>'+(i+1)+' · '+label+'</strong>'
    for(const option of shuffled(cases.map(example=>example[i+1]))) {
      const b=document.createElement('button')
      b.textContent=option
      b.onclick=()=>{
        attempts[active][i]=option
        checked[active]=false
        paint()
      }
      block.append(b)
    }
    block.append(document.createElement('p'))
    get('stations').append(block)
    return block
  })
  function paint() {
    const example=cases[active]
    const answers=attempts[active]
    const marks=gradeStations(example,answers)
    get('scenario').textContent=example[0]
    get('first').setAttribute('aria-pressed',active===0)
    get('second').setAttribute('aria-pressed',active===1)
    get('earlier').disabled=active===0
    get('later').disabled=active===1
    stations.forEach((block,i)=>{
      for(const b of block.querySelectorAll('button')) b.setAttribute('aria-pressed',answers[i]===b.textContent)
      block.querySelector('p').textContent=checked[active]?marks[i]:''
    })
    get('score').textContent=checked[active]?marks.filter(m=>m==='Correct').length+' / 3 correct. '+
      (marks.includes('Unanswered')?'Complete all three stations for the explanation.':example[4]):''
  }
  function select(i) {active=i;paint()}
  get('first').onclick=get('earlier').onclick=()=>select(0)
  get('second').onclick=get('later').onclick=()=>select(1)
  get('grade').onclick=()=>{checked[active]=true;paint()}
  get('clear').onclick=()=>{attempts[active]=[];checked[active]=false;paint()}
  get('compare').onclick=()=>{
    get('score').textContent=cases.map((c,i)=>'Case '+(i?'B':'A')+': '+c.slice(1,4).join(' · ')+'\n'+c[4]).join('\n\n')
  }
  paint()
  const cards=[deeper[id]]
  if(id==='light'||id==='swing')cards.push(...pupilRounds)
  else if(reflexes[id]){
    const [,organ,input,output]=reflexes[id]
    cards.push(
      ['Both sides respond to right stimulation only. Why not blame both motor nerves?',
        'One stimulus already activated both outputs. The failed condition points to left '+input+' input in this simplified arc.'],
      ['What if only the right '+organ+' responds, regardless of stimulus side?',
        'Each input can recruit the right response. Consider the left '+output+' pathway or its effector. A missing response alone is not a diagnosis.'])
  }else{
    const {conditions,rows}=contrasts[id]
    for(const [label,a,b,why] of rows)cards.push([
      label+' · What changes when you switch from “'+conditions[0]+'” to “'+conditions[1]+'”?',
      a+' → '+b+'. '+why])
  }
  for(const [observation,fit,site,finding,why] of cases)cards.push([observation+' What would you predict next?',fit+' · '+site+'. '+finding+'. '+why])
  let card=0
  function showCard(index){
    card=index
    get('roundCount').textContent='CLINICAL REASONING · '+(index+1)+' / '+cards.length
    get('followup').textContent=cards[index][0]
    get('reason').innerHTML='<p>'+cards[index][1]+'</p>'+(index===0?'<strong>Connect it to the examination</strong><p>'+row.pathway+'</p>':'')
    get('reason').hidden=true
    get('why').textContent='Reveal answer'
    get('why').setAttribute('aria-expanded','false')
    get('priorCard').disabled=index===0
    get('nextCard').disabled=index===cards.length-1
  }
  get('priorCard').onclick=()=>showCard(card-1)
  get('nextCard').onclick=()=>showCard(card+1)
  showCard(0)
  get('why').onclick=()=>{
    const open=get('reason').hidden
    get('reason').hidden=!open
    get('why').setAttribute('aria-expanded',open)
    get('why').textContent=open?'Hide answer':'Reveal answer'
  }
}
if(typeof module!=='undefined') module.exports={checkTrace,gradeStations}
else mountCranialLab()

const NamedTests=(()=>{
  const motor=typeof module==='undefined'?Motor:require('./motor-model.js')
  const tests=[
    ['froment','Froment sign','Hold paper in a lateral pinch without bending the thumb tip.','adductor-pollicis'],
    ['pinch','OK sign','Form a tip-to-tip circle with thumb and index finger. Focus on thumb tip flexion.','flexor-pollicis-longus'],
    ['wall','Wall push-up','Push against a wall and observe the medial scapular border.','serratus-anterior'],
    ['jobe','Jobe empty-can test','Resist downward pressure with arms elevated in the scapular plane and thumbs down.','supraspinatus'],
    ['lift','Gerber lift-off test','Lift the back of the hand away from the lower back.','subscapularis']
  ].map(([id,name,cue,slug])=>{
    const muscle='muscle-'+slug
    const nerves=id==='pinch'?['ain']:motor.relations.muscleNerve[muscle]
    return {id,name,cue,muscle,nerves,roots:motor.relations.muscleRoot[muscle],image:'test-images/'+id+'.png'}
  })
  const deck=detail=>tests.slice(0,detail?5:3)
  function grade(test,selected){
    const answer=[...test.nerves,...test.roots]
    return {missing:answer.filter(id=>!selected.includes(id)),extra:selected.filter(id=>!answer.includes(id))}
  }
  return {deck,grade}
})()
if(typeof module!=='undefined')module.exports=NamedTests
else {
  const params=new URLSearchParams(location.search)
  const detail=params.get('track')==='detail'
  const tests=NamedTests.deck(detail)
  const names={...Motor.labels,ain:'Anterior interosseous nerve (median branch)'}
  const nerveIds=[...new Set([...tests.flatMap(t=>t.nerves),'radial','axillary','musculocutaneous'])]
  const main=document.querySelector('main')
  const dialog=document.getElementById('preview')
  function attachPreview(field,test){
    const button=document.createElement('button')
    button.type='button'
    button.className='test-preview'
    button.textContent=test.name+' 📷'
    button.setAttribute('aria-label','View illustration: '+test.name)
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-keyshortcuts','Shift+F10')
    function open(event){
      event.preventDefault()
      if(dialog.open)return
      button.focus({preventScroll:true})
      document.getElementById('preview-title').textContent=test.name
      const image=dialog.querySelector('img')
      image.alt=test.name+' — test position'
      image.src=test.image
      document.getElementById('caption').textContent=test.cue
      dialog.showModal()
    }
    button.onclick=button.oncontextmenu=open
    button.onkeydown=event=>{
      if(event.key==='ContextMenu'||(event.shiftKey&&event.key==='F10'))open(event)
    }
    field.querySelector('legend').replaceChildren(button)
  }
  const buttons=[...document.querySelectorAll('[data-mode]')]
  const states=new Map()
  const label=id=>names[id]||Plexus.byId[id].name
  function shuffle(list){
    const copy=[...list]
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[copy[i],copy[j]]=[copy[j],copy[i]]
    }
    return copy
  }
  function render(mode){
    params.set('mode',mode)
    history.replaceState(null,'','?'+params)
    for(const button of buttons)button.setAttribute('aria-pressed',button.dataset.mode===mode)
    if(!states.has(mode))states.set(mode,{index:0,items:mode==='learn'?tests:shuffle(tests),answers:new Map()})
    const state=states.get(mode)
    const batch=mode==='challenge'?state.items:[state.items[state.index]]
    const last=mode==='challenge'||state.index===tests.length-1
    main.innerHTML=mode==='challenge'?'':'<strong>Test '+(state.index+1)+' of '+tests.length+'</strong>'
    const fields=batch.map(test=>{
      const field=document.createElement('fieldset')
      field.innerHTML='<legend>'+test.name+'</legend>'
      if(mode!=='challenge')field.innerHTML+='<p>'+test.cue+'</p>'
      if(mode==='learn')field.innerHTML+='<p>Target: '+label(test.muscle)+'</p>'
      for(const [group,ids] of [['Nerve supply',shuffle(nerveIds)],['Muscle roots',Plexus.roots]]){
        field.innerHTML+='<p><b>'+group+'</b></p>'
        for(const id of ids)field.innerHTML+='<label><input type="checkbox" value="'+id+'">'+label(id)+'</label>'
      }
      field.innerHTML+='<output></output>'
      attachPreview(field,test)
      for(const input of field.querySelectorAll('input'))input.checked=state.answers.get(test.id)?.includes(input.value)||false
      field.onchange=()=>{
        state.answers.set(test.id,[...field.querySelectorAll(':checked')].map(input=>input.value))
        field.querySelector('output').textContent=''
        next.disabled=true
      }
      main.append(field)
      return field
    })
    const check=document.createElement('button'),next=document.createElement('button')
    check.textContent='Check answers'
    next.textContent=last?'Finish':'Next test →'
    next.disabled=true
    main.append(check,' ',next)
    check.onclick=()=>{
      let correct=true
      batch.forEach((test,i)=>{
        const {missing,extra}=NamedTests.grade(test,state.answers.get(test.id)||[])
        const errors=[]
        if(extra.length)errors.push('Remove: '+extra.map(label).join(', '))
        if(missing.length)errors.push('Missing: '+missing.map(label).join(', '))
        if(errors.length)correct=false
        fields[i].querySelector('output').textContent=(errors.length?errors.join('. '):'Correct')+
          '. '+label(test.muscle)+' → '+test.nerves.map(label).join(', ')+' · '+test.roots.map(label).join(', ')
      })
      next.disabled=!correct
      if(correct)next.focus()
      else fields.find(field=>!field.querySelector('output').textContent.startsWith('Correct')).scrollIntoView({block:'nearest'})
    }
    next.onclick=()=>{
      if(!last){
        state.index++
        render(mode)
        main.querySelector('input').focus()
        return
      }
      try{localStorage.setItem('neuro.track.'+(detail?'detail':'essentials')+'.named-tests.html.'+mode,'complete')}catch{}
      states.delete(mode)
      main.innerHTML='<h2>All '+tests.length+' tests complete</h2><button>Repeat</button>'
      main.querySelector('button').onclick=()=>render(mode)
      main.querySelector('button').focus()
    }
  }
  for(const button of buttons)button.onclick=()=>render(button.dataset.mode)
  render(buttons.find(b=>b.dataset.mode===params.get('mode'))?.dataset.mode||'learn')
}

function shuffled(items){
  const copy=[...items]
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}

function questions(bank,targets=bank){
  return shuffled(targets).map(target=>{
    const others=shuffled(bank.filter(m=>m.id!==target.id))
    // Prefer plausible alternatives from the same anatomical group.
    const nearby=others.filter(m=>m.area===target.area)
    const pool=nearby.concat(others.filter(m=>m.area!==target.area))
    return {id:target.id,options:shuffled([target,...pool.slice(0,3)]).map(m=>m.id)}
  })
}

function startQuiz(bank){
  const get=id=>document.getElementById(id)
  const muscles=new Map(bank.map(m=>[m.id,m]))
  const key='neuro.muscleQuiz.v1'
  const letters='ABCD'
  const fresh=targets=>({round:questions(bank,targets),answers:[],index:0})
  let state
  try{state=JSON.parse(localStorage.getItem(key))}catch{}
  if(!state?.round?.length || !state.round.every(q=>q.options.includes(q.id)&&q.options.every(id=>muscles.has(id))))state=fresh()

  function render(){
    const {round,answers,index}=state
    const q=round[index]
    const answer=answers[index]
    const missed=answers.filter((id,i)=>id!==round[i].id)
    const score=answers.length-missed.length
    try{localStorage.setItem(key,JSON.stringify(state))}catch{}
    get('score').textContent=score+' correct'
    get('position').textContent=q?'Question '+(index+1)+' / '+round.length:'Complete'
    get('meter').max=round.length
    get('meter').value=answers.length
    get('choices').replaceChildren()
    get('next').hidden=!!q&&!answer
    get('review').hidden=!!q||!missed.length
    get('next').textContent=!q?'New quiz':index===round.length-1?'See results':'Next →'
    if(!q){
      get('question').textContent=score+' of '+round.length+' correct'
      get('result').textContent=missed.length?missed.length+' to review.':'All correct!'
      return
    }
    get('question').textContent=muscles.get(q.id).name
    get('result').textContent=answer?
      (answer===q.id?'Correct!':'You chose '+muscles.get(answer).name+'. Correct: '+letters[q.options.indexOf(q.id)]+'.'):
      'Which image shows this muscle?'
    q.options.forEach((id,i)=>{
      const button=document.createElement('button')
      const img=new Image()
      const badge=document.createElement('b')
      badge.textContent=letters[i]
      img.alt='Highlighted muscle '+letters[i]
      img.src=muscles.get(id).image
      button.append(badge,img)
      button.disabled=!!answer
      if(answer){
        const caption=document.createElement('span')
        button.className=id===q.id?'correct':id===answer?'wrong':''
        caption.textContent=(id===q.id?'✓ Correct · ':id===answer?'✗ Your choice · ':'')+muscles.get(id).name
        button.append(caption)
      }
      button.onclick=()=>{
        if(state.answers[state.index])return
        state.answers.push(id)
        render()
        get('next').focus()
      }
      get('choices').append(button)
    })
  }
  function showQuestion(){
    render()
    get('question').focus()
  }
  get('next').onclick=()=>{
    if(state.index===state.round.length)state=fresh()
    else state.index++
    showQuestion()
  }
  get('review').onclick=()=>{
    const targets=state.round.filter((q,i)=>q.id!==state.answers[i]).map(q=>muscles.get(q.id))
    state=fresh(targets)
    showQuestion()
  }
  document.addEventListener('keydown',event=>{
    if(event.repeat||event.altKey||event.metaKey||event.ctrlKey)return
    const index=letters.indexOf(event.key.toUpperCase())
    if(index>=0)get('choices').children[index]?.click()
  })
  render()
}
if(typeof module!=='undefined')module.exports=questions
else startQuiz(Motor.muscles)

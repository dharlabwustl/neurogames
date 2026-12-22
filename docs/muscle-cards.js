function muscleDeck(muscles,saved={}){
  const cards=new Map(muscles.map(m=>[m.id,m]))
  const order=[...new Set([...(Array.isArray(saved?.order)?saved.order:[]),...cards.keys()])].filter(id=>cards.has(id))
  const marks={}
  for(const id of order){
    if(['again','known'].includes(saved?.marks?.[id]))marks[id]=saved.marks[id]
  }
  const missed=()=>order.filter(id=>marks[id]==='again')
  let review=!!saved?.review && missed().length>0
  const list=()=>review?missed():order
  let current=list().includes(saved?.current)?saved.current:list()[0]
  function move(step){
    const ids=list()
    current=ids[(ids.indexOf(current)+step+ids.length)%ids.length]
  }
  function mark(value){
    const id=current
    move(1)
    marks[id]=value
    if(review && !missed().length){
      review=false
      move(1)
    }
  }
  function toggle(){
    review=!review && missed().length>0
    if(review)current=missed()[0]
  }
  function shuffle(){
    for(let i=order.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[order[i],order[j]]=[order[j],order[i]]
    }
    current=list()[0]
  }
  return {move,mark,toggle,shuffle,missed,list,card:()=>cards.get(current),
    snapshot:()=>({order,current,marks,review})}
}

function startImageCards(cards,key,showCard){
  const get=id=>document.getElementById(id)
  let saved,turned=false
  try{saved=JSON.parse(localStorage.getItem(key))}catch{}
  const deck=muscleDeck(cards,saved)
  const card=get('card')
  function render(){
    const state=deck.snapshot()
    const ids=deck.list()
    const item=deck.card()
    const known=Object.values(state.marks).filter(v=>v==='known').length
    const missed=deck.missed().length
    get('position').textContent=(state.review?'Missed ':'Card ')+(ids.indexOf(state.current)+1)+' / '+ids.length
    get('score').textContent=known+' known · '+missed+' missed · '+(state.order.length-known-missed)+' unmarked'
    get('meter').max=state.order.length
    get('meter').value=known
    get('review').textContent=state.review?'All cards':'Review missed'
    get('review').disabled=!missed
    get('again').disabled=get('known').disabled=!turned
    card.classList.toggle('turned',turned)
    card.classList.remove('unavailable')
    if(showCard)showCard(card,item,turned)
    else if(turned)card.textContent=item.name
    else{
      const img=new Image()
      img.alt='Which muscle is highlighted in red?'
      img.onerror=()=>{
        if(!card.contains(img))return
        card.classList.add('unavailable')
        card.textContent='Picture unavailable. Check the connection and tap to retry.'
      }
      img.src=item.image
      card.replaceChildren(img)
    }
    try{
      localStorage.setItem(key,JSON.stringify(state))
      get('save').textContent='Saved on this device'
    }catch{get('save').textContent='Session only'}
  }
  card.onclick=()=>{
    if(!card.classList.contains('unavailable'))turned=!turned
    render()
  }
  const actions={prev:()=>deck.move(-1),next:()=>deck.move(1),shuffle:deck.shuffle,
    again:()=>deck.mark('again'),known:()=>deck.mark('known'),review:deck.toggle}
  for(const [id,action] of Object.entries(actions)){
    get(id).onclick=()=>{
      action()
      turned=false
      render()
      card.focus({preventScroll:true})
    }
  }
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return
    const shortcuts={ArrowLeft:'prev',ArrowRight:'next',ArrowUp:'known',ArrowDown:'again'}
    const target=shortcuts[event.key] || (event.target===document.body && [' ','Enter'].includes(event.key)?'card':null)
    if(!target)return
    event.preventDefault()
    if(!event.repeat)get(target).click()
  })
  render()
}
if(typeof module!=='undefined')module.exports=muscleDeck
else if(typeof Motor!=='undefined')startImageCards(Motor.muscles,'neuro.muscleCards.v1')

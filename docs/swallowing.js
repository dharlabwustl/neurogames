const {names,routes,decks,grade} = swallowing
const app = document.querySelector('#app')
const mode = new URLSearchParams(location.search).get('game')
const activities = {
  flow:['Unbox a swallow','Follow one bite from mouth to stomach. Open the flowchart one box at a time.'],
  rounds:['Unboxing flashcards','Think through 40 questions with an attending. Predict, explain the mechanism and apply it to a new finding.'],
  atlas:['Study atlas','Search the circuit, phases, mechanisms and clinical patterns.'],
  trace:['Trace the swallow','Build a sequence from memory, from bolus transport to neural loops.'],
  circuit:[decks.circuit.title,'Match sensory inputs, motor outputs and medullary roles.'],
  phase:[decks.phase.title,'Decide where each event belongs in a single swallow.'],
  mechanism:[decks.mechanism.title,'Explain airway protection, sphincter opening and peristalsis.'],
  cases:[decks.cases.title,'Use the discriminating signs in nine short cases.'],
  review:['Flashcards','Recall the answer, then rate it for another pass.']
}
const allCards = Object.values(decks).flatMap(deck=>deck.cards)
const key = id => 'neurounbox:swallow:v1:' + id
function read(id) {
  try { return JSON.parse(localStorage.getItem(key(id))) || {} }
  catch { return {} }
}
function save(id,data) {
  try { localStorage.setItem(key(id),JSON.stringify(data)) }
  catch { document.querySelector('footer').prepend('Progress could not be saved. ') }
}
function shuffle(items) {
  const copy = [...items]
  for(let i=copy.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]] = [copy[j],copy[i]]
  }
  return copy
}
function searchable(label,container) {
  const input = document.createElement('input')
  input.type = 'search'
  input.placeholder = label
  input.setAttribute('aria-label',label)
  container.before(input)
  const empty = document.createElement('p')
  empty.textContent = 'No matches. Try a shorter search.'
  container.after(empty)
  function filter() {
    let count = 0
    for(const item of container.children) {
      const match = item.textContent.toLowerCase().includes(input.value.trim().toLowerCase())
      item.style.display = match ? '' : 'none'
      if(match) count++
    }
    empty.hidden = count > 0
  }
  input.oninput = filter
  filter()
  return input
}
function menu() {
  document.querySelector('#home').hidden = true
  app.innerHTML = '<p>Cortex initiates and adapts the swallow. Sensory input tunes it. A medullary central pattern generator coordinates the motor sequence.</p><div id="menu"></div>'
  const list = app.lastElementChild
  for(const [id,[title,detail]] of Object.entries(activities)) {
    if(id==='rounds') {
      const known = Object.values(read(id)).filter(value=>value==='known').length
      list.insertAdjacentHTML('beforeend','<a href="?game=rounds"><small>'+known+' / '+teachingRounds.flatMap(group=>group[1]).length+' known</small><strong>'+title+'</strong><span>'+detail+'</span></a>')
      continue
    }
    const size = decks[id]?.cards.length || (id==='trace' ? routes.length : allCards.length)
    const count = Object.keys(read(id)).length
    const progress = id==='flow' ? 'INTERACTIVE FLOWCHART' : id==='atlas' ? 'REFERENCE' : count + ' / ' + size + (id==='review' ? ' known' : ' solved')
    list.insertAdjacentHTML('beforeend','<a href="?game='+id+'"><small>'+progress+'</small><strong>'+title+'</strong><span>'+detail+'</span></a>')
  }
  searchable('Find a game or atlas',list)
}
function atlas() {
  const entries = [
    ...routes.map(r=>[r.question,r.path.map(id=>names[id]).join(' → '),r.why]),
    ...allCards.map(c=>[c.question,c.answer,c.why]),
    ['How can clinicians observe swallowing?','Instrumental assessment',
      'Flexible endoscopic evaluation of swallowing (FEES) shows secretions, residue and airway entry before or after the brief whiteout. Videofluoroscopy shows moving contrast through oral and pharyngeal transfer and upper sphincter opening. Neither identifies a lesion on its own.'],
    ['How can swallowing improve after stroke?','Plasticity',
      'Surviving networks can reorganise with practice. Researchers study repetitive transcranial magnetic stimulation, transcranial direct current stimulation and pharyngeal electrical stimulation. Effects vary by patient and method.']
  ]
  app.innerHTML = '<h2>Study atlas</h2><div>'+entries.map(([q,a,why])=>
    '<article><small>'+q+'</small><h2>'+a+'</h2>'+why+'</article>').join('')+'</div>'
  const search = searchable("Search e.g. larynx, stroke, FEES",app.lastElementChild)
  mountSwallowAtlas(search)
}
function play() {
  const trace = mode==='trace'
  const review = mode==='review'
  const cards = trace ? routes : review ? allCards : decks[mode].cards
  const solved = read(mode)
  const pending = cards.filter(c=>!solved[c.id])
  const missed = new Set()
  let items, total, index

  function start(deck) {
    items = shuffle(deck).map(card=>({card,done:false}))
    total = items.length
    missed.clear()
    round(0)
  }
  function next() {
    round(swallowing.nextIndex(items,index))
  }
  function round(position) {
    index = position
    if(index===items.length) {
      app.innerHTML = '<section><h2 tabindex="-1">Round complete</h2><p>'+ (total-missed.size)+' / '+total+(review?' known on first pass':' correct without a miss or reveal')+'</p><button>Previous</button> <button>Play all again</button> · <a href="swallowing.html">All activities</a></section>'
      const [previous,replay] = app.querySelectorAll('button')
      previous.onclick = ()=>round(index-1)
      replay.onclick = ()=>start(cards)
      app.querySelector('h2').focus()
      return
    }
    const item = items[index]
    // Keep each question's controls, choice order and feedback intact on return.
    if(!item.panel) build(item)
    app.replaceChildren(item.panel)
    refresh()
    item.panel.querySelector('h2').focus()
  }
  function refresh() {
    const remaining = items.filter(item=>!item.done).length
    app.querySelector('small').textContent = activities[mode][0]+' · '+(index+1)+' of '+items.length+' · '+remaining+' remaining'
    app.querySelector('#previous').disabled = index===0
    app.querySelector('#next').disabled = swallowing.nextIndex(items,index)===index
  }
  function build(item) {
    const {card} = item
    const expected = trace ? card.path : [card.answer]
    const label = id => trace ? names[id] : id
    const attempt = []
    const panel = item.panel = document.createElement('section')
    panel.innerHTML = '<small></small><h2 tabindex="-1">'+card.question+'</h2><div id="trail" aria-live="polite"></div><div id="choices"></div><div id="feedback" role="status"></div><div id="actions"></div><nav aria-label="Question navigation"><button id="previous">Previous</button><button id="next">Next</button></nav>'
    const choices = panel.querySelector('#choices')
    const actions = panel.querySelector('#actions')
    const feedback = panel.querySelector('#feedback')
    const trail = panel.querySelector('#trail')
    panel.querySelector('#previous').onclick = ()=>round(index-1)
    panel.querySelector('#next').onclick = next
    function button(parent,title,handler) {
      const b = document.createElement('button')
      b.textContent = title
      b.onclick = handler
      parent.append(b)
      return b
    }
    function complete(success) {
      item.done = true
      if(success) solved[card.id] = true
      else {
        missed.add(card.id)
        delete solved[card.id]
        items.push({card,done:false})
      }
      save(mode,solved)
      actions.textContent = review ? (success?'Known':'Queued for review') : ''
      refresh()
      if(review) next()
      else panel.querySelector('#next').focus()
    }
    function explain(correct) {
      if(!correct && !review) missed.add(card.id)
      feedback.textContent = (review ? '' : correct ? 'Correct. ' : 'Answer: ') +
        expected.map(label).join(' → ') + '. ' + card.why
      if(!review && !correct) return
      actions.replaceChildren()
      for(const b of choices.children) b.disabled = true
      if(review) {
        button(actions,'Review again',()=>complete(false))
        button(actions,'I knew it',()=>complete(true)).focus()
      } else complete(true)
    }
    if(review) {
      button(actions,'Show answer',()=>explain(false))
      return
    }
    const pool = trace ? Object.keys(names) : [...new Set(cards.map(c=>c.answer))]
    const alternatives = shuffle(pool.filter(id=>!expected.includes(id)))
    const options = shuffle([...new Set(expected),...alternatives.slice(0,trace?4:3)])
    function update() {
      trail.textContent = trace ? (attempt.map(label).join(' → ') || 'Choose in order. You can use a name twice.') : ''
      feedback.textContent = ''
      check.disabled = !attempt.length
    }
    for(const id of options) {
      const b = button(choices,label(id),()=>{
        if(!trace) {
          attempt.length = 0
          for(const other of choices.children) other.setAttribute('aria-pressed','false')
          b.setAttribute('aria-pressed','true')
        }
        attempt.push(id)
        update()
      })
    }
    const check = button(actions,'Check',()=>{
      const result = grade(expected,attempt)
      if(result.correct) return explain(true)
      if(trace && result.index===attempt.length) {
        feedback.textContent = 'Correct so far. Continue the sequence.'
        return
      }
      missed.add(card.id)
      if(!trace) {
        const contrast = cards.find(c=>c.answer===attempt[0])
        feedback.textContent = 'Not quite. '+contrast.why+' Try another answer.'
      } else {
        const i = result.index
        feedback.textContent =
          'Step '+(i+1)+' ('+label(attempt[i])+') '+(i>=expected.length?'comes after the endpoint.':'does not fit here. Check the order or show the answer.')
      }
    })
    check.className = 'primary'
    if(trace) button(actions,'Undo',()=>{attempt.pop();update()})
    button(actions,'Show answer',()=>explain(false))
    update()
  }
  start(pending.length ? pending : cards)
}
if(!Object.hasOwn(activities,mode)) menu()
else if(mode==='flow') mountSwallowFlow(app)
else if(mode==='rounds') unbox()
else if(mode==='atlas') atlas()
else play()

function unbox() {
  const cards = teachingRounds.flatMap(([chapter,rows])=>
    rows.map(([id,prompt,answer,reason,transfer,resolution])=>
      ({chapter,id,prompt,answer,reason,transfer,resolution})))
  const ratings = read(mode)
  const stages = new Map()
  let deck = cards
  let index = Math.max(0,cards.findIndex(c=>c.id===read('round-position').id))
  app.innerHTML = `
    <h2>Unboxing flashcards</h2>
    <details id="chooser"><summary>Choose a chapter or review saved cards</summary>
      <div class="toolbar"><button id="all">All cards</button><button id="again"></button></div>
      <div id="chapters"></div>
    </details>
    <section id="lesson">
      <small id="position"></small>
      <progress aria-label="Position in deck"></progress>
      <h2 tabindex="-1"></h2>
      <div id="layers-round" aria-live="polite"></div>
      <button class="primary" id="reveal"></button>
      <div id="rate" hidden><p>Could you explain both answers without a cue?</p>
        <button id="later">Review again</button> <button id="known">I can explain it</button>
      </div>
      <nav aria-label="Flashcard navigation"><button id="prev">Previous</button>
        <a href="?game=atlas">Study atlas</a><button id="next">Next</button></nav>
    </section>`
  const get = id=>document.getElementById(id)
  const heading = get('lesson').querySelector('h2')
  const progress = get('lesson').querySelector('progress')
  const chapters = get('chapters')
  const reviewCards = ()=>cards.filter(card=>ratings[card.id]==='again')
  function counts() {
    const n = reviewCards().length
    get('again').textContent = 'Review again · '+n
    get('again').disabled = !n
    teachingRounds.forEach(([,rows],i)=>{
      const known = rows.filter(([id])=>ratings[id]==='known').length
      chapters.children[i].querySelector('small').textContent = known+' / '+rows.length+' known'
    })
  }
  function choose(selection) {
    deck = selection
    stages.clear()
    get('chooser').open = false
    go(0)
  }
  teachingRounds.forEach(([chapter],i)=>{
    const button = document.createElement('button')
    button.innerHTML = (i+1)+' · '+chapter+'<small></small>'
    button.onclick = ()=>choose(cards.filter(c=>c.chapter===chapter))
    chapters.append(button)
  })
  get('all').onclick = ()=>choose(cards)
  get('again').onclick = ()=>choose(reviewCards())
  counts()
  searchable('Search chapters',chapters)
  function go(i) {
    index = i
    save('round-position',{id:deck[index].id})
    render()
    heading.focus()
  }
  function render() {
    const card = deck[index]
    const stage = stages.get(card.id) || 0
    get('position').textContent = (index+1)+' of '+deck.length+' · '+card.chapter
    progress.max = deck.length
    progress.value = index+1
    heading.textContent = card.prompt
    const layers = [
      ['The answer',card.answer],
      ['Why it happens',card.reason],
      ['Apply it',card.transfer],
      ['Clinical reasoning',card.resolution]
    ]
    get('layers-round').innerHTML = stage ? layers.slice(0,[0,1,3,4][stage])
      .map(([title,text])=>'<article><small>'+title+'</small><p>'+text+'</p></article>').join('') :
      '<p>Say your prediction aloud. What finding or mechanism supports it?</p>'
    get('reveal').hidden = stage===3
    get('reveal').textContent = ['Reveal answer','Unbox the mechanism','Check your reasoning'][stage] || ''
    get('rate').hidden = stage!==3
    get('known').setAttribute('aria-pressed',ratings[card.id]==='known')
    get('later').setAttribute('aria-pressed',ratings[card.id]==='again')
    get('prev').disabled = index===0
    get('next').disabled = index===deck.length-1
    if(stage===3 && ratings[card.id]) {
      get('reveal').hidden = false
      get('reveal').textContent = 'Try again'
    }
  }
  get('reveal').onclick = ()=>{
    const id = deck[index].id
    const stage = ((stages.get(id)||0)+1)%4
    stages.set(id,stage)
    render()
    if(stage===3 && get('reveal').hidden) get('later').focus()
    else get('reveal').scrollIntoView({block:'nearest'})
  }
  function rate(value) {
    ratings[deck[index].id] = value
    save(mode,ratings)
    counts()
    if(index+1<deck.length) go(index+1)
    else {
      render()
      get('chooser').open = true
      get('chooser').querySelector('summary').focus()
    }
  }
  get('known').onclick = ()=>rate('known')
  get('later').onclick = ()=>{
    rate('again')
  }
  get('prev').onclick = ()=>go(index-1)
  get('next').onclick = ()=>go(index+1)
  render()
}

// Reflow the existing controls rather than keeping a second copy of game state.
(() => {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./offline.js').catch(()=>{})
  }
  const find = selector => document.querySelector(selector)
  const board = find('#grid') || find('#board')
  if (!board) return
  const phone = matchMedia('(max-width:1024px)')
  const root = document.documentElement
  const bank = find('#bank') || find('#tray')
  const drawer = bank?.closest('aside') || bank
  const tools = document.createElement('div')
  tools.className = 'phone-tools'
  const links = document.createElement('div')
  links.className = 'phone-links'
  board.parentElement.after(links)
  document.body.append(tools)
  board.classList.add('phone-board')
  const tip = document.createElement('p')
  tip.className = 'phone-tip'
  tip.textContent = 'Numbers identify boxes. An arrow points to the listed box numbers. Use More → Diagram for the full map.'
  board.parentElement.before(tip)

  function action(text,click) {
    const b = document.createElement('button')
    b.textContent = text
    b.onclick = click
    tools.append(b)
    return b
  }
  function movable(element) {
    if (!element) return ()=>{}
    const anchor = document.createComment('desktop position')
    element.before(anchor)
    return parent => parent ? parent.append(element) : anchor.after(element)
  }
  const controls = find('#tools') || find('#panel nav') || find('#retry')?.parentElement || find('nav')
  const moveControls = movable(controls)
  const moveDrawer = movable(drawer)
  const moveStatus = movable(find('#msg'))
  find('#trail')?.parentElement.classList.add('phone-status')
  let compact = true
  let names
  let voiceButton
  function voiceMessage(text){
    const status=find('#msg')||find('#help')
    if(status)status.textContent=text
  }
  function animateVoicePlacement(sourceRect,targetRect,label,target){
    if(!sourceRect.width||!sourceRect.height||!targetRect.width||!targetRect.height)return
    const flight=document.createElement('button')
    flight.type='button'
    flight.className='voice-flight'
    flight.textContent=label
    flight.setAttribute('aria-hidden','true')
    flight.style.left=sourceRect.left+'px'
    flight.style.top=sourceRect.top+'px'
    flight.style.width=Math.max(sourceRect.width,96)+'px'
    flight.style.setProperty('--voice-dx',(targetRect.left-sourceRect.left)+'px')
    flight.style.setProperty('--voice-dy',(targetRect.top-sourceRect.top)+'px')
    document.body.append(flight)
    target.classList.add('voice-landing')
    flight.addEventListener('animationend',()=>{
      flight.remove()
      target.classList.remove('voice-landing')
    },{once:true})
  }
  function addVoiceControl(){
    if(!controls||!bank)return
    voiceButton=document.createElement('button')
    voiceButton.type='button'
    voiceButton.id='voice'
    voiceButton.className='quick voice-control'
    voiceButton.textContent='🎙 Speak'
    voiceButton.setAttribute('aria-label','Speak a name to place it on the grid')
    controls.prepend(voiceButton)
    const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!Recognition){
      voiceButton.disabled=true
      voiceButton.title='Voice input is not supported in this browser.'
      return
    }
    voiceButton.onclick=()=>{
      if(document.body.classList.contains('study')){
        voiceMessage('Resume the puzzle before using voice input.')
        return
      }
      const recognition=new Recognition()
      recognition.lang=document.documentElement.lang||'en-US'
      recognition.interimResults=false
      recognition.maxAlternatives=3
      let heardResult=false
      let recognitionError=''
      voiceButton.disabled=true
      voiceButton.textContent='Listening…'
      voiceMessage('Listening. Say the full name of a box, then pause.')
      recognition.onstart=()=>voiceMessage('Listening. Say the full name of a box, then pause.')
      recognition.onresult=event=>{
        heardResult=true
        const alternatives=[...event.results[0]].map(result=>result.transcript)
        const buttons=[...bank.querySelectorAll('button')]
        const items=buttons.map(button=>({name:button.textContent.trim(),button}))
        const matches=alternatives.map(text=>VoiceInput?.findVoiceMatch(text,items)).filter(Boolean)
        const match=matches.sort((a,b)=>b.score-a.score)[0]
        if(!match){
          voiceMessage('I did not find that name. Try again or use the name buttons.')
          return
        }
        const sourceRect=match.item.button.getBoundingClientRect()
        const fallbackRect=voiceButton.getBoundingClientRect()
        const source=sourceRect.width?sourceRect:fallbackRect
        const target=grid.querySelector('.node.empty')
        if(!target){
          voiceMessage('There are no empty boxes left. Choose a box to replace.')
          return
        }
        const targetId=target.id
        match.item.button.click()
        const nextTarget=grid.querySelector('#'+CSS.escape(targetId))
        if(!nextTarget){
          voiceMessage('Choose an empty box for that name.')
          return
        }
        const targetRect=nextTarget.getBoundingClientRect()
        nextTarget.click()
        const placed=grid.querySelector('#'+CSS.escape(targetId))
        if(placed)animateVoicePlacement(source,targetRect,match.item.name,placed)
        voiceMessage('Placed “'+match.item.name+'”.')
      }
      recognition.onerror=event=>{
        recognitionError=event.error||'unknown'
        const messages={
          'not-allowed':'Microphone permission was denied. Allow the microphone and try again.',
          'service-not-allowed':'The browser speech service is unavailable. Check your connection or use Chrome/Edge.',
          'no-speech':'No speech was detected. Tap Speak and say the full box name.',
          'audio-capture':'No microphone was found. Connect or enable a microphone and try again.',
          'network':'The speech service could not be reached. Check your connection and try again.',
          'language-not-supported':'English speech recognition is not supported by this browser.',
          'aborted':'Voice input was cancelled. Tap Speak to try again.'
        }
        voiceMessage(messages[recognitionError]||'Voice input failed ('+recognitionError+'). Tap Speak to try again.')
      }
      recognition.onend=()=>{
        if(!heardResult&&!recognitionError)voiceMessage('No speech was detected. Tap Speak and say the full box name.')
        voiceButton.disabled=false
        voiceButton.textContent='🎙 Speak'
      }
      try{recognition.start()}
      catch(error){
        voiceButton.disabled=false
        voiceButton.textContent='🎙 Speak'
        voiceMessage('Voice input could not start. Tap Speak to try again.')
      }
    }
  }
  function showNames(open) {
    drawer.classList.toggle('open',open)
    names.setAttribute('aria-expanded',String(open))
    names.textContent = open ? 'Close' : 'Names'
    names.setAttribute('aria-label',open ? 'Close names' : 'Names')
  }
  if (drawer) {
    drawer.classList.add('phone-drawer')
    names = action('Names',()=>showNames(!drawer.classList.contains('open')))
    names.setAttribute('aria-controls',bank.id)
    bank.addEventListener('click',e=>{
      if (phone.matches && e.target.closest('button')) {
        showNames(false)
        names.focus({preventScroll:true})
      }
    },true)
    document.addEventListener('keydown',e=>{
      if (phone.matches && e.key==='Escape' && drawer.classList.contains('open')) {
        showNames(false)
        names.focus()
      }
    })
  }
  const voiceScript=document.createElement('script')
  voiceScript.src='voice-input.js'
  voiceScript.onload=addVoiceControl
  document.head.append(voiceScript)
  const more = action('More',()=>{
    const open = tools.classList.toggle('expanded')
    more.textContent = open ? 'Less' : 'More'
    more.setAttribute('aria-expanded',String(open))
  })
  more.className = 'phone-more'
  more.setAttribute('aria-expanded','false')
  const toggle = action('Diagram',()=>{
    compact = !compact
    update()
  })
  toggle.className = 'phone-toggle'
  if (document.fullscreenEnabled) {
    const full = action('Full screen',()=>document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen())
    full.className = 'phone-full'
    document.addEventListener('fullscreenchange',()=>full.textContent=document.fullscreenElement?'Exit full screen':'Full screen')
  }

  tools.addEventListener('click',e=>{
    if (e.target!==more && e.target.closest('button') && tools.classList.contains('expanded')) more.click()
  })
  function update() {
    root.classList.toggle('compact',phone.matches && compact)
    toggle.textContent = compact ? 'Diagram' : 'List'
    if (names) names.hidden = document.body.classList.contains('study') || drawer.hidden
    links.replaceChildren()
    if (!phone.matches || !compact) return
    const buttons = [...board.querySelectorAll('button')]
    const visible = buttons.filter(b=>!b.hidden && !b.classList.contains('faded') && !(document.body.classList.contains('study') && b.classList.contains('empty')))
    const ids = new Map(buttons.map((b,i)=>[b.id || String(i),b]))
    const numbers = new Map(visible.map((b,i)=>[b,i+1]))
    const outgoing = new Map()
    for (const edge of board.querySelectorAll('[data-pair]')) {
      const [a,b] = edge.dataset.pair.split(':').map(id=>ids.get(id))
      if (!numbers.has(a) || !numbers.has(b)) continue
      const pair = numbers.get(a)+' → '+numbers.get(b)
      const bad = edge.classList.contains('no') || edge.querySelector('[stroke-dasharray="5 3"]')
      const highlighted = edge.matches('.trail,.strong,.lit')
      const status = bad ? '× ' : highlighted ? '★ ' : edge.classList.contains('yes') ? '✓ ' : ''
      if (!outgoing.has(a)) outgoing.set(a,[])
      outgoing.get(a).push(status+numbers.get(b))
      if (edge.hasAttribute('onclick')) {
        const remove = document.createElement('button')
        remove.textContent = 'Remove '+pair
        remove.onclick = ()=>edge.dispatchEvent(new MouseEvent('click'))
        links.append(remove)
      }
    }
    visible.forEach(b=>{
      b.dataset.number = '#'+numbers.get(b)
      b.toggleAttribute('data-lit',!!outgoing.get(b)?.some(label=>label.includes('★')))
      if (outgoing.has(b)) b.dataset.out = '→ '+outgoing.get(b).join(', ')
      else delete b.dataset.out
    })
  }
  function resize() {
    moveControls(phone.matches ? tools : null)
    moveDrawer(phone.matches ? document.body : null)
    if (drawer) showNames(false)
    if (find('#msg')) {
      moveStatus(null)
      if (phone.matches) board.parentElement.before(find('#msg'))
    }
    update()
  }
  new MutationObserver(update).observe(board,{childList:true,subtree:true})
  phone.addEventListener('change',resize)
  resize()
})()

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

function playLower(mode, model, buttons, draw) {
  const {nodes,byId,links,targets=[],routes} = model
  const arrange = mode==='arrange'
  const get = id => document.getElementById(id)
  const current = document.createElement('strong')
  const clear = document.createElement('button')
  clear.textContent = 'Clear selection'
  get('controls').replaceChildren(current,clear)
  const tray = document.createElement('aside')
  tray.className = 'lower-names'
  tray.innerHTML = `<label>${arrange?'Unused names':'Trace targets'}
    <input type="search" placeholder="Search names or groups…" autocomplete="off"></label>
    <div id="bank"></div>`
  const layout = document.createElement('div')
  layout.className = 'lower-layout'
  get('scroll').before(layout)
  layout.append(get('scroll'),tray)
  const search = tray.querySelector('input')
  let selected = ''
  const order = nodes.map(n=>n.id)
  const attempts = Object.fromEntries(targets.map(id=>[id,{done:[],path:[],history:[]}]))
  let target = targets[0]
  let placed = {}
  const moves = []
  let answer = false
  const describe = path => path.map(id=>byId[id].name).join(' → ')
  const complete = id => attempts[id].done.length===routes(id).length
  const groups = model.nameGroups || [
    ['Spinal roots',model.roots],
    ['Trunk',['trunk']],
    ['Anterior divisions',order.filter(id=>/^ant[A-Z]/.test(id))],
    ['Posterior divisions',order.filter(id=>/^post[A-Z]/.test(id))],
    ['Lumbar · upper branches',['hypogastric','inguinal','genital']],
    ['Lumbar · muscular branches',['minor','major','lumborum']],
    ['Lumbar · lower limb',['cutaneous','femoral','obturator']],
    ['Sacral · gluteal & deep muscles',['superior','inferior','piriformis','quadratus','internus']],
    ['Sacral · sciatic & components',['sciatic','fibular','tibial']],
    ['Sacral · cutaneous branches',['posterior','perforating']],
    ['Sacral · perineum',['pudendal']]
  ]
  const choices = new Map()
  const sections = []
  for (const [name,ids] of groups) {
    const section = document.createElement('section')
    const heading = document.createElement('h3')
    heading.textContent = name
    section.append(heading)
    for (const id of ids) {
      if (!(arrange ? order : targets).includes(id) || choices.has(id)) continue
      const b = document.createElement('button')
      b.onclick = () => {
        if (arrange) selected = selected===id ? '' : id
        else target = id
        render()
      }
      section.append(b)
      choices.set(id,{b,name})
    }
    sections.push(section)
    get('bank').append(section)
  }
  const empty = document.createElement('p')
  empty.setAttribute('role','status')
  get('bank').append(empty)
  function options() {
    const query = search.value.toLowerCase().trim().split(/\s+/)
    const used = new Set(Object.values(placed))
    for (const [id,{b,name}] of choices) {
      const text = (name+' '+byId[id].name).toLowerCase()
      b.hidden = (arrange && used.has(id)) || !query.every(word=>text.includes(word))
      b.disabled = answer
      b.setAttribute('aria-pressed',id===(arrange?selected:target))
      b.textContent = (!arrange && complete(id)?'✓ ':'')+byId[id].name
    }
    for (const section of sections) section.hidden = !section.querySelector('button:not([hidden])')
    empty.hidden = sections.some(section=>!section.hidden)
    empty.textContent = arrange && order.every(id=>used.has(id)) ? 'All names placed.' : 'No matches. Try another search.'
  }
  search.oninput = options
  clear.onclick = () => { selected=''; render() }
  function place(id) {
    if (!selected && !placed[id]) return render('Select an unused name first.')
    moves.push({...placed})
    placed[id] = selected
    selected = search.value = ''
    render()
  }
  function trace(id) {
    const attempt = attempts[target]
    if (complete(target)) return
    const path = [...attempt.path,id]
    const available = routes(target).filter(p=>!attempt.done.some(d=>d.join()===p.join()))
    const matches = available.filter(p=>path.every((step,i)=>p[i]===step))
    if (!matches.length) {
      const root = path[0]
      const reason = attempt.path.length ? 'Choose the next direct step from '+byId[attempt.path.at(-1)].name :
        !model.roots.includes(root) ? 'Begin with a spinal level' :
        byId[target].levels.includes(root) ? 'All routes from this level are complete' :
        'This level does not supply the target in this model'
      return render(byId[id].name+': '+reason+'.')
    }
    attempt.history.push({done:attempt.done,path:attempt.path})
    if (id===target) {
      attempt.done = [...attempt.done,path]
      attempt.path = []
    } else attempt.path = path
    render()
  }
  function render(note='', check=false) {
    const {done,path,history} = attempts[target] || {}
    const visible = arrange ? [] : answer ? routes(target) : [...done,path]
    const edges = visible.flatMap(p=>p.slice(1).map((id,i)=>p[i]+':'+id))
    const used = new Set(visible.flat())
    let correct = 0
    nodes.forEach(({id,name},i)=>{
      const b = buttons[id]
      b.disabled = answer
      b.className = answer ? 'fixed' : ''
      if (arrange) {
        const right = placed[id]===id
        if (right) correct++
        b.textContent = answer ? name : (check && placed[id] ? right?'✓ ':'! ':'') +
          (byId[placed[id]]?.name || 'Slot '+(i+1))
        b.classList.toggle('wrong',!!(check && placed[id] && !right && !answer))
      } else {
        b.classList.toggle('chosen',used.has(id))
        b.classList.toggle('active',id===target)
        b.textContent = (id===target?'★ ':used.has(id)?'✓ ':'')+name
      }
    })
    draw(arrange ? links : [...new Set(edges)])
    const finished = targets.filter(complete).length
    if (arrange) {
      get('score').textContent = Object.values(placed).filter(Boolean).length+' / '+nodes.length+' placed'
      if (check) {
        const error = nodes.find(n=>placed[n.id] && placed[n.id]!==n.id)
        note = correct===nodes.length ? '✓ All structures placed correctly!' : correct+' correct. '+
          (error ? error.name+' belongs in slot '+(nodes.indexOf(error)+1)+'.' : 'Fill the remaining slots.')
      }
    } else {
      get('score').textContent = finished+' / '+targets.length+' targets · '+done.length+' / '+routes(target).length+' routes'
      const status = finished===targets.length ? '✓ All targets complete!' : complete(target) ?
        '✓ Target complete.' : path.length ? describe(path) : 'Start at a spinal root.'
      note = answer ? routes(target).map(describe).join(' · ') : note || status +
        (done.length ? ' Last route: '+describe(done.at(-1)) : '')
    }
    current.textContent = arrange ? selected ? 'Place: '+byId[selected].name : 'Choose from Names' : 'Target: '+byId[target].name
    clear.hidden = !selected || answer
    options()
    get('feedback').textContent = answer && arrange ? 'Answer view · Your placements are preserved.' : note
    get('undo').disabled = answer || !(arrange ? moves : history).length
    get('answer').textContent = answer ? 'Resume' : 'Show answer'
    get('check').hidden = !arrange
    get('check').disabled = search.disabled = get('reset').disabled = answer
    get('next').hidden = arrange || answer || !complete(target) || finished===targets.length
    get('next').textContent = 'Next target'
  }
  for (const id of order) buttons[id].onclick = () => arrange ? place(id) : trace(id)
  get('answer').onclick = () => { answer = !answer; render() }
  get('check').onclick = () => render('',true)
  get('next').onclick = () => {
    target = targets.find(id=>!complete(id))
    search.value = ''
    render()
  }
  get('undo').onclick = () => {
    if (arrange) { placed = moves.pop(); selected = search.value = '' }
    else Object.assign(attempts[target],attempts[target].history.pop())
    render()
  }
  render()
}

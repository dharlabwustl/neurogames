function playLower(mode, model, buttons, draw) {
  const {nodes,byId,links,targets,routes} = model
  const arrange = mode==='arrange'
  const get = id => document.getElementById(id)
  const menu = document.createElement('select')
  menu.setAttribute('aria-label',arrange ? 'Unused names' : 'Trace target')
  get('controls').replaceChildren(menu)
  const order = nodes.map(n=>n.id)
  for (let i=order.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]] = [order[j],order[i]]
  }
  const attempts = Object.fromEntries(targets.map(id=>[id,{done:[],path:[],history:[]}]))
  let target = targets[0]
  let placed = {}
  const moves = []
  let answer = false
  const describe = path => path.map(id=>byId[id].name).join(' → ')
  const complete = id => attempts[id].done.length===routes(id).length
  function options() {
    menu.replaceChildren()
    if (arrange) menu.add(new Option('Choose an unused name',''))
    const list = arrange ? order.filter(id=>!Object.values(placed).includes(id)) : targets
    for (const id of list) {
      const prefix = !arrange && complete(id) ? '✓ ' : ''
      menu.add(new Option(prefix+byId[id].name,id))
    }
    if (!arrange) menu.value = target
  }
  function place(id) {
    if (!menu.value && !placed[id]) return render('Select an unused name first.')
    moves.push({...placed})
    placed[id] = menu.value
    options()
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
    const {done,path,history} = attempts[target]
    const visible = answer ? routes(target) : [...done,path]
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
      menu.selectedOptions[0].textContent = (complete(target)?'✓ ':'')+byId[target].name
    }
    get('feedback').textContent = answer && arrange ? 'Answer view · Your placements are preserved.' : note
    get('undo').disabled = answer || !(arrange ? moves : history).length
    get('answer').textContent = answer ? 'Resume' : 'Show answer'
    get('check').hidden = !arrange
    get('check').disabled = menu.disabled = get('reset').disabled = answer
    get('next').hidden = arrange || answer || !complete(target) || finished===targets.length
    get('next').textContent = 'Next target'
  }
  for (const id of order) buttons[id].onclick = () => arrange ? place(id) : trace(id)
  menu.onchange = () => {
    if (arrange) render(menu.value ? 'Place '+byId[menu.value].name+'.' : '')
    else { target = menu.value; render() }
  }
  get('answer').onclick = () => { answer = !answer; render() }
  get('check').onclick = () => render('',true)
  get('next').onclick = () => {
    target = targets.find(id=>!complete(id))
    menu.value = target
    render()
  }
  get('undo').onclick = () => {
    if (arrange) { placed = moves.pop(); options() }
    else Object.assign(attempts[target],attempts[target].history.pop())
    render()
  }
  options()
  render()
}

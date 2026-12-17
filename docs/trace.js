const labels = Object.fromEntries(Plexus.nodes.map(n=>[n.id,n.name]))
const targets = Object.keys(supplies)
const lengthOf = id => route(id,supplies[id][0]).length
const stageOf = id => attempts[id].length % lengthOf(id)
const byId = id => document.getElementById(id)
const positions = {}
const attempts = {}
let target
const stages = ['spinal root','trunk','division','cord','terminal nerve']

function place(id, x, y) {
  positions[id] = [x,y]
  const button = document.createElement('button')
  button.id = id
  button.textContent = labels[id]
  button.style.left = x/9.6 + '%'
  button.style.top = y + 'px'
  button.onclick = () => step(id)
  byId('board').append(button)
}
for (const n of Plexus.nodes) place(n.id,n.x,n.y)

for (const id of targets) {
  attempts[id] = []
  const button = document.createElement('button')
  button.id = 'pick-' + id
  button.onclick = () => choose(id)
  byId('targets').append(button)
}

function choose(id) {
  target = id
  render()
  pan()
}

function pan() {
  const stage = stageOf(target)
  const next = stage ? route(target,attempts[target].at(-stage))[stage] : 'c7'
  if (document.documentElement.classList.contains('compact')) return
  const scroller = byId('scroll')
  const [x,y] = positions[next]
  scroller.scrollLeft = x * scroller.scrollWidth / 960 - scroller.clientWidth / 2
  if (!stage || next===target) scroller.scrollTop = y - scroller.clientHeight / 2
}

function step(id) {
  if (!target) {
    if (supplies[id]) choose(id)
    else byId('feedback').textContent = 'First choose a nerve above.'
    return
  }
  const steps = attempts[target]
  const stage = stageOf(target)
  if (complete(target)) return
  if (!stage) {
    if (!Plexus.roots.includes(id)) return render('Start with a spinal root, not ' + labels[id] + '.')
    if (steps.includes(id)) return render(labels[id] + ' is already traced. Try another root.')
    if (!route(target,id)) return render(labels[id] + ' is not a typical contributor to ' + labels[target] + ' in this model.')
  } else {
    const path = route(target,steps[steps.length-stage])
    if (path[stage] !== id) {
      if (stage===path.length-1) return render(labels[target]+' branches directly from '+labels[path[stage-1]]+'. Select the star.')
      const reason = [
        '', 'Check which trunk receives this root.',
        'Follow the ' + (path[2].endsWith('_post') ? 'posterior' : 'anterior') + ' division of this trunk.',
        stage===3 ? 'This division feeds the ' + labels[path[3]].toLowerCase() + '.' : '',
        'Finish at the highlighted nerve.'
      ]
      return render(labels[id] + ' is off this route. ' + reason[stage])
    }
  }
  steps.push(id)
  render()
  if (!complete(target)) pan()
}

function complete(id) {
  return attempts[id].length === supplies[id].length * lengthOf(id)
}

function render(error) {
  const done = Object.keys(supplies).filter(complete).length
  byId('progress').textContent = done + ' / '+targets.length+' nerves complete'
  for (const id of Object.keys(supplies)) {
    const button = byId('pick-' + id)
    button.textContent = (complete(id) ? '✓ ' : '') + labels[id]
    button.setAttribute('aria-pressed',String(id === target))
  }
  if (!target) return
  const steps = attempts[target]
  const stage = stageOf(target)
  const roots = steps.filter((_,i) => i%lengthOf(target) === 0 && i+lengthOf(target) <= steps.length)
  byId('goal').textContent = labels[target] + ' · ' + roots.length + ' / ' + supplies[target].length +
    ' roots traced' + (roots.length ? ': ' + roots.join(', ').toUpperCase() : '')
  byId('undo').disabled = byId('retry').disabled = !steps.length
  byId('feedback').textContent = error || (done === targets.length ? 'All nerves complete!' :
    complete(target) ? '✓ All routes complete. Choose another nerve.' :
    stage ? 'Next: select the ' + (stage===lengthOf(target)-1 ? 'highlighted nerve' : stages[stage]) + '.' :
    roots.length ? '✓ Route complete. Start another root.' : 'Select a contributing spinal root.')
  byId('trail').textContent = steps.slice(-(stage || lengthOf(target))).map(id=>labels[id]).join(' → ')
  for (const id of Object.keys(positions)) {
    const button = byId(id)
    button.classList.toggle('target',id === target)
    button.classList.toggle('used',steps.includes(id))
    button.classList.toggle('current',!!stage && steps.at(-1) === id)
    button.textContent = (id === target ? '★ ' : steps.includes(id) ? '✓ ' : '') + labels[id]
  }
  const lines = new Set()
  steps.forEach((id,i) => {
    if (i%lengthOf(target) === 0) return
    const [x,y] = positions[steps[i-1]]
    const [u,v] = positions[id]
    const dx = u-x, dy = v-y
    const f = 1/Math.max(Math.abs(dx)/62,Math.abs(dy)/23)
    let d = 'M'+(x+dx*f)+' '+(y+dy*f)+' L'+(u-dx*f)+' '+(v-dy*f)
    if (id==='suprascapular') d='M308 199 H296 V43 H308'
    if (id==='median' && steps[i-1]==='medial_cord') d='M744 600 H781 V217 L828 205'
    lines.add('<path data-pair="'+steps[i-1]+':'+id+'" d="'+d+'"/>')
  })
  document.querySelector('svg').innerHTML = '<g fill="none" stroke="#83ecd2" stroke-width="4">' + [...lines].join('') + '</g>'
}

byId('undo').onclick = () => {
  attempts[target].pop()
  render()
  pan()
}
byId('retry').onclick = () => {
  attempts[target] = []
  choose(target)
}
render()

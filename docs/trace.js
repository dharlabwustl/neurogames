const traceBoard=new URLSearchParams(location.search).get('track')==='essentials'?Plexus.core():Plexus
const labels = Object.fromEntries(traceBoard.nodes.map(n=>[n.id,n.name]))
const targets = Object.keys(supplies).filter(id=>traceBoard.byId[id])
if(targets.length===5)document.querySelector('p').textContent='Choose a terminal nerve and trace each contributing root to the star.'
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
for (const n of traceBoard.nodes) place(n.id,n.x,n.y)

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
  const done = targets.filter(complete).length
  byId('progress').textContent = done + ' / '+targets.length+' nerves complete'
  for (const id of targets) {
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
  const pairs = new Set()
  steps.forEach((id,i) => {
    if (i%lengthOf(target) === 0) return
    pairs.add(steps[i-1]+':'+id)
  })
  const curves=brachialArrows([...pairs].map(pair=>pair.split(':')),positions,64,24)
  const paths=[...pairs].map(key=>
    `<path data-pair="${key}" d="${curves[key]}" marker-end="url(#arrow-tip)"/>`)
  document.querySelector('svg').innerHTML = arrowTip('#83ecd2')+
    '<g fill="none" stroke="#83ecd2" stroke-width="3">' + paths.join('') + '</g>'
}

highlightArrows(byId('board'),'button',node=>node.id)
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

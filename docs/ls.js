const $ = id => document.getElementById(id)
const main = document.querySelector('main')
const mode = new URLSearchParams(location.search).get('mode')
const titles = new Map([
  ['lumbar','Build the lumbar plexus'], ['sacral','Build the sacral plexus'],
  ['combined','Build the lumbosacral plexus'], ['cards','Lumbosacral flashcards']
])
const expanded = new URLSearchParams(location.search).has('detail')
const {labels} = plexus
const cards = expanded ? plexus.detailedCards : plexus.cards
function button(parent, name, action) {
  const b = document.createElement('button')
  b.textContent = name
  b.onclick = action
  parent.append(b)
  return b
}
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}
function deck() {
  main.innerHTML = `<article><strong id="count"></strong>
    <button id="flip"></button><div id="tools"></div>
    <p id="save" role="status"></p></article>`
  const key = expanded ? 'neuroUnbox.ls.detail.v1' : 'neuroUnbox.ls.v1'
  let pos = 0, known = new Set(), flipped = false
  try {
    const data = JSON.parse(localStorage.getItem(key))
    if (data) {
      known = new Set(data.known)
      pos = Math.max(0, cards.findIndex(c => c[0] === data.id))
    }
  } catch {}
  function show(step = 0) {
    pos = (pos + step + cards.length) % cards.length
    const [id, question, answer] = cards[pos]
    $('count').textContent = 'Card ' + (pos+1) + ' / ' + cards.length + ' · ' + known.size + ' learned'
    $('flip').textContent = flipped ? answer : question
    mark.textContent = known.has(id) ? 'Review again' : 'Mark learned'
    try {
      localStorage.setItem(key, JSON.stringify({id, known:[...known]}))
      $('save').textContent = 'Tap to flip or use Space. ← / → to navigate. Progress saved here.'
    } catch { $('save').textContent = 'Tap to flip. Progress is temporary.' }
  }
  function move(n) { flipped = false; show(n) }
  $('flip').onclick = () => { flipped = !flipped; show() }
  button($('tools'), 'Previous', () => move(-1))
  const mark = button($('tools'), 'Mark learned', () => {
    const id = cards[pos][0]
    if (known.has(id)) known.delete(id)
    else known.add(id)
    show()
  })
  button($('tools'), 'Next', () => move(1))
  document.onkeydown = e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault()
      $('flip').click()
    }
  }
  show()
}

function game() {
  const challenge = expanded && new URLSearchParams(location.search).has('grand')
  if (challenge) {
    document.querySelector('details').hidden = true
    document.title = document.querySelector('h1').textContent = 'Grand Challenge · 1 of 2 · ' + mode
  }
  document.body.className = 'play'
  const model = plexus.build(mode, expanded)
  const anatomy = expanded ? lowerModel(mode) : null
  const rows = Math.max(mode === 'combined' ? 7 : 5, Math.ceil(model.ids.length / 3))
  const scope = challenge ? `One challenge, two rounds. Round 1: Place ${model.ids.length} structures and draw ${model.edges.length} arrows, then select Check build. When your build is correct, select Continue to root recall. Round 2: Assign spinal roots to all ${anatomy.parts.length} non-root structures.` :
    expanded ? 'Include divisions and muscular branches. See model scope for variants.' : 'Selected branches only, without T12.'
  main.innerHTML = `<p>Choose a name, then a +. Connect each contributor to its target. Leave six names unused. ${scope}</p>
    <div id="tools"></div><p id="message" role="status"></p>
    <div id="board"><div id="scroll"><div id="grid"></div></div>
    <aside><strong id="count"></strong>
    <input id="search" type="search" aria-label="Search unused names" placeholder="Search unused names">
    <div id="bank"></div></aside></div>
    <p id="legend"></p><div id="lines"></div>`
  const grid = $('grid')
  function highlight(index) {
    for (const arrow of grid.querySelectorAll('g[data-pair]')) {
      const direct=arrow.dataset.pair.split(':').includes(String(index))
      arrow.style.opacity=index!==null && !direct ? '.16' : ''
      arrow.firstElementChild.style.strokeWidth=direct ? '3.5' : ''
    }
  }
  const history = []
  let cells = Array(rows*5).fill(null), edges = [], order = shuffle(model.bank)
  let tool = 'Place', selected = null, study = false, checked = false
  let scrollPosition = [0, 0]
  const hints = {
    Place:'Choose a name, then an empty spot.',
    Connect:'Choose the origin, then the destination.',
    'Move / swap':'Choose a structure, then another spot.',
    Erase:'Choose a structure to remove it and its arrows.'
  }
  function change(nextCells, nextEdges) {
    history.push({cells, edges})
    cells = nextCells
    edges = nextEdges
    checked = false
    selected = null
    draw()
  }
  function act(i) {
    const id = cells[i]
    if (tool === 'Place') {
      if (!selected || id) return draw('Choose a name and an empty spot.')
      if (cells.filter(Boolean).length >= model.ids.length) return draw('Erase a structure before adding another.')
      const next = cells.slice()
      next[i] = selected
      return change(next, edges)
    }
    if (!id && !(selected && tool === 'Move / swap')) return draw('Select a filled spot.')
    if (tool === 'Erase') return change(cells.map(x => x === id ? null : x),
      edges.filter(edge => !edge.split(':').includes(id)))
    if (!selected) {
      selected = id
      return draw(labels[id] + ' → Choose ' + (tool === 'Connect' ? 'a destination.' : 'another spot.'))
    }
    if (selected === id) { selected = null; return draw() }
    if (tool === 'Move / swap') {
      const next = cells.slice()
      next[cells.indexOf(selected)] = id
      next[i] = selected
      return change(next, edges)
    }
    const edge = selected + ':' + id
    if (edges.includes(edge)) return draw('Already connected. Choose another destination.')
    change(cells, [...edges, edge])
  }
  function solution() {
    if (expanded) return detailedLayout(mode)
    const layout = Array(55).fill(null)
    const levels = model.ids.filter(id => /^[LS]\d$/.test(id)).sort()
    levels.forEach((id,i) => layout[i*5] = id)
    let branch = 0
    for (const id of model.ids) {
      if (id === 'trunk') layout[mode === 'combined' ? 22 : 2] = id
      else if (!levels.includes(id)) layout[branch++*5+4] = id
    }
    return layout.slice(0, Math.max(levels.length, branch)*5)
  }
  const describe = edge => edge.split(':').map(id => labels[id]).join(' → ')
  function feedback(result) {
    const {wrong, missing, extra} = result
    const edge = wrong[0]
    let hint = ''
    if (extra.length) hint = labels[extra[0]] + ' is outside this model. Erase it.'
    else if (edge) {
      const [a,b] = edge.split(':')
      hint = model.edges.includes(b+':'+a) ? 'Reverse ' + describe(edge) :
        describe(edge) + ' is not a direct connection here.'
    }
    if (missing.length && !extra.length) hint += ' Missing: ' + describe(missing[0])
    return hint ? (edges.length-wrong.length)+' correct · '+wrong.length+' incorrect · '+missing.length+' missing. '+hint : 'Complete! All connections are correct.'
  }
  function draw(message) {
    const slots = study ? solution() : cells
    const links = study ? model.edges : edges
    const result = plexus.grade(model, cells.filter(Boolean), edges)
    const focus = selected && study ? links.filter(e => e.split(':').includes(selected)).map(describe).join(' · ') : ''
    $('message').textContent = study ? focus || 'Answer · Select a structure to isolate its direct connections.' :
      message || (checked ? challenge ? (edges.length-result.wrong.length)+' / '+model.edges.length+' correct arrows · '+result.extra.length+' extra names · '+result.wrong.length+' incorrect arrows.' : feedback(result) : hints[tool])
    $('tools').replaceChildren()
    if (!study) {
      for (const name of Object.keys(hints)) {
        button($('tools'),name, () => {
          tool = name
          selected = null
          draw(hints[name])
        }).setAttribute('aria-pressed', tool === name)
      }
      button($('tools'),'Undo', () => {
        ;({cells, edges} = history.pop())
        selected = null
        checked = false
        draw()
      }).disabled = !history.length
      button($('tools'),'New puzzle', () => {
        if (confirm('Clear your build and shuffle names?')) location.reload()
      })
      button($('tools'),'Check build', () => { checked = true; selected = null; draw() })
    }
    if (!study && challenge && checked && !result.wrong.length && !result.missing.length && !result.extra.length) {
      button($('tools'),'Continue to root recall →',()=> location.href='anatomy.html?grand&region='+mode)
    }
    button($('tools'),study ? 'Resume puzzle' : 'Show answer', () => {
      const viewport = $('scroll')
      if (!study) scrollPosition = [viewport.scrollLeft, viewport.scrollTop]
      study = !study
      selected = null
      draw()
      viewport.scrollTo(...(study ? [0, 0] : scrollPosition))
    })
    for (const b of $('tools').children) {
      b.classList.toggle('quick',study || ['Connect','Check build'].includes(b.textContent) || b.textContent.startsWith('Continue'))
    }
    $('bank').parentElement.hidden = study
    $('board').style.gridTemplateColumns = study ? '100%' : ''
    $('bank').replaceChildren()
    $('count').textContent = cells.filter(Boolean).length+' / '+model.ids.length+' placed · '+edges.length+' arrows'
    const terms = $('search').value.toLowerCase().trim().split(/\s+/)
    for (const id of order.filter(id => !cells.includes(id) && terms.every(t=>labels[id].toLowerCase().includes(t)))) {
      button($('bank'),labels[id], () => {
        tool = 'Place'
        selected = id
        draw('Place '+labels[id]+' on a +.')
      }).setAttribute('aria-pressed', selected === id)
    }
    $('search').oninput = () => draw()
    if (!$('bank').children.length) $('bank').textContent = 'No unused names match.'
    $('lines').replaceChildren()
    $('legend').textContent = !links.length ? '' : study ? 'Direct connections' : 'Select an arrow below to remove it.'
    grid.style.height = slots.length/5*86+'px'
    const point = i => [80+160*(i%5),43+86*Math.floor(i/5)]
    const points = {}
    slots.forEach((id,i)=>{
      const [x,y] = point(i)
      if (id) points[id]={x,y}
    })
    const curves = lowerCurves(links,points,73)
    let svg = '<svg aria-hidden="true" viewBox="0 0 800 '+slots.length/5*86+'" preserveAspectRatio="none">'
    for (const edge of links) {
      const pair = edge.split(':')
      if (study && selected && !pair.includes(selected)) continue
      const [a,b] = pair.map(id => slots.indexOf(id))
      const bad = !study && checked && result.wrong.includes(edge)
      const color = bad ? '#ff8686' : checked || study ? '#62dfc3' : '#ffdc95'
      const curve = curves[edge]
      const key = study ? [a,b].map(i=>slots.slice(0,i).filter(Boolean).length).join(':') : a+':'+b
      svg += `<g data-pair="${key}">
        <path d="${curve.d}" stroke="${color}" fill="none" stroke-width="2" stroke-dasharray="${bad?'5 3':'none'}"/>
        <path transform="translate(${curve.u} ${curve.v}) rotate(${curve.angle})" d="M0 0 L-8 -4 V4 Z" fill="${color}"/></g>`
      if (study) {
        const line = document.createElement('div')
        line.textContent = describe(edge)
        $('lines').append(line)
      } else button($('lines'), (checked ? bad ? 'Incorrect: ' : 'Correct: ' : '') + describe(edge)+' ×',
        () => change(cells, edges.filter(e => e !== edge)))
    }
    grid.innerHTML = svg+'</svg>'
    slots.forEach((id,i) => {
      if (!id && study) return
      const [x,y] = point(i)
      const b = button(grid, labels[id] || '+', () => {
        if (!study) return act(i)
        selected = selected === id ? null : id
        draw()
      })
      b.style.left = x/8+'%'
      if (id) {
        const index=study ? slots.slice(0,i).filter(Boolean).length : i
        b.onmouseenter=b.onfocus=()=>highlight(index)
        b.onmouseleave=b.onblur=()=>highlight(null)
      }
      if (study && anatomy && anatomy.byId[id].from.length) {
        const tag = document.createElement('span')
        tag.className = 'levels'
        tag.textContent = anatomy.byId[id].levels.join(' · ')
        b.classList.add('with-levels')
        b.append(tag)
      }
      b.style.top = y+'px'
      if (!id) {
        b.className = 'empty'
        b.setAttribute('aria-label','Empty spot '+(i+1))
      } else b.setAttribute('aria-pressed',selected === id)
    })
  }
  draw()
}
if (titles.has(mode)) {
  $('back').href = 'lumbosacral-plexus.html' + (mode==='cards' ? '' : '#'+mode)
  $('back').textContent = '← Lumbosacral plexus'
  document.title = document.querySelector('h1').textContent = titles.get(mode) + (expanded ? ' · Detailed' : '')
  if (mode === 'cards') deck()
  else game()
} else {
  const games = {
    arrange:'Arrange the Plexus', connect:'Connect the Plexus', build:'Build from Scratch',
    pack:'Pack the Roots', trace:'Trace the Nerve', follow:'Follow the Root',
    fix:'Find the Mistake', grand:'Grand Challenge'
  }
  const regions = ['lumbar','sacral','combined']
  for (const region of regions) {
    const name = region[0].toUpperCase()+region.slice(1)
    button($('regions'),name,()=>{location.hash=region})
    const anatomy = lowerModel(region)
    const descriptions = {
      arrange:'Place all '+anatomy.nodes.length+' names on a connected map.',
      connect:'Learn one route, practice subdivisions or connect the full map.',
      build:'Reconstruct the entire network from a shuffled name bank.',
      pack:'Assign spinal levels to '+anatomy.parts.length+' structures.',
      trace:'Trace each contributing root to '+anatomy.targets.length+' targets.',
      follow:'Find every destination of one spinal level.',
      fix:'Repair 10 incorrect connections or root sets.',
      grand:'Rebuild the plexus, then recall every root set from memory.'
    }
    const group = document.createElement('div')
    const heading = document.createElement('strong')
    heading.textContent = name+' · '+anatomy.nodes.length+' structures'
    group.append(heading)
    Object.entries(games).forEach(([key,label],i)=>{
      const link = document.createElement('a')
      link.href = key==='build' || key==='grand' ? '?mode='+region+'&detail'+(key==='grand'?'&grand':'') :
        'anatomy.html?'+(key==='connect'?'learn':key)+'&region='+region
      const title = document.createElement('strong')
      title.textContent = '0'+(i+1)+' · '+label
      link.append(title,descriptions[key])
      group.append(link)
    })
    $('rounds').append(group)
  }
  function showRegion() {
    const current = Math.max(0,regions.indexOf(location.hash.slice(1)))
    regions.forEach((region,i)=>{
      $('regions').children[i].setAttribute('aria-pressed',String(i===current))
      $('rounds').children[i].hidden = i!==current
    })
  }
  window.addEventListener('hashchange',showRegion)
  showRegion()
}

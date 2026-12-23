function mountRevealFlow(root, flow, title, instructions, finish) {
  root.innerHTML = `<h2>${title}</h2>
    <p>Predict the answer, then open a numbered box. Select it again to hide it. ${instructions}</p>
    <div class="flow-tools"><span role="status"></span><button>Hide all</button></div>
    <div class="reveal-chart">
      <svg aria-hidden="true"><defs><marker id="flow-tip" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#8dcabc"/></marker></defs></svg>
    </div>
    <nav aria-label="Flowchart navigation"><button>Previous</button><button>Next</button></nav>`
  const chart = root.querySelector('.reveal-chart')
  const svg = chart.querySelector('svg')
  const status = root.querySelector('[role=status]')
  const reset = root.querySelector('.flow-tools button')
  const [previous,next] = root.querySelectorAll('nav button')
  const opened = new Set()
  const boxes = new Map()
  let current = 0

  function update() {
    const pending = !opened.has(flow[current].id) ? current : flow.findIndex(node=>!opened.has(node.id))
    status.textContent = opened.size+' / '+flow.length+' open · '+
      (pending<0 ? finish :
        'Box '+(pending+1)+': '+flow[pending].question)
    reset.disabled = !opened.size
    previous.disabled = current===0
    next.disabled = current===flow.length-1
  }
  function highlight(id) {
    const neighbours = new Set()
    for(const arrow of svg.querySelectorAll('.flow-edge')) {
      const {from,to} = arrow.dataset
      const direct = from===id || to===id
      arrow.classList.toggle('direct',direct)
      if(direct) neighbours.add(from===id?to:from)
    }
    for(const [key,box] of boxes) box.classList.toggle('connected',neighbours.has(key))
  }
  function display(node,i) {
    const box = boxes.get(node.id)
    const open = opened.has(node.id)
    box.setAttribute('aria-expanded',open)
    box.innerHTML = '<small>Box '+(i+1)+(open?' −':' +')+'</small>'+
      (open?'<strong>'+node.title+'</strong>'+node.answer:'')
  }
  flow.forEach((node,i)=>{
    const box = document.createElement('button')
    boxes.set(node.id,box)
    box.style.gridRow = node.row+1
    box.style.gridColumn = {left:'1',right:'2',both:'1 / 3'}[node.column]
    box.onclick = ()=>{
      current = i
      if(opened.has(node.id)) opened.delete(node.id)
      else opened.add(node.id)
      display(node,i)
      update()
    }
    box.onmouseenter = ()=>highlight(node.id)
    box.onfocus = ()=>{ current = i; update(); highlight(node.id) }
    box.onblur = ()=>highlight(null)
    box.onmouseleave = ()=>highlight(document.activeElement.dataset.flow)
    box.dataset.flow = node.id
    display(node,i)
    chart.append(box)
  })
  function draw() {
    const bounds = chart.getBoundingClientRect()
    svg.querySelectorAll('.flow-edge').forEach(path=>path.remove())
    for(const node of flow) {
      const a = boxes.get(node.id).getBoundingClientRect()
      for(const target of node.targets) {
        const b = boxes.get(target).getBoundingClientRect()
        const port = (rect,other)=>rect.left-bounds.left+rect.width*
          (rect.width>other.width ? (other.left>rect.left+rect.width/2 ? .75 : .25) : .5)
        const offset = node.targets.length>1 && a.width===b.width ? (b.left<a.left ? -1 : 1)*a.width*0.15 : 0
        const x = port(a,b)+offset, y = a.bottom-bounds.top
        const u = port(b,a), v = b.top-bounds.top-2
        const bend = (y+v)/2
        const path = document.createElementNS(svg.namespaceURI,'path')
        path.dataset.from = node.id
        path.dataset.to = target
        path.setAttribute('class','flow-edge')
        path.setAttribute('d',`M${x} ${y} C${x+7} ${bend} ${u-7} ${bend} ${u} ${v}`)
        svg.append(path)
      }
    }
    highlight(chart.querySelector('button:hover')?.dataset.flow || document.activeElement.dataset.flow)
  }
  const observer = new ResizeObserver(draw)
  for(const box of boxes.values()) observer.observe(box)
  observer.observe(chart)
  function move(i) {
    current = i
    const box = boxes.get(flow[i].id)
    box.focus()
    box.scrollIntoView({block:'center'})
    update()
  }
  previous.onclick = ()=>move(current-1)
  next.onclick = ()=>move(current+1)
  reset.onclick = ()=>{
    opened.clear()
    flow.forEach(display)
    move(0)
  }
  update()
}

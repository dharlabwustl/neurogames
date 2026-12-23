// The arrows describe functional influences and coordinated events, not individual axons.
const swallowFlow = [
  ['intent',0,'both','What starts a deliberate swallow?',
    'Cortex sets the goal','Sensorimotor cortex, operculum and insula help plan the act. Basal ganglia and cerebellar circuits help scale and time it.', ['oral','drive']],
  ['oral',1,'left','How do you form a bite into a bolus?',
    'Oral preparation','V powers chewing. VII seals the lips and keeps food between the teeth. XII moves the tongue to gather the food.', ['transit']],
  ['drive',1,'right','How does the plan reach the brainstem?',
    'Descending drive','Corticobulbar fibres travel through the corona radiata and internal capsule to influence brainstem swallowing circuits.', ['dorsal']],
  ['transit',2,'left','What propels the bolus backward?',
    'Oral transit','The tongue presses against the palate from front to back. The hypoglossal nerve (XII) supplies most tongue muscles.', ['sense']],
  ['sense',3,'left','How does the brainstem know what is moving?',
    'Sensory feedback','V carries oral touch, IX samples the oropharynx and the internal superior laryngeal branch of X senses the supraglottis. Feedback begins during preparation.', ['dorsal']],
  ['dorsal',4,'both','Where do the plan and sensory information meet?',
    'Dorsal swallowing group','In and around the nucleus tractus solitarius (NTS), this part of the medullary central pattern generator integrates inputs and helps organise the pharyngeal sequence. Bolus size and texture tune the response.', ['ventral']],
  ['ventral',5,'both','How does one sequence reach many muscles?',
    'Ventral swallowing group','Premotor neurons near nucleus ambiguus distribute the pattern to motor pools of V, VII, IX/X, XII and C1–C3. Two jobs must now happen together.', ['airway','push']],
  ['airway',6,'left','How is the airway protected?',
    'Close the airway','The larynx rises, true and false vocal folds close, and the arytenoids approach the epiglottis. Breathing briefly pauses.', []],
  ['push',6,'right','How is pressure directed toward the esophagus?',
    'Pharyngeal propulsion','The soft palate seals the nose. The tongue base retracts and pharyngeal constrictors squeeze the bolus downward.', ['opening']],
  ['opening',7,'right','How does the upper sphincter open?',
    'Relaxation and traction','The cricopharyngeus relaxes. Upward and forward movement of the hyoid and larynx helps pull the upper esophageal sphincter open.', ['transport']],
  ['transport',8,'both','What moves the bolus the rest of the way?',
    'Esophageal transport','Peristalsis moves the bolus toward the stomach. Nucleus ambiguus drives proximal striated muscle. The dorsal motor nucleus of X and enteric neurons coordinate distal smooth muscle. The lower sphincter relaxes ahead of the bolus.', []]
].map(([id,row,column,question,title,answer,targets])=>({id,row,column,question,title,answer,targets}))

function mountSwallowFlow(root) {
  root.innerHTML = `<h2>Unbox a swallow</h2>
    <p>Predict the answer, then open a numbered box. Select it again to hide it. Arrows show influence or movement, not a strict timeline. The two branches can work at the same time.</p>
    <div class="flow-tools"><span role="status"></span><button>Hide all</button></div>
    <div id="swallow-chart">
      <svg aria-hidden="true"><defs><marker id="flow-tip" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#8dcabc"/></marker></defs></svg>
    </div>
    <nav aria-label="Flowchart navigation"><button>Previous</button><button>Next</button></nav>`
  const chart = root.querySelector('#swallow-chart')
  const svg = chart.querySelector('svg')
  const status = root.querySelector('[role=status]')
  const reset = root.querySelector('.flow-tools button')
  const [previous,next] = root.querySelectorAll('nav button')
  const opened = new Set()
  const boxes = new Map()
  let current = 0

  function update() {
    const pending = !opened.has(swallowFlow[current].id) ? current : swallowFlow.findIndex(node=>!opened.has(node.id))
    status.textContent = opened.size+' / '+swallowFlow.length+' open · '+
      (pending<0 ? 'Now explain the whole swallow from memory.' :
        'Box '+(pending+1)+': '+swallowFlow[pending].question)
    reset.disabled = !opened.size
    previous.disabled = current===0
    next.disabled = current===swallowFlow.length-1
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
  swallowFlow.forEach((node,i)=>{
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
    box.onfocus = box.onmouseenter = ()=>highlight(node.id)
    box.onblur = ()=>highlight(null)
    box.onmouseleave = ()=>highlight(document.activeElement.dataset.flow)
    box.dataset.flow = node.id
    display(node,i)
    chart.append(box)
  })
  function draw() {
    const bounds = chart.getBoundingClientRect()
    svg.querySelectorAll('.flow-edge').forEach(path=>path.remove())
    for(const node of swallowFlow) {
      const a = boxes.get(node.id).getBoundingClientRect()
      for(const target of node.targets) {
        const b = boxes.get(target).getBoundingClientRect()
        const port = (rect,other)=>rect.left-bounds.left+rect.width*
          (rect.width>other.width ? (other.left>rect.left+rect.width/2 ? .75 : .25) : .5)
        const x = port(a,b), y = a.bottom-bounds.top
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
    const box = boxes.get(swallowFlow[i].id)
    box.focus()
    box.scrollIntoView({block:'center'})
    update()
  }
  previous.onclick = ()=>move(current-1)
  next.onclick = ()=>move(current+1)
  reset.onclick = ()=>{
    opened.clear()
    swallowFlow.forEach(display)
    move(0)
  }
  update()
}
if(typeof module!=='undefined') module.exports = swallowFlow

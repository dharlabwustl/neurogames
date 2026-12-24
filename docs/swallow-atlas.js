// Each plate uses a fixed square quadrant of the same anatomical illustration.
const phasePlates = [
  ['prepare','Voluntary','The orange bolus rests on the front of the tongue.',
    'Chewing breaks food down and mixes it with saliva. The lips and cheeks keep it in the mouth while the tongue gathers it.',
    'V moves the jaw, VII seals the lips and XII shapes the tongue.'],
  ['transit','Voluntary','The tongue lifts and moves the bolus toward the back of the mouth.',
    'Contact between tongue and palate progresses backward. Look for the raised tongue tip and the bolus near the soft palate.',
    'Cortical drive through corticobulbar fibres recruits the hypoglossal nucleus (XII).'],
  ['pharynx','Patterned response','The bolus passes behind the protected laryngeal entrance.',
    'The soft palate rises, the larynx moves up and forward, and breathing pauses. The true and false folds close and the arytenoids approach the epiglottis.',
    'The medullary pattern coordinates airway closure with transfer. Cricopharyngeal relaxation and forward traction help open the upper esophageal sphincter.'],
  ['esophagus','Involuntary','The bolus is in the esophagus, behind the ringed trachea and in front of the spine.',
    'A peristaltic wave moves the bolus toward the stomach. The lower esophageal sphincter relaxes ahead of it, beyond this view.',
    'Nucleus ambiguus supplies proximal striated muscle. Vagal and enteric circuits coordinate distal smooth muscle.']
]

// Node centres, two-line labels and selected functional connections.
// Paths end on separate ports so converging inputs remain distinguishable.
const swallowMaps = [
  {
    title:'Central control', start:'cortex',
    nodes:{
      cortex:[180,32,'Swallowing|cortex','Initiates and adapts swallowing. Both hemispheres participate, often asymmetrically.'],
      basal:[62,117,'Basal|ganglia','Help scale movement through the striatal loop. The return route runs through the thalamus.'],
      cerebellum:[298,117,'Cerebellum','Contributes to timing and coordination through the thalamus.'],
      thalamus:[180,199,'Thalamus','Relays modulatory signals back to cortex. It is not the medullary sequence generator.'],
      tract:[63,278,'Corticobulbar|fibres','Carry descending motor influences through the internal capsule toward the brainstem.'],
      dorsal:[296,278,'Medullary|generator','Integrates descending and sensory inputs and coordinates the swallow. Explore the medullary circuit for the next steps.']
    },
    edges:[
      ['cortex','basal','M135 55 Q122 80 78 93'],
      ['basal','thalamus','M62 140 Q65 192 124 193'],
      ['cerebellum','thalamus','M298 140 Q295 192 236 193'],
      ['thalamus','cortex','M180 176 C194 146 166 93 180 56'],
      ['cortex','tract','M125 30 C-15 17 8 192 12 254'],
      ['tract','dorsal','M118 278 Q177 256 240 278']
    ]
  },
  {
    title:'Medullary circuit',start:'dorsal',
    nodes:{
      oral:[60,30,'Oral touch|V','Trigeminal input informs the network about the bolus through sensory relays. This arrow represents an influence, not a direct synapse.'],
      throat:[180,30,'Oropharynx|IX','Glossopharyngeal afferents convey cues from the posterior tongue and oropharynx.'],
      larynx:[300,30,'Supraglottis|X','The internal superior laryngeal nerve carries sensation from above the vocal folds.'],
      dorsal:[180,117,'Dorsal group|NTS','The dorsal swallowing group in and around the nucleus tractus solitarius integrates sensory and descending input to organise the sequence.'],
      ventral:[180,201,'Ventral|group','Premotor neurons near nucleus ambiguus distribute the pattern to multiple motor pools.'],
      jaw:[60,290,'Jaw & face|V, VII','Motor V powers chewing. Facial motor neurons supply the lips and cheeks.'],
      ambiguus:[180,290,'Nucleus|ambiguus','Motor neurons associated with IX and X contribute to pharyngeal transfer. Vagal outputs also control laryngeal closure.'],
      tongue:[300,290,'Tongue|XII','The hypoglossal nucleus drives most tongue muscles. Upper cervical motor pools also contribute to swallowing but are not drawn.']
    },
    edges:[
      ['oral','dorsal','M60 53 Q61 110 124 110'],
      ['throat','dorsal','M180 53 Q186 73 180 93'],
      ['larynx','dorsal','M300 53 Q299 110 236 110'],
      ['dorsal','ventral','M180 140 Q174 157 180 177'],
      ['ventral','jaw','M125 210 Q60 210 60 266'],
      ['ventral','ambiguus','M180 224 Q186 245 180 266'],
      ['ventral','tongue','M235 210 Q300 210 300 266']
    ]
  }
]

// Schematic locations for the named brainstem nuclei encountered in this module.
// Coordinates are teaching landmarks, not a histological cross-section.
const nucleiLocations = [
  ['trigeminal','Trigeminal motor nucleus (V)', 'Pons', 172, 104, 365, 40,
    'Motor V lies in the pons and drives mastication. The oral sensory input shown elsewhere reaches several trigeminal relays.'],
  ['facial','Facial motor nucleus (VII)', 'Pons', 205, 126, 365, 112,
    'The facial motor nucleus lies in the caudal pons and supplies the lips and cheeks that help contain the bolus.'],
  ['nts','Nucleus tractus solitarius (NTS)', 'Dorsal medulla', 145, 245, 365, 184,
    'The NTS is the key sensory relay around which the dorsal swallowing group is organised.'],
  ['dorsal','Dorsal swallowing group', 'Dorsal medulla', 112, 268, 365, 256,
    'A functional group in and around the NTS that integrates sensory and descending input. It is not a single sharply bounded nucleus.'],
  ['dmx','Dorsal motor nucleus of X', 'Dorsal medulla', 178, 274, 365, 328,
    'Preganglionic vagal neurons contribute to autonomic control, including distal esophageal smooth muscle through enteric circuits.'],
  ['hypoglossal','Hypoglossal nucleus (XII)', 'Dorsal medulla', 220, 292, 365, 400,
    'The XII nucleus drives intrinsic and most extrinsic tongue muscles used during oral propulsion.'],
  ['ambiguus','Nucleus ambiguus (IX/X)', 'Ventrolateral medulla', 135, 330, 365, 472,
    'Branchial motor neurons associated with IX and X contribute to pharyngeal and laryngeal motor output.'],
  ['ventral','Ventral swallowing group', 'Ventrolateral medulla', 202, 350, 365, 544,
    'A premotor functional group near nucleus ambiguus that distributes the pattern to several motor pools.']
]

function mountSwallowAtlas(search) {
  const gallery = document.createElement('div')
  gallery.innerHTML = '<nav id="plates" aria-label="Atlas illustrations"></nav><section id="illustration"></section><h2>Reference notes</h2>'
  search.before(gallery)
  const panel = gallery.querySelector('section')
  const tabs = gallery.querySelector('nav')
  let index = 0
  function select(buttons,selected) {
    Array.from(buttons).forEach((b,i)=>{
      b.classList.toggle('on',i===selected)
      b.setAttribute('aria-pressed',i===selected)
    })
  }
  function phases() {
    panel.innerHTML = '<div class="phase-frame"><img src="swallow-phases.png" alt=""></div><div><div id="description-phase" aria-live="polite"></div><div id="phase-picks"></div><nav aria-label="Phase navigation"><button>Previous</button><button>Next</button></nav><small>AI illustration · Schematic, pending clinical review</small></div>'
    const image = panel.querySelector('img')
    const picks = panel.querySelector('#phase-picks')
    const [prev,next] = panel.querySelectorAll('nav button')
    function show(i) {
      index = i
      const [id,control,alt,action,drive] = phasePlates[i]
      image.alt = alt
      image.style.transform = 'translate('+(-50*(i%2))+'%, '+(-50*Math.floor(i/2))+'%)'
      panel.querySelector('#description-phase').innerHTML =
        '<small>Phase '+(i+1)+' of 4 · '+control+'</small><h2>'+names[id]+'</h2><b>'+alt+'</b><p>'+action+'</p><p><strong>Control · </strong>'+drive+'</p>'
      select(picks.children,i)
      prev.disabled = i===0
      next.disabled = i===phasePlates.length-1
    }
    phasePlates.forEach(([id],i)=>{
      const b = document.createElement('button')
      b.textContent = (i+1)+' · '+names[id]
      b.onclick = ()=>show(i)
      picks.append(b)
    })
    prev.onclick = ()=>show(index-1)
    next.onclick = ()=>show(index+1)
    show(index)
  }
  function circuit({nodes,edges,start,title}) {
    const ids = Object.keys(nodes)
    const markers = ['#7595ad','#ffd185'].map((colour,i)=>
      '<marker id="tip'+i+'" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="'+colour+'" d="M0 0L10 5L0 10Z"/></marker>').join('')
    const paths = edges.map(([,,d])=>'<path class="link" d="'+d+'"/>').join('')
    const boxes = ids.map(id=>{
      const [x,y,label] = nodes[id]
      const lines = label.split('|')
      return '<g role="button" tabindex="0" aria-label="'+lines.join(' ')+'" transform="translate('+x+' '+y+')"><rect x="-55" y="-23" width="110" height="46" rx="9"/>'+
        lines.map((line,i)=>'<text y="'+(lines.length===1?5:i*17-3)+'">'+line+'</text>').join('')+'</g>'
    }).join('')
    panel.innerHTML = '<svg viewBox="0 0 360 322" aria-label="'+title+'"><defs>'+markers+'</defs>'+paths+boxes+'</svg><div><small>'+title+'</small><div aria-live="polite"></div><p>Tap or focus a box to follow its connections. Arrows show selected functional influences, not individual synapses.</p><a href="?game=trace">Practise a route →</a></div>'
    const boxesUI = panel.querySelectorAll('g')
    const lines = panel.querySelectorAll('.link')
    const label = id=>nodes[id][2].replace('|',' ')
    function highlight(id) {
      const incoming = [], outgoing = []
      edges.forEach(([from,to],i)=>{
        if(from===id) outgoing.push(to)
        if(to===id) incoming.push(from)
        const direct = from===id || to===id
        lines[i].classList.toggle('direct',direct)
        lines[i].setAttribute('marker-end',direct?'url(#tip1)':'url(#tip0)')
      })
      boxesUI.forEach((box,i)=>{
        box.classList.toggle('near',incoming.includes(ids[i]) || outgoing.includes(ids[i]))
        box.classList.toggle('active',ids[i]===id)
        box.setAttribute('aria-pressed',ids[i]===id)
      })
      panel.querySelector('[aria-live]').innerHTML = '<h2>'+label(id)+'</h2>'+nodes[id][3]+
        (incoming.length?'<p><strong>From:</strong> '+incoming.map(label).join(', ')+'</p>':'')+
        (outgoing.length?'<p><strong>To:</strong> '+outgoing.map(label).join(', ')+'</p>':'')
    }
    boxesUI.forEach((box,i)=>{
      box.onclick = box.onfocus = box.onmouseenter = ()=>highlight(ids[i])
      box.onkeydown = event=>{
        if(event.key==='Enter'||event.key===' ') {
          event.preventDefault()
          highlight(ids[i])
        }
      }
    })
    highlight(start)
  }
  function nuclei() {
    const marker = '<marker id="nucleus-tip" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path fill="#7595ad" d="M0 0L10 5L0 10Z"/></marker>'
    const links = nucleiLocations.map(([,,,x,y,,boxY])=>'<path class="nucleus-link" d="M'+x+' '+y+' C280 '+y+' 310 '+boxY+' 350 '+boxY+'"/>').join('')
    const dots = nucleiLocations.map(([id,,,x,y])=>'<g class="nucleus-dot" data-nucleus="'+id+'" transform="translate('+x+' '+y+')"><circle r="9"/><circle class="core" r="4"/></g>').join('')
    const boxes = nucleiLocations.map(([id,name,region,,,,,description],i)=>
      '<g class="nucleus-box" data-nucleus="'+id+'" role="button" tabindex="0" aria-label="'+name+', '+region+'" transform="translate(350 '+(i*72+30)+')"><rect width="260" height="54" rx="10"/><text x="12" y="22">'+name+'</text><text class="region" x="12" y="41">'+region+'</text></g>'
    ).join('')
    panel.innerHTML = '<svg class="nuclei-map" viewBox="0 0 630 620" aria-label="Real sagittal anatomy illustration showing swallowing nuclei"><defs>'+marker+'</defs>'+
      '<image href="swallow-nuclei.png" x="0" y="62" width="350" height="374" preserveAspectRatio="xMidYMid meet"/>'+links+dots+boxes+'</svg>'+
      '<div class="nucleus-detail" aria-live="polite"><small>SWALLOWING NUCLEI</small><h2>Select a location</h2><p>Focus or tap a dot or name box to connect the location to its description.</p></div>'+
      '<p class="atlas-note"><strong>How to read this:</strong> The colored dots are approximate landmarks in a simplified sagittal view. The dorsal and ventral swallowing groups are functional regions, not single nuclei.</p>'
    const byId = id => nucleiLocations.find(row=>row[0]===id)
    const items = panel.querySelectorAll('[data-nucleus]')
    function highlight(id) {
      const row = byId(id)
      panel.querySelectorAll('[data-nucleus]').forEach(item=>item.classList.toggle('active',item.dataset.nucleus===id))
      panel.querySelector('.nucleus-detail').innerHTML = '<small>SWALLOWING NUCLEI</small><h2>'+row[1]+'</h2><p><strong>'+row[2]+'</strong></p><p>'+row[7]+'</p>'
    }
    items.forEach(item=>{
      item.onclick = ()=>highlight(item.dataset.nucleus)
      item.onfocus = ()=>highlight(item.dataset.nucleus)
      item.onkeydown = event=>{
        if(event.key==='Enter'||event.key===' ') { event.preventDefault(); highlight(item.dataset.nucleus) }
      }
    })
    highlight('nts')
  }
  ;['Four phases',...swallowMaps.map(m=>m.title),'Nuclei locations'].forEach((title,i)=>{
    const button = document.createElement('button')
    button.textContent = title
    button.onclick = ()=>{
      select(tabs.children,i)
      if(i===0) phases()
      else if(i===1) circuit(swallowMaps[0])
      else if(i===2) circuit(swallowMaps[1])
      else nuclei()
    }
    tabs.append(button)
  })
  tabs.firstChild.click()
}
if(typeof module!=='undefined') module.exports = {phasePlates,swallowMaps,nucleiLocations}

// Left and right are always the patient's, not an examiner facing the patient.
function traceDetail(side) {
  const opposite = side==='right' ? 'left' : 'right'
  return {field:side, hemisphere:opposite, crossingEye:side, uncrossedEye:opposite}
}

function lessons(side) {
  const {field,hemisphere,crossingEye,uncrossedEye} = traceDetail(side)
  return [
    [
      ['What must you see to distinguish E from F?', 'A small stroke, not just a patch of ink.',
        'The bottom bar distinguishes the letters. Acuity asks how small a detail you can resolve at fixation. A field test asks where you can see. A person can read the bottom line yet miss half the room.',
        'Remember: acuity = how fine; field = where.'],
      ['Why do you look straight at a tiny letter?', 'To put its image on the fovea.',
        'The cornea and lens focus the chart. Densely packed foveal cones sample the fine edges. Near the centre, little pooling through bipolar and ganglion cells keeps neighbouring points distinct.',
        'Focus gives a sharp image. Sampling preserves it.'],
      ['The marked detail lies just '+field+' of fixation. Which part of each retina receives it?',
        'The '+hemisphere+' half of both retinas.',
        'The optical image reverses left and right. In the '+crossingEye+' eye that half is nasal, toward the nose. In the '+uncrossedEye+' eye it is temporal, toward the temple. Both eyes see this one detail.',
        'Reverse the field first. Then name the retinal halves.'],
      ['Which axons leave each eye, and which ones cross?', 'Ganglion cell axons leave. Nasal retinal fibres cross.',
        'Macular axons reach the disc in the papillomacular bundle. Each optic nerve still carries one eye. At the chiasm, the '+crossingEye+' eye’s nasal fibres cross; the '+uncrossedEye+' eye’s temporal fibres stay on their side.',
        'Nasal crosses. Temporal stays.'],
      ['After the crossing, what do the two signals have in common?', 'Both travel in the '+hemisphere+' optic tract.',
        'They came from different eyes but describe the same '+field+' visual hemifield. A nerve is organised by eye. A tract is organised by the opposite half of visual space.',
        'Before the chiasm, think eye. After it, think field.'],
      ['What relay and white matter connect that tract to cortex?', 'Lateral geniculate nucleus → optic radiations.',
        'The '+hemisphere+' lateral geniculate nucleus (LGN) is a thalamic relay. Its neurons send axons through the optic radiations to primary visual cortex on the same side. There is no second crossing here.',
        'Tract enters the relay. Radiations leave it.'],
      ['Where does the marked edge reach cortex?', 'Near the '+hemisphere+' occipital pole, in V1.',
        'Central vision occupies a large share of posterior primary visual cortex. More peripheral locations map farther forward along the calcarine sulcus. Visual association networks use edges and shapes to recognise the letter.',
        'Switch sides above. Predict the entire new route before revealing it.']
    ],
    [
      ['A patient reads 6/12. What has actually doubled compared with 6/6?', 'The minimum angle of resolution.',
        'At 6 metres the patient resolves a line a reference observer can resolve at 12 metres. In a standard five-unit optotype, a 6/6 stroke spans one minute of arc and the whole letter spans five. At 6/12 the critical stroke spans two minutes. This does not mean “half of vision”.',
        'Decimal acuity = 6/12 = 0.5. Minimum angle of resolution = 12/6 = 2 arcminutes.'],
      ['A pinhole sharpens the letter. Did the retina gain more cones?', 'No. The blur circle became smaller.',
        'Restricting peripheral rays reduces defocus. Improvement suggests an optical contribution. A poor response does not prove neural disease: opacity, reduced illumination and poor fixation can also limit performance.',
        'Separate the quality of the image from the quality of its sampling.'],
      ['Why can a thin black stroke disappear while the rest of a letter remains visible?', 'Neighbouring signals can lose contrast.',
        'A centre–surround receptive field responds to local differences. Fine foveal sampling and small midget ganglion cell fields preserve closely spaced borders. Blur or excessive pooling can merge dark and bright regions.',
        'Midget → parvocellular LGN → V1 layer 4Cβ is a major fine-detail channel, not the only pathway a letter recruits.'],
      ['The '+crossingEye+' eye alone loses central detail. Would a '+hemisphere+' optic tract lesion explain it?',
        'Not as an isolated monocular deficit.',
        'The tract contains corresponding field information from both eyes. First compare optical clarity, macular structure and optic nerve function in the affected eye. Distortion suggests macular disease; disproportionate colour loss and a relative afferent pupillary defect favour asymmetric optic neuropathy.',
        'A symmetric bilateral neuropathy may produce no relative pupil defect.'],
      ['Which fibres explain a missing temporal field in each eye?', 'The crossing nasal retinal fibres from both eyes.',
        'A central chiasmal lesion can interrupt the outer visual fields while sparing fixation. A normal acuity measurement therefore cannot clear the chiasm. A central scotoma in one eye with an upper temporal defect in the other suggests the nerve–chiasm junction.',
        'Two temporal fields lost = two nasal retinal inputs affected.'],
      ['Both eyes miss the upper '+field+' quadrant. Which hemisphere and which radiation?', 'The '+hemisphere+' hemisphere; consider the temporal optic radiation.',
        'The upper field projects to inferior retina. After the LGN those signals sweep through Meyer loop to the lower calcarine bank. A matching lower-bank cortical lesion can mimic a temporal radiation lesion.',
        'Upper field → lower retina → temporal loop → lower bank. Lower field → upper retina → parietal route → upper bank.'],
      ['If both eyes feed one LGN, have their signals already fused?', 'They share a field map but retain eye-specific layers.',
        'In the '+hemisphere+' LGN, the '+crossingEye+' eye supplies layers 1, 4 and 6; the '+uncrossedEye+' eye supplies 2, 3 and 5. Magnocellular layers are 1–2, parvocellular 3–6. Binocular combination becomes prominent in V1.',
        'Eye of origin and type of information are two different ways to describe a layer.'],
      ['The patient misses the '+field+' half of the room but reads small letters. How can both be true?', 'The central representation may be spared.',
        'A '+hemisphere+' occipital lesion can spare posterior tissue representing fixation. Variable collateral supply can contribute. Even without obvious macular sparing, reading an isolated letter is a different task from scanning an entire line.',
        'Map each visual field separately. Do not infer field integrity from the acuity line.'],
      ['Both pupils react briskly. Does that establish conscious vision?', 'No. The pupil circuit branches before visual cortex.',
        'Retinal input reaches the pretectum and both Edinger–Westphal nuclei without requiring the LGN-to-V1 route. Bilateral occipital injury can profoundly impair vision while the light reflex remains intact.',
        'A reflex can test part of a shared pathway without testing its final perceptual destination.'],
      ['Single letters are clear, but words are difficult. Where does the simple pathway stop helping?', 'Resolving a letter is not the same as reading a word.',
        'Compare single and crowded letters, fields, fixation, language and attention. Left ventral occipitotemporal networks support learned word forms. A left occipital lesion extending into the splenium can disconnect visual input from left language networks, producing alexia with preserved writing.',
        'Ask what failed: resolving, finding, recognising or naming?']
    ]
  ]
}

const route = [
  ['Foveal cone','The photoreceptor converts light into a graded signal.'],
  ['Bipolar cell','The vertical retinal circuit relays the cone signal before ganglion cell output.'],
  ['Ganglion cell','Its axon is the retinal output that leaves the eye.'],
  ['Optic nerve','Ganglion cell axons from one eye travel together before any crossing.'],
  ['Optic chiasm','This is where nasal retinal fibres cross.'],
  ['Optic tract','Fibres are now grouped by visual hemifield, not by eye.'],
  ['Lateral geniculate nucleus','This thalamic relay receives the tract and gives rise to the radiations.'],
  ['Optic radiations','These are the relay neurons’ axons, not a second optic nerve.'],
  ['Primary visual cortex','Central detail reaches the posterior calcarine region.']
]
const distractors = [
  ['Pretectal nuclei','This branch mediates the pupillary light reflex.'],
  ['Superior colliculus','This target helps orient gaze rather than relaying the principal geniculostriate route.']
]
const choices = [...route,...distractors]
function assess(attempt) {
  const i = attempt.findIndex((id,index)=>id!==index || index>=route.length)
  if(i>=0) return 'Revisit step '+(i+1)+': '+choices[attempt[i]][0]+'. '+
    (attempt[i]>=route.length ? choices[attempt[i]][1] : route[i]?.[1] || 'You have already reached V1.')
  if(attempt.length===route.length) return 'Correct. Now say where the route changes from one eye to one visual hemifield.'
  return 'Correct so far. '+(route.length-attempt.length)+' steps remain.'
}

function drawTrace(side,depth) {
  const right = side==='right'
  const dx = right ? 1 : -1
  const end = right ? 80 : 240
  const text = (x,y,label,style='')=>'<text x="'+x+'" y="'+y+'" class="'+style+'">'+label+'</text>'
  const dot = (x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#ffcf7a" stroke="#081522" stroke-width="2"/>'
  let body = text(160,60,'E','letter')+dot(160+dx*12,55)+
    '<path d="M155 37h10 M160 32v10" stroke="#ffcf7a" stroke-width="2"/>'+
    text(160,84,side+' of fixation','lit')
  for(const eye of [80,240]) {
    const nasal = eye===end ? 'Temporal' : 'Nasal'
    const x = eye-dx*20
    body += text(eye,111,eye===80?'Left eye':'Right eye')+
      '<circle cx="'+eye+'" cy="156" r="35" fill="#19384c" stroke="#7497b2" stroke-width="2"/>'+
      '<path d="M'+(eye-24)+' 174 q24 24 48 0" fill="none" stroke="#86ead4" stroke-width="3"/>'
    if(depth>=3) body += dot(x,178)+text(eye,157,nasal,'lit')
    if(depth>=4) {
      const target = end+(eye===80?-8:8)
      body += '<path class="route" d="M'+x+' 185 Q'+x+' 209 '+eye+' 218 C'+eye+' 244 '+target+' 257 '+target+' 290" '+(eye===end?'':'stroke-dasharray="6 4"')+'/>'+
        text(eye===80?31:289,218,eye===end?'Stays':'Crosses','label')
    }
  }
  if(depth>=4) body+=text(160,232,'Chiasm','label')
  if(depth>=5) body+=text(end,308,(right?'Left':'Right')+' tract','lit')
  if(depth>=6) body+=text(end,332,'↓ LGN')+text(end,355,'↓ Radiations')
  if(depth>=7) body+=text(end,380,'↓ V1','lit')
  const height = depth<4?202:depth===4?300:depth===5?320:depth===6?365:392
  return '<svg viewBox="0 0 320 '+height+'" role="img" aria-label="Patient’s view. Follow the highlighted detail '+side+' of fixation.">'+body+'</svg>'
}

function retinotopy(eye,field,upper) {
  const crossed = eye===field
  const {hemisphere} = traceDetail(field)
  const vertical = upper?'Inferior':'Superior'
  const horizontal = crossed?'nasal':'temporal'
  const layers = crossed?'4 and 6':'3 and 5'
  return [
    ['Retinal quadrant', ['Superior nasal','Superior temporal','Inferior nasal','Inferior temporal'],
      vertical+' '+horizontal,'Reverse both axes. The '+field+' field falls on the '+hemisphere+' half of each retina, which is '+horizontal+' in the '+eye+' eye.'],
    ['Chiasm', ['Crosses','Stays ipsilateral'],crossed?'Crosses':'Stays ipsilateral',
      'Nasal retinal axons cross. Temporal retinal axons do not. Follow the retina, not the name of the field.'],
    ['Optic tract', ['Left','Right'],hemisphere==='left'?'Left':'Right',
      'Both eyes send the '+field+' visual field to the '+hemisphere+' tract.'],
    ['Parvocellular LGN layers for this eye', ['1 and 2','3 and 5','4 and 6'],layers,
      'The '+eye+' eye is '+(crossed?'contralateral (1, 4, 6)':'ipsilateral (2, 3, 5)')+' to this lateral geniculate nucleus. Exclude magnocellular layers 1 and 2. These are parallel target layers, not successive stops.'],
    ['Optic radiation', ['Temporal · Meyer loop','Parietal'],upper?'Temporal · Meyer loop':'Parietal',
      'The '+(upper?'upper field maps to inferior retina and the temporal sweep.':'lower field maps to superior retina and the parietal route.')],
    ['Calcarine bank in V1', ['Upper · cuneus','Lower · lingual gyrus'],upper?'Lower · lingual gyrus':'Upper · cuneus',
      'The vertical map remains inverted. The '+(upper?'upper':'lower')+' field reaches the '+(upper?'lower':'upper')+' bank in the '+hemisphere+' hemisphere.'],
    ['Principal V1 input layer', ['4Cα','4Cβ','2–3'],'4Cβ',
      'Parvocellular projections mainly reach 4Cβ. Magnocellular projections mainly reach 4Cα. The bank encodes location; the layer distinguishes input streams.'],
    ['Prediction: complete loss of this optic tract', ['One eye blind','Left field in both eyes','Right field in both eyes'],
      (field==='left'?'Left':'Right')+' field in both eyes','A whole tract carries both quadrants from the opposite hemifield of both eyes. A smaller radiation lesion may spare one quadrant.']
  ]
}

function mountMapping(el) {
  let eye='right', quadrant=1
  const attempts=new Map()
  function show() {
    const upper=quadrant<2
    const field=quadrant%2?'right':'left'
    const key=eye+quadrant
    const rows=retinotopy(eye,field,upper)
    if(!attempts.has(key)) attempts.set(key,[])
    const answers=attempts.get(key)
    el('score').textContent=''
    el('scenario').textContent=eye.toUpperCase()+' EYE · '+(upper?'Upper ':'Lower ')+field+' visual field'
    el('field').innerHTML=`<svg viewBox="0 0 160 160" role="img" aria-label="${el('scenario').textContent}">
      <circle cx="80" cy="80" r="72" fill="#081522" stroke="#7092ae"/>
      <path d="M8 80H152 M80 8V152" stroke="#7092ae" stroke-dasharray="4 4"/>
      <path d="M74 80h12 M80 74v12" stroke="white" stroke-width="2"/>
      <circle cx="${field==='left'?51:109}" cy="${upper?51:109}" r="7" fill="#ffce82"/></svg>`
    for(const [i,b] of Array.from(el('eye').children).entries()) {
      const side=i?'right':'left'
      b.setAttribute('aria-pressed',eye===side)
      b.onclick=()=>{eye=side;show()}
    }
    for(const [i,b] of Array.from(el('quadrant').children).entries()) {
      b.setAttribute('aria-pressed',quadrant===i)
      b.onclick=()=>{quadrant=i;show()}
    }
    el('stations').replaceChildren()
    const notes=rows.map(([label,options],i)=>{
      const block=document.createElement('div')
      block.className='station'
      block.innerHTML='<strong>'+(i+1)+' · '+label+'</strong><nav></nav><p></p>'
      const group=block.querySelector('nav')
      group.setAttribute('aria-label',label)
      for(const option of options) {
        const button=document.createElement('button')
        button.textContent=option
        button.setAttribute('aria-pressed',answers[i]===option)
        button.onclick=()=>{
          answers[i]=option
          for(const b of group.children) b.setAttribute('aria-pressed',b===button)
          block.querySelector('p').textContent=''
          el('score').textContent=''
        }
        group.append(button)
      }
      el('stations').append(block)
      return block.querySelector('p')
    })
    el('grade').onclick=()=>{
      let correct=0
      rows.forEach(([, ,expected,why],i)=>{
        const ok=answers[i]===expected
        if(ok) correct++
        notes[i].textContent=!answers[i]?'Choose an answer.':(ok?'Correct. ':'Reconsider. ')+why
      })
      el('score').textContent=correct+' / '+rows.length+' correct. '+(correct===rows.length?'Switch eyes without changing the point. Which three anatomical answers change?':'Review the feedback at each station.')
    }
    el('clear').onclick=()=>{attempts.delete(key);show()}
    el('compare').onclick=()=>{
      const other=eye==='left'?'right':'left'
      const alternate=retinotopy(other,field,upper)
      el('score').textContent='Same point, different eye. '+rows.slice(0,4).map(([label,,answer],i)=>
        label+': '+eye+' eye — '+answer+'; '+other+' eye — '+alternate[i][2]+'.').join(' ')+
        ' The tract, radiation and cortical destination stay the same.'
    }
  }
  show()
}
function mountLab() {
  const el = id=>document.getElementById(id)
  mountMapping(el)
  let side='right', level=0
  const positions=[0,0], revealed=new Set()
  function render() {
    const cards=lessons(side)[level]
    const i=positions[level]
    const key=[level,i,side].join(':')
    const open=revealed.has(key)
    const [question,title,why,tip]=cards[i]
    el('count').textContent=(level?'Good to know':'Must know')+' · '+(i+1)+' / '+cards.length
    el('question').textContent=question
    el('explain').innerHTML=open?'<strong>'+title+'</strong><p>'+why+'</p><b>'+tip+'</b>':''
    el('reveal').textContent=open?'Hide answer':'Reveal answer'
    el('reveal').setAttribute('aria-expanded',open)
    el('reveal').onclick=()=>{
      if(open) revealed.delete(key)
      else revealed.add(key)
      render()
    }
    el('prev').disabled=i===0
    el('next').disabled=i===cards.length-1
    el('basic').setAttribute('aria-pressed',level===0)
    el('advanced').setAttribute('aria-pressed',level===1)
    el("mapping").hidden=!level
    el("clinical").hidden=!level
    el("lesson").classList.toggle("clinical",Boolean(level))
    el("diagram").parentElement.hidden=Boolean(level)
    el("bank").parentElement.hidden=Boolean(level)
    const depth=i+Number(open)
    el('diagram').innerHTML=drawTrace(side,depth)
    el('cue').textContent='Patient’s view. Fixation is at the centre of E. Follow the gold dot, not the whole letter.'+
      (depth>=4?' Dashed = crossed fibres; solid = uncrossed.':'')
    for(const b of el('side').children) b.setAttribute('aria-pressed',b.textContent.toLowerCase().startsWith(side))
  }
  for(const [i,b] of Array.from(el('side').children).entries()) b.onclick=()=>{side=i?'right':'left';render()}
  el('basic').onclick=()=>{level=0;render()}
  el('advanced').onclick=()=>{level=1;render()}
  function move(delta) {
    positions[level]+=delta
    render()
    el('question').focus()
  }
  el('prev').onclick=()=>move(-1)
  el('next').onclick=()=>move(1)
  render()

  const attempt=[]
  function update() {
    el('trail').textContent=attempt.map(id=>choices[id][0]).join(' → ') || 'Your route starts here.'
    el('result').textContent=''
    el('check').disabled=el('undo').disabled=!attempt.length
    for(const b of el('bank').children) b.disabled=attempt.includes(Number(b.value))
  }
  function reset() {
    attempt.length=0
    el('bank').replaceChildren()
    const remaining=choices.map((_,i)=>i)
    while(remaining.length) {
      const [id]=remaining.splice(Math.floor(Math.random()*remaining.length),1)
      const b=document.createElement('button')
      b.value=id
      b.textContent=choices[id][0]
      b.onclick=()=>{attempt.push(id);update()}
      el('bank').append(b)
    }
    update()
  }
  el('undo').onclick=()=>{attempt.pop();update()}
  el('reset').onclick=reset
  el('check').onclick=()=>{el('result').textContent=assess(attempt)}
  el('answer').onclick=()=>{el('result').textContent='Reference: '+route.map(step=>step[0]).join(' → ')}
  reset()
}
if(typeof module!=='undefined') module.exports={traceDetail,lessons,assess,route,drawTrace,retinotopy}
else mountLab()

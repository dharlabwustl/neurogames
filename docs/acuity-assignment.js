// Ordered routes use the authored order, never the shuffled position of a button.
const acuityRoutes = [
  ['Trace light from the front of the eye to the retina.',
    ['Tear film','Cornea','Aqueous humour','Pupil','Lens','Vitreous','Retina'],
    ['Ciliary muscle','Optic disc'],
    'Light passes through the pupil, an aperture in the iris. The ciliary muscle changes lens shape but is not in the optical axis. The optic disc has no photoreceptors.'],
  ['Follow the main fine-detail signal from a foveal cone to the optic nerve.',
    ['Foveal cone','Midget bipolar cell','Midget ganglion cell','Papillomacular bundle','Optic nerve'],
    ['Parasol ganglion cell','Ciliary ganglion'],
    'Minimal pooling preserves small differences between nearby cones. Midget ganglion cell axons from the macula form the papillomacular bundle. Parasol cells belong to a parallel stream; the ciliary ganglion is autonomic.'],
  ['Trace the principal conscious visual route from the optic nerve to the cortical representation of fixation.',
    ['Optic nerve','Optic chiasm','Optic tract','Lateral geniculate nucleus','Macular optic radiations','V1 near the occipital pole'],
    ['Pretectal nuclei','Superior colliculus'],
    'Nasal fibres cross at the chiasm. The tract carries the opposite hemifield to the thalamus. Pretectal and collicular projections support light responses and orienting, not this cortical relay.'],
  ['Trace the parasympathetic response that brings a near card into focus. Begin with the midbrain output nucleus.',
    ['Edinger–Westphal nucleus','Oculomotor nerve (III)','Ciliary ganglion','Short ciliary nerves','Ciliary muscle contracts','Zonular tension falls','Lens rounds'],
    ['Superior cervical ganglion','Medial rectus contracts'],
    'Contraction releases tension on the lens, increasing its curvature. Medial rectus contraction produces convergence, a parallel near response. The superior cervical ganglion is sympathetic.'],
  ['Follow a simplified ventral route from primary visual cortex toward recognition of a written word.',
    ['Primary visual cortex (V1)','V2','V4','Left ventral occipitotemporal visual word form region'],
    ['Superior colliculus','Pretectal nuclei'],
    'This simplified route highlights the left ventral occipitotemporal region involved in recognising learned letter strings. Recognition also relies on attention and language.']
]

// Each case has two independent decisions. The first choice in each source
// array is the key; the displayed options are shuffled once per attempt.
const acuityCases = [
  ['Distance letters sharpen through a pinhole. Which component best explains that improvement?',
    ['Optical defocus','Optic tract injury','Macular ganglion cell loss'],
    ['Peripheral rays are excluded','More cones are recruited','The lens actively rounds'],
    'A smaller aperture reduces the blur circle. Improvement suggests a refractive component but does not exclude coexisting disease.'],
  ['Straight grid lines look bent in one eye. OCT shows fluid beneath the fovea. There is no clear relative afferent pupillary defect (RAPD).',
    ['Macula','Optic chiasm','Occipital cortex'],
    ['Disturbed spatial sampling by central photoreceptors','Loss of crossing nasal fibres','Interrupted pupillary motor output'],
    'Metamorphopsia and a structural foveal change point to the macula. The absence of an RAPD alone would not settle the localisation.'],
  ['One eye sees faded red and has a blind area extending from fixation to the blind spot. The swinging light test shows an RAPD on that side.',
    ['Papillomacular fibres of CN II','Oculomotor nerve','Parietal optic radiation'],
    ['Macular ganglion cell axons run to the temporal disc','The ciliary muscle cannot contract','Upper retinal fibres fail to reach the cuneus'],
    'A cecocentral scotoma with dyschromatopsia and asymmetric afferent dysfunction favours optic neuropathy. Symmetric bilateral disease may not produce an RAPD.'],
  ['The left eye has a central scotoma. The right eye has a superotemporal defect. Where could one lesion affect both?',
    ['Left optic nerve–chiasm junction','Left optic tract','Right optic nerve alone'],
    ['Left optic nerve plus crossing right inferonasal retinal fibres','Both temporal hemiretinas','Left temporal retinal fibres alone'],
    'The left nerve accounts for monocular central loss. The right superotemporal field maps to right inferonasal retina, whose fibres cross in the chiasm.'],
  ['A patient reads small central letters but misses the outer half of each eye’s visual field.',
    ['Central optic chiasm','Right lateral geniculate nucleus','Left occipital pole'],
    ['Crossing nasal retinal axons','Uncrossed temporal retinal axons','One hemisphere’s entire optic radiation'],
    'The temporal fields project to nasal retina in each eye. Loss of these crossing fibres can spare fixation, so good acuity cannot exclude chiasmal disease.'],
  ['The right eye alone views a fine mark just right of fixation. Choose its thalamic destination and principal cortical input layer for the parvocellular stream.',
    ['Left LGN · layers 4 and 6','Right LGN · layers 3 and 5','Left LGN · layers 1 and 2'],
    ['V1 layer 4Cβ','V1 layer 4Cα','V1 layer 6'],
    'Right nasal retinal fibres cross. Contralateral LGN layers are 1, 4 and 6, but layer 1 is magnocellular. Parvocellular layers 4 and 6 project mainly to 4Cβ.'],
  ['Following left temporal surgery, the patient misses the upper right quadrant in both eyes. Which route and destination fit?',
    ['Left Meyer loop','Right Meyer loop','Left parietal radiations'],
    ['Lower bank of left calcarine sulcus','Upper bank of left calcarine sulcus','Lower bank of right calcarine sulcus'],
    'The upper right field maps to inferior retina and left retrochiasmal structures. Temporal fibres sweep forward before reaching the lower calcarine bank.'],
  ['After a right occipital infarct, the left half of the field is missing in both eyes except for a small island at fixation.',
    ['Right V1 with posterior tissue spared','Right optic nerve','Central chiasm'],
    ['Central vision maps near the occipital pole','All foveal fibres remain uncrossed','The pupil reflex supplies central vision'],
    'Macular sparing can reflect surviving occipital pole tissue, sometimes supported by collateral blood flow. It is not present in every occipital infarct.'],
  ['After bilateral posterior cerebral artery infarcts, conscious vision is profoundly impaired. Pupils still constrict to light and the fundi appear normal.',
    ['Bilateral visual cortex','Bilateral complete optic nerve interruption','Both ciliary ganglia'],
    ['Retinal input reaches the pretectum without V1','The LGN directly contracts the iris','Light responses require intact optic radiations'],
    'The pretectal pathway can still activate both Edinger–Westphal nuclei. Pupils alone cannot establish the cause of visual loss.'],
  ['A patient resolves isolated letters and can write a sentence but cannot read it back after a left posterior lesion. Which network and mechanism best fit?',
    ['Left occipitotemporal reading network','Right ciliary ganglion','Both corneas'],
    ['Disconnection of visual information from left language networks','Failure of accommodation','Loss of all cone responses'],
    'Alexia with preserved writing can follow left occipital and splenial injury. The visual system may resolve detail yet fail to deliver it to reading networks.']
]

function gradeAcuity(item,picks,advanced) {
  if(advanced) {
    const marks = [1,2].map((group,i)=>!picks[i]?'Unanswered':picks[i]===item[group][0]?'Correct':'Reconsider')
    return {correct:marks.every(mark=>mark==='Correct'),text:'Site: '+marks[0]+' · Mechanism or destination: '+marks[1]+
      (picks[0] && picks[1]?'\n'+item[3]:'')}
  }
  const expected = item[1]
  const at = picks.findIndex((value,i)=>value!==expected[i])
  if(at!==-1) return {correct:false,text:'Step '+(at+1)+': '+picks[at]+
    (at>=expected.length?' comes after the endpoint.':item[2].includes(picks[at])?' is outside this route.':' is out of order.')+' '+item[3]}
  return picks.length===expected.length ? {correct:true,text:'Correct. '+item[3]} :
    {correct:false,text:'Correct so far. '+(expected.length-picks.length)+' steps remain.'}
}

function mountAcuityAssignment(study,level) {
  const advanced=level==='advanced'
  const items=advanced?acuityCases:acuityRoutes
  const toggle=document.createElement('nav')
  toggle.id='practice-switch'
  toggle.setAttribute('aria-label','Study or practise')
  toggle.innerHTML='<button>Study</button><button>Assignment · '+(advanced?'Localise and explain':'Build the pathway')+'</button>'
  const panel=document.createElement('article')
  panel.className='attempt'
  study.before(toggle,panel)
  function switchView(practice) {
    study.hidden=practice
    for(const link of document.querySelectorAll('nav[aria-label="Flowcharts"] a')) {
      const url=new URL(link.href)
      if(practice) url.searchParams.set("mode","assignment")
      else url.searchParams.delete("mode")
      link.href=url.href
    }
    panel.hidden=!practice
    toggle.children[0].setAttribute('aria-pressed',!practice)
    toggle.children[1].setAttribute('aria-pressed',practice)
  }
  toggle.children[0].onclick=()=>switchView(false)
  toggle.children[1].onclick=()=>switchView(true)
  switchView(new URLSearchParams(location.search).get('mode')==='assignment')

  function mix(values) {
    const copy=[...values]
    for(let i=copy.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1))
      ;[copy[i],copy[j]]=[copy[j],copy[i]]
    }
    return copy
  }
  const attempts=items.map(item=>({
    picks:[],feedback:'',correct:false,
    groups:advanced?[mix(item[1]),mix(item[2])]:[mix([...item[1],...item[2]])]
  }))
  function show(index,focus=false) {
    const item=items[index], state=attempts[index]
    panel.innerHTML=`<small></small><h2 tabindex="-1"></h2>
      <div class="sequence" aria-live="polite"></div><div class="groups"></div>
      <nav><button class="primary">Check</button><button>Undo</button><button>Clear</button><button>Show answer</button></nav>
      <div class="feedback" role="status"></div>
      <nav class="paging"><button>Previous</button><button>Next</button></nav>`
    const heading=panel.querySelector('h2')
    heading.textContent=item[0]
    const [check,undo,clear,answer,prev,next]=panel.querySelectorAll('button')
    const picks=state.picks
    function refresh() {
      panel.querySelector('small').textContent=(advanced?'Case ':'Route ')+(index+1)+' of '+items.length+' · '+attempts.filter(a=>a.correct).length+' correct'
      panel.querySelector('.feedback').textContent=state.feedback
      if(!advanced) panel.querySelector('.sequence').textContent=picks.join(' → ') || 'Choose in order. Leave out two distractors.'
      check.disabled=clear.disabled=undo.disabled=!picks.some(Boolean)
      panel.querySelectorAll('fieldset').forEach((group,g)=>{
        for(const b of group.querySelectorAll('button')) {
          if(advanced) b.setAttribute('aria-pressed',picks[g]===b.textContent)
          else b.disabled=picks.includes(b.textContent)
        }
      })
    }
    function changed() {
      state.correct=false
      state.feedback=''
      refresh()
    }
    state.groups.forEach((options,g)=>{
      const group=document.createElement('fieldset')
      group.innerHTML='<legend>'+(advanced?['1 · Best site','2 · Mechanism or destination'][g]:'Structures and events')+'</legend><nav></nav>'
      for(const option of options) {
        const b=document.createElement('button')
        b.textContent=option
        b.onclick=()=>{
          if(advanced) picks[g]=option
          else picks.push(option)
          changed()
        }
        group.querySelector('nav').append(b)
      }
      panel.querySelector('.groups').append(group)
    })
    check.onclick=()=>{
      const result=gradeAcuity(item,picks,advanced)
      state.correct=result.correct
      state.feedback=result.text
      refresh()
    }
    undo.hidden=advanced
    undo.onclick=()=>{picks.pop();changed()}
    clear.onclick=()=>{picks.length=0;changed()}
    answer.onclick=()=>{
      state.feedback='Answer: '+(advanced?item[1][0]+' · '+item[2][0]:item[1].join(' → '))+'\n'+item[3]
      refresh()
    }
    prev.disabled=index===0
    next.disabled=index===items.length-1
    prev.onclick=()=>show(index-1,true)
    next.onclick=()=>show(index+1,true)
    refresh()
    if(focus) heading.focus()
  }
  show(0)
}
if(typeof module!=='undefined') module.exports={acuityRoutes,acuityCases,gradeAcuity}

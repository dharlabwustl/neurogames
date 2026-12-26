const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,3],advanced:[4,6]}

const quadrantViews=[
  {id:'upper-right',title:'Upper right quadrant',label:'upper right',tract:'Left optic tract',lgn:'Left lateral geniculate nucleus',radiation:'Left temporal Meyer loop',cortex:'Left lower calcarine bank',crossRetina:'Right inferior nasal retina',crossNerve:'Right optic nerve',stayRetina:'Left inferior temporal retina',stayNerve:'Left optic nerve',cross:'Crosses at chiasm',stay:'Stays left at chiasm',side:'left'},
  {id:'lower-right',title:'Lower right quadrant',label:'lower right',tract:'Left optic tract',lgn:'Left lateral geniculate nucleus',radiation:'Left parietal radiation',cortex:'Left upper calcarine bank',crossRetina:'Right superior nasal retina',crossNerve:'Right optic nerve',stayRetina:'Left superior temporal retina',stayNerve:'Left optic nerve',cross:'Crosses at chiasm',stay:'Stays left at chiasm',side:'left'},
  {id:'upper-left',title:'Upper left quadrant',label:'upper left',tract:'Right optic tract',lgn:'Right lateral geniculate nucleus',radiation:'Right temporal Meyer loop',cortex:'Right lower calcarine bank',crossRetina:'Left inferior nasal retina',crossNerve:'Left optic nerve',stayRetina:'Right inferior temporal retina',stayNerve:'Right optic nerve',cross:'Crosses at chiasm',stay:'Stays right at chiasm',side:'right'},
  {id:'lower-left',title:'Lower left quadrant',label:'lower left',tract:'Right optic tract',lgn:'Right lateral geniculate nucleus',radiation:'Right parietal radiation',cortex:'Right upper calcarine bank',crossRetina:'Left superior nasal retina',crossNerve:'Left optic nerve',stayRetina:'Right superior temporal retina',stayNerve:'Right optic nerve',cross:'Crosses at chiasm',stay:'Stays right at chiasm',side:'right'}
]

function quadrantBoard(view){
  const rows=[
    ['target',view.title,0],
    ['crossRetina',view.crossRetina,1],['crossNerve',view.crossNerve,2],['cross',view.cross,3],
    ['tract',view.tract,4],['lgn',view.lgn,5],['radiation',view.radiation,6],['cortex',view.cortex,7],
    ['stayRetina',view.stayRetina,8],['stayNerve',view.stayNerve,9],['stay',view.stay,10]
  ]
  return board('Essentials · '+view.title,
    'Trace the '+view.label+' from visual space through each eye, the chiasm and the correct optic radiation to cortex. Build both retinal routes before they join the same post-chiasmal pathway.',
    rows,
    ['target crossRetina crossNerve cross tract lgn radiation cortex','target stayRetina stayNerve stay tract'],
    [['other0',view.side==='left'?'Right optic tract':'Left optic tract'],['other1',view.label.includes('upper')?'Parietal radiation':'Temporal Meyer loop']],
    'The '+view.label+' is represented on the opposite side of each retina. Nasal retinal fibres cross at the chiasm; temporal retinal fibres remain on the same side. Upper field information travels through temporal radiations to the lower calcarine bank, while lower field information travels through parietal radiations to the upper bank.')
}

const boards=[
  ...quadrantViews.map(quadrantBoard),
  board('Retina and optic disc',
    'Use the right eye only. Build four routes from fixation, a far temporal target and two nasal targets to the optic disc. For the nasal targets, choose points above and below the horizontal meridian outside the macula. Join the bundles at the disc and continue into the nerve.',
    [
      ['fix','Fixation',0],['macula','Central macula',1],['pm','Papillomacular bundle',2],
      ['upper','Upper nasal field',6],['it','Inferotemporal retina',7],['lowerArc','Inferior arcuate fibres',8],
      ['lower','Lower nasal field',18],['st','Superotemporal retina',19],['upperArc','Superior arcuate fibres',20],
      ['temporal','Far temporal field',24],['nasal','Peripheral nasal retina',25],['radial','Radial nasal fibres',26],
      ['disc','Right optic disc',15],['nerve','Right optic nerve',16]
    ],
    ['fix macula pm disc nerve','upper it lowerArc disc','lower st upperArc disc','temporal nasal radial disc'],
    [['left','Left optic nerve'],['loop','Temporal optic radiation'],['pupil','Ciliary ganglion']],
    'Superior and inferior arcuate bundles curve around the macula without normally crossing the temporal horizontal raphe. This helps explain a nasal step. Macular axons enter the temporal disc. The disc itself has no photoreceptors, so its blind spot lies about 15° temporal to fixation.'),
  board('Two eyes at the chiasm',
    'Place a target just left or right of fixation where both eyes can see it. For each side of space, build both retinal routes, choose which fibres cross and reunite the views in the correct tract. Finish at the two thalamic relays.',
    [
      ['right','Right hemifield',6],['left','Left hemifield',24],
      ['lt','Left temporal retina',1],['rn','Right nasal retina',13],
      ['ln','Left nasal retina',19],['rt','Right temporal retina',31],
      ['ltPath','Left nerve · uncrossed at chiasm',2],['rnPath','Right nerve · crossed at chiasm',14],
      ['lnPath','Left nerve · crossed at chiasm',20],['rtPath','Right nerve · uncrossed at chiasm',32],
      ['leftTract','Left optic tract',9],['rightTract','Right optic tract',27],
      ['leftLGN','Left lateral geniculate nucleus',10],['rightLGN','Right lateral geniculate nucleus',28]
    ],
    ['right lt ltPath leftTract leftLGN','right rn rnPath leftTract',
     'left ln lnPath rightTract rightLGN','left rt rtPath rightTract'],
    [['pre','Pretectal nuclei'],['mid','Medial geniculate nucleus'],['callosum','Splenium of corpus callosum']],
    'Before the chiasm, name the eye. After it, name the opposite half of space. Each tract contains ipsilateral temporal and contralateral nasal retinal fibres. The two eyes’ corresponding points are aligned but remain in separate geniculate layers.'),
  board('Quadrants to cortex',
    'Build all four quadrant routes. Start in visual space, choose the matching sector of the opposite thalamic relay, then continue to the correct radiation and cortical bank. Add two routes from the macular sectors of the thalamic relays for central vision ending at the occipital pole.',
    [
      ['ur','Upper right field',0],['lr','Lower right field',12],
      ['ul','Upper left field',18],['ll','Lower left field',30],
      ['leftUpper','Left LGN · upper field',1],['leftLower','Left LGN · lower field',13],
      ['rightUpper','Right LGN · upper field',19],['rightLower','Right LGN · lower field',31],
      ['leftCentre','Left LGN · macular sector',7],['rightCentre','Right LGN · macular sector',25],
      ['lt','Left temporal loop',2],['lc','Left central radiation',8],['lp','Left parietal radiation',14],
      ['rt','Right temporal loop',20],['rc','Right central radiation',26],['rp','Right parietal radiation',32],
      ['lingL','Left lingual gyrus',3],['poleL','Left occipital pole',9],['cunL','Left cuneus',15],
      ['lingR','Right lingual gyrus',21],['poleR','Right occipital pole',27],['cunR','Right cuneus',33]
    ],
    ['ur leftUpper lt lingL','lr leftLower lp cunL','leftCentre lc poleL','ul rightUpper rt lingR','ll rightLower rp cunR','rightCentre rc poleR'],
    [['mt','Middle temporal area MT/V5'],['sc','Superior colliculus'],['pul','Pulvinar']],
    'The lateral geniculate nucleus (LGN) preserves a map of the opposite hemifield. Upper quadrant fibres sweep through the temporal lobe to the lower bank; lower quadrant fibres travel through parietal white matter to the upper bank. Central vision occupies disproportionately large posterior cortex. Far peripheral vision maps more anteriorly.'),
  board('Field loss or extinction?',
    'Build a reasoning map, not an axon diagram. Start with stable fixation. Compare single targets in each eye, then add paired targets when each side is seen alone. Link each finding to its pattern and the best anatomical explanation in this model.',
    [
      ['fix','Steady fixation',6],['single','Single targets · each eye separately',7],
      ['one','Central patch missed by right eye only',2],['mono','Right monocular central scotoma',3],['pre','Right macula or optic nerve',4],
      ['outer','Outer half missed by each eye',8],['bi','Bitemporal hemianopia',9],['cross','Crossing nasal fibres at chiasm',10],
      ['same','Left half missed in each eye',14],['hom','Left homonymous hemianopia',15],['post','Right retrochiasmal pathway',16],
      ['full','Both sides seen individually',20],['paired','Simultaneous left and right targets',21],
      ['miss','Left missed only when paired',22],['ext','Left visual extinction',28],['attention','Right-sided attention network',27]
    ],
    ['fix single one mono pre','single outer bi cross','single same hom post','single full paired miss ext attention'],
    [['right','Right homonymous hemianopia'],['nasal','Binasal hemianopia'],['motor','Left facial nerve']],
    'Ask what changed: the eye, the side of space, or competition from a second target? A left field cut affects single targets in the left hemifield. Left extinction emerges with competing stimuli despite detection on either side alone. This comparison assumes reliable fixation and an adequate response.')
]

function renderFieldVisual(model){
  const figure=document.querySelector('#field-visual')
  if(!figure)return
  const view=quadrantViews.find(item=>model.title.endsWith(item.title))
  if(!view){figure.hidden=true;return}
  figure.hidden=false
  const points={
    'upper-right':'M120 24 H216 A24 24 0 0 1 240 48 V120 H120 Z',
    'lower-right':'M120 120 H240 V192 A24 24 0 0 1 216 216 H120 Z',
    'upper-left':'M24 48 A24 24 0 0 1 48 24 H120 V120 H24 Z',
    'lower-left':'M24 120 H120 V216 H48 A24 24 0 0 1 24 192 Z'
  }
  figure.innerHTML='<svg viewBox="0 0 264 240" role="img" aria-labelledby="field-visual-title field-visual-desc">'+
    '<title id="field-visual-title">'+view.title+' diagram</title>'+
    '<desc id="field-visual-desc">A visual field divided into four quadrants. The '+view.label+' quadrant is highlighted for this game.</desc>'+
    '<rect x="12" y="12" width="240" height="216" rx="34" fill="#102438" stroke="#456782" stroke-width="2"/>'+
    '<path d="'+points[view.id]+'" fill="#86ead4" opacity=".8"/>'+
    '<path d="M132 24 V216 M24 120 H240" stroke="#9bb4c9" stroke-width="1.5" stroke-dasharray="4 4"/>'+
    '<circle cx="132" cy="120" r="5" fill="#ffda99" stroke="#081522" stroke-width="2"/>'+
    '<text x="16" y="116" text-anchor="start" fill="#bdd3e5" font-size="11">patient’s right</text>'+
    '<text x="248" y="116" text-anchor="end" fill="#bdd3e5" font-size="11">patient’s left</text>'+
    '<text x="132" y="23" text-anchor="middle" fill="#bdd3e5" font-size="11">up</text>'+
    '<text x="132" y="226" text-anchor="middle" fill="#bdd3e5" font-size="11">down</text>'+
    '</svg><figcaption id="field-visual-caption">Highlighted target: '+view.title+'. Keep fixation at the centre.</figcaption>'
}

if(typeof module!=='undefined')module.exports={boards,gradeBuild,quadrantViews,renderFieldVisual}

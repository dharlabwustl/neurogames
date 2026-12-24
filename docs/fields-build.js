const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel

const boards=[
  board('Essentials',
    'The patient covers the left eye and looks at your nose. Your finger moves above and to the patient’s right. Start with that part of the visual field and trace the signal through the open eye to primary visual cortex.',
    [
      ['target','Upper right visual field',6],['retina','Right inferonasal retina',7],
      ['nerve','Right optic nerve',8],['cross','Cross at the optic chiasm',9],
      ['tract','Left optic tract',10],['lgn','Left lateral geniculate nucleus',16],
      ['loop','Left temporal radiation · Meyer loop',15],['v1','Left lower calcarine bank · lingual gyrus',14]
    ],
    ['target retina nerve cross tract lgn loop v1'],
    [['wrongRetina','Right superonasal retina'],['stay','Stay ipsilateral at the chiasm'],
     ['parietal','Left parietal radiation'],['upper','Left upper calcarine bank · cuneus']],
    'Reverse both axes: upper becomes inferior, and the right eye’s temporal field lands on nasal retina. Nasal fibres cross. The left hemisphere therefore receives the right field. Remember: upper world, lower retina, temporal loop, lower bank.'),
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
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

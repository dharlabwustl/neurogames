const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel

const boards=[
  board('Mechanism · total afferent drive',
    'Build the shared reflex. Compare input from each eye, then converge on both Edinger–Westphal nuclei and both pupils.',
    [
      ['leftEye','Light on left eye',0],['leftGanglion','Left retinal ganglion output',1],['leftNerve','Left optic nerve (II)',2],
      ['rightEye','Light on right eye',6],['rightGanglion','Right retinal ganglion output',7],['rightNerve','Right optic nerve (II)',8],
      ['pre','Pretectal nuclei',9],['ew','Both Edinger–Westphal nuclei',10],['iii','Shared parasympathetic III limbs',11],
      ['pupils','Both pupils settle from total drive',12]
    ],
    ['leftEye leftGanglion leftNerve pre ew iii pupils','rightEye rightGanglion rightNerve pre ew iii pupils'],
    [['lgn','Lateral geniculate nucleus'],['v1','Primary visual cortex'],['iris','One fixed iris']],
    'Each eye drives both Edinger–Westphal nuclei. The pupils report the relative strength of the illuminated eye, not which iris is directly illuminated.'),
  board('Mechanism · interpret the swing',
    'Build the observation-to-interpretation chain. Keep the observed pupil constant while the stimulus changes eyes.',
    [
      ['healthy','Light on healthier eye',0],['strong','Greater afferent drive',1],['brisk','Both pupils constrict briskly',2],
      ['diseased','Light on diseased eye',6],['weak','Lower total afferent drive',7],['dilate','Both pupils constrict less, stall or dilate',8],
      ['rapd','Relative afferent pupillary defect (RAPD)',9],['back','Light returns to healthier eye',10],['recover','Brisk bilateral constriction returns',11]
    ],
    ['healthy strong brisk','diseased weak dilate rapd','back recover'],
    [['fixed','One pupil never moves'],['anisocoria','Unequal resting pupils'],['equal','Equal bilateral disease']],
    'The swing compares inputs. Relative dilation when the light reaches the weaker eye localises the asymmetry to that eye’s afferent arm.'),
  board('Localize the RAPD',
    'Match each lesion pattern to the expected pupil finding. A relative defect requires asymmetric afferent loss.',
    [
      ['retina','Large unilateral retinal lesion',0],['retinaRAPD','Same-eye RAPD',1],
      ['nerve','Unilateral optic neuropathy',6],['nerveRAPD','Same-eye RAPD',7],
      ['chiasm','Asymmetric chiasmal field loss',12],['chiasmRAPD','RAPD in eye with greater field loss',13],
      ['tract','Optic tract lesion',18],['opposite','RAPD in the opposite eye',19],['homonymous','Incongruous homonymous hemianopia',20],
      ['brachium','Brachium of superior colliculus lesion',24],['pineal','Pineal or dorsal midbrain compression',25],['noField','Opposite-eye RAPD without visual field loss',26],
      ['lgn','LGN, optic radiation or V1 lesion',30],['spared','Pupillary reflex usually spared',31]
    ],
    ['retina retinaRAPD','nerve nerveRAPD','chiasm chiasmRAPD','tract opposite homonymous','brachium pineal noField','lgn spared'],
    [['symmetric','Symmetric bilateral optic neuropathy'],['cataract','Media opacity alone'],['near','Near response pathway']],
    'The optic tract and brachium patterns differ: the tract lesion can affect the opposite visual field, while pupillary fibres leave before the LGN and can be injured without a field defect.'),
  board('Crossing · 53:47 bias',
    'Separate the nasal and temporal retinal contributions. Nasal fibres cross at the chiasm; temporal fibres remain ipsilateral.',
    [
      ['nasal','Nasal retinal fibres',0],['cross','Cross at optic chiasm',1],['contralateral','Opposite optic tract',2],['oppositeDrive','More crossed pupillary drive',3],
      ['temporal','Temporal retinal fibres',6],['stay','Remain ipsilateral at chiasm',7],['ipsilateral','Same-side optic tract',8],['sameDrive','Uncrossed pupillary drive',9],
      ['tract','Optic tract',12],['brachium','Brachium before LGN',13],['pre','Pretectal nuclei',14],['both','Both Edinger–Westphal nuclei',15]
    ],
    ['nasal cross contralateral oppositeDrive tract brachium pre both','temporal stay ipsilateral sameDrive tract brachium pre both'],
    [['lg','Lateral geniculate nucleus'],['radiations','Optic radiations'],['v1','Primary visual cortex']],
    'The approximate 53:47 nasotemporal bias makes a retrochiasmal tract or brachium lesion capable of producing an RAPD in the opposite eye. The brachium route leaves before the LGN.'),
  board('Shared output · reverse RAPD',
    'Distinguish an afferent swing from an efferent failure. Hold the working pupil constant when one pupil is fixed.',
    [
      ['leftInput','Left retinal input',0],['rightInput','Right retinal input',6],['shared','Shared pretectal → EW drive',9],
      ['leftOutput','Left III → ciliary ganglion → sphincter',10],['rightOutput','Right III → ciliary ganglion → sphincter',11],
      ['both','Both pupils constrict when output works',12],
      ['fixed','One pupil fixed from III, drug or trauma',18],['watch','Watch the working pupil',19],['swingFixed','Swing light toward fixed-pupil eye',20],
      ['reverse','Working pupil dilates: reverse RAPD pattern',21],['afferent','Defect is still in the illuminated eye’s afferent input',22]
    ],
    ['leftInput shared leftOutput both','rightInput shared rightOutput both','fixed watch swingFixed reverse afferent'],
    [['iris','Iris-only failure'],['cortex','Primary visual cortex lesion'],['symmetry','Symmetric bilateral loss']],
    'Efferent lesions cause anisocoria rather than a classic RAPD. When one pupil is fixed, the working pupil becomes the readout for the relative afferent difference.' )
]

if(typeof module!=='undefined')module.exports={boards,gradeBuild}

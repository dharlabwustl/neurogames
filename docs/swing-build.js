const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}

const boards=[
  board('One eye lit · total afferent drive',
    "Illuminate the left eye. Trace the input to the midbrain, then build separate direct and consensual responses. Both irises work normally.",
    [
      ["light","Light in left eye",0],
      ["retina","Left retinal ganglion cells",1],
      ["nerve","Left optic nerve",2],
      ["cross","Partial crossing at chiasm",3],
      ["tracts","Both optic tracts",4],
      ["pre","Olivary pretectal nuclei",10],
      ["lew","Left Edinger–Westphal nucleus",9],
      ["liii","Left oculomotor nerve",8],
      ["lcg","Left ciliary ganglion",7],
      ["lshort","Left short ciliary nerves",6],
      ["ls","Left iris sphincter",12],
      ["direct","Left pupil constricts",13],
      ["rew","Right Edinger–Westphal nucleus",16],
      ["riii","Right oculomotor nerve",17],
      ["rcg","Right ciliary ganglion",23],
      ["rshort","Right short ciliary nerves",22],
      ["rs","Right iris sphincter",21],
      ["consensual","Right pupil constricts",20]
    ],
    ["light retina nerve cross tracts pre lew liii lcg lshort ls direct","pre rew riii rcg rshort rs consensual"],
    [["other0","Lateral geniculate nucleus"],["other1","Visual cortex"],["other2","Superior cervical ganglion"]],
    "Each pretectal nucleus drives both Edinger–Westphal nuclei. The left response is direct and the right consensual. Neither requires visual cortex."),
  board('Swing right → left → right',
    "In a dim room, ask the patient to look far away. Use equal light for 2–3 seconds per eye and swing quickly. Trace one cycle in left optic neuritis, then name the defect.",
    [
      ["start","Illuminate right eye",0],
      ["normal","Strong right retinal input",1],
      ["brisk","Both pupils constrict",2],
      ["swing","Swing to left eye",3],
      ["weak","Less input via left optic nerve",4],
      ["less","Less drive to both Edinger–Westphal nuclei",5],
      ["escape","Both pupils enlarge relative to before",11],
      ["back","Return to right eye",10],
      ["restore","Bilateral drive recovers",9],
      ["again","Both pupils constrict again",8],
      ["result","Left relative afferent pupillary defect",7]
    ],
    ["start normal brisk swing weak less escape back restore again result"],
    [["other0","Right relative afferent pupillary defect"],["other1","Left pupil fixed with either stimulus"],["other2","Left oculomotor palsy"]],
    "The change follows the illuminated eye. If one iris is fixed, watch the mobile pupil during both stimuli. A weaker response to left illumination still implicates left input. Severe retinal disease can also cause this; symmetric loss may produce no asymmetry."),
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

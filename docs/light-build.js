const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel

const boards=[
  board('Essentials',
    'Light enters the left eye only. Start at the retinal ganglion cells, follow the common sensory route, then build two motor branches. Finish at the direct and consensual responses.',
    [
      ['retina','Left retinal ganglion cells',0],['nerve','Left optic nerve (II)',1],
      ['chiasm','Partial crossing at optic chiasm',2],['tracts','Both optic tracts',3],
      ['pre','Olivary pretectal nuclei',9],
      ['lew','Left Edinger–Westphal nucleus',8],['liii','Left parasympathetic III',7],
      ['lcg','Left ciliary ganglion',6],['ls','Left iris sphincter',12],['direct','Direct constriction',18],
      ['rew','Right Edinger–Westphal nucleus',10],['riii','Right parasympathetic III',11],
      ['rcg','Right ciliary ganglion',17],['rs','Right iris sphincter',23],['consensual','Consensual constriction',29]
    ],
    ['retina nerve chiasm tracts pre lew liii lcg ls direct','pre rew riii rcg rs consensual'],
    [['lgn','Lateral geniculate nucleus'],['v1','Primary visual cortex'],['right','Right optic nerve (II)']],
    'Input follows the illuminated eye. Output follows the pupil you watch. The pretectum recruits both motor pools, so the left pupil constricts directly and the right consensually. Switch the light and those names reverse.'),
  board('Fast and sustained input',
    'Build two contributions to the response. Follow rods and cones through retinal interneurons and compare them with intrinsic light detection by melanopsin. Give each its characteristic time course, then converge on the ganglion cell output to the midbrain.',
    [
      ['rods','Rods',0],['cones','Cones',12],['outer','Bipolar and other retinal circuits',7],
      ['fast','Rapid onset drive',8],['mel','Ganglion cell melanopsin',18],
      ['intrinsic','Intrinsic response to light',19],['slow','Sustained and post-illumination drive',20],
      ['out','Integrated ganglion cell output',15],['nerve','Optic nerve',16],
      ['chiasm','Optic chiasm',17],['tract','Optic tract',23],
      ['arm','Brachium of superior colliculus',22],['pre','Olivary pretectal nucleus',21]
    ],
    ['rods outer fast out nerve chiasm tract arm pre','cones outer','mel intrinsic slow out'],
    [['radiation','Optic radiations'],['lg','Lateral geniculate nucleus'],['cortex','Occipital cortex']],
    'Rods and cones contribute strongly to the initial response. Melanopsin, most sensitive near 480 nm, helps maintain constriction after illumination. These time courses overlap. Intrinsic and outer-retinal signals can share the same ganglion cell. Some pupillary function may persist after severe outer-retinal loss.'),
  board('Two sites of crossing',
    'Illuminate the left eye. Separate nasal from temporal retinal fibres at the chiasm. From each tract, reach the pretectum on that side. Give each pretectal nucleus one uncrossed and one crossed output. Use the posterior commissure for the crossed routes.',
    [
      ['nasal','Left nasal retina',0],['temporal','Left temporal retina',24],
      ['cross','Cross at optic chiasm',1],['stay','Stay left at optic chiasm',25],
      ['rt','Right optic tract',2],['lt','Left optic tract',26],
      ['rp','Right olivary pretectal nucleus',3],['lp','Left olivary pretectal nucleus',27],
      ['rToL','Posterior commissure · right to left',10],['lToR','Posterior commissure · left to right',22],
      ['rew','Right preganglionic Edinger–Westphal pool',5],['lew','Left preganglionic Edinger–Westphal pool',29],
      ['right','Right pupil constricts',11],['left','Left pupil constricts',35]
    ],
    ['nasal cross rt rp rew right','temporal stay lt lp lew left','rp rToL lew','lp lToR rew'],
    [['callosum','Corpus callosum'],['ant','Anterior commissure'],['mlf','Medial longitudinal fasciculus']],
    'The chiasm divides one eye’s input between tracts. Each pretectal nucleus then drives both Edinger–Westphal pools. The posterior commissure is a representative crossed route, not the only one described. The arrows from motor pools to pupils summarise the peripheral limbs.'),
  board('Midbrain to iris',
    'Reconstruct the constrictor pathway on one side. Follow the third nerve past its vascular landmarks and into the orbit. Include the receptor at each of the two cholinergic junctions. Stop when the pupil narrows.',
    [
      ['ew','Preganglionic Edinger–Westphal neuron',0],['exit','III exits ventral midbrain',1],
      ['gap','Between PCA and SCA',2],
      ['pcomm','Near posterior communicating artery',3],['edge','Tentorial edge near uncus',4],
      ['sinus','Lateral wall of cavernous sinus',5],['fissure','Superior orbital fissure',11],
      ['inferior','Inferior division of III',10],['branch','Branch to inferior oblique',9],
      ['root','Parasympathetic root of ciliary ganglion',8],
      ['nic','Acetylcholine at ganglionic nicotinic receptors',7],
      ['post','Postganglionic ciliary neuron',6],['short','Short ciliary nerves',12],
      ['m3','Acetylcholine at muscarinic M3 receptors',13],['sphincter','Iris sphincter contracts',14],
      ['miosis','Pupil narrows',15]
    ],
    ['ew exit gap pcomm edge sinus fissure inferior branch root nic post short m3 sphincter miosis'],
    [['long','Long ciliary nerves'],['upper','Superior division of III'],['scg','Superior cervical ganglion'],['dilator','Iris dilator contracts']],
    'III passes between the posterior cerebral and superior cerebellar arteries. The preganglionic fibres travel with III, not to the inferior oblique muscle itself. They leave its branch for the ciliary ganglion. Remember: nicotinic at the ganglion, muscarinic at the muscle. Most ciliary ganglion output serves accommodation rather than the iris.'),
  board('Input or output failure?',
    'Build a bedside reasoning map. Compare four observations, each followed by the key distinction and the best explanation. Assume isolated defects, intact irises and reliable illumination. Arrows here mean “supports”, not anatomical projections.',
    [
      ['switch','Both pupils widen as light moves right to left',0],
      ['weak','Less central drive with left illumination',1],['rapd','Left relative afferent pupillary defect',2],
      ['fixed','Left pupil never constricts; right responds to either eye',6],
      ['output','Failure follows the left responding pupil',7],['motor','Left parasympathetic output failure',8],
      ['near','Vertical gaze palsy · near brisk, light poor',12],
      ['dissociation','Near drive reaches an intact final limb',13],['dorsal','Dorsal midbrain light pathway dysfunction',14],
      ['dark','Left miosis and ptosis · worse asymmetry in dark',18],
      ['dilation','Left dilation impaired; light constriction intact',19],['horner','Left oculosympathetic deficit',20]
    ],
    ['switch weak rapd','fixed output motor','near dissociation dorsal','dark dilation horner'],
    [['right','Right relative afferent pupillary defect'],['riii','Right parasympathetic output failure'],['occipital','Isolated occipital injury']],
    'For an afferent defect, change which eye receives light. For an efferent defect, change which pupil you watch. If light and near differ, ask which input still works. If pupil sizes differ, compare in light and dark to identify which pupil cannot perform its task.')
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

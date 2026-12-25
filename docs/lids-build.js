const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}
const boards=[
  board('Anisocoria · which pupil is abnormal?',
    "Compare pupil sizes in bright and dim light. Build two patterns of autonomic failure and pair each with its associated lid finding.",
    [
      ["dark","Difference greater in dark",0],
      ["small","Small pupil abnormal",1],
      ["dilation","Impaired dilation",2],
      ["sym","Sympathetic failure",3],
      ["horner","Horner syndrome",4],
      ["mild","Mild upper lid ptosis",5],
      ["light","Difference greater in light",12],
      ["large","Large pupil abnormal",13],
      ["constrict","Impaired constriction",14],
      ["motor","Marked ptosis and eye down and out",15],
      ["third","Pupil-involving third nerve palsy",16],
      ["urgent","Urgent aneurysm evaluation",17]
    ],
    ["dark small dilation sym horner mild","light large constrict motor third urgent"],
    [["other0","Isolated fourth nerve palsy"],["other1","Relative afferent pupillary defect"]],
    "Read arrows as clinical reasoning. A large poorly reactive pupil alone can reflect drugs or a tonic pupil. New third nerve palsy needs urgent assessment even if the pupil is spared."),
  board('Horner · trace the affected side',
    "Left miosis and slight ptosis follow sudden left neck pain. Trace the normal left sympathetic supply, ending at both muscles.",
    [
      ["hypoth","Posterolateral hypothalamus",0],
      ["stem","Lateral brainstem",1],
      ["cord","Ciliospinal centre C8–T2",2],
      ["root","Upper thoracic ventral roots",3],
      ["apex","Lung apex",4],
      ["chain","Cervical sympathetic chain",5],
      ["gang","Superior cervical ganglion",11],
      ["carotid","Internal carotid plexus",10],
      ["sinus","Cavernous sinus",9],
      ["nasal","Nasociliary nerve",8],
      ["long","Long ciliary nerves",7],
      ["iris","Iris dilator",6],
      ["orbital","Orbital sympathetic fibres",15],
      ["lid","Superior tarsal muscle",16]
    ],
    ["hypoth stem cord root apex chain gang carotid sinus nasal long iris","sinus orbital lid"],
    [["other0","Ciliary ganglion synapse"],["other1","Levator palpebrae"]],
    "The chain stays ipsilateral. Acute painful Horner syndrome requires urgent assessment for carotid dissection. Brainstem signs suggest a central lesion; hand weakness with shoulder pain suggests the lung apex."),
  board('Localize Horner lesions','Connect the lesion site to its clinical pattern and anhidrosis distribution.',[
    ['centralLesion','Hypothalamic or brainstem lesion',0],['wallenberg','Lateral medullary syndrome',1],['whole','Whole same-side body anhidrosis',2],
    ['cordLesion','Cervical cord lesion or syrinx',6],['cilio','Ciliospinal centre disrupted',7],['faceArm','Face and arm anhidrosis',8],
    ['pancoast','Pancoast tumour / brachial plexus lesion',12],['apex','T1 fibres at lung apex',13],['pain','C8–T1 pain or hand weakness',14],
    ['ica','ICA dissection',18],['painful','Painful Horner',19],['sweat','Often no facial anhidrosis',20],
    ['cavernous','Cavernous sinus disease',24],['vi','Horner plus CN VI palsy',25]
  ],['centralLesion wallenberg whole','cordLesion cilio faceArm','pancoast apex pain','ica painful sweat','cavernous vi'],[['benign','Physiologic anisocoria'],['iii','Pupil-involving CN III palsy'],['adrenal','Adrenal lesion']], 'Painful Horner with ICA dissection is a must-not-miss pattern. Cavernous sinus disease can combine postganglionic Horner with CN VI palsy.'),
  board('Muscles · pupil and lid','Match each autonomic or somatic pathway to the muscle being inspected and the visible sign.',[
    ['symp','Sympathetic noradrenaline at α1 receptors',0],['dilator','Radial iris dilator',1],['miosis','Miosis and dilation lag',2],
    ['muller','Superior and inferior tarsal muscles',6],['mild','1–2 mm ptosis and raised lower lid',7],['fissure','Narrow palpebral fissure / apparent enophthalmos',8],
    ['ew','EW → CN III → ciliary ganglion',12],['sphincter','Iris sphincter pupillae',13],['bright','Large pupil worse in bright light',14],
    ['levator','Superior division of CN III',18],['single','Single midline central caudal subnucleus',19],['bilateral','Nuclear lesion causes bilateral ptosis',20],
    ['hetero','Early congenital Horner',24],['lighter','Lighter iris / heterochromia',25]
  ],['symp dilator miosis','muller mild fissure','ew sphincter bright','levator single bilateral','hetero lighter'],[['short','Short ciliary nerves'],['pcom','Posterior communicating artery'],['sweat','Facial sweating']], 'Müller muscle contributes only a small amount of lid elevation. The levator does most of the work; its central caudal subnucleus is single and midline.'),
  board('CN III · pupil and urgency','Build the distinction between compressive pupil-involving palsy and usually microvascular pupil-sparing palsy.',[
    ['pcomm','Posterior communicating artery compression',0],['superficial','Superficial dorsomedial pupillomotor fibres',1],['dilated','Dilated unreactive pupil',2],['downout','Down-and-out eye',3],['complete','Complete ptosis',4],['urgent','Treat as aneurysm until proven otherwise',5],
    ['micro','Microvascular ischemic palsy',8],['spared','Pupil often spared despite motor loss',9],['observe','Image if not resolved by 8–12 weeks',10],
    ['young','Incomplete palsy or patient under 50',14],['image','Image even if pupil is spared',15],['regen','Aberrant regeneration',16],['compress','Compression or trauma more likely',17],
    ['cavernous','Intracavernous aneurysm',21],['later','Pupil can become involved later',22]
  ],['pcomm superficial dilated downout complete urgent','micro spared observe','young image regen compress','cavernous later'],[['horner','Horner syndrome'],['adi','Adie pupil'],['pharm','Pharmacologic mydriasis']], 'Pupil involvement increases concern for compression. A new painful pupil-involving third-nerve palsy is an emergency; pupil sparing does not eliminate the need to image in selected cases.' )
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

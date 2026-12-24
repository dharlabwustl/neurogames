const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}
const boards=[
  board('Lighting · localize by pupil size','Compare the same pupils in dark and bright conditions. Connect the lighting pattern to the abnormal muscle and likely syndrome.',[
    ['dark','Anisocoria greater in darkness',0],['small','Small pupil is abnormal',1],['dilator','Sympathetic iris dilator failure',2],['horner','Horner syndrome',3],
    ['bright','Anisocoria greater in bright light',6],['large','Large pupil is abnormal',7],['sphincter','Parasympathetic sphincter failure',8],['iii','CN III, Adie or pharmacologic cause',9],
    ['ptosis','Compare ptosis with pupil size',12],['mild','Mild 1–2 mm ptosis',13],['complete','Complete ptosis',14]
  ],['dark small dilator horner','bright large sphincter iii','ptosis mild','ptosis complete'],[['equal','Equal pupils in both conditions'],['iris','Iris-only injury'],['near','Near response']], 'Lighting separates sympathetic dilation from parasympathetic constriction. Ptosis is mild when Müller muscle is involved and can be complete when levator function is lost.'),
  board('Sympathetic chain · three neurons','Build the uncrossed oculosympathetic chain from hypothalamus to the iris dilator and Müller muscle.',[
    ['hypo','Posterolateral hypothalamus',0],['central','Same-side hypothalamospinal descent',1],['brainstem','Dorsolateral midbrain, pons and medulla',2],['cord','C8–T2 intermediolateral column',3],
    ['root','T1 ventral root and white ramus',6],['lung','Across lung apex and first rib',7],['trunk','Cervical sympathetic trunk',8],['scg','Superior cervical ganglion',9],
    ['ica','ICA adventitia through carotid canal',12],['cavernous','Cavernous sinus near CN VI',13],['v1','V1 / nasociliary route',14],['long','Long ciliary nerves',15],['dilator','Iris dilator',16],['muller','Müller muscles',17]
  ],['hypo central brainstem cord root lung trunk scg ica cavernous v1 long dilator','ica cavernous v1 long muller'],[['cross','Crossed sympathetic pathway'],['ew','Edinger–Westphal nucleus'],['external','External carotid sudomotor fibres']], 'The sympathetic chain stays on the same side. Sudomotor fibres leave earlier with the external carotid, so distal postganglionic lesions can spare facial sweating.'),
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

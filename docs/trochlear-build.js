const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}
const boards=[
  board('Down and in · right eye',
    "Adduct the right eye, then ask for downgaze. Trace the voluntary vertical-gaze command through the caudal midbrain, the dorsal crossing and the contralateral CN IV output to the superior oblique.",
    [
      ["fef","Frontal eye field · voluntary gaze initiation",0],
      ["rimlf","Rostral interstitial nucleus of MLF (riMLF) · vertical saccadic gaze center",1],
      ["nucleus","Left trochlear nucleus · caudal midbrain",2],
      ["decussation","Decussation · superior medullary velum",3],
      ["nerve","Contralateral trochlear nerve (CN IV) · dorsal midbrain exit",4],
      ["muscle","Right superior oblique muscle",5],
      ["down","Depression of the adducted right eye",6]
    ],
    ["fef rimlf nucleus decussation nerve muscle down"],
    [["other0","Ipsilateral trochlear nerve (CN IV)"],["other1","Abducens nucleus"],["other2","Inferior rectus muscle"],["other3","Oculomotor nerve (CN III)"],["other4","Superior rectus muscle"]],
    "For this right-eye example, the left trochlear nucleus supplies the right superior oblique because CN IV fibres cross in the superior medullary velum before exiting dorsally. The muscle depresses the adducted eye; inferior rectus is the main depressor in abduction."),
  board('Vertical diplopia · head tilt',
    "A patient sees double on stairs. Follow the three-step findings to the suspected muscle, then explain the effect of tilting right.",
    [
      ["high","Right hypertropia",0],
      ["gaze","Worse in left gaze",1],
      ["pair","Right superior oblique or left superior rectus",2],
      ["tilt","Worse on right tilt",3],
      ["weak","Suspect weak right superior oblique",4],
      ["roll","Rightward head tilt",12],
      ["utr","Otolith-driven counter-roll",13],
      ["intort","Right eye attempts intorsion",14],
      ["sr","Right superior rectus recruited",15],
      ["up","Elevation insufficiently opposed",16],
      ["rise","Right hypertropia increases",17]
    ],
    ["high gaze pair tilt weak","roll utr intort sr up rise","weak up"],
    [["other0","Worse on left tilt"],["other1","Left inferior oblique palsy"]],
    "Compare tilts while fixating straight ahead. The pattern supports but does not prove fourth nerve palsy. Check torsion and consider skew; new diplopia with ataxia warrants urgent stroke evaluation."),
 board('Head tilt · otolith-ocular reflex','Build the right CN IV example: right head tilt increases right hypertropia when the right SO is weak.',[
  ['tilt','Right head tilt',0],['utricle','Utricular otolith signal',1],['counterroll','Eyes counter-roll',2],['rightSO','Right SO should intort',3],['rightSR','Right SR also intorts',4],['leftIO','Left IO extorts',6],['leftIR','Left IR extorts',7],['weakSO','Right SO weak',8],['unopposed','Right SR elevation unopposed',9],['hyper','Right hypertropia increases',10],['away','Patient often tilts away',12],['paradox','Some congenital patients tilt toward',13]
 ],['tilt utricle counterroll rightSO rightSR weakSO unopposed hyper','leftIO leftIR counterroll','hyper away','hyper paradox'],[['pupil','Pupil size'],['pprf','PPRF'],['light','Light reflex']],'Head tilt recruits several muscles in both eyes, so it supports CN IV palsy but does not prove it. The affected side is the same side as the worsening hypertropia in this example.'),
 board('Parks three-step · right hypertropia','Use the three steps to narrow four possible vertical muscles to the right superior oblique.',[
  ['step1','Right eye is higher',0],['four','Right SO, right IR, left SR, left IO',1],['step2','Worse in left gaze',2],['two','Right SO or left SR remain',3],['step3','Worse with right tilt',6],['one','Right SO remains',7],['diagnosis','Right CN IV / superior oblique palsy',8],['torsion','Higher eye is excyclotorted',12],['fusion','Break fusion with cover or Maddox rod',13],['caution','Single weak-muscle assumption',14]
 ],['step1 four step2 two step3 one diagnosis','diagnosis torsion','diagnosis fusion caution'],[['skew','Skew deviation'],['restriction','Restrictive orbitopathy'],['multiple','Multiple cranial palsies']],'Memory aid: worse on opposite gaze, worse on same-side tilt. The test has limited specificity when vestibular or mechanical disorders mimic a fourth-nerve palsy.'),
 board('Mimics and localization','Distinguish CN IV palsy from skew and connect combinations of signs to the likely lesion level.',[
  ['iv','CN IV palsy',0],['incomitant','Incomitant hypertropia',1],['excyclo','Excyclotorsion of higher eye',2],['persistent','Hypertropia persists upright to supine',3],['isolated','Often isolated',4],
  ['skew','Skew deviation',6],['vestibular','Supranuclear otolith pathway lesion',7],['incyclo','Incyclotorsion of higher eye',8],['fall','Hypertropia falls by at least half supine',9],['ataxia','Nystagmus or ataxia',10],
  ['nucleusMLF','SO palsy plus INO in other eye',12],['midbrain','Caudal midbrain nucleus/fascicle + MLF',13],['bilateral','Bilateral palsy after head injury',14],['velum','Anterior medullary velum',15],['cavernous','CN IV with III, VI, V1 or Horner',18],['sinus','Cavernous sinus; orbital apex if vision affected',19],['congenital','Large vertical fusion / old head tilt',22],['decomp','Decompensated congenital palsy',23]
 ],['iv incomitant excyclo persistent isolated','skew vestibular incyclo fall ataxia','nucleusMLF midbrain','bilateral velum','cavernous sinus','congenital decomp'],[['mg','Myasthenia'],['thyroid','Thyroid eye disease'],['palsy','CN VI palsy']],'Skew is a major mimic and may signal brainstem stroke. Use cover testing, torsion and neurologic examination rather than treating the three-step test as definitive.' )
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

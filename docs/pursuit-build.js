const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}
const boards=[
  board('Tracking a slow target',
    "Follow a moving fingertip without moving the head. Build the main horizontal pursuit circuit from image motion to conjugate gaze.",
    [
      ["slip","Retinal image slip",0],
      ["gen","Lateral geniculate nucleus",1],
      ["v","Primary visual cortex",2],
      ["mt","Motion areas MT and MST",3],
      ["frontal","Frontal pursuit area",4],
      ["pons","Pontine pursuit relays",10],
      ["floc","Flocculus and paraflocculus",9],
      ["vest","Vestibular nuclei",8],
      ["six","Abducens nucleus",7],
      ["lr","Ipsilateral lateral rectus",6],
      ["mlf","Crossed interneurons in medial longitudinal fasciculus",13],
      ["three","Opposite oculomotor nucleus",14],
      ["mr","Contralateral medial rectus",15]
    ],
    ["slip gen v mt frontal pons floc vest six lr","mt pons","six mlf three mr"],
    [["other0","Olivary pretectal nucleus"],["other1","Ciliary ganglion"]],
    "The cortex and cerebellum adjust eye velocity. The abducens nucleus coordinates both eyes. Slow the target and check attention and fixation before calling pursuit abnormal."),
  board('H pattern · quality versus range',
    "Compare two patients: one tracks in jumps but reaches every position; the other cannot abduct the right eye even on a quick gaze shift. Link each finding to the next examination step.",
    [
      ["jumps","Catch-up saccades",0],
      ["full","Full gaze range",1],
      ["gain","Reduced pursuit gain",2],
      ["confound","Check vision, alertness and drugs",3],
      ["cereb","Assess cerebellar signs",4],
      ["limit","Right abduction limited",12],
      ["fast","Same deficit on saccades",13],
      ["left","Left adduction preserved",14],
      ["isolated","Isolated right abduction deficit",15],
      ["six","Examine right sixth nerve and orbit",16]
    ],
    ["jumps full gain confound cereb","limit fast left isolated six"],
    [["other0","Complete right gaze palsy"],["other1","Isolated left optic tract lesion"]],
    "Jerky pursuit is nonspecific. Preserved fellow-eye adduction argues against a complete abducens nuclear lesion. Restriction and neuromuscular weakness can mimic sixth nerve palsy."),
 board('Two crossings · ipsilateral pursuit','Trace why a hemisphere drives pursuit to the same side, unlike the contralateral FEF command for saccades.',[
  ['left','Left MT/MST and FEF',0],['leftDlpn','Left DLPN relay',1],['cross1','Pontocerebellar fibres cross',2],['rightFloc','Right flocculus / paraflocculus',3],['rightVest','Right vestibular nucleus',4],['cross2','Vestibular projection crosses again',5],['leftGaze','Left gaze circuits',6],['leftPursuit','Leftward pursuit',7],
  ['fef','FEF saccade command',12],['contra','Contralateral saccade',13],['pprf','PPRF burst neurons',14]
 ],['left leftDlpn cross1 rightFloc rightVest cross2 leftGaze leftPursuit','fef contra pprf'],[['same','One crossing only'],['rightPursuit','Rightward pursuit'],['v1','V1 without MT/MST']],'The pursuit loop crosses twice, so the net clinical rule is ipsilateral pursuit. Saccades follow a different FEF-to-gaze organization and use PPRF burst neurons.'),
 board('Cerebellum · cancel the VOR','Connect cerebellar structures to pursuit gain, gaze holding, VOR suppression and OKN slow phases.',[
  ['pursuit','Pursuit command',0],['floc','Flocculus / paraflocculus',1],['purkinje','Purkinje inhibition',2],['mvn','Ipsilateral medial vestibular nucleus',3],['vortex','VOR cancellation',4],['hold','Gaze holding',5],['vermis','Posterior vermis VI–VII, uvula and pyramid',8],['fastigial','Fastigial nucleus',9],['gain','Pursuit gain and initiation',10],['okn','OKN slow phases',11],['medulla','Lateral medullary lesion',14],['contra','Contraversive pursuit paresis',15]
 ],['pursuit floc purkinje mvn vortex','floc hold','vermis fastigial gain','vermis okn','medulla contra'],[['saccade','Saccade burst generator'],['lens','Ciliary muscle'],['pprf','PPRF']],'Pursuit, VOR suppression and OKN slow phases share cerebellar substrates. A lateral medullary lesion can produce contraversive pursuit paresis.'),
 board('Final common pathway · slow eye muscles','Build the horizontal and vertical output routes and connect each H-pattern position to its dominant muscle.',[
  ['horiz','Horizontal pursuit signal',0],['mvn','Vestibular nucleus',1],['abducens','Abducens nucleus',2],['vi','VI → ipsilateral lateral rectus',3],['cross','VI interneurons cross in the pons',4],['mlf','MLF',5],['iii','Opposite III medial rectus subnucleus',6],['mr','Medial rectus',7],
  ['vert','Vertical pursuit signal',12],['ygroup','Y-group and superior vestibular nucleus',13],['iiiVert','III nuclei · SR/IR/IO',14],['iv','IV nucleus · superior oblique',15],['slow','Multiply innervated slow motoneurons',18],['hold','Slow movement and fixation holding',19]
 ],['horiz mvn abducens vi','abducens cross mlf iii mr','vert ygroup iiiVert','vert ygroup iv','slow hold'],[['pprf','PPRF'],['lateral','Lateral rectus only'],['ciliary','Ciliary ganglion']],'Abducens motoneurons drive the same-side lateral rectus; interneurons cross and ascend in the MLF to the opposite medial rectus. Vertical pursuit reaches III and IV.' )
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

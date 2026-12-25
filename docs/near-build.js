const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}

const boards=[
  board('Far to near · three actions',
    "Shift fixation from the far wall to a fingertip. Trace the cortical command and separate eye alignment, lens focus and pupil size.",
    [
      ["cue","Blur and binocular disparity",0],
      ["cortex","Visual and association cortex",1],
      ["soa","Supraoculomotor area",2],
      ["mr","Medial rectus motor pools",3],
      ["nerve","Somatic oculomotor fibres",4],
      ["eyes","Both eyes converge",5],
      ["ew","Edinger–Westphal nuclei",8],
      ["iii","Parasympathetic oculomotor fibres",9],
      ["cg","Ciliary ganglia",10],
      ["short","Short ciliary nerves",11],
      ["muscle","Ciliary muscles contract",17],
      ["slack","Zonules relax",16],
      ["lens","Lenses round up",15],
      ["sph","Iris sphincters contract",23],
      ["pupil","Pupils constrict",22]
    ],
    ["cue cortex soa mr nerve eyes","soa ew iii cg short muscle slack lens","short sph pupil"],
    [["other0","Abducens nerves"],["other1","Iris dilators"]],
    "Watch convergence and miosis together. Lens rounding raises refractive power. Presbyopia can limit focus despite intact convergence and miosis."),
  board('Light–near dissociation',
    "The pupils barely react to light but constrict to near. Trace the interrupted dorsal input and the spared near route in a dorsal midbrain lesion.",
    [
      ["light","Retinal light signal",0],
      ["pre","Pretectal relay",1],
      ["injury","Dorsal input interrupted",2],
      ["poor","Poor light response",3],
      ["near","Near fixation",12],
      ["cortex","Cortical near command",13],
      ["soa","Supraoculomotor area",14],
      ["ew","Edinger–Westphal nuclei",15],
      ["iii","Oculomotor nerves",16],
      ["cg","Ciliary ganglia",17],
      ["short","Short ciliary nerves",23],
      ["pupil","Near constriction preserved",22]
    ],
    ["light pre injury poor","near cortex soa ew iii cg short pupil"],
    [["other0","Complete bilateral sphincter paralysis"],["other1","Absent near response"]],
    "Upgaze limitation supports a dorsal midbrain lesion. Dissociation alone is not specific: a tonic pupil or severe afferent disease can also produce it."),
  board('Accommodation · make the lens round',
    'Follow blur to the optical change. Include the autonomic synapse and the mechanical effect of ciliary-muscle contraction.',
    [
      ['blur','Foveal defocus / blur',0],['nearDrive','Near-response drive',1],['soa','SOA → EWpg',2],['pregang','Preganglionic cholinergic neuron',3],
      ['iii','CN III to ciliary ganglion',6],['nic','Nicotinic synapse in ciliary ganglion',7],['post','Postganglionic ciliary neuron',8],['m3','Muscarinic M3 synapse',9],
      ['ciliary','Ciliary muscle contracts',12],['zonule','Zonular tension relaxes',13],['lens','Lens rounds up',14],['power','Refractive power increases',15],
      ['age','Age-related lens stiffening',18],['presbyopia','Presbyopia: reduced amplitude',19]
    ],
    ['blur nearDrive soa pregang iii nic post m3 ciliary zonule lens power','age presbyopia'],
    [['sphincter','Sphincter pupillae'],['sympathetic','Sympathetic dilator drive'],['retina','Optic nerve lesion']],
    'Most postganglionic fibres serve the ciliary muscle. Contraction releases zonular tension so the elastic lens rounds and adds refractive power; presbyopia reduces this mechanical reserve.'),
  board('Convergence · INO distinction',
    'Build the somatic convergence limb and contrast a low MLF lesion with a rostral midbrain lesion.',
    [
      ['near','Near effort',0],['soa','SOA/cMRF near neurons',1],['mr','Medial rectus subnuclei',2],['iii','CN III somatic fibres',3],['converge','Both medial recti contract',4],
      ['abducens','Abducens activity',6],['noRise','No matching rise required for convergence',7],['lowMLF','Anterior/low MLF lesion',8],['preserved','Convergence preserved',9],
      ['rostral','Rostral midbrain lesion',12],['lost','Convergence lost',13],['hold','Nontwitch motoneurons steady vergence holding',14]
    ],
    ['near soa mr iii converge','abducens noRise','lowMLF preserved','rostral lost hold'],
    [['lateral','Lateral rectus'],['pprf','Paramedian pontine reticular formation'],['ew','EWpg only']],
    'Convergence recruits both medial recti without a matching abducens rise, so it can be preserved in an anterior or low MLF lesion and lost with a rostral midbrain lesion.'),
  board('Modifiers · Adie and age',
    'Connect the clinical modifier to its mechanism. Keep a tonic near response distinct from a normal brisk near response.',
    [
      ['ganglion','Ciliary ganglion injury',0],['ratio','About 97% accommodative and 3% pupillary fibres',1],['regrowth','Regenerating accommodative fibres misdirect',2],['tonic','Slow tonic near constriction',3],
      ['lightPoor','Light response remains poor',6],['sector','Sectoral sphincter palsy',7],['pilocarpine','Supersensitivity to dilute pilocarpine',8],['adie','Adie pupil pattern',9],
      ['lens','Stiffening lens with age',12],['presbyopia','Reduced accommodative amplitude',13],['convergence','Convergence persists',14],['nearMiosis','Near miosis persists',15],
      ['sympathetic','Sympathetic arousal / C8–T2 drive',18],['lessMiosis','Reduced miosis with arousal',19]
    ],
    ['ganglion ratio regrowth tonic lightPoor sector pilocarpine adie','lens presbyopia convergence nearMiosis','sympathetic lessMiosis'],
    [['retina','Retinal detachment'],['pretectum','Pretectal lesion'],['v1','V1 lesion alone']],
    'Adie reflects ciliary-ganglion injury and aberrant regeneration, while presbyopia is lens stiffness. Neither should be treated as a single diagnostic conclusion without examination context.')
]

if(typeof module!=='undefined')module.exports={boards,gradeBuild}

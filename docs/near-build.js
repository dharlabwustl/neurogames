const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel
const levelRanges={essentials:[0,1],advanced:[2,3,4]}

const boards=[
  board('Near triad · shared trigger',
    'Build the cortical-to-midbrain route, then separate the somatic convergence limb from the parasympathetic accommodation and miosis limbs.',
    [
      ['target','Near target',0],['blur','Foveal blur and binocular disparity',1],['cortex','Geniculostriate and association cortex',2],['v1','V1 and extrastriate areas',3],
      ['soa','Supraoculomotor area (SOA)',6],['cmrf','Central mesencephalic reticular formation (cMRF)',7],
      ['mr','Medial rectus subnuclei of III',8],['iiiSomatic','CN III somatic limb',9],['converge','Bilateral medial rectus contraction',10],
      ['ew','EWpg parasympathetic pool',12],['iiiPara','CN III parasympathetic limb',13],['ganglion','Ciliary ganglion',14],['short','Short ciliary nerves',15],
      ['lens','Ciliary muscle contracts and lens rounds',16],['sphincter','Sphincter pupillae contracts',17],['miosis','Near miosis',18]
    ],
    ['target blur cortex v1 soa cmrf mr iiiSomatic converge','cmrf ew iiiPara ganglion short lens','ew iiiPara ganglion short sphincter miosis'],
    [['pretectum','Pretectal light relay'],['abducens','Abducens nucleus'],['lgn','Lateral geniculate nucleus alone']],
    'The near response is one coordinated triad, but convergence uses somatic III output while accommodation and miosis use the EWpg–ciliary ganglion pathway.'),
  board('Light versus near · LND',
    'Compare the two triggers and predict what survives a dorsal midbrain lesion or bilateral cortical disease.',
    [
      ['light','Luminance on retina',0],['pretectum','Pretectum and posterior commissure',1],['dorsalEW','Dorsal light input to EW',2],['lightMiosis','Light miosis',3],
      ['near','Blur, disparity and near effort',6],['geniculo','LGN → optic radiations → V1',7],['soa','SOA/cMRF ventral near input',8],['nearTriad','Near triad',9],
      ['dorsalLesion','Dorsal midbrain or pretectal lesion',12],['lightLost','Light reflex lost',13],['nearSpared','Near response spared: LND',14],
      ['cortical','Bilateral occipital or diffuse cortical disease',18],['nearLost','Convergence and accommodation impaired',19],['lightSpared','Light reflex preserved',20]
    ],
    ['light pretectum dorsalEW lightMiosis','near geniculo soa nearTriad','dorsalLesion lightLost nearSpared','cortical nearLost lightSpared'],
    [['ew','Edinger–Westphal nucleus'],['ciliary','Ciliary ganglion'],['iris','Iris-only lesion']],
    'Light and near use different afferent and midbrain entry routes. Their dissociation is a localization clue, not proof of a single lesion without examination context.'),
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

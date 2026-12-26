const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel

const boards=[
  board('Essentials',
    "Check nasal patency and test one nostril at a time with a familiar, non-irritating odour. Trace the olfactory pathway from odor molecules to primary olfactory cortex, then follow its orbitofrontal and limbic/hypothalamic branches.",
    [
      ["odor","Odor molecules",0],
      ["receptor","Olfactory receptor neurons · bipolar first-order neurons",1],
      ["fila","Olfactory nerve filaments · CN I",2],
      ["plate","Cribriform plate of ethmoid bone",3],
      ["bulb","Olfactory bulb · glomeruli and mitral/tufted cells",4],
      ["tract","Olfactory tract",5],
      ["lateral","Lateral olfactory stria",6],
      ["piriform","Primary olfactory cortex · piriform, amygdala and entorhinal regions",7],
      ["md","Mediodorsal thalamic nucleus",8],
      ["ofc","Orbitofrontal cortex · conscious odour identification",9],
      ["limbic","Limbic system and hypothalamus · emotion, memory and autonomic responses",10]
    ],
    ["odor receptor fila plate bulb tract lateral piriform","piriform md ofc","piriform limbic"],
    [["other0","Medial olfactory stria"],["other1","Lateral geniculate nucleus"],["other2","Trigeminal ganglion"],["other3","Optic chiasm"],["other4","Cochlear nerve"]],
    "The first projection is mainly ipsilateral and reaches primary olfactory cortex without an obligatory initial thalamic relay. The mediodorsal thalamus contributes to orbitofrontal identification, while limbic and hypothalamic networks contribute to emotion, memory and autonomic responses. Head trauma can shear the fine filaments at the cribriform plate."),
  board('From molecule to spike',
    'Start at an odorant receptor on a sensory cilium. Follow the second messenger to the first open channel. Split the incoming current into its immediate depolarising effect and a calcium-dependent amplification branch. Rejoin them at the generator potential.',
    [
      ['receptor','Odorant binds a ciliary receptor',0],['g','G protein Golf activates',1],
      ['ac','Adenylyl cyclase III activates',2],['camp','Cyclic AMP rises',3],
      ['cng','Cyclic nucleotide-gated channels open',4],['in','Sodium and calcium enter',10],
      ['direct','Inward cation current depolarises the cell',9],
      ['clChannel','Calcium opens chloride channels',16],['cl','Chloride leaves the cilium',15],
      ['boost','Additional depolarisation',14],['potential','Combined generator potential',8],
      ['spike','Action potentials if threshold is reached',7],['fila','Unmyelinated olfactory axon',6]
    ],
    ['receptor g ac camp cng in direct potential spike fila','in clChannel cl boost potential'],
    [['cgmp','Cyclic GMP falls'],['close','Cation channels close'],['chlorideIn','Chloride enters the cilium']],
    'Calcium is both charge and messenger. It enters through the cyclic nucleotide-gated channel and opens a second channel. Olfactory sensory neurons maintain enough intracellular chloride for negative charge to leave, amplifying depolarisation. Basal stem cells can replace sensory neurons; sustentacular cells support them and Bowman glands supply secretions.'),
  board('Bulb coding and feedback',
    'Build two receptor populations and their matching glomeruli. Join their outputs into a pattern across mitral and tufted cells. Separately, match each descending source to its transmitter and converge these inputs and cortical feedback on bulb circuits.',
    [
      ['a','Sensory neurons expressing receptor A',0],['ga','Glomerular group A',1],
      ['b','Sensory neurons expressing receptor B',12],['gb','Glomerular group B',13],
      ['pattern','Mitral and tufted cell activity pattern',8],['tract','Olfactory tract',9],
      ['piriform','Distributed piriform representation',10],
      ['band','Horizontal limb of diagonal band',18],['ach','Acetylcholine',19],
      ['lc','Locus coeruleus',24],['ne','Noradrenaline',25],
      ['raphe','Raphe nuclei',30],['ser','Serotonin',31],
      ['feedback','Centrifugal cortical feedback',21],['bulb','Modulation of bulb circuits',26]
    ],
    ['a ga pattern tract piriform feedback bulb','b gb pattern','band ach bulb','lc ne bulb','raphe ser bulb'],
    [['dopamine','Nigrostriatal dopamine'],['optic','Optic tract'],['vpm','Ventral posteromedial thalamus']],
    'A and B stand for receptor types, not individual smells. An odour recruits a combination of glomeruli. Periglomerular and granule cells shape contrast through local inhibition. Piriform cortex uses a distributed, adaptable representation. Descending inputs tune bulb processing rather than carrying the original stimulus to cortex.'),
  board('Striae, memory and meaning',
    'Start in the left tract and split at the trigone. Use the lateral stria for four selected targets and the medial route for communication with the other bulb. Build both paths from piriform to orbitofrontal cortex and connect memory and emotional responses.',
    [
      ['tract','Left olfactory tract',12],['trigone','Olfactory trigone',13],
      ['lateral','Lateral stria',8],['medial','Medial stria',26],
      ['piriform','Piriform cortex',3],['md','Mediodorsal thalamus',4],['ofc','Orbitofrontal cortex',10],
      ['entorhinal','Entorhinal cortex',15],['hippocampus','Hippocampal memory networks',16],
      ['amygdala','Cortical amygdala',21],['emotion','Emotional and autonomic responses',22],
      ['tubercle','Olfactory tubercle',9],['aon','Left anterior olfactory nucleus',27],
      ['commissure','Anterior commissure',28],['right','Right olfactory bulb',29]
    ],
    ['tract trigone lateral piriform ofc','piriform md ofc','lateral entorhinal hippocampus',
     'lateral amygdala emotion','lateral tubercle','trigone medial aon commissure right'],
    [['callosum','Splenium of corpus callosum'],['geniculate','Medial geniculate nucleus'],['chiasm','Optic chiasm']],
    'The first projection is mainly ipsilateral, but the two sides communicate through the anterior commissure. Piriform cortex can reach orbitofrontal cortex directly or via thalamus. Entorhinal and amygdala connections help explain why a smell evokes a memory or feeling. This schematic assigns one route per selected target; anterior olfactory and tubercle connections overlap, and septal projections are omitted.'),
  board('Smell, taste or irritation?',
    'Build a functional map of a sip of coffee. Join the two routes for aroma at the same receptor tissue. Combine the smell and basic taste streams in flavour networks. Keep the nasal irritation route separate and end it at the sensation of sting.',
    [
      ['sniff','Sniffing through the nostrils',0],['ortho','Orthonasal airflow',1],
      ['mouth','Aroma released in the mouth',12],['retro','Retronasal airflow',13],
      ['epithelium','Olfactory epithelium',8],['one','Olfactory fila and bulb',9],
      ['smell','Olfactory cortex',10],['flavour','Flavour integration · insula and orbitofrontal cortex',16],
      ['taste','Dissolved bitter compounds',18],['buds','Taste buds',19],
      ['nerves','Gustatory afferents · VII, IX, X',20],['gustatory','Central taste pathways',21],
      ['irritant','Pungent nasal irritant',30],['free','Trigeminal free nerve endings',31],
      ['five','Nasal branches of V1 and V2',32],['sting','Perception of irritation',33]
    ],
    ['sniff ortho epithelium one smell flavour','mouth retro epithelium',
     'taste buds nerves gustatory flavour','irritant free five sting'],
    [['motor','Hypoglossal motor nucleus'],['v3','Mandibular motor fibres'],['ear','Cochlear nerve']],
    'Sniffing and eating bring volatiles to the same epithelium from opposite directions. Someone who loses smell can still detect bitter or sweet yet lose much of the flavour. Basic tastes travel through different cranial nerves according to location. A nasal sting can survive olfactory loss because it recruits trigeminal endings.')
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}

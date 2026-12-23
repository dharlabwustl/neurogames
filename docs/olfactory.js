// Rows specify layout only. Stable target IDs define the visible arrows.
function chart(rows) {
  return rows.map(([id,row,column,question,title,answer,targets=[]])=>
    ({id,row,column,question,title,answer,targets}))
}

const olfactoryPath = chart([
  ['coffee',0,'both','Why can you smell coffee both before and after taking a sip?',
    'Two routes to the same receptors','Volatile molecules reach the upper nasal cavity from two directions. Imagine tracing the air, not the liquid.', ['front','back']],
  ['front',1,'left','Which way does the aroma travel when you sniff?',
    'Orthonasal smell','Air enters through the nostrils and carries odorants toward the olfactory cleft at the roof of the nose.', ['epithelium']],
  ['back',1,'right','How does aroma reach the nose from the mouth?',
    'Retronasal smell','During eating, volatiles pass from the mouth through the pharynx into the back of the nose. This supplies much of flavour.', ['epithelium']],
  ['epithelium',2,'both','What is unusual about the first neuron in this sensory pathway?',
    'A neuron at the nasal surface','Bipolar olfactory sensory neurons extend cilia into mucus over the olfactory epithelium. Bowman glands contribute secretions, sustentacular cells support the neurons and basal cells can replace them throughout life.', ['receptor']],
  ['receptor',3,'both','How does a molecule outside the cell open channels in its membrane?',
    'A chemical messenger inside the cilium','An odorant binds a G protein–coupled receptor. The olfactory G protein (Golf) activates adenylyl cyclase III, raising cyclic AMP. This opens cyclic nucleotide–gated channels, letting sodium and calcium enter.', ['amplify']],
  ['amplify',4,'both','Why does opening a chloride channel make this neuron more positive?',
    'Chloride leaves the cilium','These neurons maintain relatively high internal chloride. Incoming calcium opens chloride channels, so negative charge exits. This amplifies depolarisation. If threshold is reached, the neuron fires action potentials.', ['fila']],
  ['fila',5,'left','Which fibres carry the signal through bone?',
    'Olfactory fila · CN I','Fine unmyelinated axons pass through the ethmoid cribriform plate to the bulb on the same side. Sudden brain movement can shear these tethered fibres.', ['bulb']],
  ['feedback',5,'right','What input comes from the brain rather than the nose?',
    'Feedback to the bulb','Olfactory cortex sends signals back. The diagonal band of Broca supplies acetylcholine, locus coeruleus supplies noradrenaline and raphe nuclei supply serotonin. These inputs tune processing.', ['bulb']],
  ['bulb',6,'both','Where is the first central synapse?',
    'Glomeruli of the olfactory bulb','Sensory axons expressing the same receptor type tend to converge onto common glomeruli. Here they contact dendrites of mitral and tufted cells. Descending feedback modulates bulb circuits rather than replacing this sensory input.', ['code']],
  ['code',7,'both','Is there a single receptor for the smell of coffee?',
    'A pattern, not one receptor','An odour activates a combination of receptors and glomeruli. Periglomerular and granule cells help shape the pattern through inhibition, making some differences between inputs more distinct.', ['tract']],
  ['tract',8,'both','Are the axons leaving the bulb still the olfactory fila?',
    'Olfactory tract','No. The outgoing axons belong to mitral and tufted cells. They form the tract, which divides near the olfactory trigone. Follow the main cortical route and the connections between sides.', ['medial','lateral']],
  ['medial',9,'left','If input is mainly ipsilateral, how do the two sides communicate?',
    'Medial connections','The anterior olfactory nucleus communicates with the opposite bulb through the anterior commissure. Medial pathways also link with the olfactory tubercle and septal region. One functioning side can mask loss on the other.'],
  ['lateral',9,'right','Which route reaches cortex without first passing through the thalamus?',
    'Lateral olfactory stria','The main ipsilateral route reaches piriform cortex, cortical amygdala and entorhinal regions. Other targets include the olfactory tubercle and anterior olfactory nucleus.', ['cortex']],
  ['cortex',10,'both','What changes between the bulb and primary olfactory cortex?',
    'From a spatial pattern to a learned odour','Piriform cortex is three-layered paleocortex near the frontal–temporal junction. Unlike the bulb, it represents odours in distributed, experience-dependent groups of neurons. Multiple cortical and limbic targets work in parallel.', ['value','memory']],
  ['value',11,'left','If smell bypasses the thalamus, why does the thalamus still matter?',
    'Recognition and value','Piriform cortex reaches orbitofrontal cortex directly and via the mediodorsal thalamus. These networks contribute to attention, identification and value. Only the first cortical arrival lacks an obligatory thalamic relay.', ['flavour']],
  ['memory',11,'right','Why can a smell evoke a place and a feeling before you can name it?',
    'Memory and emotion','Entorhinal connections link smell to hippocampal memory circuits. Amygdala networks associate odours with emotional significance. Hypothalamic connections contribute to appetite and autonomic responses.'],
  ['flavour',12,'left','Why might coffee still taste bitter but lose its distinctive flavour?',
    'Smell and taste converge','The anterior insula and orbitofrontal cortex help integrate aroma with taste. Basic tastes travel via VII, IX and X, so bitterness can survive loss of retronasal smell.']
])

const olfactoryClinical = chart([
  ['history',0,'both','A patient says “Food has no taste.” What distinction comes first?',
    'Separate taste from aroma','Ask about sweet, salty, sour, bitter and umami versus the character of coffee or fruit. Clarify onset, fluctuation, laterality, infections, trauma and nasal symptoms.', ['amount','quality']],
  ['amount',1,'left','What if familiar odours are weaker or absent?',
    'Quantitative change','Hyposmia means reduced smell, anosmia absent smell and hyperosmia unusually high sensitivity. Ask whether one nostril compensates for the other.', ['test']],
  ['quality',1,'right','What if coffee smells burnt, or smoke appears without a source?',
    'Qualitative change','Parosmia distorts a real stimulus, sometimes during post-viral recovery. Phantosmia occurs without a stimulus. Brief stereotyped episodes with altered awareness raise concern for a temporal seizure, but are not diagnostic.', ['test']],
  ['test',2,'both','How could a routine smell check miss a unilateral deficit?',
    'Test each nostril separately','Check nasal patency and use a familiar non-irritant odour such as coffee with the other nostril closed. Cooling or stinging from menthol or ammonia can reflect trigeminal V1/V2 activity and does not establish intact CN I.', ['measure']],
  ['measure',3,'both','Can someone detect an odour yet fail to identify it?',
    'Detection, discrimination, identification','Threshold asks how faint a stimulus is detectable. Discrimination asks whether two differ. Identification asks what it is and also draws on memory and language. Sniffin’ Sticks can combine all three; UPSIT and B-SIT test identification. Interpret with appropriate norms.', ['access','neural']],
  ['access',4,'left','What if the loss fluctuates with congestion?',
    'Can odorants reach the cleft?','Rhinitis, polyps and chronic rhinosinusitis can obstruct airflow. Inflammation may also injure the sensory lining. Nasal examination and endoscopy help assess these possibilities.'],
  ['neural',4,'right','If airflow is adequate, where else could the problem lie?',
    'Trace the neural pathway','Consider receptor injury, interrupted axons, bulb or tract disease and higher processing. Timing, associated symptoms and examination help distinguish them.', ['peripheral','central']],
  ['peripheral',5,'left','What separates post-viral loss from loss immediately after a fall?',
    'Epithelium versus fila','Viral illness can disrupt the sensory lining, including supporting cells in COVID-19. Trauma may shear fibres at the cribriform plate or injure frontal cortex. Toxins and ageing can also reduce smell.', ['bulbClues']],
  ['central',5,'right','What if detection is better preserved than recognition?',
    'Higher processing','Temporal or orbitofrontal injury can impair identification. Familiarity, language and cognition also affect naming. One poor identification score cannot localise a lesion.', ['degeneration']],
  ['bulbClues',6,'left','How does lifelong loss differ from progressive one-sided loss?',
    'Development or compression','Lifelong loss with delayed puberty suggests Kallmann syndrome and small or absent bulbs. Progressive asymmetry raises concern for local obstruction or an olfactory groove mass. Ipsilateral optic atrophy with opposite papilledema suggests Foster Kennedy syndrome.', ['synthesis']],
  ['degeneration',6,'right','Does gradually declining smell predict one particular disease?',
    'An early but nonspecific clue','Hyposmia can precede Parkinson disease or accompany Lewy body disease. Identification can decline in Alzheimer disease. Ask about dream enactment, motor and cognitive changes. Age-related loss is common; smell alone cannot diagnose neurodegeneration.', ['synthesis']],
  ['synthesis',7,'both','What guides the next investigation?',
    'Match the study to the suspected site','History, nasal evaluation, neurological examination and formal smell testing guide further workup. Unexplained progressive or unilateral loss, focal signs or suspected masses may warrant imaging. MRI assesses bulbs, frontal base and temporal regions; CT can clarify sinonasal disease.']
])

const olfactoryEssentials = chart([
  ['receptors',0,'both','Where does an odour become a nerve signal?',
    'Receptors · Olfactory epithelium','Odorants bind to cilia of bipolar sensory neurons at the roof of the nasal cavity.', ['nerve']],
  ['nerve',1,'both','How does the signal enter the skull?',
    'Olfactory nerve · CN I','Sensory axons form fine bundles called fila that cross the cribriform plate.', ['bulb']],
  ['bulb',2,'both','Where is the first synapse?',
    'Olfactory bulb · First relay','In glomeruli on the same side, sensory axons synapse with mitral and tufted cells.', ['tract']],
  ['tract',3,'both','Whose axons carry the signal onward?',
    'Olfactory tract','Mitral and tufted cell axons form the tract. It divides into striae at the olfactory trigone.', ['medial','lateral']],
  ['medial',4,'left','How do the two sides communicate?',
    'Medial connections','The anterior olfactory nucleus connects to the opposite bulb via the anterior commissure.'],
  ['lateral',4,'right','Which route reaches cortex first?',
    'Lateral stria','Mainly ipsilateral fibres reach piriform cortex without an obligatory thalamic relay. Other targets include the amygdala and entorhinal cortex.', ['centres']],
  ['centres',5,'both','Where does a smell acquire meaning?',
    'Recognition, emotion and memory','Orbitofrontal cortex receives input directly from piriform cortex and via the mediodorsal thalamus. The amygdala links smell to emotion; entorhinal–hippocampal circuits link it to memory.']
])

if(typeof module!=='undefined') module.exports = {olfactoryEssentials,olfactoryPath,olfactoryClinical}
else {
  const view = new URLSearchParams(location.search).get('view')
  const clinical = view==='clinical'
  const essentials = view==='essentials'
  const tabs = document.querySelectorAll('nav a')
  tabs[essentials?0:clinical?2:1].setAttribute('aria-current','page')
  const flow = essentials ? olfactoryEssentials : clinical ? olfactoryClinical : olfactoryPath
  const title = essentials ? 'Smell in seven boxes' : clinical ? 'Localise a change in smell' : 'Unbox the smell of coffee'
  mountRevealFlow(document.querySelector('#app'),flow,title,
    clinical?'Arrows connect reasoning steps, not diagnostic rules.':'Arrows show selected inputs and influences, not a strict timeline.',
    clinical?'Explain which clues distinguish the possible sites.':'Trace the aroma from the nose to a memory.')
}

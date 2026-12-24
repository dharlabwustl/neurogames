// Two conditions, then station | first prediction | second prediction | mechanism.
// These are explicit teaching comparisons, not deficits inferred from graph edges.
const contrasts={}
function contrast(ids,conditions,...rows){
  for(const id of ids.split(' ')) contrasts[id]={conditions:conditions.split('|'),rows:rows.map(row=>row.split('|'))}
}
contrast('smell','Coffee aroma|Ammonia sting',
  'Stimulus property|Odour identity|Chemical irritation|A pungent substance can recruit trigeminal endings even without smell.',
  'Primary detector|Olfactory neuron|Free nerve ending|The olfactory receptor is itself a bipolar neuron; irritation activates nociceptors.',
  'Entry route|Cribriform fila|Trigeminal branches|Nasal mucosa has both special and general sensory supply.',
  'First central relay|Olfactory bulb|Trigeminal nuclei|Only the smell stream converges into bulb glomeruli.',
  'After isolated bilateral I loss|Identification impaired|Irritation may persist|Detecting a sting does not establish intact olfaction.')
contrast('colour','Foveal red–green edge|Rapid luminance flicker',
  'Most useful comparison|L versus M|L and M summed|Opponent responses distinguish wavelength; summation favours brightness changes.',
  'Representative ganglion cell|Midget|Parasol|These are biases of parallel streams, not exclusive functions.',
  'Receptive field at matched eccentricity|Smaller|Larger|Pooling trades local precision for sensitivity.',
  'Dominant LGN layers|3–6|1–2|Parvocellular layers lie above the two magnocellular layers in the primate LGN.',
  'V1 layer receiving this stream|4C beta|4C alpha|The streams enter different subdivisions before cortical mixing.')
contrast('fields','Upper right field|Lower right field',
  'Right retina|Inferonasal|Superonasal|The optics invert both axes. Both points stay on nasal retina in this eye.',
  'Left retina|Inferotemporal|Superotemporal|The other eye supplies an uncrossed view to the same left tract.',
  'Left radiations|Temporal loop|Parietal bundle|Inferior retinal fibres sweep forwards into temporal white matter.',
  'Calcarine destination|Lingual gyrus|Cuneus|The lower bank represents the upper world.',
  'Focal loss in both eyes|Right upper quadrant|Right lower quadrant|After the chiasm a matching field defect involves the same side of space in both eyes.')
contrast('fundus','Macula|Optic disc',
  'Relative position|Temporal to disc|Nasal to fovea|The fovea is usually slightly below the disc centre.',
  'Photoreceptors at centre|Densest cones|None|Exiting ganglion cell axons displace the sampling mosaic at the disc.',
  'Visual field landmark|Fixation|Temporal blind spot|Nasal retina corresponds to temporal space.',
  'What to inspect|Foveal contour|Rim and cup|The neuroretinal rim contains exiting axons.',
  'Focal change to anticipate|Central distortion|Enlarged blind spot with swelling|Macular displacement can warp lines; disc swelling can expand the blind spot.')
contrast('near','Read close print|Bright distant light',
  'Primary cue|Blur and disparity|Retinal illumination|Near demand uses visual interpretation rather than simply counting photons.',
  'Key input network|Cortical near drive|Pretectal light relay|Separate inputs converge on parasympathetic motor neurons.',
  'Medial recti|Converge|No convergence required|Convergence is somatic III output, not an effect of the iris.',
  'Lens|Rounds for near|No near focus required|Ciliary contraction relaxes zonular tension during accommodation.',
  'Selective pretectal damage|Miosis may persist|Miosis impaired|Light–near dissociation separates the inputs despite a shared final pathway.')
contrast('lids','Right sympathetic loss|Right parasympathetic pupil loss',
  'Right pupil|Smaller|Larger|Loss of dilator tone causes miosis; loss of sphincter drive causes mydriasis.',
  'Difference greatest in|Darkness|Bright light|Ask which pupil fails the task demanded by the lighting.',
  'Last ganglion|Superior cervical|Ciliary|Sympathetic fibres ascend with the carotid; III carries preganglionic constrictor drive.',
  'Iris muscle affected|Radial dilator|Circular sphincter|Radial traction opens the aperture; circular tension closes it.',
  'Right light constriction|Preserved|Reduced or absent|An isolated sympathetic defect does not interrupt the light arc.')
contrast('pursuit saccades','Track right smoothly|Jump gaze right',
  'Target information|Velocity of motion|New target position|Tracking reduces retinal slip; a saccade rapidly removes position error.',
  'Key cortical contributor|MT and MST|Left frontal eye field|Motion-sensitive cortex supports pursuit; frontal drive can command contralateral saccades.',
  'Premotor emphasis|Pontocerebellar tracking|Right pontine burst neurons|The horizontal saccade burst is distinct from sustained smooth tracking drive.',
  'Eye velocity|Matches target|Brief high peak|A saccade can continue after the target disappears.',
  'Selective failure|Repeated catch-up jumps|Slow or absent jumps|Both tasks need right VI and left III, so a final motor deficit can affect both.')
contrast('oblique','Right eye adducted|Right eye abducted',
  'Main depressor|Superior oblique|Inferior rectus|Horizontal position changes which muscle has the better vertical leverage.',
  'Motor nerve|Right IV|Right III|The superior oblique is the only IV muscle.',
  'Motor pool|Left caudal midbrain|Right rostral midbrain|Trochlear fibres cross; the inferior rectus pool supplies its own side.',
  'Brainstem exit|Dorsal|Ventral|IV winds around the brainstem after a dorsal exit.',
  'Secondary torsional action in primary gaze|Intorsion|Extorsion|The two depressors have opposite torsional actions.')
contrast('cover','Left eye moves inward|Left eye moves outward',
  'Original position|Exodeviation|Esodeviation|A correction reverses the initial displacement.',
  'Corrective movement|Adduction|Abduction|Use the nose as the reference point.',
  'Agonist|Medial rectus|Lateral rectus|Both recti pull toward their own orbital wall.',
  'Final nerve|Left III|Left VI|The observed movement identifies the active muscle, not necessarily the diseased nerve.',
  'Motor nucleus|Midbrain|Pons|A refixation movement alone does not prove a nuclear lesion.')
contrast('vor hints','Head turns right|Head turns left',
  'More active horizontal canal|Right canal|Left canal|The two horizontal canals work as a push–pull pair.',
  'Increased vestibular drive|Right VIII|Left VIII|The primary afferent reaches the ipsilateral vestibular nuclei.',
  'Abducens target|Left VI nucleus|Right VI nucleus|Excitatory drive crosses to the opposite pons.',
  'Ascending internuclear limb|Right MLF|Left MLF|VI interneurons cross back to the III pool on the side of the head turn.',
  'Adducting eye|Right eye|Left eye|Medial rectus on the turning side pairs with the opposite lateral rectus.',
  'Slow eye movement|Leftward|Rightward|A normal compensatory movement opposes head rotation, not the quick phase of nystagmus.')
contrast('sensation','Cheek pinprick|Cheek fine touch',
  'Principal ending|Free ending|Low-threshold mechanoreceptor|Both enter through V2 but encode different features.',
  'Typical fibres|Aδ and C|Aβ|Larger myelinated fibres conduct discriminative touch rapidly.',
  'After pontine entry|Descend first|Relay near entry|Facial pain can travel caudally before crossing.',
  'Major relay|Spinal V nucleus|Principal V nucleus|The principal sensory nucleus lies in the pons.',
  'Small lateral medullary lesion|May be impaired ipsilaterally|Relatively spared|The dissociation reflects the different first central relays, not different facial divisions.')
contrast('jaw jerk','Voluntary clench|Brief jaw stretch',
  'Initiating signal|Motor intention|Change in muscle length|The two tasks converge on the same jaw-closing motor neurons.',
  'First neuron of interest|Cortical motor neuron|Spindle afferent|The spindle reports stretch without requiring conscious perception.',
  'Cell body|Motor cortex|Mesencephalic V|Jaw proprioceptive primary somata unusually lie inside the CNS.',
  'Input to pontine motor V|Bilateral descending drive|Direct spindle excitation|The short reflex loop can operate without a voluntary command.',
  'Bilateral supranuclear disease|Slow voluntary movement|Exaggerated response possible|Reduced descending control can release a brisk jaw jerk.')
contrast('face speech','Left lip seal|Left eye closure',
  'Motor pool emphasis|Ventral facial nucleus|Dorsal facial nucleus|Upper and lower facial muscles differ in descending supply.',
  'Cortical bias|Predominantly right|More bilateral|Relative forehead sparing is useful but not absolute.',
  'Representative terminal branches|Buccal and marginal mandibular|Temporal and zygomatic|Facial branches overlap and communicate.',
  'Effector|Orbicularis oris|Orbicularis oculi|Oris seals the mouth; oculi closes the lid.',
  'Right hemispheric injury|Often weaker|Often relatively preserved|A left peripheral VII lesion can instead affect both actions.')
contrast('taste','Anterior tongue sweetness|Anterior tongue touch',
  'Detector|Taste bud cells|Somatic sensory endings|The same patch of tongue reports chemistry and contact separately.',
  'After shared lingual segment|Chorda tympani|Mandibular V3|A distal lingual injury can interrupt both modalities.',
  'Cell body|Geniculate ganglion|Trigeminal ganglion|Trace the fibres back to their parent nerve.',
  'First central relay|Rostral solitary nucleus|Principal V for fine touch|The shared peripheral road does not imply a shared brainstem destination.',
  'Cortical emphasis|Insula and operculum|Somatosensory cortex|A chorda lesion can change taste without making the tongue numb.')
contrast('hearing','Low-frequency tone|High-frequency tone',
  'Peak displacement|Cochlear apex|Cochlear base|A wave enters at the base but the peak depends on frequency.',
  'Membrane at peak|Wider and compliant|Narrower and stiff|The mechanical gradient creates a frequency map before the first spike.',
  'Timing cue|Strong phase locking|Limited phase locking|Neural discharges cannot follow every cycle at high frequencies.',
  'Horizontal localisation cue|Interaural timing|Interaural level|Head shadow is more pronounced at short wavelengths.',
  'Classic binaural circuit|Medial superior olive|Lateral superior olive|These are dominant specialisations within a parallel auditory network.')
contrast('fork','Right conductive loss|Right sensorineural loss',
  'Model site|Middle ear|Cochlea|Assume unilateral, appreciable but not profound loss with a normal left ear.',
  'Right bone threshold|Preserved|Elevated|Bone vibration bypasses the conductive apparatus, not the cochlea.',
  'Right Rinne|Bone louder|Air louder|An appreciable air–bone gap can reverse Rinne; air advantage can persist despite cochlear loss.',
  'Weber perception|Right ear|Left ear|Conductive loss favours the affected side; sensorineural loss favours the better ear.',
  'Audiogram|Air–bone gap|Both thresholds raised together|Forks are screening comparisons, not a substitute for audiometry.')
contrast('balance','Right ankle position|Right head rotation',
  'Detector|Muscle spindle|Horizontal canal hair cell|Position and angular acceleration are different inputs to balance.',
  'Primary cell body|Dorsal root ganglion|Vestibular ganglion|One enters the spinal cord and one travels with VIII.',
  'Central entry|Dorsal root|Pontomedullary junction|Only the limb route ascends through the spinal dorsal columns.',
  'Major relay|Gracile nucleus|Vestibular nuclei|The foot travels medially in the dorsal column.',
  'Additional deficit if lost|Impaired toe position sense|Poor gaze stabilisation|Closing the eyes removes compensation and cannot alone distinguish the two.')
contrast('palate','Lift the palate|Tense the palate',
  'Muscle|Levator veli palatini|Tensor veli palatini|The names specify different actions on the velum.',
  'Motor pool|Nucleus ambiguus|Trigeminal motor nucleus|The tensor is the key exception to vagal palatal supply.',
  'Level|Medulla|Pons|The two muscles have different branchial motor origins.',
  'Skull exit|Jugular foramen|Foramen ovale|Trace X versus V3.',
  'Peripheral route|Pharyngeal plexus|Nerve to medial pterygoid|Tensor also helps open the auditory tube.')
contrast('voice','Raise pitch|Open glottis for inspiration',
  'Muscle|Cricothyroid|Posterior cricoarytenoid|The posterior cricoarytenoid is the only vocal fold abductor.',
  'Mechanical action|Lengthen folds|Rotate vocal processes out|Tension changes frequency; abduction enlarges the airway.',
  'Vagal branch|External superior laryngeal|Recurrent laryngeal|Both start in nucleus ambiguus but take different routes.',
  'Neck landmark|Superior thyroid pole|Tracheo-oesophageal groove|These are typical relationships with recognised anatomical variation.',
  'Bilateral weakness|Reduced pitch range|Possible inspiratory stridor|Bilateral abductor failure can severely narrow the airway.')
contrast('airway swallow','Supraglottic warning|Expulsive cough effort',
  'Direction|Sensory input|Somatic motor output|The warning reaches the brainstem; the force command leaves it.',
  'Peripheral structure|Laryngeal mucosa|Abdominal wall|The effector for force is not the detector of irritation.',
  'Nerve route|Internal superior laryngeal|Thoracoabdominal nerves|Vagal sensation does not supply skeletal abdominal muscles.',
  'Neuron cell body|Inferior vagal ganglion|Spinal anterior horn|Sensory ganglion and spinal motor pool serve different limbs.',
  'Selective loss|Reduced detection|Weak clearance despite detection|A quiet airway can reflect reduced sensation or poor motor force.')
contrast('shrug turn','Right shoulder elevation|Chin rotates left',
  'Right muscle|Upper trapezius|Sternocleidomastoid|Both actions recruit right XI despite the opposite direction of the chin.',
  'Attachment of interest|Lateral clavicle and acromion|Mastoid process|The first acts on the shoulder girdle; the second turns the skull.',
  'XI segment needed|Across posterior triangle|Branch before triangle crossing|XI typically supplies sternocleidomastoid first.',
  'Distal triangle injury|Often weak|Often spared|A lesion beyond the first branch can dissociate the two actions.',
  'Inspection clue with chronic denervation|Shoulder droop|Less neck muscle bulk|A proximal XI lesion can affect both muscles.')
contrast('tongue','Right XII nerve injury|Right hemispheric motor injury',
  'Motor level|Lower motor neuron|Upper motor neuron|The nerve is downstream of the predominantly crossed cortical projection.',
  'Weaker protruder|Right genioglossus|Left genioglossus|Assume a unilateral pattern with clinically apparent weakness.',
  'Stronger push|From left|From right|One genioglossus pushes the tongue toward the opposite side.',
  'Tip on protrusion|Rightward|Leftward|The tip points toward the weaker muscle, not invariably toward the lesion.',
  'Chronic denervation signs|May appear on right|Not expected from cortex alone|Wasting and fasciculations suggest lower motor unit involvement.')
if(typeof module!=='undefined') module.exports=contrasts

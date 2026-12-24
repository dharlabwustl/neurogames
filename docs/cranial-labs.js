// Each trace follows one specified branch, not every structure recruited by the task.
// Case columns: observation, best fit, anatomical link, expected companion finding, reasoning.
const labs = {}
function lab(id,task,steps,extras,first,second) {
  labs[id]={task,steps:steps.map(step=>step.split('|')),extras,cases:[first,second]}
}

lab('smell','Follow an inhaled odour to conscious identification.',[
  'Detect the molecule|Olfactory sensory neuron|Odorants bind receptors on cilia high in the nasal cavity.',
  'Pass through bone|Olfactory fila (I)|Unmyelinated axons pass through the cribriform plate on the same side.',
  'Make the first synapse|Bulb glomeruli|Sensory axons contact mitral and tufted cells.',
  'Carry the bulb output|Tract and lateral stria|The main projection reaches cortex without a required thalamic relay.',
  'Represent the odour|Piriform cortex|Distributed activity represents a learned odour pattern.',
  'Assign identity and value|Orbitofrontal networks|These receive direct cortical and thalamically relayed signals.'
],['Trigeminal ganglion','Medial geniculate nucleus'],
 ['After a head injury, coffee has no aroma but menthol still cools the nose.','Olfactory input loss','Fila near the cribriform plate','Irritant sensation may persist','Movement of the brain relative to bone can shear the fila. Trigeminal cooling is a different modality; trauma can also injure central areas.'],
 ['A patient detects two different aromas but cannot associate either with a familiar name.','Identification difficulty','Temporal and orbitofrontal networks','Detection may be preserved','Naming adds memory, language and familiarity. Failure to name is not identical to failure to detect.'])

lab('colour','Trace a representative red–green signal from the macula.',[
  'Sample wavelengths|L and M cones|Long- and middle-wavelength sensitivity overlaps. Colour depends on comparison.',
  'Relay local contrast|Midget bipolar cells|Near the fovea these relays preserve fine spatial sampling.',
  'Encode an opponent signal|Midget ganglion cells|Many compare cone inputs through centre–surround circuits.',
  'Leave the eye|Optic nerve (II)|Ganglion axons carry colour and other visual signals together.',
  'Sort the hemifields|Chiasm and tract|Nasal retinal fibres cross; temporal fibres remain ipsilateral.',
  'Relay fine chromatic detail|Parvocellular LGN|This thalamic channel also carries fine spatial information.',
  'Integrate the pattern|V1 and extrastriate cortex|Cortical processing supports discrimination and recognition of plate symbols.'
],['Edinger–Westphal nucleus','Superior colliculus'],
 ['Both eyes have struggled with the same red–green plates since childhood. Acuity is normal.','Inherited colour deficiency','Cone photopigment differences','Similar performance between eyes','A lifelong symmetric pattern favours inherited variation. Ishihara is primarily a red–green screen.'],
 ['Red looks newly washed out in one eye. Eye movement hurts and central vision is blurred.','Acquired optic neuropathy','Asymmetric optic nerve dysfunction','Possible relative afferent pupil defect','Pain, asymmetry and a central scotoma support optic neuritis more than an isolated congenital plate error.'])

lab('fields','Trace the upper right field through the right eye.',[
  'Invert the image|Right inferonasal retina|The upper field falls below the fovea; the temporal field falls nasally.',
  'Carry one eye|Right optic nerve|The two eyes have not yet exchanged fibres.',
  'Cross the midline|Optic chiasm|The selected nasal retinal axons cross.',
  'Combine one hemifield|Left optic tract|The left tract also receives left temporal retinal fibres.',
  'Relay in thalamus|Left lateral geniculate nucleus|The visual field map is preserved.',
  'Sweep through temporal white matter|Left Meyer loop|Inferior retinal information travels to the lower calcarine bank.',
  'Reach primary cortex|Left lingual gyrus|The lower bank represents the opposite upper field.'
],['Right optic tract','Left cuneus'],
 ['Both eyes miss the upper right quadrant after temporal surgery.','Left temporal radiation','Inferior retinal representation','Lower right field relatively spared','Meyer loop carries upper field information. A lower calcarine lesion can mimic this pattern.'],
 ['Both eyes miss the lower right quadrant after parietal injury.','Left parietal radiation','Superior retinal representation','Upper right field relatively spared','The superior radiation projects to the upper calcarine bank. Crossing determines side, retinal inversion determines height.'])

lab('fundus','Follow ganglion cell axons through the structures inspected at the disc. This is a structural map, not a reflex.',[
  'Locate the output neuron|Retinal ganglion cell|Its cell body is in the retina, not in the optic disc.',
  'Collect its axons|Retinal nerve fibre layer|Bundles converge on the disc. Macular fibres approach its temporal side.',
  'Find the visible exit|Optic nerve head|The disc contains no photoreceptors and corresponds to the physiological blind spot.',
  'Pass through the sclera|Lamina cribrosa|Axons traverse a supporting meshwork at the nerve head.',
  'Continue behind the globe|Retrolaminar optic nerve|Myelination begins posteriorly. A retrobulbar lesion may be invisible on early examination.'
],['Iris sphincter','Ciliary ganglion'],
 ['Both discs show blurred margins and vessel obscuration in a patient with raised intracranial pressure.','Papilledema','Impaired axoplasmic transport at the disc','Enlarged blind spots','Raised pressure transmitted along the optic nerve sheath can swell the disc while central acuity remains initially good.'],
 ['Months after optic nerve injury, the disc is pale and OCT shows a thin nerve fibre layer.','Optic atrophy','Loss of retinal ganglion cell axons','Persistent field or colour deficit','Pallor is a structural consequence of axonal loss, not a diagnosis of its original cause.'])

lab('light','Light enters the left eye. Trace constriction of the right pupil.',[
  'Collect light input|Left retina|Yes. Retinal ganglion cells send a light signal into the optic nerve. The reflex can use that signal without waiting for visual cortex to identify the light.',
  'Carry the stimulus|Left optic nerve|Afferent failure here reduces the signal to both pupils.',
  'Distribute retinal input|Chiasm and optic tracts|Partial crossing distributes fibres from the illuminated eye.',
  'Leave the perceptual route|Pretectal nuclei|Bilateral projections account for the consensual response.',
  'Recruit the right pupil|Right Edinger–Westphal nucleus|Preganglionic parasympathetic neurons drive the response.',
  'Travel to the orbit|Right oculomotor nerve (III)|The motor side follows the responding pupil, not the light.',
  'Switch to postganglionic fibres|Right ciliary ganglion|Short ciliary nerves carry output to the iris.',
  'Constrict|Right sphincter pupillae|Circular smooth muscle reduces the aperture.'
],['Right optic nerve','Superior cervical ganglion'],
 ['Neither pupil responds to left illumination. Both constrict to right illumination.','Left afferent failure','Left optic nerve or retina','Left consensual response intact','The deficit follows the illuminated eye. Both output pathways work when the other eye is stimulated.'],
 ['The left pupil never constricts. The right constricts to illumination of either eye.','Left efferent or iris failure','Left parasympathetic output or sphincter','Left consensual response absent','The deficit follows the observed pupil. Left retinal input still drives the right pupil.'])

lab('swing','Trace the signal compared when light moves onto the right eye. Watch the left pupil throughout.',[
  'Generate afferent drive|Right retinal ganglion cells|Severe asymmetric retinal damage can weaken this signal.',
  'Carry right-eye input|Right optic nerve|The test compares input strength, not absolute pupil diameter.',
  'Reach the reflex relay|Optic pathways to pretectum|The relay receives light information before visual cortex.',
  'Drive the observed side|Left Edinger–Westphal nucleus|Each eye can recruit this parasympathetic pool.',
  'Reach the iris|Left III and ciliary ganglion|The same output is observed while the input alternates.',
  'Compare constriction|Left iris sphincter|Less drive after the switch allows relative dilation.'
],['Right ciliary ganglion','Left lateral geniculate nucleus'],
 ['Both pupils dilate relatively when light moves from left to right.','Right RAPD','Weaker right afferent drive','Greater constriction with left illumination','A relative afferent pupillary defect compares inputs. It need not cause unequal resting pupil sizes.'],
 ['Both pupils dilate relatively when light moves from right to left.','Left RAPD','Weaker left afferent drive','Greater constriction with right illumination','Localise to the eye receiving light when the relative dilation occurs. Symmetric bilateral disease can escape this comparison.'])

lab('near','Trace accommodation rather than the parallel convergence response.',[
  'Recognise near demand|Visual association cortex|Blur and disparity help specify the change in viewing distance.',
  'Coordinate the near triad|Midbrain near-response network|Convergence, lens accommodation and miosis use coordinated but different outputs.',
  'Start parasympathetic output|Edinger–Westphal nucleus|Preganglionic axons travel with III.',
  'Reach the orbit|Oculomotor nerve|Somatic fibres to medial rectus are not the lens pathway.',
  'Relay|Ciliary ganglion|Short ciliary nerves deliver postganglionic fibres.',
  'Release zonular tension|Ciliary muscle contracts|The suspensory fibres pull less tightly.',
  'Increase optical power|Lens rounds|An elastic lens becomes more convex for near vision.'
],['Medial rectus','Superior cervical ganglion'],
 ['A middle-aged reader holds print farther away. Distance correction works and both eyes converge.','Presbyopia','Reduced lens flexibility','Near focus disproportionately impaired','Even intact neural drive cannot round a sufficiently stiff lens. Convergence and focus are not interchangeable.'],
 ['The pupils respond poorly to light but constrict when shifting focus to a near target.','Light–near dissociation','Relative preservation of near input','Pupillary sphincters can still contract','The near and light drives differ upstream of their common output. The pattern alone does not identify one cause.'])

lab('lids','Trace sympathetic dilation of the right pupil in darkness.',[
  'Initiate descending drive|Right hypothalamus|The oculosympathetic pathway descends on the same side.',
  'Reach the spinal relay|Ciliospinal centre C8–T2|Preganglionic fibres exit toward the sympathetic chain.',
  'Ascend from the chest|Cervical sympathetic chain|Fibres pass near the lung apex before ascending.',
  'Synapse in the neck|Superior cervical ganglion|The final neuron is postganglionic.',
  'Enter the skull|Internal carotid plexus|Ocular sympathetic fibres follow the carotid artery.',
  'Travel with ophthalmic fibres|Nasociliary and long ciliary nerves|Sympathetic fibres reach the iris without synapsing in the ciliary ganglion.',
  'Dilate|Right dilator pupillae|Radial muscle opens the pupil; a parallel branch supports lid elevation.'
],['Edinger–Westphal nucleus','Iris sphincter'],
 ['Right mild ptosis and a small right pupil. Asymmetry increases in darkness.','Right sympathetic deficit','Weak iris dilator','Right dilation lag','Horner syndrome affects dilation and superior tarsal muscle tone. Extraocular movements can remain normal.'],
 ['Right marked ptosis, a large right pupil and impaired right adduction. Asymmetry increases in light.','Right III dysfunction','Weak parasympathetic constriction','Impaired levator function','Somatic and parasympathetic III fibres can be affected together. Not every III palsy involves the pupil.'])

lab('pursuit','Follow a slowly moving target to the right. Trace the right eye’s abduction.',[
  'Register retinal image motion|Retina and geniculostriate pathway|A moving image supplies the error signal for pursuit.',
  'Estimate target velocity|Visual motion areas MT and MST|Cortical motion signals help match eye speed to the target.',
  'Relay the command|Pontine pursuit nuclei|These nuclei convey cortical signals to cerebellar circuits.',
  'Calibrate eye velocity|Cerebellar pursuit circuits|Floccular and vermal circuits help maintain smooth tracking.',
  'Distribute horizontal drive|Vestibular and gaze networks|These coordinate conjugate movement, not just a single muscle.',
  'Activate the right abductor|Right VI nucleus and nerve|Motor fibres supply the ipsilateral lateral rectus.',
  'Move the eye outward|Right lateral rectus|The left medial rectus simultaneously adducts the other eye.'
],['Right medial rectus','Left trochlear nerve'],
 ['Both eyes track a slow target with repeated catch-up jumps, but have full range.','Impaired smooth pursuit','Velocity matching','Corrective saccades','A pursuit deficit affects smoothness. Attention, age, medication and cerebellar disease can all contribute.'],
 ['Only the right eye fails to move outward during pursuit and rapid shifts.','Right abduction deficit','Right VI or lateral rectus','Horizontal diplopia worse on right gaze','Failure across different commands suggests a final motor or mechanical problem rather than isolated pursuit dysfunction.'])

lab('oblique','Trace the motor supply of the right superior oblique.',[
  'Locate the motor pool|Left trochlear nucleus|The nucleus lies in the caudal midbrain near the inferior colliculus.',
  'Change sides|Superior medullary velum|Trochlear fibres decussate before their dorsal exit.',
  'Reach the cavernous sinus|Right trochlear nerve|The right nerve now carries axons originating on the left.',
  'Enter the orbit|Superior orbital fissure|IV enters outside the common tendinous ring.',
  'Intort and depress|Right superior oblique|Its tendon redirects through the trochlea. Depression is easiest to assess in adduction.'
],['Right trochlear nucleus','Inferior oblique'],
 ['Isolated right superior oblique weakness from a lesion after the crossing.','Right IV nerve','Right hypertropia worse in left gaze','Worse on right head tilt','Left gaze adducts the right eye. Right tilt recruits right intorters; with weak superior oblique the superior rectus elevates relatively unopposed.'],
 ['Isolated left superior oblique weakness from a lesion before the crossing.','Right IV nucleus','Left hypertropia worse in right gaze','Worse on left head tilt','Nuclear weakness is contralateral. Tilt testing is supportive rather than unique to IV palsy.'])

lab('saccades','Trace a rightward saccade to the left medial rectus.',[
  'Select the opposite gaze direction|Left frontal eye field|Voluntary horizontal saccades recruit contralateral pontine circuits.',
  'Generate the horizontal burst|Right PPRF|The paramedian pontine reticular formation drives rightward saccades.',
  'Coordinate both eyes|Right abducens nucleus|Motor neurons abduct the right eye. Internuclear neurons cross.',
  'Carry the crossed command|Left medial longitudinal fasciculus|The MLF ascends toward the ipsilateral oculomotor complex.',
  'Recruit adduction|Left III medial rectus motor pool|Its axons travel in the left oculomotor nerve.',
  'Move toward the nose|Left medial rectus|The paired right eye moves outward.'
],['Right MLF','Left lateral rectus'],
 ['On right gaze the left eye fails to adduct and the right eye abducts with nystagmus.','Left MLF','Internuclear ophthalmoplegia','Convergence may remain possible','The right abducens motor output works. Its crossed link to the left medial rectus is interrupted.'],
 ['Neither eye moves right on attempted right gaze. The right facial muscles are also weak.','Right dorsal pons','Abducens nuclear region','Both rightward conjugate components impaired','A nuclear lesion can affect motor and internuclear neurons. Facial fibres loop around VI; an isolated VI nerve lesion would spare left adduction.'])

lab('cover','Trace a corrective inward movement of the left eye when fixation shifts.',[
  'Detect target offset|Left retina|The target is not on the fovea when the eye is deviated.',
  'Specify a correction|Visual and ocular motor networks|Sensory alignment and motor commands cooperate to regain fixation.',
  'Recruit the adductor|Left medial rectus subnucleus|The final command comes from the midbrain.',
  'Carry the motor signal|Left oculomotor nerve|III supplies medial rectus on the same side.',
  'Refixate inward|Left medial rectus|An inward correction means the eye started outward.'
],['Left VI nerve','Left lateral rectus'],
 ['Covering the right eye makes the uncovered left eye move inward to fixate.','Manifest exotropia','Left eye started outward','Deviation present before covering','A refixation movement of the eye left uncovered indicates a manifest deviation under the original viewing conditions.'],
 ['No eye moves when its partner is covered. On uncovering, the previously covered eye moves outward.','Latent esophoria','Covered eye drifted inward','Fusion normally maintains alignment','The deviation appeared when fusion was interrupted. The corrective movement is opposite the original drift.'])

lab('vor','Trace the slow response of the right eye to rightward head rotation. Anatomy only, not a procedure guide.',[
  'Sense rotation|Right horizontal canal hair cells|Rightward rotation increases right horizontal canal drive.',
  'Enter the brainstem|Right vestibular VIII|Primary sensory cell bodies lie in the vestibular ganglion.',
  'Relay across the midline|Right vestibular nuclei|Excitatory signals recruit the opposite abducens nucleus.',
  'Coordinate left gaze|Left abducens nucleus|Left lateral rectus contracts while internuclear neurons cross back.',
  'Link to the midbrain|Right MLF|The ascending signal reaches right III.',
  'Compensate leftward|Right III and medial rectus|The eyes move opposite the head in the slow phase.'
],['Right abducens nerve','Left medial rectus'],
 ['The head rotates right and both eyes move left relative to the head.','Compensatory slow phase','Right horizontal canal excitation','Left lateral and right medial recti active','Opposite eye movement supports function of the tested arc. It does not establish intact consciousness or every brainstem function.'],
 ['The head rotates left and both eyes move right relative to the head.','Mirror-image slow phase','Left horizontal canal excitation','Right lateral and left medial recti active','Reverse the canal, abducens nucleus and adducting eye together. Sedation and peripheral disease can alter responses; cervical injury may preclude testing.'])

lab('sensation','Follow a painful stimulus on the left cheek to conscious perception.',[
  'Pick the facial division|Left maxillary nerve (V2)|The cheek is mainly maxillary territory; boundaries overlap.',
  'Locate the primary cell body|Left trigeminal ganglion|The sensory ganglion contains the cell body, not the first central synapse.',
  'Descend before crossing|Left spinal trigeminal tract|Pain and temperature fibres descend ipsilaterally.',
  'Synapse in the brainstem|Left spinal trigeminal nucleus|Second-order neurons project mainly across the midline.',
  'Ascend after crossing|Right trigeminothalamic tract|The face is represented opposite the stimulated cheek.',
  'Relay in thalamus|Right VPM|The ventral posteromedial nucleus serves the face, unlike the body relay VPL.',
  'Perceive location|Right facial sensory cortex|The face maps to lateral primary somatosensory cortex.'
],['Left V3','Right VPL'],
 ['Touch and pain are reduced over the left cheek and upper lip alone.','Left maxillary division','V2 territory','Forehead and chin spared','Loss across modalities confined to one division favours a peripheral distribution. V2 passes through foramen rotundum.'],
 ['Left facial pain sensation is reduced with right body pain loss. Facial fine touch is relatively spared.','Left lateral brainstem','Spinal trigeminal and spinothalamic pathways','Crossed face–body sensory loss','Facial pain fibres are still ipsilateral here; body pain fibres have crossed in the cord. Principal trigeminal touch circuits may escape.'])

lab('blink','Trace a left corneal stimulus to the right eyelid.',[
  'Detect contact|Left corneal free endings|The sensory limb begins in the cornea, not the facial muscles.',
  'Enter V1|Left nasociliary nerve|Long ciliary afferents join the ophthalmic division.',
  'Locate the sensory cell body|Left trigeminal ganglion|Central processes enter the pons.',
  'Distribute the reflex|Spinal trigeminal and reticular circuits|Interneurons recruit both facial motor nuclei.',
  'Recruit the opposite lid|Right facial nucleus|This is the consensual blink branch.',
  'Carry closure drive|Right facial nerve (VII)|VII supplies closure rather than lid elevation.',
  'Close the eyelid|Right orbicularis oculi|The left lid normally closes as well.'
],['Right V1','Right levator palpebrae'],
 ['Neither eye blinks to left corneal stimulation; both blink to right stimulation.','Left V1 limb','Sensory input failure','Left eyelid can close','The problem follows the stimulated cornea. Both motor limbs work from the right input.'],
 ['Only the right eye blinks, whichever cornea is stimulated.','Left VII limb','Motor output failure','Left eyelid closure weak','The problem follows the nonclosing lid. Both corneas still drive the right facial nucleus.'])

lab('jaw','Follow voluntary clenching to the left masseter.',[
  'Start voluntary drive|Motor cortex on both sides|Jaw-closing muscles receive substantial bilateral supranuclear drive.',
  'Descend|Corticobulbar fibres|The signal reaches the pons.',
  'Recruit lower motor neurons|Left trigeminal motor nucleus|The motor root bypasses the sensory ganglion.',
  'Leave the skull|Left V3 at foramen ovale|The motor root joins the mandibular division.',
  'Deliver the contraction|Left masseteric nerve|A branch of V3 supplies masseter.',
  'Elevate the mandible|Left masseter|Temporalis and medial pterygoid also contribute.'
],['Foramen rotundum','Facial nerve'],
 ['Jaw opens toward the left. Left masseter contraction is weak, but the lips seal.','Left V3 motor weakness','Weak left lateral pterygoid','Right pterygoid advances its side more','The stronger right side pushes the chin left. Left clenching weakness supports a broader mandibular motor lesion.'],
 ['Food collects in the left cheek despite strong symmetric clenching and midline opening.','Left facial motor weakness','Weak left buccinator','Poor cheek compression','VII controls the cheek wall; it is not the motor supply of masseter. Distinguish food containment from bite force.'])

lab('jerk','Trace the stretch response of a jaw-closing muscle.',[
  'Sense the stretch|Masseter spindle|A brief downward displacement stretches jaw closers.',
  'Carry proprioception|Mandibular division V3|These afferents have an unusual primary cell body location.',
  'Locate the first neuron|Mesencephalic trigeminal nucleus|The primary sensory neuron lies inside the central nervous system.',
  'Recruit the motor pool|Trigeminal motor nucleus|A short excitatory connection activates jaw closers.',
  'Return to muscle|Motor fibres of V3|The afferent and efferent limbs share a division.',
  'Respond|Masseter contraction|The jaw briefly closes. The normal response may be slight.'
],['Trigeminal sensory ganglion','Facial nucleus'],
 ['Marked jaw jerk with strained speech, emotional lability and slow tongue movement.','Bilateral supranuclear involvement','Loss of descending modulation','Spastic bulbar pattern','An exaggerated reflex in this context supports pseudobulbar dysfunction. The local pontine arc must still function.'],
 ['Weak jaw closure with masseter wasting and little reflex response.','Motor limb involvement','Impaired V3 motor output','Denervation pattern','A small reflex alone may be normal. Wasting and weakness are the stronger clues to motor unit involvement.'])

lab('face','Trace the dominant voluntary drive to the left lower face.',[
  'Plan the smile|Right lateral motor cortex|Lower facial drive is predominantly contralateral.',
  'Descend|Right corticobulbar fibres|Fibres pass through cerebral white matter and internal capsule.',
  'Recruit the opposite motor pool|Left facial nucleus|The lower facial pool receives mainly crossed voluntary drive.',
  'Exit the pons|Left facial nerve|Motor fibres travel through the facial canal and stylomastoid foramen.',
  'Move the mouth|Left lower facial muscles|Upper facial muscles receive stronger bilateral cortical input.'
],['Left trigeminal motor nucleus','Right facial nerve'],
 ['Left mouth droop with relatively preserved forehead movement and left arm weakness.','Right supranuclear lesion','Predominantly crossed lower facial drive','Relative preservation of eye closure','The associated limb deficit supports a hemispheric localisation. Forehead sparing is relative, not an absolute rule.'],
 ['Left forehead, eyelid and mouth are weak. The left eye also fails to abduct.','Left facial nuclear or infranuclear pathway','Ipsilateral lower motor pathway','Weak left eye closure','Associated ipsilateral abduction weakness raises concern for nearby VI involvement in the pons or along the nerve courses; isolated facial weakness cannot specify the cause.'])

lab('taste','Follow a taste signal from the anterior tongue.',[
  'Detect dissolved chemicals|Taste receptor cells|These specialise in gustation, not ordinary touch.',
  'Travel with V3 initially|Lingual nerve segment|Taste fibres share a peripheral route with general sensation.',
  'Separate toward VII|Chorda tympani|The gustatory fibres pass through the middle ear.',
  'Locate the first cell body|Geniculate ganglion|The central process enters with the intermediate nerve.',
  'Synapse in the medulla|Rostral solitary nucleus|The gustatory portion also receives taste input from IX and X.',
  'Relay to cortex|Gustatory VPM|The parvicellular region of this thalamic nucleus relays taste.',
  'Represent taste|Anterior insula and frontal operculum|Flavour additionally depends on retronasal smell.'
],['Trigeminal motor nucleus','Olfactory bulb'],
 ['After middle ear surgery, anterior tongue taste is reduced but touch remains intact.','Chorda tympani injury','VII special sensory fibres','Lingual general sensation spared','Taste fibres cross the middle ear separately from V3 touch fibres.'],
 ['Following dental surgery, the same anterior tongue region loses both taste and touch.','Distal lingual nerve injury','Combined V3 and chorda tympani fibres','Both modalities affected','After chorda tympani joins the lingual nerve, a single lesion can affect both sensory populations.'])

lab('hearing','Follow a representative auditory route that includes the superior olive.',[
  'Convert vibration|Cochlear inner hair cells|Movement of stereocilia changes transmitter release.',
  'Locate the first neuron|Spiral ganglion|Peripheral processes contact hair cells.',
  'Carry sound information|Cochlear division of VIII|Central axons enter near the pontomedullary junction.',
  'First brainstem synapse|Cochlear nuclei|Several parallel routes diverge here.',
  'Compare the ears|Superior olivary complex|Binaural timing and intensity differences help localise sound.',
  'Ascend|Lateral lemniscus|Ascending fibres carry information toward the midbrain.',
  'Integrate in midbrain|Inferior colliculus|This major auditory hub projects to the thalamus.',
  'Relay in thalamus|Medial geniculate nucleus|Auditory radiations continue to temporal cortex.',
  'Reach primary cortex|Heschl’s gyri|Primary auditory cortex retains frequency organisation.'
],['Superior colliculus','Lateral geniculate nucleus'],
 ['A whisper is inaudible on one side, with unilateral tinnitus and asymmetric sensorineural loss on audiometry.','Ear or cochlear nerve','Before extensive bilateral projection','Marked interaural asymmetry','A bedside screen cannot separate cochlear from retrocochlear disease. Asymmetry is more informative than failure on one word.'],
 ['After a unilateral temporal lesion, pure tones remain audible but spatial listening is difficult.','Central auditory network','After bilateral projection','Detection relatively preserved','Both hemispheres receive signals from both ears. Central damage can disrupt analysis without complete deafness in one ear.'])

lab('fork','Follow air conduction to the point where it shares the inner-ear pathway with bone conduction.',[
  'Collect sound|External auditory canal|Airborne pressure waves reach the eardrum.',
  'Vibrate|Tympanic membrane|Pressure becomes mechanical movement.',
  'Transfer movement|Malleus and incus|Middle-ear mechanics couple air to inner-ear fluid.',
  'Drive the inner ear|Stapes at oval window|Stapes movement generates pressure changes in the cochlea.',
  'Select frequency|Basilar membrane|The travelling wave peaks according to frequency.',
  'Transduce|Cochlear hair cells|Bone vibration also reaches the cochlear sensory apparatus.',
  'Relay centrally|Spiral ganglion and cochlear VIII|Both routes depend on functioning sensory neurons.'
],['Semicircular canal','Facial motor nucleus'],
 ['Weber is louder on the left. On the left, bone conduction is louder than air.','Left conductive loss','Outer or middle ear','Right air conduction can remain better than bone','Conductive attenuation reduces air conduction. Relative enhancement of bone-conducted perception draws Weber toward the affected ear.'],
 ['Weber is louder on the left. Air exceeds bone on both sides. Audiometry confirms one-sided sensorineural loss.','Right sensorineural loss','Right cochlea or VIII','Both routes reduced on the right','The better cochlea hears Weber more strongly. Air can still exceed bone in sensorineural loss. Bedside tests do not replace audiometry.'])

lab('hints','Trace the compensatory left eye movement during a rightward head impulse.',[
  'Sense acceleration|Right horizontal canal|Head rotation deflects the cupula and changes hair cell firing.',
  'Carry head motion|Right vestibular nerve|VIII carries an increased rightward rotation signal.',
  'Transform head into eye velocity|Right vestibular nuclei|The compensatory eye command goes in the opposite direction.',
  'Recruit the opposite eye|Left abducens nucleus|Internuclear neurons also recruit right adduction.',
  'Send the abduction command|Left VI nerve|Motor fibres supply the lateral rectus.',
  'Hold the target|Left lateral rectus|An inadequate slow response can require a corrective saccade.'
],['Right lateral rectus','Cochlear nuclei'],
 ['Continuous acute vertigo with spontaneous nystagmus. Rightward impulses need a catch-up saccade; nystagmus remains left-beating and there is no skew.','Right peripheral pattern favoured','Reduced right vestibulo-ocular gain','Corrective eye movement toward target','These findings fit right vestibular hypofunction but cannot alone exclude stroke. HINTS requires training and the appropriate acute vestibular syndrome.'],
 ['Continuous acute vertigo with spontaneous nystagmus. Impulses appear normal, gaze changes the fast-phase direction and alternate cover reveals vertical correction.','Central pattern concerning','Gaze-holding and otolith pathway dysfunction','Vertical skew','Direction-changing gaze-evoked nystagmus and skew raise concern for central disease. This is not a screening rule for intermittent dizziness.'])

lab('balance','Trace one contribution to stance: conscious joint position from the right foot.',[
  'Sample limb position|Muscle spindle afferents|Stretch information contributes to proprioception.',
  'Locate primary sensory neurons|Right dorsal root ganglia|Central processes enter the spinal cord.',
  'Ascend on the same side|Right fasciculus gracilis|Lower-limb position signals ascend in the medial dorsal column.',
  'Synapse before crossing|Right gracile nucleus|Internal arcuate fibres cross in the medulla.',
  'Ascend after crossing|Left medial lemniscus|The signal now travels opposite the sampled foot.',
  'Relay body sensation|Left VPL|The ventral posterolateral thalamus relays body input.',
  'Represent the foot|Left medial sensory cortex|Stance also depends on vision, vestibular and cerebellar systems.'
],['Right VPM','Facial nucleus'],
 ['Stance is steady with eyes open but markedly worse with eye closure. Toe position sense is impaired.','Sensory ataxia favoured','Reduced proprioceptive input','Visual compensation','The Romberg comparison removes visual compensation. Vestibular loss can also worsen stance with eye closure.'],
 ['Broad-based instability persists with eyes open. Heel-to-shin testing is dysmetric despite preserved position sense.','Cerebellar dysfunction favoured','Impaired movement coordination','Poor tandem walking even with vision','Instability before eye closure and limb dysmetria support a coordination disorder. Tandem gait alone is nonspecific.'])

lab('palate','Trace elevation of the left half of the soft palate.',[
  'Initiate phonation|Bilateral cortical drive|The task recruits coordinated speech and palatal networks.',
  'Descend|Corticobulbar pathways|Supranuclear inputs converge on medullary motor circuits.',
  'Locate motor neurons|Left nucleus ambiguus|Branchial motor neurons drive the ipsilateral palatal pathway.',
  'Leave through the jugular foramen|Left vagus (X)|Pharyngeal branches carry much of the palatal motor supply.',
  'Distribute output|Left pharyngeal plexus|This route is distinct from the V3 supply of tensor veli palatini.',
  'Elevate the palate|Left levator veli palatini|Elevation helps close the nasopharynx during speech and swallowing.'
],['Hypoglossal nerve','Tensor veli palatini'],
 ['Left palatal elevation is reduced; the uvula pulls right and the voice is hoarse.','Left vagal pathway','Weak left levator','Possible left vocal fold weakness','Palatal and laryngeal findings together suggest a lesion proximal to their branch separation. Uvular alignment alone varies.'],
 ['The palate elevates symmetrically but laryngoscopy shows an immobile left vocal fold after thyroid surgery.','Left recurrent laryngeal pathway','Palatal branch spared','Glottic closure may be weak','A distal laryngeal lesion can spare the palate. Vocal fold immobility can also be mechanical.'])

lab('gag','Trace a left posterior pharyngeal cue to right pharyngeal contraction in the classic reflex model.',[
  'Sense contact|Left pharyngeal mucosa|Sensory territories overlap; this is a representative route.',
  'Carry the cue|Left glossopharyngeal nerve (IX)|IX is the conventional afferent limb for this site.',
  'Integrate input|Medullary sensory and reticular circuits|Solitary and trigeminal sensory regions contribute according to stimulus. Connections recruit bilateral output.',
  'Select the right motor limb|Right nucleus ambiguus|Motor neurons supply the responding side.',
  'Return to the throat|Right vagus (X)|Pharyngeal branches reach the plexus.',
  'Contract|Right pharyngeal muscles|The response is variable even in healthy people.'
],['Right optic nerve','Hypoglossal nucleus'],
 ['In a simplified comparison, left stimulation evokes no response on either side; right stimulation evokes both.','Left sensory limb','Reduced IX input','Bilateral contraction possible','The deficit tracks stimulus side. Sensation and other bulbar signs matter because gag responses vary.'],
 ['Left contraction is weak with either stimulus, and left palatal elevation is reduced on command.','Left motor limb','Reduced X output','Left weakness across tasks','The deficit tracks the responding side. Gag findings alone cannot establish swallowing safety.'])

lab('voice','Trace voluntary vocal fold adduction for a voiced sound.',[
  'Plan the action|Laryngeal motor cortex|Speech uses bilateral motor planning and respiratory coordination.',
  'Descend|Corticobulbar projections|Voluntary drive reaches the medulla.',
  'Recruit the motor pool|Nucleus ambiguus|Vagal branchial motor neurons innervate intrinsic laryngeal muscles.',
  'Travel in the neck|Vagus nerve|The laryngeal branches separate distal to the skull base.',
  'Reach most intrinsic muscles|Recurrent laryngeal nerve|Its terminal inferior laryngeal fibres supply adductors and the principal abductor.',
  'Approximate the folds|Lateral cricoarytenoid|Adduction permits phonation with airflow. Other muscles also contribute.'
],['External superior laryngeal branch','Cricothyroid'],
 ['After neck surgery the voice is breathy, cough is weak and one vocal fold does not move normally.','Recurrent laryngeal injury','Poor glottic closure','Reduced cough pressure','Glottic closure is needed to build pressure. Loss of adductor drive can affect both speech and cough.'],
 ['After surgery the main complaint is inability to reach high notes; gross fold movement is preserved.','External superior laryngeal injury','Weak cricothyroid','Reduced pitch range','Cricothyroid lengthens and tensions the vocal fold. This deficit can be subtle on ordinary speech.'])

lab('airway','Trace the expiratory muscle branch of a reflex cough. This is not a suction procedure.',[
  'Detect airway irritation|Tracheobronchial sensory endings|Airway sensory fibres respond to mechanical and chemical stimuli.',
  'Carry input|Vagal afferents|The airway limb is mainly X, not the conventional pharyngeal gag afferent.',
  'Integrate|Medullary cough network|Solitary and respiratory circuits coordinate inspiratory, compressive and expulsive phases.',
  'Send descending output|Bulbospinal respiratory pathways|This branch drives trunk muscles while parallel vagal output coordinates the glottis.',
  'Recruit spinal motor neurons|Thoracoabdominal motor pools|Spinal nerves deliver force-generating commands.',
  'Generate expiratory force|Abdominal muscles|Expulsion depends on airflow, lung volume and coordinated laryngeal movement.'
],['Facial nucleus','Optic tract'],
 ['An alert patient can cough forcefully on command but has a blunted response to airway material.','Sensory triggering problem possible','Reduced vagal afferent drive','Voluntary motor capacity preserved','Voluntary pathways can recruit the motor pattern without the same sensory trigger. Different stimuli and alertness affect the comparison.'],
 ['The patient senses irritation and attempts to cough, but both voluntary and reflex coughs are weak with severe trunk weakness.','Expiratory motor limitation','Reduced respiratory muscle force','Poor expulsive airflow','Triggering is present. Weak expiratory drive limits clearance; impaired glottic closure is another possible contributor.'])

lab('swallow','Trace a supraglottic sensory cue to pharyngeal motor output.',[
  'Detect the cue|Supraglottic sensory endings|These contribute protective information; ordinary swallowing also uses oral and pharyngeal cues.',
  'Enter the vagus|Internal superior laryngeal nerve|This is the sensory branch above the vocal folds.',
  'Organise the pattern|Dorsal swallowing group near NTS|Sensory feedback and descending influences shape the medullary programme.',
  'Distribute timing|Ventral swallowing group|Premotor neurons coordinate several motor pools.',
  'Recruit pharyngeal motor neurons|Nucleus ambiguus|The nucleus is distinct from the adjacent premotor network.',
  'Deliver the command|Vagal pharyngeal branches|The pharyngeal plexus supplies most constrictors.',
  'Propel the bolus|Pharyngeal constrictors|Transfer also requires timely sphincter opening and airway protection.'
],['Facial sensory ganglion','Optic radiations'],
 ['After a hemispheric stroke, neglect and poor oral control accompany spillage before the swallow.','Supranuclear pattern','Impaired bolus containment','Airway entry may precede closure','The attention deficit supports hemispheric dysfunction. Early spillage by itself does not prove a cortical lesion.'],
 ['Sudden vertigo and hoarseness accompany pharyngeal sensory loss and markedly delayed swallowing.','Lateral medullary pattern','Impaired triggering and coordination','Weak pharyngeal transfer','Neighbouring sensory and motor networks can be affected together. No cough does not exclude aspiration; this is not a clearance test.'])

lab('shrug','Trace elevation of the right shoulder through the accessory pathway.',[
  'Initiate the effort|Descending motor drive|Shoulder elevation recruits cortical and brainstem motor systems.',
  'Locate motor neurons|Right spinal accessory nucleus|The nucleus spans upper cervical segments, commonly described as C1–C5 or C6.',
  'Enter the skull|Accessory rootlets through foramen magnum|The spinal root first ascends into the cranial cavity.',
  'Leave the skull|Right XI through jugular foramen|This exit is shared with IX and X.',
  'Cross the lateral neck|Posterior triangle segment|The nerve has usually already supplied sternocleidomastoid.',
  'Elevate the scapula|Right upper trapezius|Other muscles can partly compensate for weak elevation.'
],['Hypoglossal canal','Left upper trapezius'],
 ['Following posterior triangle node surgery, the right shoulder droops but resisted head rotation is strong.','Distal right XI','Trapezius branch affected','Sternocleidomastoid spared','The vulnerable superficial segment usually follows the branch to sternocleidomastoid. Look for impaired scapular upward rotation.'],
 ['Right shoulder droop occurs with poor leftward head turn, hoarseness and weak palatal elevation.','Right jugular foramen region','XI plus neighbouring vagal fibres','Right sternocleidomastoid weak','A proximal lesion can affect both XI muscles and neighbouring lower cranial nerves. Associated signs narrow the site.'])

lab('turn','Trace the sternocleidomastoid contribution to turning the face left.',[
  'Plan leftward rotation|Descending neck motor networks|Supranuclear control is complex. Identify the contracting muscle before inferring a cerebral side.',
  'Recruit the correct pool|Right spinal accessory nucleus|The right sternocleidomastoid turns the face left.',
  'Ascend|Right spinal accessory rootlets|They enter through the foramen magnum.',
  'Exit|Right XI at jugular foramen|The peripheral nerve supplies muscles on its own side.',
  'Rotate the head|Right sternocleidomastoid|It turns the face contralaterally and tilts the head ipsilaterally.'
],['Left sternocleidomastoid','Right hypoglossal nerve'],
 ['The patient cannot turn left strongly and the right shoulder droops.','Proximal right XI','Right sternocleidomastoid','Weak right shrug','Pair the direction of face rotation with the opposite muscle. The shoulder finding stays on the nerve side.'],
 ['The patient cannot turn right strongly and the left shoulder droops.','Proximal left XI','Left sternocleidomastoid','Weak left shrug','Reverse the sides, not the rule. Neck pain and other rotators can confound isolated strength testing.'])

lab('tongue','Trace the dominant voluntary supply to the right genioglossus.',[
  'Start the command|Left tongue motor cortex|Genioglossus receives predominantly contralateral drive, with bilateral contributions.',
  'Descend|Left corticobulbar fibres|The dominant projection crosses before reaching the opposite motor pool.',
  'Recruit motor neurons|Right hypoglossal nucleus|The motor pool is in the medial medulla.',
  'Exit the medulla|Right XII rootlets|Fibres emerge between the pyramid and olive.',
  'Leave the skull|Right hypoglossal canal|XII reaches the ipsilateral tongue.',
  'Protrude|Right genioglossus|Working alone it pushes the tongue left; both sides together protrude in the midline.'
],['Right jugular foramen','Left hypoglossal nucleus'],
 ['The tongue deviates right with right-sided wasting and fasciculations.','Right lower motor pathway','Right XII motor unit','Denervation signs','The intact left genioglossus pushes the tongue right. Wasting and fasciculations support lower motor dysfunction.'],
 ['New mild rightward tongue deviation accompanies right lower facial and arm weakness without wasting.','Left supranuclear pathway','Descending drive to right genioglossus','Associated right upper motor signs','Weakness remains on the right, but the dominant projection arises on the left. Associated deficits matter more than deviation alone.'])

lab('speech','Trace the lip closure needed for “pa”.',[
  'Sequence syllables|Speech motor planning network|Articulation requires planned timing, not only strength.',
  'Recruit lip movement|Lower facial motor cortex|Both sides cooperate for a bilabial seal.',
  'Descend|Corticobulbar pathways|Cortical commands reach facial motor pools in the pons.',
  'Recruit motor neurons|Facial nuclei|Lower facial movement receives predominantly crossed cortical drive.',
  'Reach the lips|Facial nerves (VII)|Motor branches activate the mouth sphincter.',
  'Build and release pressure|Orbicularis oris|Lip closure followed by release produces the bilabial stop.'
],['Hypoglossal nerve','Masseter'],
 ['“Pa” is imprecise, the lips leak air and cheek inflation is poor. Tongue-tip movement is brisk.','Labial weakness','Facial motor output','Poor lip seal','The visible inability to maintain pressure supports a lip problem. Cheek and lip muscles share VII supply.'],
 ['“La” is imprecise with slow tongue-tip elevation and good lip seal.','Lingual weakness','Hypoglossal motor output','Impaired tongue placement','Tongue-tip placement depends strongly on XII. “Ka” shifts contact toward posterior tongue and soft palate. No single syllable isolates a nerve.'])

if(typeof module!=='undefined') module.exports=labs

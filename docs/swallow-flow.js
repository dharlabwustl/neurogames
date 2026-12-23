// The arrows describe functional influences and coordinated events, not individual axons.
const swallowFlow = [
  ['intent',0,'both','What starts a deliberate swallow?',
    'Cortex sets the goal','Sensorimotor cortex, operculum and insula help plan the act. Basal ganglia and cerebellar circuits help scale and time it.', ['oral','drive']],
  ['oral',1,'left','How do you form a bite into a bolus?',
    'Oral preparation','V powers chewing. VII seals the lips and keeps food between the teeth. XII moves the tongue to gather the food.', ['transit']],
  ['drive',1,'right','How does the plan reach the brainstem?',
    'Descending drive','Corticobulbar fibres travel through the corona radiata and internal capsule to influence brainstem swallowing circuits.', ['dorsal']],
  ['transit',2,'left','What propels the bolus backward?',
    'Oral transit','The tongue presses against the palate from front to back. The hypoglossal nerve (XII) supplies most tongue muscles.', ['sense']],
  ['sense',3,'left','How does the brainstem know what is moving?',
    'Sensory feedback','V carries oral touch, IX samples the oropharynx and the internal superior laryngeal branch of X senses the supraglottis. Feedback begins during preparation.', ['dorsal']],
  ['dorsal',4,'both','Where do the plan and sensory information meet?',
    'Dorsal swallowing group','In and around the nucleus tractus solitarius (NTS), this part of the medullary central pattern generator integrates inputs and helps organise the pharyngeal sequence. Bolus size and texture tune the response.', ['ventral']],
  ['ventral',5,'both','How does one sequence reach many muscles?',
    'Ventral swallowing group','Premotor neurons near nucleus ambiguus distribute the pattern to motor pools of V, VII, IX/X, XII and C1–C3. Two jobs must now happen together.', ['airway','push']],
  ['airway',6,'left','How is the airway protected?',
    'Close the airway','The larynx rises, true and false vocal folds close, and the arytenoids approach the epiglottis. Breathing briefly pauses.', []],
  ['push',6,'right','How is pressure directed toward the esophagus?',
    'Pharyngeal propulsion','The soft palate seals the nose. The tongue base retracts and pharyngeal constrictors squeeze the bolus downward.', ['opening']],
  ['opening',7,'right','How does the upper sphincter open?',
    'Relaxation and traction','The cricopharyngeus relaxes. Upward and forward movement of the hyoid and larynx helps pull the upper esophageal sphincter open.', ['transport']],
  ['transport',8,'both','What moves the bolus the rest of the way?',
    'Esophageal transport','Peristalsis moves the bolus toward the stomach. Nucleus ambiguus drives proximal striated muscle. The dorsal motor nucleus of X and enteric neurons coordinate distal smooth muscle. The lower sphincter relaxes ahead of the bolus.', []]
].map(([id,row,column,question,title,answer,targets])=>({id,row,column,question,title,answer,targets}))

function mountSwallowFlow(root) {
  mountRevealFlow(root, swallowFlow, 'Unbox a swallow',
    'Arrows show influence or movement, not a strict timeline. The two branches can work at the same time.',
    'Now explain the whole swallow from memory.')
  root.querySelector('.reveal-chart').id = 'swallow-chart'
}
if(typeof module!=='undefined') module.exports = swallowFlow

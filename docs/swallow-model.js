// Explicit teaching sequences, not monosynaptic connections or lesion predictions.
const swallowing = (() => {
  const names = {
    cortex: 'Swallowing cortex', tract: 'Corticobulbar fibres',
    dorsal: 'Dorsal swallowing group', ventral: 'Ventral swallowing group',
    ambiguus: 'Nucleus ambiguus', tongue: 'Hypoglossal nucleus (XII)',
    oral: 'Trigeminal afferents (V)', throat: 'Glossopharyngeal afferents (IX)',
    larynx: 'Internal superior laryngeal nerve (X)',
    basal: 'Basal ganglia', thalamus: 'Thalamus', cerebellum: 'Cerebellum',
    prepare: 'Oral preparation', transit: 'Oral transit', pharynx: 'Pharyngeal phase',
    esophagus: 'Esophageal phase', vagal: 'Dorsal motor nucleus of X',
    enteric: 'Enteric nervous system', smooth: 'Distal smooth muscle'
  }
  const routes = [
    ['meal','Put the four phases of a typical single swallow in order.', 'prepare transit pharynx esophagus',
      'Form the bolus, propel it backward, protect the airway and transfer it, then transport it to the stomach. Real phases can overlap.'],
    ['drive','Trace voluntary drive from cortex through the medullary generator to the tongue motor nucleus.', 'cortex tract dorsal ventral tongue',
      'Descending drive reaches the dorsal sequence generator. The ventral group distributes the pattern to motor pools, including XII. This is one functional route, not the only input to XII.'],
    ['trigger','Trace supraglottic sensation through the two swallowing groups to the pharyngeal motor nucleus.', 'larynx dorsal ventral ambiguus',
      'The internal superior laryngeal branch of X carries the cue to the solitary tract nucleus. Dorsal programming precedes ventral distribution to nucleus ambiguus.'],
    ['loop','Build the motor scaling loop from cortex through the striatum and back to cortex.', 'cortex basal thalamus cortex',
      'The striatum receives cortical input. Basal ganglia output modulates thalamic drive back to cortex. Select cortex twice.'],
    ['timing','Trace the cerebellar timing pathway from its origin to cortex.', 'cerebellum thalamus cortex',
      'Cerebellar output influences cortical coordination through a thalamic relay, not through the medullary swallowing groups.'],
    ['distal','Trace distal esophageal control from the vagal preganglionic nucleus to muscle.', 'vagal enteric smooth',
      'Vagal preganglionic fibres recruit enteric circuits. Contrast the upper striated segment, supplied from nucleus ambiguus.']
  ].map(([id, question, path, why]) => ({id, question, path:path.split(' '), why}))

  // Each pool supplies mutually contrasting alternatives for one drill.
  const groups = {
    circuit: ['Neural control', [
      ['init','What initiates a deliberate swallow and can reorganise after a unilateral stroke?', 'Swallowing cortex',
        'Pericentral cortex, frontoparietal operculum, anterior insula, cingulate, supplementary motor and parietotemporal regions participate. Representation is bilateral but often asymmetric, independent of handedness. The other hemisphere may support recovery.'],
      ['white','Which descending pathway passes through the corona radiata and internal capsule?', 'Corticobulbar fibres',
        'These fibres carry supranuclear drive through cerebral white matter. Bilateral injury can produce pseudobulbar palsy.'],
      ['dsg','Which group integrates sensory and descending inputs to program the sequence?', 'Dorsal swallowing group',
        'In and around the nucleus tractus solitarius (NTS), the dorsal group helps organise the medullary central pattern generator (CPG). Bolus size and consistency modify the pattern.'],
      ['vsg','Which group distributes the pattern to several motor pools?', 'Ventral swallowing group',
        'Interneurons near nucleus ambiguus in the ventrolateral medulla coordinate motor pools of V, VII, IX/X, XII and upper cervical levels C1–C3. They are not the motor nuclei themselves.'],
      ['mouth','Which nerve carries much of the touch information from the anterior oral cavity?', 'Trigeminal nerve (V)',
        'Oral tactile input travels via trigeminal pathways and influences the swallowing network. Motor V also drives mastication.'],
      ['oro','Which nerve is the classic sensory route from the posterior tongue and oropharynx?', 'Glossopharyngeal nerve (IX)',
        'IX conveys oropharyngeal cues to the NTS. Sensory territories overlap; no single faucial point must trigger every swallow.'],
      ['sup','Which branch carries sensation from above the vocal folds?', 'Internal superior laryngeal nerve (X)',
        'This vagal branch supplies supraglottic sensation and helps trigger protective responses. The external branch mainly supplies cricothyroid.'],
      ['lips','Which nerve helps seal the lips around a bolus?', 'Facial nerve (VII)',
        'Orbicularis oris seals the lips and buccinator helps keep food between the teeth. V powers chewing and XII moves the tongue.'],
      ['push','Which nerve powers most tongue movements during propulsion?', 'Hypoglossal nerve (XII)',
        'XII supplies intrinsic and most extrinsic tongue muscles. Palatoglossus is a vagal exception.']
    ]],
    phase: ['Identify the phase', [
      ['mix','Chewing mixes food with saliva and forms a cohesive bolus.', names.prepare,
        'Voluntary preparation combines jaw movement (V), lip seal (VII) and tongue shaping (XII) before propulsion.'],
      ['palate','An alert person presses the tongue against the palate to propel the bolus backward.', names.transit,
        'Voluntary propulsion relies on cortical drive via corticobulbar pathways to XII. The bolus has already formed.'],
      ['lift','The soft palate seals the nasopharynx as the larynx rises and breathing pauses.', names.pharynx,
        'The triggered medullary pattern coordinates tongue-base retraction, constrictor contraction, airway closure and upper sphincter opening. IX and X contribute via nucleus ambiguus.'],
      ['wave','A distension-triggered secondary peristaltic wave clears residual food.', names.esophagus,
        'Primary peristalsis follows a swallow. Secondary waves respond to distension. Nucleus ambiguus drives proximal striated muscle; distal smooth muscle uses vagal and enteric circuits.'],
      ['cheek','The cheeks keep food on the chewing surfaces during mastication.', names.prepare,'Buccinator (VII) controls food laterally while the jaw breaks it down. This precedes deliberate backward transfer.'],
      ['sweep','The formed bolus moves from the mouth toward the oropharynx under tongue pressure.', names.transit,'The clue is directed oral transport, not bolus formation or pharyngeal constriction.'],
      ['air','True and false vocal folds close and the arytenoids approach the epiglottis.', names.pharynx,'Three levels of closure protect the airway during passage through the shared respiratory and digestive tract.'],
      ['les','The lower esophageal sphincter relaxes ahead of the bolus.', names.esophagus,'Relaxation allows entry into the stomach. The upper sphincter instead opens during pharyngeal transfer.']
    ]],
    mechanism: ['Swallow mechanics', [
      ['ues','Cricopharyngeus relaxes normally, but the upper esophageal sphincter opens poorly. What opening force might be weak?', 'Hyolaryngeal traction',
        'Suprahyoid muscles pull the hyoid and larynx up and forward. Traction complements cricopharyngeal relaxation and bolus pressure.'],
      ['pause','What briefly stops breathing even apart from mechanical closure?', 'Deglutition apnea',
        'Brainstem respiratory and swallowing circuits coordinate a short pause in breathing. It is distinct from sealing the larynx.'],
      ['rapid','Why can rapid successive swallows suppress esophageal contractions until the last swallow?', 'Deglutitive inhibition',
        'Neural inhibition relaxes the esophageal body and lower sphincter ahead of the bolus. A propagated contraction follows the final swallow.'],
      ['seal','What normally prevents food from entering the nose?', 'Velopharyngeal closure',
        'The elevated soft palate seals the nasopharynx. Laryngeal closure protects the airway below it.'],
      ['silent','Material passes below the vocal folds without coughing. What is this called?', 'Silent aspiration',
        'Reduced sensation can blunt cough. A normal gag does not exclude aspiration. Spontaneous swallows are less frequent during sleep; reduced alertness can impair saliva clearance.'],
      ['repeat','Which process clears esophageal distension without another oral swallow?', 'Secondary peristalsis',
        'Local distension evokes a clearing wave, unlike primary peristalsis initiated by swallowing.']
    ]],
    cases: ['Localise dysphagia', [
      ['stroke','After a stroke, neglect and oral apraxia accompany premature spillage and aspiration before the swallow. Best fit?', 'Cerebral hemisphere',
        'Attention and motor planning affect oral containment. Early spillage alone is not specific, but neglect favours a hemispheric lesion.'],
      ['medulla','Sudden vertigo, ipsilateral facial sensory loss and hoarseness accompany a nearly absent pharyngeal response and poor upper sphincter opening.', 'Lateral medulla',
        'Cross-system brainstem signs plus impaired triggering suggest injury to medullary circuitry or its afferents. Pharyngeal contraction may also weaken.'],
      ['pseudo','Slow spastic tongue, brisk jaw jerk, involuntary crying and strained speech. Which level fits?', 'Bilateral corticobulbar pathways',
        'Pseudobulbar palsy produces upper motor neuron signs. Wasting and fasciculations would favour lower motor neuron involvement.'],
      ['pd','Bradykinesia and rigidity accompany repeated tongue pumping, delayed initiation and residue.', 'Basal ganglia',
        'Parkinsonian movement scaling and sequencing can be impaired even when the medullary pattern is available. Residue alone does not localise.'],
      ['bulbar','Nasal regurgitation, a wasted tongue with fasciculations and weak articulation. Which component explains the wasting?', 'Bulbar lower motor neurons',
        'Denervation supports lower motor involvement. Motor neuron disease can combine upper and lower signs; skull-base lesions can also affect several nerves.'],
      ['mg','Swallowing weakens by the end of a meal, with fluctuating ptosis and improvement after rest.', 'Neuromuscular junction',
        'Fatigability with recovery suggests myasthenia gravis rather than fixed weakness. Fatigue alone is nonspecific.'],
      ['ibm','Progressive finger flexor and quadriceps weakness, intact sensation and cricopharyngeal dysfunction. Best fit?', 'Skeletal muscle',
        'This pattern suggests inclusion body myositis. Other myopathies, including oculopharyngeal muscular dystrophy, can also affect pharyngeal muscles.'],
      ['drug','Swallow initiation becomes unreliable only during marked drowsiness after a sedative. No new focal signs. Most likely contributor?', 'Reduced alertness',
        'Sedation and poor attention can disrupt voluntary initiation without a new focal lesion. Medication effects and other causes still need assessment.'],
      ['chest','Initiation is easy, but several seconds later food feels stuck behind the sternum. Which region is suggested?', 'Esophagus',
        'Delayed retrosternal sticking suggests esophageal transit difficulty. Immediate coughing or difficulty starting suggests oropharyngeal dysfunction. Symptoms alone cannot confirm the site.']
    ]]
  }
  const decks = Object.fromEntries(Object.entries(groups).map(([key,[title,rows]]) =>
    [key,{title, cards:rows.map(([id,question,answer,why])=>({id,question,answer,why}))}]))
  function grade(expected, attempt) {
    const mismatch = attempt.findIndex((id,i)=>id !== expected[i])
    return {correct:mismatch === -1 && attempt.length === expected.length,
      index:mismatch === -1 ? attempt.length : mismatch}
  }
  // Advance in display order, then revisit skipped items before finishing.
  function nextIndex(items,index) {
    if(index+1 < items.length) return index+1
    const pending = items.findIndex(item=>!item.done)
    return pending < 0 ? items.length : pending
  }
  return {names,routes,decks,grade,nextIndex}
})()
if (typeof module !== 'undefined') module.exports = swallowing

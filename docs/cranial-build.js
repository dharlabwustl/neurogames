const levelRanges={essentials:[0,1]}
const {board,gradeBuild}=typeof module==='undefined'?PathwayModel:require('./pathway-model.js')

// Each entry adds a bedside endpoint or a parallel limb to the selected lab route.
// The branch starts at the named relay, not at the last item in the trace.
const extensions={
  fundus:['Follow ganglion cell axons through the optic disc into the myelinated nerve. This is a structural route, not a reflex.',null,'Intraorbital optic nerve'],
  saccades:['Build a rightward saccade in both eyes.','Right abducens nucleus','Right abducens nerve','Right lateral rectus'],
  cover:['Follow the left eye as it moves inward when the right eye is covered.',null,'Left eye adducts','Fixation restored'],
  vor:['Trace both slow eye movements during rightward head rotation with intact brainstem reflexes. Anatomy only.','Left abducens nucleus','Left abducens nerve','Left lateral rectus'],
  sensation:['Trace pinprick from the left cheek to cortex.',null,'Pain perceived on left cheek'],
  blink:['Trace left corneal input to both eyelids.','Spinal trigeminal and reticular circuits','Left facial nucleus','Left facial nerve','Left orbicularis oculi'],
  jaw:['Trace clenching through the left masseter. Add the action of the left lateral pterygoid during opening.','Left V3 at foramen ovale','Left lateral pterygoid','Left condyle advances'],
  jerk:['Trace the stretch reflex from the masseter spindle to its mechanical effect.',null,'Mandible elevates'],
  face:['Trace the dominant voluntary drive to the left corner of the mouth.',null,'Left mouth corner rises'],
  taste:['Follow a sweet stimulus from the anterior tongue to conscious perception.',null,'Sweetness perceived'],
  hearing:['Trace a representative ascending auditory route through the superior olive.',null,'Cortical sound processing'],
  fork:['Build the air and bone conduction routes. Join them at the basilar membrane.',null],
  hints:['Trace both eyes during a normal rightward head impulse.','Left abducens nucleus','Right medial longitudinal fasciculus','Right oculomotor nucleus','Right medial rectus'],
  balance:['Trace conscious position sense from the right foot. This is one input to stance.',null,'Right foot position perceived'],
  palate:['Trace voluntary elevation of the left soft palate.',null,'Left palate rises'],
  gag:['Trace left posterior pharyngeal stimulation to both sides in the classic reflex model.','Medullary sensory and reticular circuits','Left nucleus ambiguus','Left vagus nerve','Left pharyngeal muscles'],
  voice:['Build two vagal branches: vocal fold adduction for phonation and tension for high pitch.','Vagus nerve','External superior laryngeal nerve','Cricothyroid','Vocal fold tension increases'],
  airway:['Trace the expiratory limb of a reflex cough. This is not a procedure guide.',null,'Expiratory pressure rises'],
  swallow:['Trace supraglottic input to pharyngeal propulsion and vocal fold closure. This is not a swallow clearance test.','Nucleus ambiguus','Recurrent laryngeal motor fibres','Vocal fold adductors','Glottic closure'],
  shrug:['Trace a right shrug and the other major muscle supplied by the same nerve.','Right XI through jugular foramen','Right sternocleidomastoid','Head turns left'],
  turn:['Trace head rotation to the left against resistance, starting with the right accessory motor pathway.',null,'Face turns left'],
  tongue:['Follow the dominant crossed drive to the right genioglossus. Predict its action if activated alone.',null,'Tongue tip moves left'],
  speech:['Trace the lip, tongue-tip and posterior tongue actions for “pa”, “la” and “ka”.','Corticobulbar pathways','Hypoglossal nuclei','Hypoglossal nerves','Tongue tip for “la”']
}

function makeBoards(id,lab){
  const [task,relay,...extra]=extensions[id]
  const names=lab.steps.map(step=>step[1])
  const slots=[0,1,2,3,4,5,11,10,9,8,7,6]
  const rows=names.map((name,i)=>['step'+i,name,slots[i]])
  const paths=[rows.map(row=>row[0]).join(' ')]
  function branch(origin,labels,positions,key){
    const route=[origin]
    labels.forEach((label,i)=>{
      const node=key+i
      rows.push([node,label,positions[i]])
      route.push(node)
    })
    paths.push(route.join(' '))
  }
  if(relay){
    const i=names.indexOf(relay)
    if(i<0)throw Error('Unknown relay: '+relay)
    branch(rows[i][0],extra,[i+6,i+12,i+18,i+24],'parallel')
  }else if(extra.length){
    branch(rows.at(-1)[0],extra,slots.slice(rows.length),'effect')
  }
  if(id==='fork'){
    rows.push(['bone','Skull vibration',16],['fluid','Cochlear fluid motion by bone conduction',10])
    paths.push('bone fluid step4')
  }
  if(id==='speech'){
    branch('step5',['Lip seal for “pa”'],[11],'lip')
    branch('parallel1',['Posterior tongue contact for “ka”'],[15],'back')
  }
  const distractors=id==='voice'?['Facial nerve','Posterior cricoarytenoid']:
    id==='speech'?['Optic nerve','Masseter']:lab.extras
  const [a,b]=lab.cases
  const caution={
    hints:'HINTS is for trained clinicians assessing acute continuous vestibular symptoms with nystagmus. Central or equivocal findings warrant urgent stroke assessment. ',
    gag:'A gag may be absent in healthy people and does not establish swallowing safety. ',
    swallow:'Silent aspiration can occur without cough. Use a supervised screening protocol. ',
    vor:'Do not rotate the head if cervical injury is possible. ',
    speech:'These are selected contributions. No syllable isolates one nerve. '
  }[id]||''
  return [
    board('Build the pathway',caution+task,rows,paths,
      distractors.map((name,i)=>['extra'+i,name]),
      caution+lab.steps.map(step=>step[2]).join(' ')),
    board('Compare two cases',caution+'Draw two arrows from each case: one to the best fit and one to the related anatomical or clinical finding. A: '+a[0]+' B: '+b[0],
      [['a','Case A',7],['fitA',a[1],0],['whyA',a[2],12],
       ['b','Case B',10],['fitB',b[1],5],['whyB',b[2],17]],
      ['a fitA','a whyA','b fitB','b whyB'],
      [['otherA',distractors[0]],['otherB',distractors[1]]],
      'A: '+a[4]+' B: '+b[4])
  ]
}

const boards=[]
if(typeof module!=='undefined')module.exports={makeBoards,extensions,gradeBuild}
else{
  const requested=new URLSearchParams(location.search).get('id')
  const id=Object.hasOwn(extensions,requested)?requested:'saccades'
  const row=examRows.find(item=>item.id===id)
  boards.push(...makeBoards(id,labs[id]))
  document.title=row.name+' · NeuroUnbox'
  document.querySelector('h1').textContent=row.name
  document.querySelector('header a').href='cranial-exam.html#'+id
  const sources=row.refs.map(n=>examSources[n-1])
  if(id==='hints')sources.push(['SAEM · GRACE-3','https://www.saem.org/publications/grace/grace-3'])
  for(const [label,url] of sources){
    const link=document.createElement('a')
    link.href=url
    link.textContent=label
    document.getElementById('sources').append(link,' ')
  }
}

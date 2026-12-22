// Selected teaching associations, not predictions of isolated root deficits.
const LowerStudy=(()=>{
  const supplies={
    'Direct lumbar anterior rami':'L1 L2 L3',
    'Subcostal nerve and direct lumbar branches':'T12 L1 L2 L3 L4',
    'Femoral':'L2 L3 L4','Obturator':'L2 L3 L4','Superior gluteal':'L4 L5 S1',
    'Inferior gluteal':'L5 S1 S2','Tibial division of sciatic':'L4 L5 S1 S2 S3',
    'Common fibular division of sciatic':'L4 L5 S1 S2','Tibial':'L4 L5 S1 S2 S3',
    'Deep fibular':'L4 L5 S1','Superficial fibular':'L5 S1',
    'Medial plantar':'S1 S2','Lateral plantar':'S1 S2',
    'Nerve to piriformis':'S1 S2','Nerve to obturator internus':'L5 S1 S2',
    'Nerve to quadratus femoris':'L4 L5 S1'
  }
  // One supply per muscle/part. Where supply varies, use the listed teaching pattern.
  const muscles={
    'Quadratus lumborum':['Subcostal nerve and direct lumbar branches','T12 L1 L2 L3 L4'],
    'Iliacus':['Femoral','L2 L3'],
    'Gluteus maximus':['Inferior gluteal','L5 S1 S2'],
    'Gluteus medius':['Superior gluteal','L4 L5 S1'],
    'Adductor longus':['Obturator','L2 L3 L4'],
    'Vastus medialis':['Femoral','L2 L3 L4'],
    'Semitendinosus':['Tibial division of sciatic','L5 S1 S2'],
    'Tibialis anterior':['Deep fibular','L4 L5'],
    'Gastrocnemius':['Tibial','S1 S2'],
    'Tibialis posterior':['Tibial','L4 L5'],
    'Fibularis longus':['Superficial fibular','L5 S1'],
    'Extensor hallucis longus':['Deep fibular','L5 S1'],
    'Flexor hallucis longus':['Tibial','S2 S3'],
    'Sartorius':['Femoral','L2 L3'],
    'Gluteus minimus':['Superior gluteal','L4 L5 S1'],
    'Tensor fasciae latae':['Superior gluteal','L4 L5 S1'],
    'Piriformis':['Nerve to piriformis','S1 S2'],
    'Obturator internus':['Nerve to obturator internus','L5 S1 S2'],
    'Quadratus femoris':['Nerve to quadratus femoris','L4 L5 S1'],
    'Adductor brevis':['Obturator','L2 L3 L4'],
    'Adductor magnus · adductor part':['Obturator','L2 L3 L4'],
    'Gracilis':['Obturator','L2 L3'],
    'Semimembranosus':['Tibial division of sciatic','L5 S1 S2'],
    'Biceps femoris · long head':['Tibial division of sciatic','L5 S1 S2'],
    'Rectus femoris':['Femoral','L2 L3 L4'],
    'Vastus lateralis':['Femoral','L2 L3 L4'],
    'Vastus intermedius':['Femoral','L2 L3 L4'],
    'Biceps femoris · short head':['Common fibular division of sciatic','L5 S1 S2'],
    'Soleus':['Tibial','S1 S2'],
    'Fibularis brevis':['Superficial fibular','L5 S1'],
    'Extensor digitorum longus':['Deep fibular','L5 S1'],
    'Flexor digitorum longus':['Tibial','S2 S3'],
    'Flexor digitorum brevis':['Medial plantar','S1 S2'],
    'Abductor hallucis':['Medial plantar','S1 S2'],
    'Dorsal interossei':['Lateral plantar','S1 S2'],
    'Plantar interossei':['Lateral plantar','S1 S2'],
    'Psoas major':['Direct lumbar anterior rami','L1 L2 L3'],
    'Pectineus':['Femoral','L2 L3'],
    'Adductor magnus · hamstring part':['Tibial division of sciatic','L4'],
    'Obturator externus':['Obturator','L3 L4'],
    'Superior gemellus':['Nerve to obturator internus','L5 S1 S2'],
    'Inferior gemellus':['Nerve to quadratus femoris','L4 L5 S1'],
    'Plantaris':['Tibial','S1 S2'],
    'Popliteus':['Tibial','L4 L5 S1'],
    'Fibularis tertius':['Deep fibular','L5 S1'],
    'Extensor digitorum brevis':['Deep fibular','L5 S1'],
    'Flexor hallucis brevis':['Medial plantar','S1 S2'],
    'Flexor digiti minimi brevis':['Lateral plantar','S1 S2']
  }
  // Clinical levels are independent of the union of muscle and nerve levels.
  // Columns: movement, main levels, core examples, additional anatomy, review.
  const actions=[
    ['Trunk lateral flexion','T12 L1 L2 L3 L4',['Quadratus lumborum'],[],
      'Subcostal and lumbar branches supply quadratus lumborum. This is a segmental range, not a single bedside myotome.'],
    ['Hip flexion','L1 L2',['Psoas major','Iliacus','Rectus femoris','Sartorius'],
      ['Pectineus','Tensor fasciae latae','Adductor longus','Adductor brevis','Gracilis'],
      'L2 is the bedside anchor; L3 also contributes. Iliopsoas is primary. Direct rami supply psoas major, so femoral neuropathy can spare it. Pectineus is graded as femoral; obturator supply varies.'],
    ['Hip extension','L5 S1',['Gluteus maximus','Semitendinosus','Semimembranosus','Biceps femoris · long head'],
      ['Adductor magnus · hamstring part'],'S1 is a bedside anchor; S2 also contributes. Gluteal weakness extends beyond an isolated sciatic lesion.'],
    ['Hip abduction','L5',['Gluteus medius','Gluteus minimus','Tensor fasciae latae'],[],
      'L4 and S1 also contribute. With foot drop, weak abduction suggests involvement beyond the common fibular nerve.'],
    ['Hip adduction','L2 L3',['Adductor longus','Adductor brevis','Adductor magnus · adductor part','Gracilis'],
      ['Pectineus','Adductor magnus · hamstring part'],
      'L4 also contributes. Weak obturator-supplied adductors plus weak knee extension suggest a root or plexus process rather than isolated femoral neuropathy.'],
    ['Hip internal rotation','L4 L5 S1',['Gluteus medius','Gluteus minimus','Tensor fasciae latae'],[],
      'The anterior fibres of gluteus medius and minimus assist internal rotation.'],
    ['Hip external rotation','L4 L5 S1 S2',['Gluteus maximus','Piriformis','Obturator internus','Obturator externus','Quadratus femoris'],
      ['Superior gemellus','Inferior gemellus'],'Obturator externus receives the obturator nerve, not the nerve to obturator internus. The gemelli share supply with adjacent short rotators.'],
    ['Knee extension','L3 L4',['Rectus femoris','Vastus medialis','Vastus lateralis','Vastus intermedius'],[],
      'The quadriceps share femoral supply (L2–L4). The patellar reflex tests mainly L3–L4, especially L4.'],
    ['Knee flexion','L5 S1',['Semitendinosus','Semimembranosus','Biceps femoris · long head','Biceps femoris · short head'],
      ['Gastrocnemius','Gracilis','Sartorius','Plantaris','Popliteus'],
      'S2 also contributes. The short head uses the common fibular division; the long head uses the tibial division. Popliteus helps unlock the knee.'],
    ['Ankle dorsiflexion','L4 L5',['Tibialis anterior','Extensor digitorum longus','Extensor hallucis longus'],
      ['Fibularis tertius'],'Foot drop alone does not distinguish L5 radiculopathy from common fibular neuropathy. Compare inversion and hip abduction.'],
    ['Ankle plantarflexion','S1 S2',['Gastrocnemius','Soleus'],
      ['Plantaris','Tibialis posterior','Flexor digitorum longus','Flexor hallucis longus','Fibularis longus','Fibularis brevis'],
      'S1 is the bedside anchor and main Achilles reflex level. Gastrocnemius and soleus are the main plantarflexors.'],
    ['Foot inversion','L4 L5',['Tibialis posterior','Tibialis anterior'],[],
      'Tibialis posterior is tibial, not fibular. Weak resisted inversion in plantarflexion with foot drop suggests a lesion outside the common fibular nerve.'],
    ['Foot eversion','L5 S1',['Fibularis longus','Fibularis brevis'],['Fibularis tertius'],
      'Fibularis (peroneus) tertius is a deep fibular exception. Longus and brevis use the superficial fibular nerve.'],
    ['Great toe extension','L5',['Extensor hallucis longus'],[],
      'L5 is the main clinical level. S1 may contribute. The medial hamstring reflex can help but is not a dependable routine L5 reflex.'],
    ['Great toe flexion','S1 S2',['Flexor hallucis longus'],['Flexor hallucis brevis','Abductor hallucis'],
      'S3 may contribute. Longus flexes the interphalangeal joint; intrinsic muscles act at the metatarsophalangeal joint.'],
    ['Lesser toe extension','L5 S1',['Extensor digitorum longus'],['Extensor digitorum brevis'],
      'Brevis assists digits 2–4. Both extensors use the deep fibular nerve.'],
    ['Lesser toe flexion','S1 S2',['Flexor digitorum longus'],['Flexor digitorum brevis','Flexor digiti minimi brevis'],
      'S3 can also contribute. Distinguish long toe flexors from intrinsic plantar muscles.'],
    ['Great toe abduction','S1 S2',[],['Abductor hallucis'],'Medial plantar branch convention, not a reliable isolated myotome.'],
    ['Toe spreading','S1 S2',[],['Dorsal interossei'],'Dorsal interossei abduct toes relative to the second digit.'],
    ['Toe adduction','S1 S2',[],['Plantar interossei'],'Plantar interossei adduct toes toward the second digit.']
  ]
  const tests=[
    ['trendelenburg','Trendelenburg test','Hip abduction',['Gluteus medius','Gluteus minimus'],'Observe the stance hip. A contralateral pelvic drop suggests stance-side abductor weakness.'],
    ['heel','Heel walking','Ankle dorsiflexion',['Tibialis anterior'],'Keep the forefoot lifted while walking on the heels.'],
    ['toe','Toe walking','Ankle plantarflexion',['Gastrocnemius','Soleus'],'Raise the heels and walk on the forefeet.'],
    ['squeeze','Adductor squeeze','Hip adduction',['Adductor longus','Adductor brevis','Gracilis'],'Squeeze a ball between the knees. Focus on adductor recruitment, not pain provocation.']
  ]
  const unique=list=>[...new Set(list)]
  const roots='T12 L1 L2 L3 L4 L5 S1 S2 S3'.split(' ')
  const step=(title,answers,bank)=>({title,answers:unique(answers),bank:unique(bank)})
  function motor(drill,detail){
    const movements=actions.filter(row=>detail||row[2].length)
    const selected=row=>detail?row[2].concat(row[3]):row[2]
    const bank=unique(movements.flatMap(selected))
    const nerve=m=>muscles[m][0]
    const levels=(title,value)=>step(title,value.split(' '),roots)
    const clinical=row=>levels('Main movement levels',row[1])
    if(drill==='cards')return movements.map(row=>{
      const group=selected(row)
      return {id:row[0],muscles:group,nerves:unique(group.map(nerve)),roots:clinical(row).answers}
    })
    const nerveStep=group=>step('Supply · '+group.join(', '),group.map(nerve),Object.keys(supplies))
    if(drill==='tests')return tests.slice(0,detail?4:3).map(([image,name,action,group,hint])=>{
      const row=actions.find(a=>a[0]===action)
      return {image,name,hint:hint+' Focus: '+group.join(', ')+'.',note:row[4],steps:[nerveStep(group),clinical(row)]}
    })
    if(drill==='muscleRoot')return bank.map(name=>({
      name,hint:'Recall the selected muscle’s segmental supply, not the whole nerve.',
      note:nerve(name)+' · '+movements.filter(a=>selected(a).includes(name)).map(a=>a[0]).join(' · '),
      steps:[levels('Muscle levels',muscles[name][1])]
    }))
    return movements.map(row=>{
      const [name,,,,note]=row
      const group=selected(row)
      if(drill==='actionRoot')return {name,note,steps:[clinical(row)],
        hint:'Select the main clinical levels, not every root of every assisting muscle.'}
      const steps=[step('Selected muscles · '+group.length,group,bank)]
      for(const supply of unique(group.map(nerve))){
        steps.push(nerveStep(group.filter(m=>nerve(m)===supply)))
        steps.push(levels('Full supply · '+supply,supplies[supply]))
      }
      const extra=row[3].length?' Additional anatomy examples: '+row[3].join(', ')+'.':''
      return {name,note:note+extra,steps,assistants:row[3],hint:detail?'Include the selected assisting muscles. Match each muscle group to its own nerve and full range.':
        'Choose the core examination muscles, then match each group to its supply and full range.'}
    })
  }
  function trace(detail,model,anatomy){
    const basic=model.build('combined').ids
    const ids=detail?anatomy.nodes.map(n=>n.id):basic
    const label=id=>model.labels[id]
    const result=[]
    for(const target of anatomy.targets.filter(id=>ids.includes(id))){
      const paths=anatomy.routes(target).filter(path=>ids.includes(path[0]))
      const steps=[step('Contributing roots',paths.map(p=>label(p[0])),ids.filter(id=>/^[TLS]\d+$/.test(id)).map(label))]
      const seen=new Set()
      for(const path of paths){
        const route=path.filter(id=>ids.includes(id))
        for(let i=1;i<route.length-1;i++){
          const prefix=route.slice(0,i)
          const key=prefix.join(':')
          if(seen.has(key))continue
          seen.add(key)
          const next=paths.map(p=>p.filter(id=>ids.includes(id))).filter(p=>p.slice(0,i).join(':')===key).map(p=>label(p[i]))
          steps.push(step(prefix.map(label).join(' → ')+' → ?',next,ids.filter(v=>!/^([TLS])\d+$/.test(v)&&v!==target).map(label)))
        }
      }
      const hint=target==='hypogastric'?'Use the pattern with a variable subcostal contribution alongside L1.':
        'Recall all contributing roots, then fill the intervening structures. Direct branches have no intermediate step.'
      result.push({name:label(target),hint,steps})
    }
    return result
  }
  return {motor,trace,supplies,muscles}
})()
if(typeof module!=='undefined')module.exports=LowerStudy

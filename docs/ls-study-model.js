// Selected teaching associations, not predictions of isolated root deficits.
const LowerStudy=(()=>{
  const supplies={
    'Femoral':'L2 L3 L4','Obturator':'L2 L3 L4','Superior gluteal':'L4 L5 S1',
    'Inferior gluteal':'L5 S1 S2','Tibial division of sciatic':'L4 L5 S1 S2 S3',
    'Common fibular division of sciatic':'L4 L5 S1 S2','Tibial':'L4 L5 S1 S2 S3',
    'Deep fibular':'L4 L5 S1','Superficial fibular':'L5 S1',
    'Medial plantar':'L4 L5','Lateral plantar':'S1 S2',
    'Nerve to piriformis':'S1 S2','Nerve to obturator internus':'L5 S1 S2',
    'Nerve to quadratus femoris':'L4 L5 S1'
  }
  const core=[
    ['Hip flexion','Iliacus','Femoral','L2 L3'],
    ['Hip extension','Gluteus maximus','Inferior gluteal','L5 S1 S2'],
    ['Hip abduction','Gluteus medius','Superior gluteal','L4 L5 S1'],
    ['Hip adduction','Adductor longus','Obturator','L2 L3 L4'],
    ['Knee extension','Vastus medialis','Femoral','L2 L3 L4'],
    ['Knee flexion','Semitendinosus','Tibial division of sciatic','L5 S1 S2'],
    ['Ankle dorsiflexion','Tibialis anterior','Deep fibular','L4 L5'],
    ['Ankle plantarflexion','Gastrocnemius','Tibial','S1 S2'],
    ['Foot inversion','Tibialis posterior','Tibial','L4 L5'],
    ['Foot eversion','Fibularis longus','Superficial fibular','L5 S1'],
    ['Great toe extension','Extensor hallucis longus','Deep fibular','L5 S1'],
    ['Great toe flexion','Flexor hallucis longus','Tibial','S2 S3']
  ]
  const extra=[
    ['Hip flexion','Sartorius','Femoral','L2 L3'],
    ['Hip abduction','Gluteus minimus','Superior gluteal','L4 L5 S1'],
    ['Hip internal rotation','Tensor fasciae latae','Superior gluteal','L4 L5 S1'],
    ['Hip internal rotation','Gluteus minimus','Superior gluteal','L4 L5 S1'],
    ['Hip external rotation','Piriformis','Nerve to piriformis','S1 S2'],
    ['Hip external rotation','Obturator internus','Nerve to obturator internus','L5 S1 S2'],
    ['Hip external rotation','Quadratus femoris','Nerve to quadratus femoris','L4 L5 S1'],
    ['Hip adduction','Adductor brevis','Obturator','L2 L3 L4'],
    ['Hip adduction','Adductor magnus · adductor part','Obturator','L2 L3 L4'],
    ['Hip adduction','Gracilis','Obturator','L2 L3'],
    ['Hip extension','Semimembranosus','Tibial division of sciatic','L5 S1 S2'],
    ['Hip extension','Biceps femoris · long head','Tibial division of sciatic','L5 S1 S2'],
    ['Knee extension','Rectus femoris','Femoral','L2 L3 L4'],
    ['Knee extension','Vastus lateralis','Femoral','L2 L3 L4'],
    ['Knee extension','Vastus intermedius','Femoral','L2 L3 L4'],
    ['Knee flexion','Biceps femoris · short head','Common fibular division of sciatic','L5 S1 S2'],
    ['Knee flexion','Biceps femoris · long head','Tibial division of sciatic','L5 S1 S2'],
    ['Knee flexion','Semimembranosus','Tibial division of sciatic','L5 S1 S2'],
    ['Ankle plantarflexion','Soleus','Tibial','S1 S2'],
    ['Foot inversion','Tibialis anterior','Deep fibular','L4 L5'],
    ['Foot eversion','Fibularis brevis','Superficial fibular','L5 S1'],
    ['Lesser toe extension','Extensor digitorum longus','Deep fibular','L5 S1'],
    ['Lesser toe flexion','Flexor digitorum longus','Tibial','S2 S3'],
    ['Lesser toe flexion','Flexor digitorum brevis','Medial plantar','L4 L5'],
    ['Great toe abduction','Abductor hallucis','Medial plantar','L4 L5'],
    ['Toe spreading','Dorsal interossei','Lateral plantar','S1 S2'],
    ['Toe adduction','Plantar interossei','Lateral plantar','S1 S2']
  ]
  const tests=[
    ['trendelenburg','Trendelenburg test','Gluteus medius','Observe pelvic stability on the stance side. A drop on the unsupported side suggests stance-side abductor weakness.'],
    ['heel','Heel walking','Tibialis anterior','Keep the forefoot lifted while walking on the heels.'],
    ['toe','Toe walking','Gastrocnemius','Raise the heels and walk on the forefeet.'],
    ['squeeze','Adductor squeeze','Adductor longus','Squeeze a ball between the knees. Here the focus is muscle recruitment, not pain provocation.']
  ]
  const unique=list=>[...new Set(list)]
  const roots='L1 L2 L3 L4 L5 S1 S2 S3'.split(' ')
  const step=(title,answers,bank)=>({title,answers:unique(answers),bank:unique(bank)})
  function motor(drill,detail){
    const rows=detail?core.concat(extra):core
    const muscles=unique(rows.map(row=>row[1]))
    const nerve=group=>step('Peripheral nerve or division',group.map(row=>row[2]),Object.keys(supplies))
    const levels=(group,whole=false)=>step(whole?'Whole-nerve levels':'Muscle levels',
      group.flatMap(row=>(whole?supplies[row[2]]:row[3]).split(' ')),roots)
    if(drill==='tests')return tests.slice(0,detail?4:3).map(([id,name,muscle,hint])=>{
      const group=rows.filter(row=>row[1]===muscle)
      return {name,hint:hint+' Focus: '+muscle+'.',image:id,steps:[nerve(group),levels(group)]}
    })
    const byMuscle=drill==='muscleRoot'
    return unique(rows.map(row=>row[byMuscle?1:0])).map(name=>{
      const group=rows.filter(row=>row[byMuscle?1:0]===name)
      const selected=unique(group.map(row=>row[1]))
      const steps=drill==='integrated'?[step('Representative muscles',selected,muscles),nerve(group),levels(group,true)]:[levels(group)]
      return {name,steps,hint:byMuscle?'Recall this muscle’s contributing levels.':
        drill==='integrated'?'Select the workbook muscles, then their nerves and whole-nerve levels.':
        'Combine levels for: '+selected.join(', ')+'.'}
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
      result.push({name:label(target),hint:'Recall all contributing roots, then fill the intervening structures. Direct branches have no intermediate step.',steps})
    }
    return result
  }
  return {motor,trace,supplies}
})()
if(typeof module!=='undefined')module.exports=LowerStudy


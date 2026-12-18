import test from 'node:test'
import assert from 'node:assert/strict'
import motor from '../docs/motor-model.js'

test('strength exam restricts each depth to selected movements and their pathways',()=>{
  const ids=['shoulder','elbow','straighten','wrist','flex','knuckle','dip','spread','close','lift']
  for(const level of Object.keys(motor.levels)){
    const full=motor.board(level)
    const all=motor.board(level,null,true)
    assert.deepEqual(all.columns[0].ids,ids)
    assert.deepEqual(Object.keys(motor.examGroups).flatMap(k=>motor.board(level,k,true).columns[0].ids),ids)
    for(const key of [null,...Object.keys(motor.examGroups)]){
      const {columns,expected}=motor.board(level,key,true)
      assert.deepEqual(new Set(columns.flatMap(c=>c.ids)),new Set([...expected.keys(),...[...expected.values()].flat()]))
      for(const [source,targets] of expected){
        assert.ok(targets.length && targets.every(id=>full.expected.get(source).includes(id)))
      }
    }
  }
  assert.equal(motor.board('Beginner').columns[0].ids.length,35)
})

test('joint boards cover every movement and include only relevant links at each depth',()=>{
  const moves=Object.values(motor.joints).flatMap(group=>group.slice(1))
  assert.deepEqual(new Set(moves),new Set(Object.keys(motor.actions)))
  for(const level of Object.keys(motor.levels)){
    const full=motor.board(level)
    for(const joint of Object.keys(motor.joints)){
      const {columns,expected}=motor.board(level,joint)
      assert.deepEqual(columns[0].ids,motor.joints[joint].slice(1))
      const used=new Set([...expected.keys(),...[...expected.values()].flat()])
      assert.deepEqual(new Set(columns.flatMap(c=>c.ids)),used)
      for(const [source,targets] of expected){
        assert.ok(targets.length && targets.every(t=>full.expected.get(source).includes(t)))
      }
    }
  }
})
import curves from '../docs/brachial-arrows.js'

test('motor arrows meet button edges and fan out only for visible matches',()=>{
  const points={move:[70,100,55],a:[300,40,70],b:[300,160,70]}
  const single=curves([['move','a']],points,64,24)
  assert.match(single['move:a'],/^M125 100 C.* 230 40$/)
  const both=curves([['move','a'],['move','b']],points,64,24)
  assert.match(both['move:a'],/^M125 93 C/)
  assert.match(both['move:b'],/^M125 107 C.* 230 160$/)
})
import plexus from '../docs/plexus-model.js'
import cues from '../docs/motor-cues.js'
import movementImage from '../docs/motor-images.js'

test('every muscle has its own offline atlas plate',()=>{
  const worker=readFileSync('docs/offline.js','utf8')
  assert.equal(new Set(motor.muscles.map(m=>m.image)).size,motor.muscles.length)
  for(const {image,id} of motor.muscles){
    const file=id.replace(/^muscle-/,'').replace(/-$/,'')+'.webp'
    assert.equal(image,'muscles/'+file)
    assert.ok(worker.includes("'"+file+"'"))
    assert.equal(readFileSync('docs/'+image).toString('ascii',8,12),'WEBP')
  }
})

test('each movement has a caption and a local image or paired diagram',()=>{
  for(const id of Object.keys(motor.actions)){
    const {html,cue}=movementImage(id,cues)
    assert.ok(cue.length>0)
    if(html.startsWith('<img')){
      assert.ok(html.includes('src="movements/'+id+'.webp"'))
      assert.ok(readFileSync('docs/movements/'+id+'.webp').length)
    }else assert.match(html,/<svg.*Start.*Finish/s)
  }
})
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

test('a single board contains every level link and no duplicate names',()=>{
  for(const [level,titles] of Object.entries(motor.levels)){
    const {columns,expected}=motor.board(level)
    assert.deepEqual(columns.map(c=>c.title),titles)
    const ids=columns.flatMap(c=>c.ids)
    assert.equal(new Set(ids).size,ids.length)
    for(const [source,targets] of expected){
      const i=columns.findIndex(c=>c.ids.includes(source))
      assert.ok(i>=0)
      for(const target of targets)assert.ok(columns.slice(i+1).some(c=>c.ids.includes(target)))
    }
  }
  assert.deepEqual(motor.board('Advanced').expected.get('long_thoracic'),['c5','c6','c7'])
})

test('every level starts with all movements and matches muscles directly',()=>{
  const ids=Object.keys(motor.actions)
  for(const level of Object.keys(motor.levels)){
    const [first,second]=motor.unbox(ids,level)
    assert.deepEqual([...first.expected.keys()],ids)
    assert.deepEqual(Object.fromEntries(first.expected),motor.relations.actionMuscle)
    assert.ok(!motor.levels[level].includes('Compartment'))
    if(second)assert.deepEqual(Object.fromEntries(second.expected),motor.relations.muscleNerve)
  }
})

test('unboxing keeps muscles movement-specific and follows actual origins',()=>{
  for(const action of Object.keys(motor.actions)){
    for(const [level,count] of Object.entries({Beginner:1,Elementary:2,Intermediate:3})){
      assert.equal(motor.unbox(action,level).length,count)
    }
    const steps=motor.unbox(action,'Advanced')
    assert.deepEqual([...steps[0].expected.values()].flat().sort(),[...motor.chains[action].muscles].sort())
    const paths=motor.paths.filter(path=>motor.chains[action].nerves.includes(path.at(-1)))
    const reversed=paths.flatMap(path=>path.slice(1).map((id,i)=>id+':'+path[i]))
    const actual=steps.slice(2).flatMap(step=>[...step.expected].flatMap(([id,ids])=>ids.map(p=>id+':'+p)))
    assert.deepEqual(new Set(actual),new Set(reversed))
  }
  assert.deepEqual(motor.unbox('rotate','Advanced')[2].expected.get('long_thoracic'),['c5','c6','c7'])
  assert.equal(motor.unbox('dip','Advanced').length,6)
})

test('regional boards cover every entry once and use direct motor supply',()=>{
  const {areaMuscle,areaNerve}=motor.relations
  assert.deepEqual(Object.values(areaMuscle).flat().sort(),motor.muscles.map(m=>m.id).sort())
  for(const area of Object.keys(motor.areas)){
    const members=motor.muscles.filter(m=>areaMuscle[area].includes(m.id))
    assert.ok(members.length)
    assert.deepEqual(areaNerve[area],[...new Set(members.flatMap(m=>m.nerves))])
  }
  assert.deepEqual(areaNerve.armFront,['musculocutaneous'])
  assert.deepEqual(areaNerve.frontDeep,['median','ulnar'])
  assert.equal(areaMuscle.cuff.length,4)
  assert.ok(!areaMuscle.cuff.includes('muscle-deltoid'))
})

test('undo reverses removals and additions, but not during study',()=>{
  const ui=readFileSync('docs/motor.js','utf8')
  const context={Motor:motor,Plexus:plexus,URLSearchParams,location:{search:''},
    document:{querySelector:()=>null,getElementById:()=>({})}}
  runInNewContext(ui.slice(0,ui.indexOf('if(Object.hasOwn(specs,'))+`
    paint=()=>{}
    rounds=[{expected:new Map([['dip',['median']]])}]
    roundIndex=0
    edges=[]
    function toggle(){
      selectNode('dip','from')
      selectNode('median','to')
    }
    toggle()
    toggle()
    studyMode=true
    undo()
    const counts=[edges.length]
    studyMode=false
    undo()
    counts.push(edges.length)
    undo()
    undo()
    counts.push(edges.length)
    globalThis.result=counts.join(',')
  `,context)
  assert.equal(context.result,'0,1,0')
})

test('motor IDs, reverse associations and split supply',()=>{
  const ids=[...motor.muscles.map(m=>m.id),...Object.keys(motor.actions),...plexus.nodes.map(n=>n.id)]
  assert.equal(new Set(ids).size,ids.length)
  for(const m of motor.muscles) {
    for(const a of m.actions) assert.ok(motor.actions[a] && motor.matches('actions',a).includes(m.id))
    for(const n of m.nerves) assert.ok(plexus.byId[n] && motor.matches('nerves',n).includes(m.id))
  }
  for(const a of Object.keys(motor.actions)) assert.ok(motor.matches('actions',a).length)
  assert.deepEqual(motor.muscles.find(m=>m.name==='Pectoralis major').nerves,['lateral_pectoral','medial_pectoral'])
  assert.deepEqual(motor.matches('actions','dip').map(id=>motor.muscles.find(m=>m.id===id).nerves[0]),['median','ulnar'])
})
test('routes stop at motor nerve, never infer muscle roots',()=>{
  for(const path of motor.paths){
    assert.ok(motor.nerves.includes(path.at(-1)))
    for(const [i,id] of path.entries()){
      assert.ok(plexus.byId[id].levels.includes(path[0]))
      if(i) assert.ok(plexus.byId[id].from.includes(path[i-1]))
    }
  }
})
test('movement prompts use saved cues',()=>{
  const jobs=readFileSync('motor-drafts/gpt2.jsonl','utf8').trim().split('\n').map(line=>JSON.parse(line))
  for(const [id,cue] of Object.entries(cues)){
    assert.ok(motor.actions[id])
    assert.ok(jobs.find(j=>j.out===id+'.webp').prompt.endsWith(cue))
  }
})

test('motor chains connect each movement to muscles and their supplying nerves',()=>{
  for(const [action,chain] of Object.entries(motor.chains)) {
    assert.deepEqual(chain.muscles,motor.matches('actions',action))
    assert.ok(chain.muscles.length)
    assert.deepEqual(chain.nerves,[...new Set(chain.muscles.flatMap(id=>motor.muscles.find(m=>m.id===id).nerves))])
    assert.ok(chain.nerves.every(id=>motor.nerves.includes(id)))
  }
  assert.deepEqual(motor.chains.dip.nerves,['median','ulnar'])
})

test('motor builder relations preserve directed matches across each assignment',()=>{
  const {actionMuscle,muscleNerve,actionNerve,actionRoot,muscleRoot}=motor.relations
  for(const [action,muscleIds] of Object.entries(actionMuscle)) {
    assert.ok(muscleIds.length)
    assert.deepEqual(actionNerve[action],[...new Set(muscleIds.flatMap(id=>muscleNerve[id]))])
    assert.deepEqual(actionRoot[action],[...new Set(muscleIds.flatMap(id=>muscleRoot[id]))])
  }
  for(const muscle of motor.muscles) {
    assert.deepEqual(muscleNerve[muscle.id],muscle.nerves)
    assert.ok(muscleRoot[muscle.id]?.length)
  }
})

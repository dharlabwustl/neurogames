import test from 'node:test'
import assert from 'node:assert/strict'
import plexus from '../docs/plexus-model.js'
import lessons from '../docs/plexus-lessons.js'
import motor from '../docs/motor-model.js'
import sensory from '../docs/sensory-model.js'
import reflexes from '../docs/reflex-model.js'
import guided from '../docs/guided.js'

const pairs=board=>[...board.expected].flatMap(([a,ids])=>ids.map(b=>a+':'+b))
function check(board,pool=board){
  const ids=board.columns[0].ids
  assert.ok(ids.length)
  for(const mode of ['learn','practice']){
    const stages=guided.build(board,pool,[ids],mode,x=>x)
    assert.deepEqual(new Set(stages.flatMap(pairs)),new Set(pairs(board)))
    for(const stage of stages)for(const targets of stage.expected.values()){
      assert.ok(targets.length && targets.every(id=>id && stage.columns[1].ids.includes(id)))
    }
  }
}
test('Core lessons and root sets exclude collateral branches',()=>{
  const core=plexus.core()
  assert.equal(core.nodes.length,22)
  assert.equal(core.links.length,23)
  for(const root of core.roots)assert.ok(core.destinations(root).every(id=>core.byId[id]))
  for(const learn of [true,false]){
    assert.deepEqual(new Set(lessons(core,learn).flatMap(l=>l.edges)),new Set(core.links))
  }
})
for(const essential of [true,false]){
  test('Same syllabus across modes and regions: '+(essential?'essentials':'detail'),()=>{
    const groups=essential?motor.examGroups:motor.joints
    for(const kind of Object.keys(motor.drills)){
      const pool=motor.curriculum(kind,false)
      for(const joint of [null,...Object.keys(groups)]){
        const board=motor.curriculum(kind,essential,joint)
        check(board,pool)
        for(const pair of pairs(board))assert.ok(pairs(pool).includes(pair),pair)
      }
    }
    const board=motor.curriculum('integrated',essential)
    assert.equal(board.columns[0].ids.length,essential?10:Object.keys(motor.actions).length)
    assert.equal(board.columns[1].ids.length,essential?12:51)
    assert.equal(board.expected.get('elbow').length,essential?1:4)
  })
}
test('Sensory and reflex key levels are distinct from peripheral nerve supply',()=>{
  for(const board of [sensory.clinical(true),sensory.clinical(false),reflexes.rootBoard(),reflexes.detailedBoard()])check(board)
  assert.deepEqual(sensory.clinical(true).expected.get('middleBack'),['c7'])
  assert.deepEqual(sensory.clinical(false).expected.get('firstWeb'),['radial'])
  assert.deepEqual(reflexes.rootBoard().expected.get('tricepsReflex'),['c7'])
})

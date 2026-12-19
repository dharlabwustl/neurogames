import test from 'node:test'
import assert from 'node:assert/strict'
import guided from '../docs/guided.js'
import motor from '../docs/motor-model.js'
import sensory from '../docs/sensory-model.js'
import reflex from '../docs/reflex-model.js'

const links=board=>[...board.expected].flatMap(([a,targets])=>targets.map(b=>a+':'+b))
const identity=ids=>[...ids]
for(const mode of ['learn','practice']){
  test(mode+' covers all direct matches without inventing paths or grading distractors',()=>{
    for(const board of [sensory.board(),reflex.board(),...Object.keys(motor.levels).map(l=>motor.board(l))]){
      const stages=guided.build(board,board,[board.columns[0].ids],mode,identity)
      assert.deepEqual(new Set(stages.flatMap(links)),new Set(links(board)))
      for(const stage of stages){
        assert.ok(stage.starts.length<=(mode==='learn'?1:5))
        assert.equal(stage.columns.length,2)
        const [left,right]=stage.columns
        assert.equal(new Set(right.ids).size,right.ids.length)
        assert.ok(left.ids.length<=5)
        for(const id of left.ids){
          const targets=stage.expected.get(id)
          assert.ok(targets.length && targets.every(t=>right.ids.includes(t)))
          assert.equal(guided.remaining(stage,[[id,targets[0]]],id),targets.length-1)
        }
      }
    }
  })
}

for(const exam of [true,false]){
  const groups=exam?motor.examGroups:motor.joints
  for(const joint of [null,...Object.keys(groups)]){
    test(`Guided coverage matches challenge: exam=${exam}, joint=${joint}`,()=>{
      for(const kind of [...Object.keys(motor.levels),'actionRoot','muscleRoot']){
        const build=motor.levels[kind]?motor.board:motor.rootBoard
        const board=build(kind,joint,exam)
        const ids=board.columns[0].ids
        assert.ok(ids.length)
        if(kind.endsWith('Root')){
          for(const id of ids)assert.deepEqual(board.expected.get(id),motor.relations[kind][id])
          if(kind==='muscleRoot'&&!exam&&!joint)assert.equal(ids.length,51)
        }
        for(const mode of ['learn','practice']){
          const stages=guided.build(board,build(kind),[ids],mode,identity)
          assert.deepEqual(new Set(stages.flatMap(links)),new Set(links(board)))
        }
      }
    })
  }
}

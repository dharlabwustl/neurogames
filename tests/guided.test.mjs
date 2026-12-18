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

test('exam focus excludes assistants from both answers and distractors',()=>{
  const board=motor.board('Advanced',null,true)
  const full=motor.board('Advanced')
  const stages=guided.build(board,full,[board.columns[0].ids],'learn',identity,true)
  const elbow=stages.filter(stage=>stage.starts[0]==='elbow')
  assert.deepEqual(elbow[0].expected.get('elbow'),['muscle-biceps-brachii'])
  assert.ok(!elbow[0].columns[1].ids.includes('muscle-brachioradialis'))
  assert.deepEqual(elbow[1].columns[0].ids,['muscle-biceps-brachii'])
  assert.ok(board.expected.get('elbow').includes('muscle-brachioradialis'))
  for(const stage of stages)assert.ok(links(stage).length)
})

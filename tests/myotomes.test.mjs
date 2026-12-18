import test from 'node:test'
import assert from 'node:assert/strict'
import quiz from '../docs/myotomes.js'
import motor from '../docs/motor-model.js'

test('muscle-specific values and reverse matches across nerves',()=>{
  const {muscleRoot,muscleNerve}=motor.relations
  assert.equal(Object.keys(muscleRoot).length,51)
  assert.deepEqual(muscleRoot['muscle-triceps-brachii'],['c6','c7','c8'])
  for(const [id,r] of Object.entries(quiz.predominant))assert.ok(muscleRoot[id].includes(r))
  for(const [r,ids] of quiz.board('Advanced').expected){
    assert.ok(new Set(ids.flatMap(id=>muscleNerve[id])).size>=2)
    assert.deepEqual(ids,Object.keys(quiz.predominant).filter(id=>muscleRoot[id].includes(r)))
  }
})

test('every prompt has reachable answers in the next column',()=>{
  for(const level of Object.keys(quiz.levels)){
    const {columns,expected}=quiz.board(level)
    columns.slice(0,-1).forEach(({ids},i)=>{
      for(const id of ids){
        assert.ok(expected.get(id)?.length,id)
        for(const target of expected.get(id))assert.ok(columns[i+1].ids.includes(target),target)
      }
    })
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import motor from '../docs/motor-model.js'
import questions from '../docs/muscle-quiz.js'

test('each muscle appears once with four different images and one correct answer',()=>{
  const images=new Map(motor.muscles.map(m=>[m.id,m.image]))
  const round=questions(motor.muscles)
  assert.equal(round.length,51)
  assert.deepEqual(new Set(round.map(q=>q.id)),new Set(images.keys()))
  for(const {id,options} of round){
    assert.equal(options.length,4)
    assert.ok(options.every(option=>images.has(option)))
    assert.equal(new Set(options.map(option=>images.get(option))).size,4)
    assert.equal(options.filter(option=>option===id).length,1)
  }
})

test('even a one-muscle review has three distractors',()=>{
  const [q]=questions(motor.muscles,[motor.muscles[0]])
  assert.equal(q.id,motor.muscles[0].id)
  assert.equal(new Set(q.options).size,4)
})

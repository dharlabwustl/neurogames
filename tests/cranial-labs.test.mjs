import test from 'node:test'
import assert from 'node:assert/strict'
import exam from '../docs/cranial-exam.js'
import labs from '../docs/cranial-labs.js'
import grading from '../docs/cranial-lab.js'

test('every non-acuity examination has its own trace and comparison',()=>{
  const ids=exam.examRows.filter(r=>r.id!=='acuity').map(r=>r.id)
  assert.deepEqual(Object.keys(labs).sort(),ids.sort())
  assert.equal(new Set(Object.values(labs).map(l=>l.task)).size,32)
})

for(const [id,lab] of Object.entries(labs)) {
  test(id+': complete teaching steps, independent recall and two clinical maps',()=>{
    const names=lab.steps.map(step=>step[1])
    assert.ok(names.length>=5)
    assert.equal(lab.extras.length,2)
    assert.equal(new Set([...names,...lab.extras]).size,names.length+2)
    for(const step of lab.steps) {
      assert.equal(step.length,3)
      assert.ok(step.every(part=>part.trim()))
    }
    assert.ok(grading.checkTrace(lab,names).correct)
    for(const attempt of [[],names.slice(1),names.slice(0,-1),[...names].reverse(),[...names,lab.extras[0]],[lab.extras[1]]]) {
      const copy=[...attempt]
      assert.equal(grading.checkTrace(lab,attempt).correct,false)
      assert.deepEqual(attempt,copy)
    }
    const [a,b]=lab.cases
    for(const example of [a,b]) {
      assert.equal(example.length,5)
      assert.ok(example.every(part=>part.trim()))
      assert.deepEqual(grading.gradeStations(example,[]),Array(3).fill('Unanswered'))
      assert.deepEqual(grading.gradeStations(example,example.slice(1,4)),Array(3).fill('Correct'))
    }
    assert.deepEqual(grading.gradeStations(a,b.slice(1,4)),Array(3).fill('Reconsider'))
  })
}

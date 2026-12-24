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

import teaching from '../docs/cranial-teaching.js'
import contrasts from '../docs/cranial-contrasts.js'
import maps from '../docs/cranial-maps.js'

test('each step has a question, each lesson a memory cue and two prediction routes',()=>{
  for(const [id,lesson] of Object.entries(labs)){
    const prompts=teaching[id].split('|')
    assert.ok(prompts.pop().length>10)
    assert.equal(prompts.length,lesson.steps.length,id)
    assert.ok(prompts.every(q=>q.endsWith('?')),id)
    if(maps.reflexes[id])continue
    const {conditions,rows}=contrasts[id]
    assert.equal(conditions.length,2)
    assert.ok(rows.length>=5)
    for(const [label,a,b,why] of rows){
      assert.ok(label&&a&&b&&why,id)
      assert.notEqual(a,b)
    }
  }
})
test('a failed afferent follows the stimulus, a failed efferent follows the observed side',()=>{
  for(const id of ['light','blink','gag']){
    for(const side of [0,1]){
      const intact=maps.reflexModel(id,side,0)
      assert.deepEqual(intact.results,[intact.action,intact.action])
      assert.deepEqual(maps.reflexModel(id,side,side+1).results,['No response','No response'])
      assert.deepEqual(maps.reflexModel(id,1-side,side+1).results,intact.results)
      for(const stimulus of [0,1]){
        const model=maps.reflexModel(id,stimulus,side+3)
        assert.equal(model.results[side],'No response')
        assert.equal(model.results[1-side],intact.action)
        assert.equal(model.rows.length,7)
      }
    }
  }
})
test('relative input asymmetry reduces constriction rather than abolishing it',()=>{
  assert.deepEqual(maps.reflexModel('swing',1,2).results,['Less constriction','Less constriction'])
  assert.deepEqual(maps.reflexModel('swing',0,2).results,['Constricts','Constricts'])
})

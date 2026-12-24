import test from 'node:test'
import assert from 'node:assert/strict'
import exam from '../docs/cranial-exam.js'
import {readFileSync} from 'node:fs'

const {examRows,examSources,matchesExam} = exam
test('33 distinct manoeuvres have pathways and numbered sources',()=>{
  assert.equal(examRows.length,33)
  assert.equal(new Set(examRows.map(row=>row.id)).size,33)
  for(const row of examRows) {
    assert.ok(row.prompt && row.name && row.pathway && row.refs.length)
    for(const n of row.refs) assert.ok(examSources[n-1][1].startsWith('https://'))
  }
  assert.match(readFileSync('docs/index.html','utf8'),/href="cranial-exam.html"/)
})
test('search matches prompts, never concealed pathways',()=>{
  const find = query=>examRows.filter(row=>matchesExam(row,query)).map(row=>row.id)
  assert.deepEqual(find('  SHRUG '),['shrug'])
  assert.deepEqual(find('trapezius'),[])
  assert.deepEqual(find(''),examRows.map(row=>row.id))
})

import pathways from '../docs/cranial-pathway.js'
test('every linked examination has advanced content and acuity has two ordered paths',()=>{
  for(const row of examRows.filter(r=>r.id!=='acuity')) {
    const [question,answer] = pathways.deeper[row.id]
    assert.match(question,/\?$/)
    assert.ok(answer && answer!==row.pathway)
  }
  for(const [level,count] of [['essentials',7],['advanced',15]]) {
    const flow = pathways.acuityFlow(level)
    assert.equal(flow.length,count)
    assert.equal(new Set(flow.map(n=>n.id)).size,count)
    flow.forEach((n,i)=>assert.deepEqual(n.targets,i+1<count?[flow[i+1].id]:[]))
  }
  assert.equal(pathways.acuityClues.length,8)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import model from '../docs/ls-model.js'

for (const [mode,n,e] of [['lumbar',20,29],['sacral',27,41],['combined',46,70]]) {
  test(mode+' detailed build', () => {
    const graph = model.build(mode,true)
    assert.equal(graph.ids.length,n)
    assert.equal(new Set(graph.edges).size,e)
    assert.equal(new Set(graph.bank.map(id=>model.labels[id])).size,n+6)
    assert.ok(graph.bank.every(id=>model.labels[id]))
    assert.deepEqual(model.grade(graph,graph.ids,graph.edges),{extra:[],wrong:[],missing:[]})
    if (mode !== 'lumbar') {
      assert.ok(graph.edges.includes('antS3:tibial'))
      assert.ok(!graph.edges.includes('postS3:fibular'))
      assert.ok(graph.edges.includes('fibular:sciatic'))
    }
    if (mode !== 'sacral') {
      assert.ok(graph.edges.includes('postL4:femoral'))
      assert.ok(graph.edges.includes('antL4:obturator'))
      assert.ok(graph.edges.includes('L2:major'))
    }
  })
}
test('detailed deck has separate identifiers',()=>{
  assert.equal(new Set([...model.cards,...model.detailedCards].map(c=>c[0])).size,44)
})

for (const [mode,n,e] of [['lumbar',12,16],['sacral',12,17],['combined',23,33]]) {
  test(mode+' directed connections and distractors', () => {
    const graph = model.build(mode)
    assert.equal(graph.ids.length,n)
    assert.equal(new Set(graph.edges).size,e)
    assert.equal(new Set(graph.bank).size,n+6)
    assert.deepEqual(model.grade(graph,[...graph.ids].reverse(),graph.edges),{extra:[],wrong:[],missing:[]})
    const [first,...rest] = graph.edges
    const reversed = first.split(':').reverse().join(':')
    assert.deepEqual(model.grade(graph,['median'],[...rest,reversed]),{extra:['median'],wrong:[reversed],missing:[first]})
    assert.equal(model.grade(graph,[],[]).missing.length,e)
  })
}
test('deck distinguishes root contributions from trunk connections',()=>{
  assert.equal(new Set(model.cards.map(row=>row[1])).size,23)
  assert.equal(model.cards.find(row=>row[0]==='inferior')[2],'L5, S1, S2')
  assert.ok(model.build('combined').edges.includes('trunk:inferior'))
})

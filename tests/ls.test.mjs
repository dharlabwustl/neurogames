import test from 'node:test'
import assert from 'node:assert/strict'
import model from '../docs/ls-model.js'

for (const [mode,n,e] of [['lumbar',10,12],['sacral',12,17],['combined',21,29]]) {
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
  assert.equal(new Set(model.cards.map(row=>row[1])).size,21)
  assert.equal(model.cards.find(row=>row[0]==='inferior')[2],'L5, S1, S2')
  assert.ok(model.build('combined').edges.includes('trunk:inferior'))
})

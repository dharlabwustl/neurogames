import test from 'node:test'
import assert from 'node:assert/strict'
import charts from '../docs/olfactory.js'
import {readFileSync} from 'node:fs'

for(const [name,flow] of Object.entries(charts)) {
  test(name+' has unique prompts and forward links to visible boxes',()=>{
    const nodes = new Map(flow.map(n=>[n.id,n]))
    assert.equal(nodes.size,flow.length)
    const cells = new Set()
    for(const node of flow) {
      assert.match(node.question,/\?$/)
      assert.ok(node.title && node.answer)
      for(const side of node.column==='both'?['left','right']:[node.column]) {
        const cell = node.row+side
        assert.ok(!cells.has(cell))
        cells.add(cell)
      }
      for(const target of node.targets) assert.equal(nodes.get(target).row,node.row+1)
    }
  })
}

test('sensory and centrifugal inputs converge; clinical reasoning stays separate',()=>{
  const path = charts.olfactoryPath
  assert.deepEqual(path.filter(n=>n.targets.includes('bulb')).map(n=>n.id),['fila','feedback'])
  assert.deepEqual(path.find(n=>n.id==='tract').targets,['medial','lateral'])
  assert.deepEqual(path.find(n=>n.id==='lateral').targets,['cortex'])
  assert.equal(charts.olfactoryClinical.length,12)
  assert.match(readFileSync('docs/index.html','utf8'),/href="olfactory.html"/)
})

test('essentials puts the bulb before the tract and distinguishes the two branches',()=>{
  const flow = charts.olfactoryEssentials
  assert.equal(flow.length,7)
  assert.deepEqual(flow.map(n=>n.targets),[
    ['nerve'],['bulb'],['tract'],['medial','lateral'],[],['centres'],[]
  ])
  assert.match(flow[5].answer,/without an obligatory thalamic relay/)
  assert.match(flow[6].answer,/mediodorsal thalamus/)
})

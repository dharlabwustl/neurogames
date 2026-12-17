import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import model from '../docs/plexus-model.js'
import trace from '../docs/trace-model.js'

const graph = JSON.parse(readFileSync('data/brachial-plexus.json','utf8'))
const {nodes,links,byId,destinations,roots,compare} = model
test('phase one anatomy matches the expanded board',()=>{
  assert.deepEqual(nodes.map(n=>[n.id,n.name]),graph.nodes.map(n=>[n.id,n.label]))
  assert.deepEqual(links,graph.edges.map(e=>e.source+':'+e.target))
  for (const n of model.parts) {
    assert.ok(n.levels.length)
    for (const root of n.levels) {
      assert.ok(roots.includes(root))
      assert.ok(n.from.some(id=>byId[id].levels.includes(root)))
    }
  }
})
test('forward and reverse targets respect branch-specific levels',()=>{
  for (const [id,levels] of Object.entries(trace.supplies)) {
    assert.deepEqual(byId[id].levels,levels)
  }
  assert.ok(destinations('c8').includes('posterior_cord'))
  assert.ok(!destinations('c8').includes('axillary'))
  assert.ok(!destinations('c5').includes('thoracodorsal'))
  assert.ok(destinations('c7').includes('long_thoracic'))
})
test('checking is order independent but directional',()=>{
  assert.ok(compare(links,[...links].reverse()).ok)
  assert.deepEqual(compare(['c5:upper'],['upper:c5']),{
    correct:0,ok:false,missing:['c5:upper'],extra:['upper:c5']
  })
})

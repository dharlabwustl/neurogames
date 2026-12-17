import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import model from '../docs/plexus-model.js'
import trace from '../docs/trace-model.js'
import brachialArrows from '../docs/brachial-arrows.js'

test('brachial curves fan out on both ends and do not disclose hidden routes',()=>{
  const points=Object.fromEntries(model.nodes.map(n=>[n.id,[n.x,n.y]]))
  const edges=model.links.map(pair=>pair.split(':'))
  const paths=brachialArrows(edges,points)
  assert.equal(Object.keys(paths).length,36)
  const inputs=['upper_post','middle_post','lower_post'].map(id=>paths[id+':posterior_cord'].split(' ').at(-1))
  assert.equal(new Set(inputs).size,3)
  const starts=['axillary','radial','thoracodorsal'].map(id=>paths['posterior_cord:'+id].split(' C')[0])
  assert.equal(new Set(starts).size,3)
  assert.match(paths['upper:suprascapular'],/ Q.* V.* Q/)
  assert.match(paths['medial_cord:median'],/ Q.* V.* Q/)
  const single=brachialArrows([['upper_post','posterior_cord']],points)
  assert.deepEqual(Object.keys(single),['upper_post:posterior_cord'])
  assert.match(single['upper_post:posterior_cord'],/ 365$/)
})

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
test('Follow the Root separates omitted branches from incorrectly selected ones',()=>{
  const expected = destinations('c7')
  const marked = expected.filter(id=>id!=='lateral_pectoral').concat('axillary')
  const result = compare(expected,marked)
  assert.deepEqual(result.missing,['lateral_pectoral'])
  assert.deepEqual(result.extra,['axillary'])
  assert.equal(result.correct,expected.length-1)
})
test('left-hand collateral repairs have alternative root origins',()=>{
  for (const id of ['dorsal_scapular','long_thoracic']) {
    const branch=byId[id]
    assert.ok(roots.some(r=>!branch.from.includes(r)))
  }
})

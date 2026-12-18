import test from 'node:test'
import assert from 'node:assert/strict'
import brachial from '../docs/plexus-model.js'
import lower from '../docs/ls-model.js'
import lowerModel from '../docs/ls-rounds.js'
import lessons from '../docs/plexus-lessons.js'

for(const region of ['brachial','lumbar','sacral','combined']){
  const model=region==='brachial'?brachial:lowerModel(region,lower)
  test(region+' practice partitions the direct connections without duplicates',()=>{
    const sets=lessons(model,false)
    assert.deepEqual(sets.flatMap(s=>s.edges).sort(),[...model.links].sort())
    for(const set of sets){
      assert.ok(set.sources.length<=4)
      for(const pair of set.edges)assert.ok(!set.sources.includes(pair.split(':')[1]))
    }
  })
  test(region+' guided routes carry their root through every step',()=>{
    const routes=lessons(model,true)
    assert.equal(new Set(routes.map(r=>r.title)).size,routes.length)
    for(const {path,edges} of routes){
      assert.ok(model.roots.includes(path[0]))
      assert.ok(path.every(id=>model.byId[id].levels.includes(path[0])))
      assert.ok(edges.length && edges.every(e=>model.links.includes(e)))
    }
    if(model.routes)assert.deepEqual(routes.map(r=>r.path),model.targets.flatMap(model.routes))
    else assert.ok(!routes.some(r=>r.path[0]==='c5'&&r.path.at(-1)==='median'))
  })
}

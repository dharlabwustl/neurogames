import test from 'node:test'
import assert from 'node:assert/strict'
import plexus from '../docs/ls-model.js'
import lowerModel from '../docs/ls-rounds.js'

test('free-build arrows orient toward leftward and same-column destinations',()=>{
  const points={a:{x:240,y:43},b:{x:80,y:129},c:{x:240,y:215}}
  const curves=lowerModel.lowerCurves(['a:b','a:c','b:a'],points,73)
  assert.equal(curves['a:b'].angle,180)
  assert.equal(curves['a:b'].u,153)
  assert.equal(curves['b:a'].angle,0)
  assert.match(curves['a:c'].d,/ Q.* V.* Q/)
  assert.equal(curves['a:c'].angle,180)
  assert.equal(curves['a:c'].v,215)
})

for (const [region,count,routeCount] of [['lumbar',20,23],['sacral',27,41],['combined',46,64]]) {
  test(region+' board covers each structure and every modeled route',()=>{
    const m = lowerModel(region,plexus)
    assert.equal(m.nodes.length,count)
    assert.equal(m.parts.length,{lumbar:15,sacral:21,combined:36}[region])
    assert.equal(m.links.length,{lumbar:29,sacral:41,combined:70}[region])
    assert.equal(new Set(m.nodes.map(n=>n.x+':'+n.y)).size,count)
    assert.deepEqual(m.roots,region==='lumbar' ? ['T12','L1','L2','L3','L4'] :
      region==='sacral' ? ['L4','L5','S1','S2','S3','S4'] :
      ['T12','L1','L2','L3','L4','L5','S1','S2','S3','S4'])
    const paths = m.targets.flatMap(m.routes)
    assert.equal(new Set(paths.map(p=>p.join(':'))).size,routeCount)
    for (const n of m.nodes) {
      assert.ok(n.x>0 && n.y>0 && n.y<m.height)
      assert.deepEqual(m.roots.filter(r=>paths.some(p=>p[0]===r && p.includes(n.id))),n.levels)
    }
    for (const root of m.roots) {
      const reached = paths.filter(p=>p[0]===root).flatMap(p=>p.slice(1))
      assert.deepEqual(new Set(m.destinations(root)),new Set(reached))
    }
    const traced = paths.flatMap(p=>p.slice(1).map((id,i)=>p[i]+':'+id))
    assert.deepEqual(new Set(traced),new Set(m.links))
  })
  test(region+' curves separate incoming arrows and use only displayed links',()=>{
    const m=lowerModel(region,plexus)
    const curves=lowerModel.lowerCurves(m.links,m.byId,80)
    const ends=new Set()
    for (const edge of m.links) {
      const {d,u,v}=curves[edge]
      const target=m.byId[edge.split(':')[1]]
      assert.match(d,/ C/)
      assert.equal(u,target.x-80)
      assert.ok(Math.abs(v-target.y)<=26)
      ends.add(u+':'+v)
    }
    assert.equal(ends.size,m.links.length)
    const edge=m.links[0]
    const partial=lowerModel.lowerCurves([edge],m.byId,80)
    assert.deepEqual(Object.keys(partial),[edge])
    assert.equal(partial[edge].v,m.byId[edge.split(':')[1]].y)
  })
}
test('trunk contributions and parallel sacral paths remain distinct',()=>{
  const m = lowerModel('combined',plexus)
  for (const id of ['inferior','internus']) {
    assert.ok(!m.destinations('L4').includes(id))
    assert.ok(m.destinations('L5').includes(id))
  }
  assert.deepEqual(m.routes('posterior').filter(p=>p[0]==='S2').map(p=>p[1]).sort(),['antS2','postS2'])
  assert.deepEqual(m.routes('sciatic').filter(p=>p[0]==='L4').map(p=>p.at(-2)).sort(),['fibular','tibial'])
  assert.deepEqual(m.routes('femoral').at(-1),['L4','postL4','femoral'])
})

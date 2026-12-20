import test from 'node:test'
import assert from 'node:assert/strict'
import sensory from '../docs/sensory-model.js'
import illustrations from '../docs/sensory-images.js'
import {existsSync} from 'node:fs'
import plexus from '../docs/plexus-model.js'

test('regional boards partition the challenge with distinct skin highlights',()=>{
  const {sites,board,regions}=sensory
  assert.equal(sites.length,40)
  assert.equal(new Set(sites.map(s=>illustrations.patches[s.id])).size,40)
  const ids=Object.keys(regions).filter(r=>r!=='all').flatMap(r=>board(r).columns[0].ids)
  assert.deepEqual(ids.sort(),board().columns[0].ids.sort())
  for(const site of sites){
    assert.ok(site.view && site.name)
    assert.ok(existsSync('docs/'+site.image))
    assert.match(illustrations.patches[site.id],/^M.+Z$/)
    const {html}=illustrations.preview(site)
    assert.ok(html.includes(site.image) && html.includes(illustrations.patches[site.id]))
    assert.ok(!html.includes(sensory.labels[site.branch]))
  }
})

test('all branches connect once to a valid proximal choice',()=>{
  for(const region of Object.keys(sensory.goalRegions)){
    const {columns,expected}=sensory.board(region)
    for(const id of columns[2].ids)assert.ok(plexus.byId[id],id)
    for(const i of [0,1])for(const id of columns[i].ids){
      assert.ok(sensory.labels[id])
      assert.equal(expected.get(id).length,1)
      assert.ok(columns[i+1].ids.includes(expected.get(id)[0]))
    }
  }
})

test('forearm origins and digital surface boundaries',()=>{
  const {expected}=sensory.board()
  function path(id){
    const [branch]=expected.get(id)
    return [branch,...expected.get(branch)]
  }
  assert.deepEqual(path('outerForearm'),['lateralForearm','musculocutaneous'])
  assert.deepEqual(path('innerForearm'),['medial_forearm','medial_cord'])
  assert.deepEqual(path('ringOuter'),['medianDigital','median'])
  assert.deepEqual(path('ringInner'),['ulnarDigital','ulnar'])
  assert.deepEqual(path('indexBack'),['radialSkin','radial'])
  assert.deepEqual(path('indexNail'),['medianDigital','median'])
})

import guided from '../docs/guided.js'
const links=board=>[...board.expected].flatMap(([id,targets])=>targets.map(target=>id+':'+target))
test('Sensory modes cover identical links without repeating shared branches',()=>{
  for(const essential of [true,false])for(const kind of Object.keys(sensory.drills)){
    const pool=sensory.curriculum(kind,essential)
    assert.equal(pool.columns[0].ids.length,kind==='skinRoot'?(essential?7:17):(essential?18:53))
    for(const region of essential||kind==='skinRoot'?['all']:Object.keys(sensory.regions)){
      const board=sensory.curriculum(kind,essential,region)
      for(const mode of ['learn','practice']){
        const stages=guided.build(board,pool,[board.columns[0].ids],mode,x=>x,{uniqueSources:true})
        assert.deepEqual(stages.flatMap(links).sort(),links(board).sort())
      }
    }
  }
})
test('Direct sensory levels use landmarks independently of peripheral nerve and cord levels',()=>{
  const roots=sensory.curriculum('skinRoot',true)
  assert.deepEqual([...roots.expected.values()].flat(),['c4','c5','c6','c7','c8','t1','t2'])
  for(const id of roots.expected.keys()){
    const site=sensory.illustrated.find(s=>s.id===id)
    assert.ok(site && illustrations.patches[id] && existsSync('docs/'+site.image))
  }
  const direct=sensory.curriculum('skinNerve',false)
  assert.deepEqual(direct.expected.get('innerArm'),['medial_arm'])
  assert.deepEqual(direct.expected.get('middleBack'),['radial'])
  assert.deepEqual(roots.expected.get('middleBack'),['c7'])
  const sequential=sensory.curriculum('sensoryPath',false)
  assert.deepEqual(sequential.expected.get('radial'),plexus.byId.radial.levels)
  assert.deepEqual(sequential.expected.get('medial_arm'),['medial_cord'])
})

test('Expanded regions partition the goal and keep boundary nerves separate from dermatomes',()=>{
  const board=sensory.curriculum('sensoryPath',false)
  const sites=Object.keys(sensory.goalRegions).filter(k=>k!=='all')
    .flatMap(k=>sensory.curriculum('sensoryPath',false,k).columns[0].ids)
  assert.deepEqual(sites.sort(),[...board.columns[0].ids].sort())
  for(const site of sensory.illustrated){
    assert.ok(existsSync('docs/'+site.image))
    assert.match(illustrations.patches[site.id],/^M.+Z$/)
  }
  assert.deepEqual(board.expected.get('supraclavicular'),['c3','c4'])
  assert.deepEqual(board.expected.get('secondIntercostal'),['t2'])
  const nerves=sensory.curriculum('skinNerve',false).expected
  assert.deepEqual(nerves.get('axilla'),['intercostobrachial'])
  assert.deepEqual(nerves.get('RingRadial'),['median'])
  assert.deepEqual(nerves.get('RingUlnar'),['ulnar'])
  const levels=sensory.curriculum('skinRoot',false).expected
  assert.deepEqual(levels.get('neckFossa'),['c3'])
  assert.deepEqual(levels.get('acJoint'),['c4'])
  assert.deepEqual(levels.get('axilla'),['t2'])
})

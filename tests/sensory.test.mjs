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
  for(const region of Object.keys(sensory.regions)){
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

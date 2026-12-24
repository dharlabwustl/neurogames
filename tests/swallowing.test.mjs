import test from 'node:test'
import assert from 'node:assert/strict'
import model from '../docs/swallow-model.js'

const {routes,names,decks,grade} = model

test('swallow routes use named steps and grade order, omissions and extra steps',()=>{
  for(const {path} of routes) {
    assert.ok(path.every(id=>Object.hasOwn(names,id)))
    assert.ok(grade(path,[...path]).correct)
    assert.deepEqual(grade(path,path.slice(0,-1)),{correct:false,index:path.length-1})
    assert.deepEqual(grade(path,[...path,path[0]]),{correct:false,index:path.length})
    assert.deepEqual(grade(path,[path[1],path[0],...path.slice(2)]),{correct:false,index:0})
  }
  assert.deepEqual(routes.find(r=>r.id==='loop').path,['cortex','basal','thalamus','cortex'])
  assert.deepEqual(routes.find(r=>r.id==='meal').path,['prepare','transit','pharynx','esophagus'])
})

test('unique progress keys, contrasting choices and authored clinical feedback',()=>{
  const ids = routes.map(r=>r.id)
  for(const {cards} of Object.values(decks)) {
    assert.ok(new Set(cards.map(c=>c.answer)).size>=4)
    for(const card of cards) {
      assert.ok(card.question && card.answer && card.why)
      ids.push(card.id)
    }
  }
  assert.equal(new Set(ids).size,ids.length)
  assert.equal(decks.cases.cards.find(c=>c.id==='mg').answer,'Neuromuscular junction')
})

test('navigation skips freely but only finishes after all items are answered',()=>{
  const items = [{done:false},{done:true},{done:false}]
  assert.equal(model.nextIndex(items,0),1)
  assert.equal(model.nextIndex(items,2),0)
  assert.equal(items[0].done,false)
  items[0].done = true
  assert.equal(model.nextIndex(items,2),2)
  items[2].done = true
  assert.equal(model.nextIndex(items,2),3)
  items.push({done:false})
  assert.equal(model.nextIndex(items,2),3)
})

import atlas from '../docs/swallow-atlas.js'
import {readFileSync} from 'node:fs'

test('illustration quadrants follow the meal and diagrams use distinct visible ports',()=>{
  assert.deepEqual(atlas.phasePlates.map(p=>p[0]),routes.find(r=>r.id==='meal').path)
  const png = readFileSync('docs/swallow-phases.png')
  assert.equal(png.readUInt32BE(16),png.readUInt32BE(20))
  assert.match(readFileSync('docs/offline.js','utf8'),/swallow-phases\.png/)
  assert.match(readFileSync('docs/offline.js','utf8'),/swallow-nuclei\.png/)
  for(const {nodes,start,edges} of atlas.swallowMaps) {
    assert.ok(nodes[start])
    const ports = new Set()
    for(const [from,to,path] of edges) {
      assert.ok(nodes[from] && nodes[to])
      const coords = path.match(/-?\d+/g)
      ports.add(coords.slice(0,2).join())
      ports.add(coords.slice(-2).join())
    }
    assert.equal(ports.size,edges.length*2)
  }
})

test('nuclei atlas exposes named locations with connected teaching boxes',()=>{
  assert.equal(atlas.nucleiLocations.length,8)
  const ids = atlas.nucleiLocations.map(([id])=>id)
  assert.equal(new Set(ids).size,ids.length)
  for(const [,name,region,x,y,boxX,boxY,description] of atlas.nucleiLocations) {
    assert.ok(name && region && description)
    assert.ok(Number.isFinite(x) && Number.isFinite(y))
    assert.ok(Number.isFinite(boxX) && Number.isFinite(boxY))
  }
})

import views from '../docs/swallow-flow.js'

test('swallow flow joins sensory and descending inputs and separates parallel jobs',()=>{
  const flow = views.anatomy.nodes
  const nodes = new Map(flow.map(node=>[node.id,node]))
  assert.equal(nodes.size,flow.length)
  for(const node of flow) {
    assert.ok(node.question.endsWith('?') && node.title && node.answer)
    for(const target of node.targets) assert.ok(nodes.get(target).row>node.row)
  }
  assert.deepEqual(flow.filter(n=>n.targets.includes('dorsal')).map(n=>n.id),['drive','sense'])
  assert.deepEqual(nodes.get('ventral').targets,['airway','push'])
})

test('swallow tabs expose three independent flowcharts with valid targets',()=>{
  assert.deepEqual(Object.values(views).map(v=>v.label),['Essentials','Anatomy & physiology','Clinical localisation'])
  assert.deepEqual(Object.values(views).map(v=>v.nodes.length),[7,11,11])
  for(const {nodes} of Object.values(views)) {
    const byId = new Map(nodes.map(n=>[n.id,n]))
    assert.equal(byId.size,nodes.length)
    for(const node of nodes) {
      assert.ok(node.question.endsWith('?') && node.answer && node.title)
      for(const id of node.targets) assert.ok(byId.get(id).row>node.row)
    }
  }
})

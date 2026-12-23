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

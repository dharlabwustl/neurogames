import test from 'node:test'
import assert from 'node:assert/strict'
import reflexes from '../docs/reflex-model.js'
import plexus from '../docs/plexus-model.js'

test('reflex boards grade tap sites and shared nerve relationships independently',()=>{
  const all=reflexes.board()
  assert.equal([...all.expected.values()].flat().length,6)
  for(const id of all.columns[2].ids)assert.ok(plexus.byId[id])
  for(const [site,reflex,nerve] of [
    ['front','bicepsReflex','musculocutaneous'],
    ['backElbow','tricepsReflex','radial'],
    ['distal','brachioradialisReflex','radial']
  ]){
    const one=reflexes.board(site)
    for(const board of [one,all]){
      assert.deepEqual(board.expected.get(site),[reflex])
      assert.deepEqual(board.expected.get(reflex),[nerve])
    }
    assert.equal([...one.expected.values()].flat().length,2)
    assert.equal(one.columns[1].ids.length,3)
  }
})

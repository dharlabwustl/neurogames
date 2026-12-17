import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import model from '../docs/trace-model.js'

const {edges} = JSON.parse(readFileSync('data/brachial-plexus.json','utf8'))
const expected = {
  musculocutaneous: 'c5 c6 c7',
  median: 'c6 c7 c8 t1',
  axillary: 'c5 c6',
  radial: 'c5 c6 c7 c8 t1',
  ulnar: 'c8 t1',
  dorsal_scapular:'c5', long_thoracic:'c5 c6 c7',
  suprascapular:'c5 c6', subclavius:'c5 c6',
  lateral_pectoral:'c5 c6 c7', medial_pectoral:'c8 t1',
  medial_arm:'c8 t1', medial_forearm:'c8 t1',
  upper_subscapular:'c5 c6', thoracodorsal:'c6 c7 c8', lower_subscapular:'c5 c6'
}
for (const [nerve, levels] of Object.entries(expected)) {
  test('Directed routes for ' + nerve, () => {
    assert.deepEqual(model.supplies[nerve], levels.split(' '))
    for (const root of ['c5','c6','c7','c8','t1']) {
      const path = model.route(nerve,root)
      if (!levels.includes(root)) {
        assert.equal(path,null)
        continue
      }
      const lengths = {dorsal_scapular:2,long_thoracic:2,suprascapular:3,subclavius:3}
      assert.equal(path.length,lengths[nerve] || 5)
      assert.equal(path[0],root)
      assert.equal(path.at(-1),nerve)
      path.slice(1).forEach((id,i) => {
        assert.ok(edges.some(e => e.source === path[i] && e.target === id))
      })
    }
  })
}

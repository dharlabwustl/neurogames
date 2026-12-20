import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import deck from '../docs/clinical-model.js'
import arc from '../docs/reflex-arc.js'

for(const detail of [false,true]){
  const cards=deck(arc,detail)
  test('clinical reflexes share tendon data, detail='+detail,()=>{
    assert.equal(new Set(cards.map(c=>c.id)).size,23)
    for(const lower of [false,true])for(const c of arc.deck(detail,lower)){
      const entry=cards.find(r=>r.id===c.id)
      assert.deepEqual(entry.path,arc.pathway(c,detail))
      assert.ok(existsSync('docs/'+entry.image))
    }
  })
  test('cutaneous pathways are polysynaptic, detail='+detail,()=>{
    const skin=cards.filter(c=>c.group==='skin')
    assert.equal(skin.length,6)
    for(const c of skin){
      assert.ok(c.path.some(s=>s.startsWith('Spinal interneuron')))
      assert.ok(!c.path.some(s=>/spindle|Ia afferent/i.test(s)))
      assert.equal(c.path.at(-1),c.movement)
      assert.equal(arc.grade(c.path,c.path,true),'')
      assert.ok(arc.grade(c.path,[...c.path].reverse(),true))
    }
    const cremaster=skin.find(c=>c.id==='cremaster')
    assert.notEqual(cremaster.input,cremaster.output)
    assert.deepEqual(cremaster.roots,['L1','L2'])
  })
}
test('plantar variants share one finding and are not extra graded root arcs',()=>{
  const cards=deck(arc,true)
  const signs=cards.filter(c=>c.group==='sign')
  assert.ok(signs.every(c=>!c.roots&&!c.path))
  assert.equal(Object.keys(signs.find(c=>c.id==='babinski').variants).length,5)
  assert.equal(cards.filter(c=>c.id==='plantar').length,1)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import study from '../docs/ls-study-model.js'
import plates from '../docs/ls-plates.js'
import atlas from '../docs/ls-atlas.js'
import arc from '../docs/reflex-arc.js'
import model from '../docs/ls-model.js'
import lower from '../docs/ls-rounds.js'

test('lower menu exposes fourteen distinct activities, not regional duplicates',()=>{
  const section=readFileSync('docs/lumbosacral-plexus.html','utf8').split('<section')[1].split('</section>')[0]
  const urls=[...section.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(urls).size,14)
  for(const path of urls)assert.ok(existsSync('docs/'+path.split('?')[0]))
})
for(const detail of [false,true]){
  test('lower study banks, pathways and plates · detail='+detail,()=>{
    const anatomy=lower('combined',model)
    const trace=study.trace(detail,model,anatomy)
    for(const drill of ['trace','tests','integrated','actionRoot','muscleRoot']){
      const rounds=drill==='trace'?trace:study.motor(drill,detail)
      assert.ok(rounds.length)
      for(const r of rounds){
        assert.ok(r.steps.length)
        for(const s of r.steps){
          assert.ok(s.answers.length)
          assert.ok(s.answers.every(a=>a&&s.bank.includes(a)),r.name+' '+s.title)
        }
        if(drill==='muscleRoot')assert.match(plates.muscle(r.name),/<svg/)
        if(drill==='actionRoot')assert.match(plates.movement(r.name),/<svg/)
        if(drill==='tests')assert.ok(existsSync('docs/ls-images/'+r.image+'.png'))
      }
    }
    const gluteal=trace.find(r=>r.name===model.labels.inferior)
    assert.ok(!gluteal.steps[0].answers.includes(model.labels.L4))
    const flex=study.motor('integrated',detail).find(r=>r.name==='Hip flexion')
    assert.deepEqual(flex.steps[2].answers,['L2','L3','L4'])
    assert.deepEqual(study.motor('actionRoot',detail)[0].steps[0].answers,['L2','L3'])
  })
  test('lower sensory keys and reflex paths · detail='+detail,()=>{
    assert.equal(Object.keys(atlas.views).length,6)
    for(const view of Object.keys(atlas.views))for(const layer of ['nerves','roots']){
      const items=atlas.regions(view,layer,detail)
      assert.equal(new Set(items.map(i=>i.key)).size,items.length)
      assert.ok(items.every(i=>atlas.names[i.answer]))
      assert.ok(atlas.grade(items,Object.fromEntries(items.map(i=>[i.key,i.answer]))).every(s=>s==='correct'))
    }
    const deck=arc.deck(detail,true)
    assert.deepEqual(deck.map(c=>c.nerve),detail?['Femoral','Tibial','Obturator']:['Femoral','Tibial'])
    for(const c of deck){
      assert.ok(existsSync('docs/ls-images/'+c.id+'.png'))
      assert.equal(arc.pathway(c,detail).at(-1),c.movement)
    }
  })
}

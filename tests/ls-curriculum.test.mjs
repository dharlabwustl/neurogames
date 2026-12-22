import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import study from '../docs/ls-study-model.js'
import plates from '../docs/ls-plates.js'
import atlas from '../docs/ls-atlas.js'
import arc from '../docs/reflex-arc.js'
import model from '../docs/ls-model.js'
import lower from '../docs/ls-rounds.js'

test('lower menu exposes fourteen activities and illustrated flashcards',()=>{
  const section=readFileSync('docs/lumbosacral-plexus.html','utf8').split('<section')[1].split('</section>')[0]
  const urls=[...section.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(urls).size,15)
  assert.ok(urls.some(url=>url.startsWith('ls-cards.html?')))
  for(const path of urls)assert.ok(existsSync('docs/'+path.split('?')[0]))
})
test('movement cards match each goal and distinguish movement roots from nerve ranges',()=>{
  for(const detail of [false,true]){
    const cards=study.motor('cards',detail)
    const direct=study.motor('actionRoot',detail)
    const sequential=study.motor('integrated',detail)
    assert.equal(cards.length,detail?20:17)
    cards.forEach((card,i)=>{
      assert.equal(card.id,direct[i].name)
      assert.ok(plates.movementImage(card.id))
      assert.deepEqual(card.muscles,sequential[i].steps[0].answers)
      assert.deepEqual(card.nerves,[...new Set(card.muscles.map(m=>study.muscles[m][0]))])
      assert.deepEqual(card.roots,direct[i].steps[0].answers)
    })
    assert.deepEqual(cards.find(c=>c.id==='Hip flexion').roots,['L1','L2'])
  }
})
test('lower movement illustrations cover both drills and are cached offline',()=>{
  const worker=readFileSync('docs/offline.js','utf8')
  for(const detail of [false,true]){
    for(const drill of ['integrated','actionRoot']){
      const paths=study.motor(drill,detail).map(({name})=>{
        const {src,cue}=plates.movementImage(name)
        assert.ok(cue && existsSync('docs/'+src),name)
        assert.ok(worker.includes(src.split('/').pop()),src)
        return src
      })
      assert.equal(new Set(paths).size,detail?20:17)
    }
  }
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
    assert.deepEqual(flex.steps[0].answers.slice(0,4),['Psoas major','Iliacus','Rectus femoris','Sartorius'])
    assert.deepEqual(flex.steps[1].answers,['Direct lumbar anterior rami'])
    assert.deepEqual(flex.steps[2].answers,['L1','L2','L3'])
    assert.deepEqual(flex.steps[3].answers,['Femoral'])
    assert.deepEqual(flex.steps[4].answers,['L2','L3','L4'])
    const direct=study.motor('actionRoot',detail)
    for(const [name,levels] of Object.entries({'Hip flexion':'L1 L2','Hip abduction':'L5',
      'Knee extension':'L3 L4','Great toe extension':'L5','Ankle plantarflexion':'S1 S2'})){
      assert.deepEqual(direct.find(r=>r.name===name).steps[0].answers,levels.split(' '))
    }
    assert.deepEqual(trace.find(r=>r.name===model.labels.major).steps[0].answers,
      ['L1','L2','L3'].map(id=>model.labels[id]))
    assert.deepEqual(arc.deck(detail,true)[0].roots,detail?['L2','L3','L4']:['L3','L4'])
    const integrated=study.motor('integrated',detail)
    for(const round of integrated){
      const all=round.steps[0].answers
      const nerves=round.steps.filter(s=>s.title.startsWith('Supply · ')).flatMap(s=>s.answers)
      assert.deepEqual(new Set(nerves),new Set(all.map(m=>study.muscles[m][0])))
      assert.equal(all.length,new Set(all).size)
    }
    assert.equal(study.muscles['Biceps femoris · short head'][0],'Common fibular division of sciatic')
    assert.equal(study.muscles['Biceps femoris · long head'][0],'Tibial division of sciatic')
  })
  test('lower sensory keys and reflex paths · detail='+detail,()=>{
    assert.equal(Object.keys(atlas.views).length,7)
    for(const view of Object.keys(atlas.views))for(const layer of ['nerves','roots']){
      const items=atlas.regions(view,layer,detail)
      assert.equal(new Set(items.map(i=>i.key)).size,items.length)
      assert.ok(items.every(i=>atlas.names[i.answer]))
      assert.ok(atlas.grade(items,Object.fromEntries(items.map(i=>[i.key,i.answer]))).every(s=>s==='correct'))
    }
    const deck=arc.deck(detail,true)
    assert.deepEqual(deck.map(c=>c.id),['patellar','achilles','adductor','hamstring','lateralHamstring','posteriorTibial'])
    for(const c of deck){
      assert.ok(existsSync('docs/'+c.image))
      assert.equal(arc.pathway(c,detail).at(-1),c.movement)
    }
  })
}

test('T12 is a variable lumbar contributor, not a sacral root',()=>{
  for(const detail of [false,true]){
    for(const region of ['lumbar','combined']){
      const board=model.build(region,detail)
      assert.ok(board.edges.includes('T12:hypogastric'))
      assert.ok(board.edges.includes('L1:hypogastric'))
    }
    assert.ok(!model.build('sacral',detail).ids.includes('T12'))
    const trace=study.trace(detail,model,lower('combined',model))
    assert.deepEqual(trace.find(r=>r.name===model.labels.hypogastric).steps[0].answers,[model.labels.T12,model.labels.L1])
    for(const drill of ['integrated','actionRoot','muscleRoot']){
      const r=study.motor(drill,detail).find(r=>['Quadratus lumborum','Trunk lateral flexion'].includes(r.name))
      assert.deepEqual(r.steps.at(-1).answers,['T12','L1','L2','L3','L4'])
    }
    assert.ok(atlas.regions('abdomen','roots',detail).some(a=>a.answer==='T12'))
    assert.ok(atlas.regions('abdomen','nerves',detail).some(a=>a.answer==='subcostal'))
  }
})

test('posterior sensory map separates cluneal fields and preserves the thigh nerve',()=>{
  const answers=detail=>Object.fromEntries(atlas.regions('posterior','nerves',detail).map(a=>[a.id,a.answer]))
  assert.equal(answers(false).inferior,'post')
  assert.equal(answers(true).inferior,'inferior')
  for(const id of ['superior','middle','post'])assert.equal(answers(false)[id],id)
  assert.deepEqual(atlas.views.posterior.roots.map(a=>a.id).sort(),['L2','L3','L4','L5','S1','S2','S3','S4'])
})

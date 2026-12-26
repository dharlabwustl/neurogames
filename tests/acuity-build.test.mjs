import colour from '../docs/colour-build.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/acuity-build.js'
const {boards,gradeBuild}=build

for(const model of [...boards,...colour.boards]){
  test(model.title+' · labels, placement and directional grading',()=>{
    const ids=Object.values(model.layout)
    assert.equal(new Set(ids).size,ids.length)
    assert.equal(new Set(Object.values(model.labels)).size,Object.keys(model.labels).length)
    assert.equal(ids.length+Object.keys(model.distractors).length,Object.keys(model.labels).length)
    assert.deepEqual(new Set([...model.arrows].flatMap(k=>k.split(':'))),new Set(ids))
    const cells=ids.slice().reverse()
    const edges=[...model.arrows].map(k=>k.split(':').map(id=>cells.indexOf(id)))
    assert.ok(gradeBuild(model,cells,edges).complete)
    assert.equal(gradeBuild(model,cells,[]).complete,false)
    const reversed=edges.map(([a,b])=>[b,a])
    assert.match(gradeBuild(model,cells,reversed).hint,/reversed/)
    assert.equal(gradeBuild(model,cells,edges.slice(1)).missing.length,1)
    const wrong=cells.slice()
    wrong[0]=Object.keys(model.distractors)[0]
    assert.match(gradeBuild(model,wrong,edges).hint,/outside/)
    assert.ok(gradeBuild(model,cells,edges).complete)
  })
}
test('macular paths preserve hemifields, eye-specific LGN layers and near-response branches',()=>{
  const [,,eyes,streams,near]=boards
  for(const key of ['rnPath:leftTract','ltPath:leftTract','lnPath:rightTract','rtPath:rightTract'])assert.ok(eyes.arrows.has(key))
  for(const key of ['pc:beta','pi:beta','mc:alpha','mi:alpha'])assert.ok(streams.arrows.has(key))
  assert.ok(near.arrows.has('short:iris')&&near.arrows.has('short:muscle'))
  assert.ok(!near.arrows.has('cg:rectus'))
})

test('Essentials follows the central visual-acuity route with distractors',()=>{
  const [core]=boards
  assert.equal(core.title,'Essentials')
  assert.equal(Object.keys(core.distractors).length,5)
  const route='light optics cone bipolar ganglion nerve chiasm tract lgn radiations v1 association'.split(' ')
  assert.deepEqual([...core.arrows],route.slice(1).map((id,i)=>route[i]+':'+id))
  assert.ok(core.task.includes('Visual acuity primarily assesses central'))
})

test('colour builds separate red–green, S-ON and luminance routes from naming',()=>{
  const [core,retina,streams,fields,report]=colour.boards
  assert.equal(core.title,'Essentials')
  assert.ok(core.arrows.has('tract:p')&&core.arrows.has('ventral:figure'))
  assert.ok(retina.arrows.has('horizontal:bipolar'))
  for(const key of ['midgetG:p','p:beta','blueG:k','k:blob','parasol:m','m:alpha']){
    assert.ok(streams.arrows.has(key),key)
  }
  assert.ok(fields.arrows.has('rnPath:ltc')&&fields.arrows.has('lnPath:rtc'))
  for(const next of ['match','word','group'])assert.ok(report.arrows.has('hue:'+next))
  assert.ok(!report.arrows.has('name:shape'))
})

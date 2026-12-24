import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/light-build.js'
const {boards,gradeBuild}=build

for(const model of boards){
  test('Pupillary light reflex · '+model.title,()=>{
    const cells=Object.values(model.layout).reverse()
    const edges=[...model.arrows].map(key=>key.split(':').map(id=>cells.indexOf(id)))
    assert.ok(edges.flat().every(i=>i>=0))
    assert.equal(new Set(cells).size,Object.keys(model.labels).length-Object.keys(model.distractors).length)
    assert.ok(gradeBuild(model,cells,edges).complete)
    assert.equal(gradeBuild(model,cells,[]).complete,false)
    assert.match(gradeBuild(model,cells,edges.map(([a,b])=>[b,a])).hint,/reversed/)
  })
}

test('one eye supplies two motor pools, with distinct crossed and uncrossed routes',()=>{
  const [core,inputs,crossing,motor,cases]=boards
  for(const key of ['pre:lew','pre:rew','ls:direct','rs:consensual'])assert.ok(core.arrows.has(key))
  assert.ok(inputs.arrows.has('fast:out')&&inputs.arrows.has('slow:out'))
  for(const key of ['cross:rt','stay:lt','rp:rew','lp:lew','rp:rToL','rToL:lew','lp:lToR','lToR:rew'])assert.ok(crossing.arrows.has(key))
  assert.ok(motor.arrows.has('nic:post')&&motor.arrows.has('short:m3'))
  assert.ok(cases.arrows.has('weak:rapd')&&cases.arrows.has('output:motor'))
})

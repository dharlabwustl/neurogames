import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const load=createRequire(import.meta.url)

for(const topic of ['smell','acuity','colour','fields','light','swing','near','lids','pursuit','trochlear']){
  test(topic+' resident builds',()=>{
    const {boards,gradeBuild}=load('../docs/'+topic+'-build.js')
    for(const model of boards.slice(0,boards[0].title==='Essentials'?1:2)){
      const cells=Object.values(model.layout).reverse()
      const edges=[...model.arrows].map(pair=>pair.split(':').map(id=>cells.indexOf(id)))
      assert.ok(edges.flat().every(i=>i>=0))
      assert.equal(new Set(edges.flat()).size,cells.length)
      assert.ok(gradeBuild(model,cells,edges).complete)
      assert.ok(!gradeBuild(model,cells,edges.slice(1)).complete)
      assert.ok(!gradeBuild(model,cells,edges.map(([a,b])=>[b,a])).complete)
    }
  })
}

test('left afferent defect changes both pupils with illumination',()=>{
  const [reflex,swing]=load('../docs/swing-build.js').boards
  for(const edge of ['pre:lew','pre:rew','ls:direct','rs:consensual'])assert.ok(reflex.arrows.has(edge))
  for(const edge of ['swing:weak','less:escape','back:restore','again:result'])assert.ok(swing.arrows.has(edge))
})

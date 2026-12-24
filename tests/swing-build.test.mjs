import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/swing-build.js'

test('swinging flashlight boards are complete directed teaching maps',()=>{
  assert.equal(build.boards.length,5)
  for(const model of build.boards) {
    const cells=Object.values(model.layout).reverse()
    const edges=[...model.arrows].map(key=>key.split(':').map(id=>cells.indexOf(id)))
    assert.ok(edges.flat().every(i=>i>=0),model.title)
    assert.equal(build.gradeBuild(model,cells,edges).complete,true,model.title)
    assert.equal(build.gradeBuild(model,cells,[]).complete,false,model.title)
  }
})

test('swinging flashlight model includes the key RAPD distinctions',()=>{
  const titles=build.boards.map(board=>board.title)
  assert.ok(titles.some(title=>title.includes('total afferent')))
  assert.ok(titles.some(title=>title.includes('Localize')))
  assert.ok(titles.some(title=>title.includes('53:47')))
  assert.ok(titles.some(title=>title.includes('reverse RAPD')))
})

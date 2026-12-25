import test from 'node:test'
import assert from 'node:assert/strict'
import exam from '../docs/cranial-exam.js'
import labs from '../docs/cranial-labs.js'
import build from '../docs/cranial-build.js'

for(const row of exam.examRows.filter(row=>!exam.dedicatedBuilders.includes(row.id))){
  test(row.name+' · anatomy and paired cases',()=>{
    const boards=build.makeBoards(row.id,labs[row.id])
    assert.equal(boards.length,2)
    for(const model of boards){
      const cells=Object.values(model.layout).reverse()
      const edges=[...model.arrows].map(pair=>pair.split(':').map(id=>cells.indexOf(id)))
      assert.ok(edges.flat().every(i=>i>=0))
      assert.equal(new Set(edges.flat()).size,cells.length)
      assert.equal(cells.length+2,Object.keys(model.labels).length)
      assert.ok(build.gradeBuild(model,cells,edges).complete)
      assert.ok(!build.gradeBuild(model,cells,[]).complete)
      assert.ok(!build.gradeBuild(model,cells,edges.map(([a,b])=>[b,a])).complete)
    }
    assert.ok(!build.gradeBuild(boards[1],['a','fitB'],[[0,1]]).hits.size)
  })
}

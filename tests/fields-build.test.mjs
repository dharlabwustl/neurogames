import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/fields-build.js'
const {boards,gradeBuild}=build

for(const model of boards){
  test('Fields · '+model.title,()=>{
    const cells=Object.values(model.layout).reverse()
    const edges=[...model.arrows].map(key=>key.split(':').map(id=>cells.indexOf(id)))
    assert.ok(edges.flat().every(i=>i>=0))
    assert.equal(new Set(cells).size,Object.keys(model.labels).length-Object.keys(model.distractors).length)
    assert.ok(gradeBuild(model,cells,edges).complete)
    assert.equal(gradeBuild(model,cells,[]).complete,false)
    assert.match(gradeBuild(model,cells,edges.map(([a,b])=>[b,a])).hint,/reversed/)
  })
}

test('Nasal fibres cross and each quadrant retains a unique cortical route',()=>{
  const chiasm=boards.find(board=>board.title==='Two eyes at the chiasm')
  const quadrants=boards.find(board=>board.title==='Quadrants to cortex')
  const clinical=boards.find(board=>board.title==='Field loss or extinction?')
  for(const pair of ['rnPath:leftTract','ltPath:leftTract','lnPath:rightTract','rtPath:rightTract'])assert.ok(chiasm.arrows.has(pair))
  for(const route of ['ur leftUpper lt lingL','lr leftLower lp cunL','ul rightUpper rt lingR','ll rightLower rp cunR']){
    const ids=route.split(' ')
    ids.slice(1).forEach((id,i)=>assert.deepEqual([...quadrants.arrows].filter(k=>k.startsWith(ids[i]+':')),[ids[i]+':'+id]))
  }
  assert.ok(clinical.arrows.has('miss:ext')&&!clinical.arrows.has('miss:hom'))
})

test('visual field essentials provide one directed game for each quadrant',()=>{
  assert.deepEqual(build.quadrantViews.map(view=>view.id),['upper-right','lower-right','upper-left','lower-left'])
  assert.deepEqual(boards.slice(0,4).map(board=>board.title),build.quadrantViews.map(view=>'Essentials · '+view.title))
  for(const model of boards.slice(0,4)){
    const cells=Object.values(model.layout).reverse()
    const edges=[...model.arrows].map(pair=>pair.split(':').map(id=>cells.indexOf(id)))
    assert.ok(edges.flat().every(index=>index>=0))
    assert.ok(gradeBuild(model,cells,edges).complete)
    assert.equal(Object.keys(model.distractors).length,2)
  }
})

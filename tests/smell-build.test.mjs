import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/smell-build.js'
const {boards,gradeBuild}=build

for(const model of boards){
  test('Olfaction · '+model.title,()=>{
    const cells=Object.values(model.layout).reverse()
    const edges=[...model.arrows].map(key=>key.split(':').map(id=>cells.indexOf(id)))
    assert.ok(edges.flat().every(i=>i>=0))
    assert.equal(new Set(cells).size,Object.keys(model.labels).length-Object.keys(model.distractors).length)
    assert.ok(gradeBuild(model,cells,edges).complete)
    assert.equal(gradeBuild(model,cells,[]).complete,false)
    assert.match(gradeBuild(model,cells,edges.map(([a,b])=>[b,a])).hint,/reversed/)
  })
}
test('Direct cortical access, amplification, feedback and distinct chemical senses',()=>{
  const [core,cilia,bulb,central,flavour]=boards
  assert.ok(core.arrows.has('lateral:piriform')&&core.arrows.has('piriform:md')&&core.arrows.has('md:ofc')&&core.arrows.has('piriform:limbic'))
  assert.ok(cilia.arrows.has('clChannel:cl')&&cilia.arrows.has('boost:potential'))
  for(const key of ['lc:ne','band:ach','raphe:ser','feedback:bulb'])assert.ok(bulb.arrows.has(key))
  for(const key of ['piriform:ofc','piriform:md','md:ofc','aon:commissure','commissure:right'])assert.ok(central.arrows.has(key))
  for(const key of ['ortho:epithelium','retro:epithelium','five:sting','gustatory:flavour'])assert.ok(flavour.arrows.has(key))
  assert.ok(!flavour.arrows.has('five:smell'))
})

test('olfactory essentials matches the primary pathway and its two target branches',()=>{
  const model=boards[0]
  const cells=Object.values(model.layout).reverse()
  const edges=[...model.arrows].map(pair=>pair.split(':').map(id=>cells.indexOf(id)))
  assert.deepEqual([...model.arrows],[
    'odor:receptor','receptor:fila','fila:plate','plate:bulb','bulb:tract','tract:lateral',
    'lateral:piriform','piriform:md','md:ofc','piriform:limbic'
  ])
  assert.ok(gradeBuild(model,cells,edges).complete)
  assert.deepEqual(Object.values(model.distractors),[
    'Medial olfactory stria','Lateral geniculate nucleus','Trigeminal ganglion','Optic chiasm','Cochlear nerve'
  ])
})

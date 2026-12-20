import test from 'node:test'
import assert from 'node:assert/strict'
import atlas from '../docs/sensory-atlas.js'

test('each surface has two independently addressable maps and stable answer keys',()=>{
  assert.equal(Object.keys(atlas.views).length,7)
  const keys=new Set()
  for(const view of Object.keys(atlas.views))for(const layer of ['roots','nerves']){
    const items=atlas.regions(view,layer,true)
    assert.ok(items.length>=3)
    const basic=atlas.regions(view,layer,false)
    for(const [i,a] of items.entries()){
      assert.ok(!keys.has(a.key))
      keys.add(a.key)
      assert.equal(a.key,basic[i].key)
      assert.ok(atlas.names[a.answer]&&atlas.names[basic[i].answer])
      assert.equal(/^[CT]\d$/.test(a.answer),layer==='roots')
    }
    const [a,b,c]=items
    assert.deepEqual(atlas.grade([c,b,a],{[a.key]:a.answer,[b.key]:a.answer}),['missing','wrong','correct'])
  }
})
test('palmar branches share parent answers only in Neurology',()=>{
  const answers=detail=>atlas.regions('palmar','nerves',detail).map(a=>a.answer)
  assert.deepEqual(answers(false),['med','uln','med','uln','rad'])
  assert.deepEqual(answers(true),['md','ud','mp','up','sr'])
})

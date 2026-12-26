import test from 'node:test'
import assert from 'node:assert/strict'
import build from '../docs/trochlear-build.js'

test('CN IV essentials follows the crossed depression-in-adduction pathway',()=>{
  const model=build.boards[0]
  const cells=Object.values(model.layout).reverse()
  const edges=[...model.arrows].map(pair=>pair.split(':').map(id=>cells.indexOf(id)))
  assert.deepEqual([...model.arrows],['fef:rimlf','rimlf:nucleus','nucleus:decussation','decussation:nerve','nerve:muscle','muscle:down'])
  assert.ok(build.gradeBuild(model,cells,edges).complete)
  assert.deepEqual(Object.values(model.distractors),[
    'Ipsilateral trochlear nerve (CN IV)','Abducens nucleus','Inferior rectus muscle','Oculomotor nerve (CN III)','Superior rectus muscle'
  ])
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import arc from '../docs/reflex-arc.js'
test('skipped reflexes remain pending even after solving the last card',()=>{
  const rounds=[{done:false,picks:['C5']},{done:true},{done:true}]
  assert.equal(arc.nextPending(rounds,2),0)
  assert.deepEqual(rounds[0].picks,['C5'])
  rounds[0].done=true
  assert.equal(arc.nextPending(rounds,0),-1)
})
test('reflex levels distinguish bedside and broader anatomical conventions',()=>{
  assert.deepEqual(arc.deck(false).map(c=>c.roots),[['C5','C6'],['C6'],['C7']])
  assert.deepEqual(arc.deck(true).map(c=>c.roots),[['C5','C6'],['C5','C6'],['C7','C8'],['C5','C6']])
  assert.equal(arc.grade(['C5','C6'],['C6','C5'],false),'')
  assert.match(arc.grade(['C6'],['C5'],false),/Missing: C6.*C5/)
})
test('illustrated arcs require dorsal entry before ventral exit and reject extra steps',()=>{
  for(const detail of [false,true])for(const card of arc.deck(detail)){
    assert.ok(existsSync('docs/reflex-images/'+card.id+'.png'))
    const steps=arc.pathway(card,detail)
    assert.ok(steps.indexOf('Dorsal root entry')<steps.indexOf('Ventral root exit'))
    assert.equal(arc.grade(steps,steps,true),'')
    assert.ok(arc.grade(steps,[...steps].reverse(),true))
    assert.ok(arc.grade(steps,[...steps,'extra'],true))
  }
})

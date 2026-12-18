import test from 'node:test'
import assert from 'node:assert/strict'
import motor from '../docs/motor-model.js'
import muscleDeck from '../docs/muscle-cards.js'

test('every muscle appears once, even after shuffle and resume',()=>{
  const deck=muscleDeck(motor.muscles)
  deck.shuffle()
  const seen=new Set()
  for(let i=0;i<motor.muscles.length;i++){
    seen.add(deck.card().image)
    deck.move(1)
  }
  assert.equal(seen.size,51)
  deck.move(-1)
  assert.deepEqual(muscleDeck(motor.muscles,deck.snapshot()).snapshot(),deck.snapshot())
})

test('review cycles only missed images and exits after the last correction',()=>{
  const deck=muscleDeck(motor.muscles)
  deck.mark('again')
  deck.mark('known')
  deck.mark('again')
  deck.toggle()
  assert.equal(deck.list().length,2)
  deck.mark('known')
  assert.equal(deck.card(),motor.muscles[2])
  deck.mark('known')
  assert.equal(deck.list().length,51)
  assert.equal(deck.missed().length,0)
})

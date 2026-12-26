import test from 'node:test'
import assert from 'node:assert/strict'
import voice from '../docs/voice-input.js'

const items=[
  {id:'nucleus',name:'Left facial nucleus'},
  {id:'nerve',name:'Left facial nerve'},
  {id:'muscle',name:'Left orbicularis oculi'}
]

test('voice matching normalizes punctuation and case',()=>{
  const match=voice.findVoiceMatch('left FACIAL nucleus.',items)
  assert.equal(match.item.id,'nucleus')
  assert.equal(match.score,100)
})

test('voice matching accepts a spoken substring',()=>{
  const match=voice.findVoiceMatch('orbicularis oculi',items)
  assert.equal(match.item.id,'muscle')
})

test('voice matching rejects unrelated speech',()=>{
  assert.equal(voice.findVoiceMatch('banana',items),null)
})

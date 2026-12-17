import test from 'node:test'
import assert from 'node:assert/strict'
import motor from '../docs/motor-model.js'
import plexus from '../docs/plexus-model.js'
import cues from '../docs/motor-cues.js'
import {readFileSync} from 'node:fs'

test('motor IDs, reverse associations and split supply',()=>{
  const ids=[...motor.muscles.map(m=>m.id),...Object.keys(motor.actions),...plexus.nodes.map(n=>n.id)]
  assert.equal(new Set(ids).size,ids.length)
  for(const m of motor.muscles) {
    for(const a of m.actions) assert.ok(motor.actions[a] && motor.matches('actions',a).includes(m.id))
    for(const n of m.nerves) assert.ok(plexus.byId[n] && motor.matches('nerves',n).includes(m.id))
  }
  for(const a of Object.keys(motor.actions)) assert.ok(motor.matches('actions',a).length)
  assert.deepEqual(motor.muscles.find(m=>m.name==='Pectoralis major').nerves,['lateral_pectoral','medial_pectoral'])
  assert.deepEqual(motor.matches('actions','dip').map(id=>motor.muscles.find(m=>m.id===id).nerves[0]),['median','ulnar'])
})
test('routes stop at motor nerve, never infer muscle roots',()=>{
  for(const path of motor.paths){
    assert.ok(motor.nerves.includes(path.at(-1)))
    for(const [i,id] of path.entries()){
      assert.ok(plexus.byId[id].levels.includes(path[0]))
      if(i) assert.ok(plexus.byId[id].from.includes(path[i-1]))
    }
  }
})
test('movement prompts use saved cues',()=>{
  const jobs=readFileSync('motor-drafts/gpt2.jsonl','utf8').trim().split('\n').map(line=>JSON.parse(line))
  for(const [id,cue] of Object.entries(cues)){
    assert.ok(motor.actions[id])
    assert.ok(jobs.find(j=>j.out===id+'.webp').prompt.endsWith(cue))
  }
})

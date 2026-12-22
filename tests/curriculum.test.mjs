import test from 'node:test'
import assert from 'node:assert/strict'
import plexus from '../docs/plexus-model.js'
import lessons from '../docs/plexus-lessons.js'
import motor from '../docs/motor-model.js'
import sensory from '../docs/sensory-model.js'
import reflexes from '../docs/reflex-model.js'
import guided from '../docs/guided.js'

const pairs=board=>[...board.expected].flatMap(([a,ids])=>ids.map(b=>a+':'+b))
function check(board,pool=board){
  const ids=board.columns[0].ids
  assert.ok(ids.length)
  for(const mode of ['learn','practice']){
    const stages=guided.build(board,pool,[ids],mode,x=>x)
    assert.deepEqual(new Set(stages.flatMap(pairs)),new Set(pairs(board)))
    for(const stage of stages)for(const targets of stage.expected.values()){
      assert.ok(targets.length && targets.every(id=>id && stage.columns[1].ids.includes(id)))
    }
  }
}
test('Core lessons and root sets exclude collateral branches',()=>{
  const core=plexus.core()
  assert.equal(core.nodes.length,22)
  assert.equal(core.links.length,23)
  for(const root of core.roots)assert.ok(core.destinations(root).every(id=>core.byId[id]))
  for(const learn of [true,false]){
    assert.deepEqual(new Set(lessons(core,learn).flatMap(l=>l.edges)),new Set(core.links))
  }
})
for(const essential of [true,false]){
  test('Same syllabus across modes and regions: '+(essential?'essentials':'detail'),()=>{
    const groups=essential?motor.examGroups:motor.joints
    for(const kind of Object.keys(motor.drills)){
      const pool=motor.curriculum(kind,false)
      for(const joint of [null,...Object.keys(groups)]){
        const board=motor.curriculum(kind,essential,joint)
        check(board,pool)
        for(const pair of pairs(board))assert.ok(pairs(pool).includes(pair),pair)
      }
    }
    const board=motor.curriculum('integrated',essential)
    assert.equal(board.columns[0].ids.length,essential?10:Object.keys(motor.actions).length)
    assert.equal(board.columns[1].ids.length,essential?12:51)
    assert.equal(board.expected.get('elbow').length,essential?1:4)
  })
}
test('Sensory and reflex key levels are distinct from peripheral nerve supply',()=>{
  for(const board of [sensory.clinical(true),sensory.clinical(false),reflexes.rootBoard(),reflexes.detailedBoard()])check(board)
  assert.deepEqual(sensory.clinical(true).expected.get('middleBack'),['c7'])
  assert.deepEqual(sensory.clinical(false).expected.get('firstWeb'),['radial'])
  assert.deepEqual(reflexes.rootBoard().expected.get('tricepsReflex'),['c7'])
})

test('A continuous motor pathway teaches each challenge pair exactly once',()=>{
  for(const essential of [true,false]){
    const pool=motor.curriculum('integrated',essential)
    for(const joint of [null,...Object.keys(essential?motor.examGroups:motor.joints)]){
      const board=motor.curriculum('integrated',essential,joint)
      for(const mode of ['learn','practice']){
        const stages=guided.build(board,pool,[board.columns[0].ids],mode,x=>x,{uniqueSources:true})
        assert.deepEqual(stages.flatMap(pairs).sort(),pairs(board).sort())
        assert.equal(stages[0].columns[0].title,'Movement')
        assert.equal(stages[0].columns[1].title,'Muscle')
      }
    }
  }
})

import goalGames from '../docs/curriculum.js'
import named from '../docs/named-tests.js'
import {existsSync} from 'node:fs'

for(const detail of [false,true]){
  test('Brachial movement decks follow direct drills, detail='+detail,()=>{
    const cards=motor.movementCards(!detail)
    assert.equal(new Set(cards.map(c=>c.id)).size,detail?35:10)
    for(const [field,kind] of Object.entries({muscles:'actionMuscle',nerves:'actionNerve',roots:'actionRoot'})){
      const answers=motor.curriculum(kind,!detail).expected
      for(const card of cards){
        assert.ok(card.name && card[field].length && card[field].every(Boolean))
        const expected=answers.get(card.id).map(id=>field==='roots'?id.toUpperCase():motor.labels[id])
        assert.deepEqual(new Set(card[field]),new Set(expected))
      }
    }
  })
  test('Distinct goal destinations including flashcards, detail='+detail,()=>{
    const paths=goalGames(detail).map(([,path])=>path)
    assert.deepEqual(paths,['ls-cards.html?region=brachial',detail?'game.html':'core.html','motor.html?drill=integrated',
      'motor.html?drill=actionRoot','motor.html?drill=muscleRoot','trace.html','named-tests.html',
      'sensory.html?map=explore','sensory.html?map=nerve','sensory.html?map=root','sensory.html?map=localise',
      'reflexes.html?game=atlas','reflexes.html?game=roots','reflexes.html?game=nerve','reflexes.html?game=path'])
    for(const path of paths)assert.ok(existsSync('docs/'+path.split('?')[0]))
    const direct=motor.curriculum('actionRoot',!detail)
    assert.deepEqual(direct.columns.map(c=>c.title),['Movement','Root'])
    assert.deepEqual(motor.curriculum('muscleRoot',!detail).columns.map(c=>c.title),['Muscle','Root'])
    assert.deepEqual(motor.curriculum('integrated',!detail).columns.map(c=>c.title),['Movement','Muscle','Nerve','Root'])
  })
  test('Named tests grade nerve and muscle roots independently, detail='+detail,()=>{
    const deck=named.deck(detail)
    assert.equal(deck.length,detail?5:3)
    for(const item of deck){
      assert.equal(item.image,'test-images/'+item.id+'.png')
      assert.ok(existsSync('docs/'+item.image))
      assert.ok(item.roots.length && item.nerves.length)
      assert.deepEqual(item.roots,motor.relations.muscleRoot[item.muscle])
      assert.deepEqual(item.nerves,item.id==='pinch'?['ain']:motor.relations.muscleNerve[item.muscle])
      assert.deepEqual(named.grade(item,[...item.roots,...item.nerves]),{missing:[],extra:[]})
      assert.deepEqual(named.grade(item,[...item.roots,'radial']),{missing:item.nerves,extra:['radial']})
      assert.deepEqual(named.grade(item,item.nerves).missing,item.roots)
    }
  })
}

import {readFileSync} from 'node:fs'
test('Menu contains all goal links before scripts run and cannot load the stale goal renderer',()=>{
  const html=readFileSync('docs/brachial-plexus.html','utf8')
  assert.doesNotMatch(html,/src="curriculum\.js/)
  assert.equal((html.match(/<a data-track=/g)||[]).length,2)
  const list=html.split('<section ')[1].split('</section>')[0]
  const links=[...list.matchAll(/<a href="([^"]+)"(?: data-detail="([^"]+)")?>/g)]
  for(const detail of [false,true]){
    const paths=links.map(([,href,alternate])=>detail&&alternate||href.replace('&amp;','&').replace(/[?&]track=essentials$/,''))
    assert.deepEqual(paths,goalGames(detail).map(([,path])=>path))
  }
})

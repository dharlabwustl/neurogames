import test from 'node:test'
import assert from 'node:assert/strict'
import lab from '../docs/acuity-lab.js'

test('nasal input crosses, temporal input stays, and both reach the opposite hemisphere',()=>{
  for(const [side,other] of [['right','left'],['left','right']]) {
    assert.deepEqual(lab.traceDetail(side),{field:side,hemisphere:other,crossingEye:side,uncrossedEye:other})
    const [basic,advanced]=lab.lessons(side)
    assert.deepEqual([basic.length,advanced.length],[7,10])
    assert.ok(basic[4][1].includes(other+' optic tract'))
    assert.doesNotMatch(lab.drawTrace(side,0),/Nasal|Temporal|tract|LGN/)
    assert.match(lab.drawTrace(side,7),/LGN/)
  }
})
test('recall drill distinguishes incomplete, reversed, off-route and complete answers',()=>{
  const correct=lab.route.map((_,i)=>i)
  assert.match(lab.assess([0,1]),/remain/)
  assert.match(lab.assess([0,2,1]),/step 2/)
  assert.match(lab.assess([0,9]),/pupillary/)
  assert.match(lab.assess(correct),/^Correct\./)
  assert.match(lab.assess([...correct,10]),/step 10/)
})

test('advanced: changing eyes changes retinal half, crossing and P layers only',()=>{
  for(const field of ['left','right']) for(const upper of [true,false]) {
    const crossed=lab.retinotopy(field,field,upper)
    const same=lab.retinotopy(field==='right'?'left':'right',field,upper)
    assert.deepEqual(crossed.flatMap((row,i)=>row[2]!==same[i][2]?[i]:[]),[0,1,3])
    assert.equal(crossed[3][2],'4 and 6')
    assert.equal(same[3][2],'3 and 5')
    assert.equal(crossed[2][2],field==='right'?'Left':'Right')
    assert.equal(crossed[4][2],upper?'Temporal · Meyer loop':'Parietal')
    assert.equal(crossed[5][2],upper?'Lower · lingual gyrus':'Upper · cuneus')
    for(const [,options,expected] of [...crossed,...same]) assert.ok(options.includes(expected))
  }
})

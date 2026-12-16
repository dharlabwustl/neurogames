import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>readFileSync(p,'utf8')
const {nodes,edges,distractors}=JSON.parse(read('data/brachial-plexus.json'))
for (const [page,count,size] of [['index',33,36],['core',22,23]]) {
 test(page+' graph and resume',()=>{
 const live=nodes.slice(0,count)
 const pairs=edges.filter(e=>live.some(n=>n.id===e.target)).map(e=>e.source+'>'+e.target)
 assert.equal(new Set(pairs).size,size)
 const els={}
 const document={body:{},querySelector:k=>els[k]??={},getElementById:k=>els[k]??={}}
 const code=read('docs/'+page+'.html').split('<script>')[1].split('</script>')[0]
 const result=runInNewContext(code+`
 choose(0);act(4);choose(6);act(7);tool('link');act(4);act(7)
 const before=JSON.stringify([cells,edges,order,stack]);reveal()
 const total=score();reveal()
 JSON.stringify({total,restored:before===JSON.stringify([cells,edges,order,stack]),names,parents})
 `,{document})
 const r=JSON.parse(result)
 assert.equal(r.total,size); assert(r.restored)
 assert.deepEqual(r.names,[...live.map(n=>n.label),...distractors])
 assert.deepEqual(r.parents.flatMap((ps,i)=>ps.map(p=>live[p].id+'>'+live[i].id)),pairs)
 })
}
test('100 distinct prompts',()=>{
 const cards=JSON.parse(read('docs/cards.html').split('cards=')[1].split(',key=')[0])
 assert.equal(cards.length,100);assert.equal(new Set(cards.map(c=>c[1])).size,100)
})

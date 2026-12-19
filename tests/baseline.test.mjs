import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=p=>readFileSync(p,'utf8')
const arrows=read('docs/brachial-arrows.js')
const {nodes,edges,distractors}=JSON.parse(read('data/brachial-plexus.json'))
for(const builder of ['game','core'])test(builder+' Grand Challenge answer preview cannot unlock root recall',()=>{
 const els={}
 const document={body:{},querySelector:k=>els[k]??={},getElementById:k=>els[k]??={after(){}},
   querySelectorAll:()=>[],createElement:()=>els.advance={}}
 const scripts=read('docs/'+builder+'.html').split('<script>').slice(1).map(s=>s.split('</script>')[0])
 const result=runInNewContext([arrows,read('docs/plexus-model.js'),...scripts,`
   const advance=document.getElementById('advance')
   choose(0);act(1);reveal();check()
   const locked=advance.hidden
   reveal()
   const restored=advance.hidden && cells[1]===0 && !edges.length
   cells=parents.map((_,i)=>i)
   edges=parents.flatMap((ps,i)=>ps.map(p=>[p,i]))
   check();reveal()
   const hiddenDuringReview=advance.hidden
   reveal()
   locked && restored && hiddenDuringReview && !advance.hidden
 `].join('\n'),{document,URLSearchParams,location:{search:'?grand&track='+ (builder==='core'?'essentials':'detail')}})
 assert.equal(result,true)
})
for (const [page,count,size] of [['game',33,36],['core',22,23]]) {
 test(page+' graph and resume',()=>{
 const live=nodes.slice(0,count)
 const pairs=edges.filter(e=>live.some(n=>n.id===e.target)).map(e=>e.source+'>'+e.target)
 assert.equal(new Set(pairs).size,size)
 const els={}
 const document={body:{},querySelector:k=>els[k]??={},getElementById:k=>els[k]??={}}
 const code=arrows+'\n'+(page==='game'?read('docs/plexus-model.js')+'\n':'')+read('docs/'+page+'.html').split('<script>')[1].split('</script>')[0]
 if(page==='game'){
   const result=runInNewContext(code+`
     $('search').value='  TRUNK   upper anterior '
     renderBank()
     const filtered=$('bank').innerHTML
     choose(8);act(3)
     const after=$('bank').innerHTML
     undo()
     JSON.stringify([filtered,after,$('bank').innerHTML])
   `,{document})
   const [filtered,after,restored]=JSON.parse(result)
   assert.match(filtered,/Anterior division of upper trunk/)
   assert.equal(filtered.split('<button').length,2)
   assert.equal(after,'')
   assert.equal(restored,filtered)
 }
 const result=runInNewContext(code+`
 choose(0);act(4);choose(6);act(7);tool('link');act(4);act(7)
 const before=JSON.stringify([cells,edges,order,stack]);reveal()
 if(typeof rootPaths==='function'){
  if(terminalRoots.length!==16) throw Error('Missing collateral targets')
  if(($('grid').innerHTML.match(/class="levels"/g)||[]).length!==28) throw Error('Missing level labels')
  const roots=terminalRoots.slice(0,5).map(id=>rootPaths(id).map(path=>path[0]))
  if(JSON.stringify(roots)!=='[[0,1,2],[1,2,3,4],[0,1],[0,1,2,3,4],[3,4]]') throw Error('Unexpected spinal contributions')
  if(!$('grid').innerHTML.includes('Axillary nerve<span class="levels">C5 · C6</span>')) throw Error('Missing axillary label')
  study(19)
 }
 const total=score();reveal()
 if($('grid').innerHTML.includes('class="levels"')) throw Error('Root hint in puzzle')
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

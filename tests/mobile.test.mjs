import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

test('offline cache includes all pages and resolves game URLs under a repository prefix',async()=>{
  const scope='https://example.org/neurogames/'
  const events={}
  const files=new Set()
  const cache={
    addAll:urls=>urls.forEach(url=>files.add(url)),
    match:url=>files.has(url) ? url : undefined
  }
  const self={registration:{scope},navigator:{onLine:false},addEventListener:(key,fn)=>events[key]=fn}
  runInNewContext(readFileSync('docs/offline.js','utf8'),{URL,self,caches:{open:async()=>cache}})
  let result
  const save=p=>{result=p}
  events.install({waitUntil:save})
  await result
  for(const file of readdirSync('docs').filter(f=>f!=='offline.js' && /\.(html|js|css)$/.test(f))){
    assert.ok(files.has(scope+file),file)
  }
  for(const url of files) assert.ok(readFileSync('docs/'+url.slice(scope.length)).length)
  for(const path of ['', 'game.html?grand','anatomy.html?follow&region=sacral']){
    events.fetch({request:{method:'GET',url:scope+path},respondWith:save})
    assert.equal(await result,scope+(path.split('?')[0]||'index.html'))
  }
  // A localhost server can stop while the device still reports being online.
  self.navigator.onLine=true
  assert.match(readFileSync('docs/muscle-cards.html','utf8'),/src="mobile.js"/)
  for(const file of readdirSync('docs/muscles')){
    const url=scope+'muscles/'+file
    events.fetch({request:{method:'GET',url},respondWith:save})
    assert.equal(await result,url)
  }
  events.fetch({request:{method:'GET',url:scope+'private'},respondWith:()=>assert.fail()})
})

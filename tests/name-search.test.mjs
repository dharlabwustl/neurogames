import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import matchesName from '../docs/name-search.js'

test('name search accepts unordered terms and clears without losing names',()=>{
  const name='Anterior division of upper trunk'
  assert.ok(matchesName(name,' TRUNK  ant upper '))
  assert.ok(matchesName(name,''))
  assert.ok(!matchesName(name,'posterior trunk'))
})

test('workbook uses searchable collections rather than dropdowns',()=>{
  for (const file of readdirSync('docs').filter(f=>/\.(html|js)$/.test(f))) {
    const source=readFileSync('docs/'+file,'utf8')
    assert.doesNotMatch(source,/<select\b|createElement\(['"]select['"]\)/i,file)
    if (file.endsWith('.html') && source.includes('data-search=')) assert.match(source,/src="name-search.js"/,file)
  }
})

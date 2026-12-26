function normalizeVoiceText(value){
  return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
}

function findVoiceMatch(spoken,items){
  const query=normalizeVoiceText(spoken)
  if(!query)return null
  const queryWords=new Set(query.split(' '))
  let best=null
  for(const item of items){
    const name=normalizeVoiceText(item.name)
    if(!name)continue
    const words=name.split(' ')
    const overlap=words.filter(word=>queryWords.has(word)).length
    const coverage=overlap/words.length
    let score=coverage*60
    if(name===query)score=100
    else if(name.includes(query)||query.includes(name))score=Math.max(score,82)
    if(!best||score>best.score)best={item,score}
  }
  return best&&best.score>=55?best:null
}

const VoiceInput={normalizeVoiceText,findVoiceMatch}
if(typeof module!=='undefined')module.exports=VoiceInput
else globalThis.VoiceInput=VoiceInput

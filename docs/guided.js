// Follow explicit direct matches only. Each source is tested once per set,
// even if several earlier matches converge on it.
const Guided=(()=>{
  function batches(ids,limit){
    const count=Math.ceil(ids.length/limit)
    return Array.from({length:count},(_,i)=>ids.slice(Math.round(i*ids.length/count),Math.round((i+1)*ids.length/count)))
  }
  function build(board,pool,regions,mode,shuffle,{uniqueSources=false}={}){
    const {expected,columns}=board
    const sets=regions.flatMap(ids=>batches(ids,mode==='learn'?1:5))
    const rounds=[]
    // In a continuous pathway, a shared source has the same complete answer
    // in every set. Its downstream links were taught on the first encounter.
    const taught=new Set()
    sets.forEach((starts,index)=>{
      const active=new Set(starts)
      const stages=[]
      for(const [i,column] of columns.entries()){
        const sources=column.ids.filter(id=>active.has(id)&&!taught.has(id)&&expected.get(id)?.length)
        for(const chunk of batches(sources,5)){
          const matches=new Map()
          const excluded=new Set()
          for(const id of chunk){
            if(uniqueSources)taught.add(id)
            const targets=expected.get(id)
            for(const target of targets)excluded.add(target)
            for(const target of targets)active.add(target)
            matches.set(id,targets)
          }
          const answers=[...new Set([...matches.values()].flat())]
          // Early plexus branches can terminate directly at trunks or roots.
          const destinations=pool.columns.filter(c=>c.ids.some(id=>answers.includes(id)))
          const alternatives=destinations.flatMap(c=>c.ids).filter(id=>!excluded.has(id))
          const extras=shuffle(alternatives).slice(0,mode==='learn'?2:3)
          stages.push({expected:matches,columns:[
            {title:column.title,ids:shuffle(chunk)},
            {title:destinations.map(c=>c.title).join(' / '),ids:shuffle([...answers,...extras])}
          ]})
        }
      }
      stages.forEach((stage,i)=>rounds.push({...stage,starts,set:index+1,sets:sets.length,step:i+1,steps:stages.length}))
    })
    return rounds
  }
  function remaining(round,edges,id){
    return round.expected.get(id).length-edges.filter(([a])=>a===id).length
  }
  return {build,remaining}
})()
if(typeof module!=='undefined')module.exports=Guided

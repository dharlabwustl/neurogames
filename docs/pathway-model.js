// Each row is a named, directed teaching route. Shared IDs merge at branch points.
// The last number is a suggested study position only; grading never uses it.
function createBoard(title,task,rows,paths,extras,lesson){
  const labels=Object.fromEntries(rows.map(([id,name])=>[id,name]))
  const layout=Object.fromEntries(rows.map(([id,,slot])=>[slot,id]))
  const arrows=new Set()
  for(const route of paths){
    const ids=route.split(' ')
    ids.slice(1).forEach((id,i)=>arrows.add(ids[i]+':'+id))
  }
  const distractors=Object.fromEntries(extras.map(([id,name])=>[id,name]))
  return {title,task,layout,arrows,labels:{...labels,...distractors},distractors,lesson}
}

function gradePathway(model,cells,edges){
  const keys=edges.map(([a,b])=>cells[a]+':'+cells[b])
  const hits=new Set(keys.filter(k=>model.arrows.has(k)))
  const missing=[...model.arrows].filter(k=>!hits.has(k))
  const wrong=keys.find(k=>!model.arrows.has(k))
  const extra=cells.find(id=>Object.hasOwn(model.distractors,id))
  const name=id=>model.labels[id]||'Unlabelled box'
  let hint=''
  if(extra)hint=name(extra)+' is outside this selected route.'
  else if(wrong){
    const [a,b]=wrong.split(':')
    hint=name(a)+' → '+name(b)+': '+(model.arrows.has(b+':'+a)?'the arrow is reversed.':
      'not a direct step in this model. '+model.lesson)
  }else if(missing.length){
    const gap=missing.find(k=>k.split(':').every(id=>cells.includes(id)))
    hint=gap?'Missing link: '+gap.split(':').map(name).join(' → ')+'.':'Place the remaining structures and connect each direct step.'
  }
  return {hits,missing,hint,complete:!missing.length&&!wrong&&!extra&&keys.length===hits.size}
}
const PathwayModel={board:createBoard,gradeBuild:gradePathway}
if(typeof module!=="undefined")module.exports=PathwayModel

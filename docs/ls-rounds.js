// Shared answer positions for the detailed builder and fixed-board games.
function detailedLayout(mode) {
  const upper = [
    'T12 - - - hypogastric',
    'L1 - - - inguinal',
    '- - - - minor',
    '- - - - genital',
    '- - - - lumborum',
    '- - - - major',
    'L2 - postL2 - cutaneous',
    '- - postL3 - femoral',
    'L3 - postL4 - -',
    '- - antL2 - -',
    '- - antL3 - obturator',
    'L4 - antL4 - -'
  ]
  const lower = [
    'L5 trunk - - -',
    '- - postTrunk superior -',
    '- - - inferior -',
    'S1 - postS1 piriformis -',
    '- - postS2 fibular -',
    '- - postS3 perforating sciatic',
    'S2 - antTrunk quadratus -',
    '- - antS1 internus -',
    '- - antS2 tibial -',
    'S3 - antS3 posterior -',
    'S4 - antS4 pudendal -'
  ]
  const lines = mode === 'lumbar' ? upper : [...(mode === 'combined' ? upper : ['L4 - - - -']), ...lower]
  return lines.join(' ').split(' ').map(id => id === '-' ? null : id)
}

function lowerModel(mode, model = plexus) {
  const {ids,edges} = model.build(mode,true)
  const slots = detailedLayout(mode)
  const roots = slots.filter(id=>id && /^[TLS]\d+$/.test(id))
  // Explicit branch contributions; do not propagate every trunk fiber.
  const levels = {
    hypogastric:'T12 L1', inguinal:'L1', genital:'L1 L2', minor:'L1 L2',
    major:'L1 L2 L3', lumborum:'T12 L1 L2 L3 L4', cutaneous:'L2 L3',
    femoral:'L2 L3 L4', obturator:'L2 L3 L4', trunk:'L4 L5',
    superior:'L4 L5 S1', inferior:'L5 S1 S2', piriformis:'S1 S2',
    perforating:'S2 S3', posterior:'S1 S2 S3', quadratus:'L4 L5 S1',
    internus:'L5 S1 S2', pudendal:'S2 S3 S4', tibial:'L4 L5 S1 S2 S3',
    fibular:'L4 L5 S1 S2', sciatic:'L4 L5 S1 S2 S3'
  }
  const targets = Object.keys(levels).filter(id=>ids.includes(id) && id!=='trunk')
  const nodes = ids.map(id=>{
    const i = slots.indexOf(id)
    const origin = id.replace(/^(ant|post)/,'')
    const supply = levels[id] || (origin==='Trunk' ? levels.trunk : origin)
    return {id,name:model.labels[id],x:96+192*(i%5),y:42+84*Math.floor(i/5),
      from:edges.filter(e=>e.endsWith(':'+id)).map(e=>e.split(':')[0]),
      levels:supply.split(' ')}
  }).sort((a,b)=>a.x-b.x || a.y-b.y)
  const byId = Object.fromEntries(nodes.map(n=>[n.id,n]))
  const parts = nodes.filter(n=>n.from.length)
  const destinations = root => parts.filter(n=>n.levels.includes(root)).map(n=>n.id)
  // Keep parallel routes distinct (S2 anterior/posterior, both sciatic components).
  function paths(id,root) {
    if (!byId[id].levels.includes(root)) return []
    if (id===root) return [[root]]
    return byId[id].from.flatMap(parent=>paths(parent,root).map(p=>[...p,id]))
  }
  const routes = id => roots.flatMap(root=>paths(id,root))
  return {nodes,byId,roots,parts,links:edges,destinations,targets,routes,height:slots.length/5*84}
}
// Fan out visible arrows only: hidden routes must not hint at other inputs.
function lowerCurves(edges, points, halfWidth) {
  const pairs = edges.map(edge=>edge.split(':').map(id=>points[id]))
  function port(node,other,end) {
    const side=Math.sign(other.x-node.x)
    const peers = pairs.filter(pair=>pair[end]===node).map(pair=>pair[1-end])
      .filter(peer=>Math.sign(peer.x-node.x)===side)
      .sort((a,b)=>a.y-b.y || a.x-b.x)
    const step = Math.min(16,52/Math.max(1,peers.length-1))
    return node.y+(peers.indexOf(other)-(peers.length-1)/2)*step
  }
  return Object.fromEntries(edges.map((edge,i)=>{
    const [a,b] = pairs[i]
    const y=port(a,b,0), v=port(b,a,1)
    if (a.x===b.x) {
      // Use the gutter beside the column, leaving intervening labels clear.
      const side=a.x>halfWidth*8 ? -1 : 1
      const u=a.x+side*halfWidth
      const lane=u+side*10
      const bend=Math.sign(v-y)*Math.min(16,Math.abs(v-y)/3)
      const d=`M${u} ${y} Q${lane} ${y} ${lane} ${y+bend} V${v-bend} Q${lane} ${v} ${u} ${v}`
      return [edge,{d,u,v,angle:side===1?180:0}]
    }
    const direction=Math.sign(b.x-a.x)
    const x=a.x+direction*halfWidth, u=b.x-direction*halfWidth
    const middle=(x+u)/2
    // Direct lumbar branches must clear the central division column.
    const turn=x+(u-x)*0.35
    const d=u-x>halfWidth*6 ?
      `M${x} ${y} C${x+50} ${y} ${turn-50} ${v} ${turn} ${v} H${u}` :
      `M${x} ${y} C${middle} ${y} ${middle} ${v} ${u} ${v}`
    return [edge,{d,u,v,angle:direction===1?0:180}]
  }))
}
if (typeof module!=='undefined') module.exports = Object.assign(lowerModel,{lowerCurves})

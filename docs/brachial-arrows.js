// Points are [center x, center y, optional half width] in SVG coordinates.
// Space endpoints using only the displayed edges, never the hidden answer.
function brachialArrows(edges, points, width=64, height=22, bypass=new Map()) {
  function offset(id, peer, end) {
    const side = Math.sign(points[peer][0]-points[id][0])
    const group = edges.filter(pair=>pair[end]===id)
      .map(pair=>pair[1-end])
      .filter(i=>Math.sign(points[i][0]-points[id][0])===side)
      .sort((a,b)=>points[a][1]-points[b][1])
    const spacing = Math.min(14,2*(height-6)/Math.max(1,group.length-1))
    return (group.indexOf(peer)-(group.length-1)/2)*spacing
  }
  return Object.fromEntries(edges.map(([a,b])=>{
    const [x,y,w=width]=points[a], [u,v,r=width]=points[b]
    const side=Math.sign(u-x), vertical=Math.sign(v-y)
    const start=x+side*w, finish=u-side*r
    const first=y+offset(a,b,0), last=v+offset(b,a,1)
    const mid=(start+finish)/2
    let d=`M${start} ${first} C${mid} ${first} ${mid} ${last} ${finish} ${last}`
    const detour=bypass.get(a+':'+b)
    if (detour) {
      const {lane,gap}=detour
      const left=start+gap,right=finish-gap
      d=`M${start} ${first} Q${left} ${first} ${left} ${first-10} V${lane+10} Q${left} ${lane} ${left+10} ${lane} H${right-10} Q${right} ${lane} ${right} ${lane+10} V${last-10} Q${right} ${last} ${finish} ${last}`
    } else if (!side) {
      // Pass around the nerve to subclavius on the way to suprascapular.
      if (Math.abs(y-v)>120) {
        const lane=x-w-10
        d=`M${x-w} ${y} Q${lane} ${y} ${lane} ${y+vertical*12} V${v-vertical*12} Q${lane} ${v} ${x-w} ${v}`
      } else d=`M${x} ${y+vertical*height} V${v-vertical*height}`
    } else if (x===682 && u===890 && y===600 && v===205) {
      // The medial contribution to median crosses the posterior cord's fan.
      d=`M${start} ${first} Q781 ${first} 781 ${first-26} V${last+26} Q781 ${last} ${finish} ${last}`
    }
    return [a+':'+b,d]
  }))
}

function arrowTip(color) {
  return `<defs><marker id="arrow-tip" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="9" refX="10" refY="4.5" orient="auto"><polygon fill="${color}" points="0,0 10,4.5 0,9"/></marker></defs>`
}

function highlightArrows(board,selector,key) {
  function light(id) {
    for (const path of board.querySelectorAll('path[data-pair]')) {
      const match=path.dataset.pair.split(':').includes(id)
      path.style.opacity=id && !match ? '.16' : ''
      path.style.stroke=match ? '#83ecd2' : ''
    }
  }
  for (const event of ['pointerover','focusin','pointerout','focusout']) {
    board.addEventListener(event,e=>{
      const node=e.target.closest(selector)
      if (node) light(event.endsWith('out') ? '' : key(node))
    })
  }
}
if (typeof module!=='undefined') module.exports=brachialArrows

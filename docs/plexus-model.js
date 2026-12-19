// Stable ID, label, diagram coordinates, direct origins, typical spinal contributions.
// Origins describe bundles. Contributions are separate, not inherited from a cord.
const Plexus = (() => {
  const rows = [
  ['c5', 'Cervical 5 (C5)', 215, 148, '', 'c5'],
  ['c6', 'Cervical 6 (C6)', 215, 246, '', 'c6'],
  ['c7', 'Cervical 7 (C7)', 215, 348, '', 'c7'],
  ['c8', 'Cervical 8 (C8)', 215, 475, '', 'c8'],
  ['t1', 'Thoracic 1 (T1)', 215, 578, '', 't1'],
  ['upper', 'Upper trunk', 370, 199, 'c5 c6', 'c5 c6'],
  ['middle', 'Middle trunk', 370, 348, 'c7', 'c7'],
  ['lower', 'Lower trunk', 370, 525, 'c8 t1', 'c8 t1'],
  ['upper_ant', 'Anterior division of upper trunk', 523, 150, 'upper', 'c5 c6'],
  ['upper_post', 'Posterior division of upper trunk', 523, 240, 'upper', 'c5 c6'],
  ['middle_ant', 'Anterior division of middle trunk', 523, 302, 'middle', 'c7'],
  ['middle_post', 'Posterior division of middle trunk', 523, 394, 'middle', 'c7'],
  ['lower_ant', 'Anterior division of lower trunk', 523, 465, 'lower', 'c8 t1'],
  ['lower_post', 'Posterior division of lower trunk', 523, 564, 'lower', 'c8 t1'],
  ['lateral_cord', 'Lateral cord', 682, 140, 'upper_ant middle_ant', 'c5 c6 c7'],
  ['posterior_cord', 'Posterior cord', 682, 365, 'upper_post middle_post lower_post', 'c5 c6 c7 c8 t1'],
  ['medial_cord', 'Medial cord', 682, 600, 'lower_ant', 'c8 t1'],
  ['musculocutaneous', 'Musculocutaneous nerve', 890, 95, 'lateral_cord', 'c5 c6 c7'],
  ['median', 'Median nerve', 890, 205, 'lateral_cord medial_cord', 'c6 c7 c8 t1'],
  ['axillary', 'Axillary nerve', 890, 272, 'posterior_cord', 'c5 c6'],
  ['radial', 'Radial nerve', 890, 452, 'posterior_cord', 'c5 c6 c7 c8 t1'],
  ['ulnar', 'Ulnar nerve', 890, 555, 'medial_cord', 'c8 t1'],
  ['dorsal_scapular', 'Dorsal scapular nerve', 72, 99, 'c5', 'c5'],
  ['long_thoracic', 'Long thoracic nerve', 72, 288, 'c5 c6 c7', 'c5 c6 c7'],
  ['suprascapular', 'Suprascapular nerve', 370, 43, 'upper', 'c5 c6'],
  ['subclavius', 'Nerve to subclavius', 370, 106, 'upper', 'c5 c6'],
  ['lateral_pectoral', 'Lateral pectoral nerve', 890, 35, 'lateral_cord', 'c5 c6 c7'],
  ['medial_pectoral', 'Medial pectoral nerve', 890, 612, 'medial_cord', 'c8 t1'],
  ['medial_arm', 'Medial cutaneous nerve of arm', 890, 667, 'medial_cord', 'c8 t1'],
  ['medial_forearm', 'Medial cutaneous nerve of forearm', 890, 727, 'medial_cord', 'c8 t1'],
  ['upper_subscapular', 'Upper subscapular nerve', 890, 332, 'posterior_cord', 'c5 c6'],
  ['thoracodorsal', 'Thoracodorsal nerve', 890, 392, 'posterior_cord', 'c6 c7 c8'],
  ['lower_subscapular', 'Lower subscapular nerve', 890, 502, 'posterior_cord', 'c5 c6']
  ]
  const nodes = rows.map(([id,name,x,y,from,levels]) => ({
    id,name,x,y,from:from ? from.split(' ') : [],levels:levels.split(' ')
  }))
  const byId = Object.fromEntries(nodes.map(n => [n.id,n]))
  const roots = nodes.filter(n => !n.from.length).map(n => n.id)
  const parts = nodes.filter(n => n.from.length)
  const links = parts.flatMap(n => n.from.map(id => id + ':' + n.id))
  function destinations(root) {
    return parts.filter(n => n.levels.includes(root)).map(n => n.id)
  }
  function compare(expected, actual) {
    const missing = expected.filter(x => !actual.includes(x))
    const extra = actual.filter(x => !expected.includes(x))
    return {missing,extra,correct:expected.length-missing.length,ok:!missing.length && !extra.length}
  }
  function core(){
    const terminal=['axillary','radial','musculocutaneous','median','ulnar']
    const selected=nodes.filter(n=>terminal.includes(n.id)||nodes.some(child=>child.from.includes(n.id)))
    const index=Object.fromEntries(selected.map(n=>[n.id,n]))
    const structures=selected.filter(n=>n.from.length)
    return {nodes:selected,byId:index,roots,parts:structures,compare,
      links:links.filter(edge=>index[edge.split(':')[1]]),
      destinations:root=>destinations(root).filter(id=>index[id])}
  }
  return {nodes,byId,roots,parts,links,destinations,compare,core}
})()
if (typeof module !== 'undefined') module.exports = Plexus

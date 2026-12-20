const plexus = (() => {
  const lumbar = [
    ['hypogastric', 'Iliohypogastric nerve', 'T12 L1'],
    ['inguinal', 'Ilioinguinal nerve', 'L1'],
    ['genital', 'Genitofemoral nerve', 'L1 L2'],
    ['cutaneous', 'Lateral femoral cutaneous nerve', 'L2 L3'],
    ['femoral', 'Femoral nerve', 'L2 L3 L4'],
    ['obturator', 'Obturator nerve', 'L2 L3 L4'],
    ['major', 'Branches to psoas major', 'L1 L2 L3']
  ]
  const sacral = [
    ['trunk', 'Lumbosacral trunk', 'L4 L5'],
    ['superior', 'Superior gluteal nerve', 'trunk S1', 'L4 L5 S1'],
    ['inferior', 'Inferior gluteal nerve', 'trunk S1 S2', 'L5 S1 S2'],
    ['sciatic', 'Sciatic nerve', 'trunk S1 S2 S3', 'L4 L5 S1 S2 S3'],
    ['posterior', 'Posterior femoral cutaneous nerve', 'S1 S2 S3'],
    ['pudendal', 'Pudendal nerve', 'S2 S3 S4']
  ]
  const labels = {
    C7: 'Cervical 7 (C7)', T9: 'Thoracic 9 (T9)', T10: 'Thoracic 10 (T10)',
    radial: 'Radial nerve', axillary: 'Axillary nerve', median: 'Median nerve'
  }
  const extras = Object.keys(labels)
  const all = [...lumbar, ...sacral]
  for (const [id, name, inputs] of all) {
    labels[id] = name
    for (const level of inputs.split(' ')) {
      if (level !== 'trunk') labels[level] = (level.startsWith('L') ? 'Lumbar ' : 'Sacral ') + level[1] + ' (' + level + ')'
    }
  }
  // Keep the L4 lumbar divisions distinct from the contribution to the trunk.
  labels.T12 = 'Thoracic 12 (T12) · subcostal nerve'
  const detailedLumbar = [
    ...lumbar.slice(0,3),
    ['minor', 'Branches to psoas minor', 'L1 L2'],
    lumbar.find(([id])=>id==='major'),
    ['lumborum', 'Branches to quadratus lumborum', 'T12 L1 L2 L3 L4'],
    ['cutaneous', labels.cutaneous, 'postL2 postL3'],
    ['femoral', labels.femoral, 'postL2 postL3 postL4'],
    ['obturator', labels.obturator, 'antL2 antL3 antL4']
  ]
  const detailedSacral = [
    sacral[0],
    ['superior', labels.superior, 'postTrunk postS1'],
    ['inferior', labels.inferior, 'postTrunk postS1 postS2'],
    ['piriformis', 'Nerve to piriformis', 'postS1 postS2'],
    ['perforating', 'Perforating cutaneous nerve', 'postS2 postS3'],
    ['posterior', labels.posterior, 'postS1 postS2 antS2 antS3'],
    ['quadratus', 'Nerve to quadratus femoris', 'antTrunk antS1'],
    ['internus', 'Nerve to obturator internus', 'antTrunk antS1 antS2'],
    ['pudendal', labels.pudendal, 'antS2 antS3 antS4'],
    ['tibial', 'Tibial component of sciatic nerve', 'antTrunk antS1 antS2 antS3'],
    ['fibular', 'Common fibular component of sciatic nerve', 'postTrunk postS1 postS2'],
    ['sciatic', labels.sciatic, 'tibial fibular']
  ]
  const divisions = []
  for (const source of ['L2','L3','L4','Trunk','S1','S2','S3','S4']) {
    const id = source === 'Trunk' ? 'trunk' : source
    for (const side of ['Anterior','Posterior']) {
      if (source === 'S4' && side === 'Posterior') continue
      const key = (side === 'Anterior' ? 'ant' : 'post') + source
      divisions.push([key, side + ' division · ' + labels[id], id])
    }
  }
  const branches = [...detailedLumbar, ...detailedSacral]
  for (const [id,name] of [...branches,...divisions]) labels[id] = name

  function detailed(mode) {
    const rows = {lumbar:detailedLumbar, sacral:detailedSacral, combined:branches}[mode]
    const inputs = new Set(rows.flatMap(row => row[2].split(' ')))
    return [...rows, ...divisions.filter(([id]) => inputs.has(id))]
  }
  function build(mode, expanded = false) {
    const rows = expanded ? detailed(mode) : {lumbar, sacral, combined: all}[mode]
    const edges = rows.flatMap(([id,, inputs]) => inputs.split(' ').map(from => from + ':' + id))
    const ids = [...new Set(edges.flatMap(edge => edge.split(':')))]
    return {ids, edges, bank: [...ids, ...extras]}
  }
  function grade(model, ids, edges) {
    return {
      extra: ids.filter(id => !model.ids.includes(id)),
      missing: model.edges.filter(edge => !edges.includes(edge)),
      wrong: edges.filter(edge => !model.edges.includes(edge))
    }
  }
  const cards = all.map(([id, name, inputs, levels = inputs]) => [
    id, 'Which spinal levels contribute to the ' + name.toLowerCase() + '?', levels.split(' ').join(', ')
  ])
  for (const level of build('combined').ids.filter(id => /^[TLS]\d+$/.test(id))) {
    const targets = all.filter(([,, inputs]) => inputs.split(' ').includes(level))
    cards.push([level, 'Where do arrows from ' + level + ' go directly on the basic combined board?',
      targets.map(row => row[1]).join(' · ')])
  }
  const detailedCards = branches.map(([id,name,inputs]) => [
    'detail-' + id, 'Detailed board: what connects directly into ' + name + '?',
    inputs.split(' ').map(key => labels[key]).join(' · ')
  ])
  for(const card of [...cards,...detailedCards]){
    if(['hypogastric','detail-hypogastric','T12'].includes(card[0]))card[2]+=' · T12 contribution is variable.'
  }
  return {labels, build, grade, cards, detailedCards}
})()
if (typeof module !== 'undefined') module.exports = plexus

const plexus = (() => {
  const lumbar = [
    ['hypogastric', 'Iliohypogastric nerve', 'L1'],
    ['inguinal', 'Ilioinguinal nerve', 'L1'],
    ['genital', 'Genitofemoral nerve', 'L1 L2'],
    ['cutaneous', 'Lateral femoral cutaneous nerve', 'L2 L3'],
    ['femoral', 'Femoral nerve', 'L2 L3 L4'],
    ['obturator', 'Obturator nerve', 'L2 L3 L4']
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
  function build(mode) {
    const rows = {lumbar, sacral, combined: all}[mode]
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
  for (const level of build('combined').ids.filter(id => /^[LS]\d$/.test(id))) {
    const targets = all.filter(([,, inputs]) => inputs.split(' ').includes(level))
    cards.push([level, 'Where do arrows from ' + level + ' go directly on the combined board?',
      targets.map(row => row[1]).join(' · ')])
  }
  return {labels, build, grade, cards}
})()
if (typeof module !== 'undefined') module.exports = plexus

const anatomy = typeof module === 'undefined' ? Plexus : require('./plexus-model.js')
const nerves = anatomy.parts.filter(n=>!anatomy.nodes.some(child=>child.from.includes(n.id)))
const supplies = Object.fromEntries(nerves.map(n=>[n.id,n.levels]))

// Each step must carry this level, including the final branch.
function route(nerve, root) {
  const path = []
  let node = anatomy.byId[nerve]
  while (node && node.levels.includes(root)) {
    path.unshift(node.id)
    if (node.id === root) return path
    node = node.from.map(id=>anatomy.byId[id]).find(parent=>parent.levels.includes(root))
  }
  return null
}

if (typeof module !== 'undefined') module.exports = {supplies,route}

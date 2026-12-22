// One destination per task. The goal changes coverage, not the navigation.
function goalGames(detail){
  return [
    ['Movement flashcards','ls-cards.html?region=brachial','Recall selected muscles, nerves or contributing roots.'],
    ['Plexus construction',detail?'game.html':'core.html',
      'Place '+(detail?33:22)+' structures on a blank board and draw their connections.'],
    ['Movement → Roots · Sequential','motor.html?drill=integrated',
      'Follow movement → muscle → nerve → whole-nerve roots.'],
    ['Movement → Roots · Direct','motor.html?drill=actionRoot',
      'Match a movement directly to the combined roots of its selected muscles.'],
    ['Muscle → Roots · Direct','motor.html?drill=muscleRoot',
      'Match each muscle to its contributing spinal levels.'],
    ['Plexus · Sequential','trace.html',
      'Trace each root through the plexus to '+(detail?'terminal and collateral branches.':'the five terminal nerves.')],
    ['Named tests → Nerves & roots','named-tests.html',
      'Identify the nerve supply and root associations of each examination manoeuvre.'],
    ['Sensory atlas','sensory.html?map=explore','Compare nerves and dermatomes side by side or overlay their borders.'],
    ['Territory → Named nerve','sensory.html?map=nerve','Connect coloured skin regions to peripheral nerves.'],
    ['Territory → Root','sensory.html?map=root','Match dermatomes to spinal levels.'],
    ['Sensory localisation','sensory.html?map=localise','Identify a single pattern from a mixed bank of nerves and roots.'],
    ['Reflex atlas','reflexes.html?game=atlas','Explore tap sites and expected movements.'],
    ['Reflex → Roots','reflexes.html?game=roots','Match reflexes to spinal levels.'],
    ['Reflex → Nerve','reflexes.html?game=nerve','Identify the peripheral nerve.'],
    ['Reflex → Pathway','reflexes.html?game=path','Build the sensory and motor limbs in order.'],
  ]
}
if(typeof module!=='undefined')module.exports=goalGames
else {
  const detail=new URLSearchParams(location.search).get('track')==='detail'
  const track=detail?'detail':'essentials'
  const games=goalGames(detail)
  document.querySelector('#tracks [data-track="'+track+'"]').setAttribute('aria-current','page')
  document.getElementById('intro').textContent=detail?
    '33 plexus structures · 51 muscle entries · 5 named tests':
    '22 plexus structures · 12 representative muscle entries · 3 named tests'
  const list=document.querySelector('section')
  const search=document.querySelector('input')
  games.forEach(([title,path,hint],i)=>{
    const link=document.createElement('a')
    link.href=path+(path.includes('?')?'&':'?')+'track='+track
    const number=document.createElement('small')
    number.textContent='0'+(i+1)
    const name=document.createElement('strong')
    name.textContent=title
    const description=document.createElement('span')
    description.textContent=hint
    link.append(number,name,description)
    try{
      const completed=['Learn','Practice','Challenge'].filter(mode=>
        localStorage.getItem('neuro.track.'+track+'.'+path+'.'+mode.toLowerCase())==='complete')
      if(completed.length){
        const progress=document.createElement('span')
        progress.textContent='Completed: '+completed.join(', ')
        link.append(progress)
      }
    }catch{}
    list.append(link)
  })
  search.oninput=()=>{
    const terms=search.value.trim().toLowerCase().split(/\s+/)
    for(const link of list.children)link.hidden=!terms.every(term=>link.textContent.toLowerCase().includes(term))
    document.getElementById('empty').hidden=!!list.querySelector('a:not([hidden])')
  }
}

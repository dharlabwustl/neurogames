const params=new URLSearchParams(location.search)
const detailed=params.get('track')==='detail'
const track=detailed?'detail':'essentials'
const tracks={essentials:'Neurology Essentials',detail:'Detailed Anatomy'}
const count=detailed?33:22
const build=detailed?'game.html':'core.html'
const motor=[
  ['Movement → Muscle','actionMuscle','Identify '+(detailed?'all listed contributors.':'representative examination muscles.')],
  ['Muscle → Nerve','muscleNerve','Match each muscle to its peripheral supply.'],
  ['Movement → Nerve','actionNerve','Which nerves supply the selected muscles?'],
  ['Movement → Roots','actionRoot','Combine the roots of the selected muscles.'],
  ['Muscle → Roots','muscleRoot','Recall each muscle’s contributing levels.'],
  ['Nerve → Roots','nerveRoot','Recall whole-nerve contributions.'],
  ['Integrated motor challenge','integrated','Movement → muscle → nerve → whole-nerve roots.']
].map(([title,id,hint])=>[title,'motor.html?drill='+id,hint])
const topics={
  Plexus:[
    ['Build from scratch',build,'Place '+count+' structures on a blank board and draw every arrow.'],
    ['Connect the plexus','anatomy.html?learn','Learn a route, practice subdivisions or try the whole map.'],
    ['Arrange the plexus',detailed?'anatomy.html?arrange':'tiles.html','Place names on a connected diagram.'],
    ['Trace the nerve','trace.html',detailed?'Trace terminal and collateral branches.':'Trace the five terminal nerves.'],
    ['Pack the roots','anatomy.html?pack','Assign spinal levels to each structure.'],
    ['Follow the root','anatomy.html?follow','Find the structures carrying one root.'],
    ['Find the mistake','anatomy.html?fix','Repair incorrect arrows or spinal levels.'],
    ['Grand Challenge',build+'?grand','Build from scratch, then recall root sets.']
  ],
  Motor:motor,
  Myotomes:[
    ['Predominant roots','myotomes.html?level=Beginner','Study 13 selected muscle associations.'],
    ['Root → muscles','myotomes.html?level=Advanced','Compare muscles across peripheral nerves.'],
    ...(detailed?[['Movement → muscle → roots','myotomes.html?level=Intermediate','Trace muscle-specific contributions.']]:[])
  ],
  Sensory:[
    ['Peripheral territories','sensory.html',detailed?'Trace skin sites through cutaneous branches.':'Match five examination sites to peripheral nerves.'],
    ['Hand dermatomes','sensory.html?drill=dermatomes','Distinguish C6, C7 and C8 sensory landmarks.']
  ],
  Reflexes:[
    ['Tendon reflexes','reflexes.html',detailed?'Tap site → reflex → muscle → peripheral nerve.':'Tap site → reflex → peripheral nerve.'],
    ['Reflex → roots','reflexes.html?drill=reflexRoots','Recall key spinal levels for each reflex.']
  ],
  Localisation:[
    ['Root or peripheral nerve?','myotomes.html?level=Expert','Six cases with weakness, sensory findings and spared functions.']
  ],
  Review:[
    ['Plexus flashcards','cards.html','Shared 100-card deck.'],
    ['Muscle flashcards','muscle-cards.html','Review the full illustrated collection.'],
    ['Muscle image quiz','muscle-quiz.html','Identify muscles from illustrations.']
  ]
}
if(detailed){
  motor.push(['All motor builders','motor.html','Joint filters, plexus routes, area drills and the original Grand Challenge.'])
  topics.Review.push(['Guided placement','practice.html','Original guided rounds.'],['Core arrangement','tiles.html','Review the original 22 structures.'])
}
const topic=Object.hasOwn(topics,params.get('topic'))?params.get('topic'):'Plexus'
function tab(container,title,key,group){
  const a=document.createElement('a')
  a.textContent=title
  a.href='?track='+key+'&topic='+group
  if(key===track && group===topic)a.setAttribute('aria-current','page')
  document.getElementById(container).append(a)
}
for(const [key,title] of Object.entries(tracks))tab('tracks',title,key,topic)
for(const key of Object.keys(topics))tab('topics',key,track,key)
document.getElementById('intro').textContent=detailed?
  'Explore 33 plexus structures, collateral branches and 51 muscle entries.':
  'Start with the 22 core structures or choose a clinical examination topic.'
const search=document.querySelector('input')
function render(){
  const list=document.querySelector('section')
  list.replaceChildren()
  const term=search.value.trim().toLowerCase()
  for(const [group,items] of Object.entries(topics)){
    for(const [name,path,hint] of items){
      if(term?!term.split(/\s+/).every(t=>(group+' '+name+' '+hint).toLowerCase().includes(t)):group!==topic)continue
      const link=document.createElement('a')
      link.href=path+(path.includes('?')?'&':'?')+'track='+track+'&topic='+group
      const title=document.createElement('strong'),description=document.createElement('span')
      title.textContent=name
      description.textContent=hint
      link.append(title,description)
      try{
        const completed=['Learn','Practice','Challenge'].filter(mode=>
          localStorage.getItem('neuro.track.'+track+'.'+path+'.'+mode.toLowerCase())==='complete')
        if(completed.length){
          const progress=document.createElement('small')
          progress.textContent='Completed: '+completed.join(', ')
          link.append(progress)
        }
      }catch{}
      list.append(link)
    }
  }
  if(!list.children.length)list.textContent='No games found. Try a movement, nerve or root topic.'
}
search.oninput=render
render()

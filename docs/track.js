// Track context is local to this link, never a global preference across tabs.
(()=>{
  const query=new URLSearchParams(location.search)
  const track=query.get('track')
  if(!['essentials','detail'].includes(track)||query.has('region')&&location.pathname.endsWith('anatomy.html'))return
  const topic=query.get('topic')||'Plexus'
  const context='track='+track+'&topic='+encodeURIComponent(topic)
  const back=document.querySelector('a[href="brachial-plexus.html"]')||document.createElement('a')
  back.href='brachial-plexus.html?'+context
  back.textContent='← '+(track==='detail'?'Detailed Anatomy':'Neurology Essentials')+' · '+topic
  if(!back.isConnected){
    back.style.cssText='display:inline-block;color:#83ecd2;padding:.6rem 0'
    document.body.prepend(back)
  }
  if(document.querySelector('#app')&&back.closest('nav')){
    back.closest('nav').replaceChildren(back)
    const phase=document.querySelector('body > small')
    if(phase)phase.hidden=true
  }
  const deckBuild=document.querySelector('a[href="./"]')
  if(deckBuild && location.pathname.endsWith('/cards.html'))deckBuild.href=track==='detail'?'game.html':'core.html'
  for(const a of document.querySelectorAll('a[href]')){
    const path=a.getAttribute('href')
    if(!/^(anatomy|core|game|motor|tiles|trace|muscle-cards|muscle-quiz|cards|practice|myotomes)\.html(\?|$)/.test(path)||path.includes('track='))continue
    if(track==='essentials' && path==='game.html')continue
    a.href=path+(path.includes('?')?'&':'?')+context
  }
})()

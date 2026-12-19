// Goal pages return to the same six games, without legacy cross-links.
(()=>{
  const query=new URLSearchParams(location.search)
  const track=query.get('track')
  if(!['essentials','detail'].includes(track)||query.has('region')&&location.pathname.endsWith('anatomy.html'))return
  const back=document.querySelector('a[href="brachial-plexus.html"]')||document.createElement('a')
  back.href='brachial-plexus.html?track='+track
  back.textContent='← '+(track==='detail'?'Anatomy goal':'Neurology goal')
  if(!back.isConnected){
    back.style.cssText='display:inline-block;color:#83ecd2;padding:.6rem 0'
    document.body.prepend(back)
  }
  if(document.querySelector('#app')&&back.closest('nav'))back.closest('nav').replaceChildren(back)
  if(document.getElementById('grid')){
    for(const link of document.querySelectorAll('a[href]')){
      if(link!==back && /^(cards|tiles|game|core)\.html/.test(link.getAttribute('href')))link.remove()
    }
  }
})()

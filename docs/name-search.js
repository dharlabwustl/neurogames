function matchesName(name, query) {
  const text = name.toLowerCase()
  return query.trim().toLowerCase().split(/\s+/).every(term=>text.includes(term))
}

function attachNameSearch(bank) {
  const input = document.createElement('input')
  input.type = 'search'
  input.placeholder = bank.dataset.search
  input.setAttribute('aria-label',input.placeholder)
  input.setAttribute('aria-controls',bank.id)
  const status = document.createElement('small')
  status.setAttribute('role','status')
  const bar = document.createElement('div')
  bar.className = 'name-search'
  bar.append(input,status)
  bank.before(bar)
  function filter() {
    const buttons = [...bank.querySelectorAll('button')]
    bar.hidden = bank.id==='choices' && buttons.length<=2
    if (bar.hidden) input.value=''
    let count=0
    for (const button of buttons) {
      button.hidden = !matchesName(button.textContent,input.value)
      if (!button.hidden) count++
    }
    status.textContent = !input.value.trim() ? '' : count ? 'Matches: '+count : 'No matches. Try another search.'
  }
  input.oninput=filter
  bank.addEventListener('click',event=>{
    if (event.target.closest('button')) {
      input.value=''
      filter()
    }
  })
  // The builders replace their buttons after placement, undo and restart.
  new MutationObserver(filter).observe(bank,{childList:true,subtree:true})
  filter()
}
if (typeof module!=='undefined') module.exports=matchesName
else document.querySelectorAll('[data-search]').forEach(attachNameSearch)

const search=new URLSearchParams(location.search)
const selectors=['filter','topic']

for(const group of document.querySelectorAll('[data-switch]')){
  const key=group.dataset.switch||'select'
  selectors.push(key)
  const buttons=group.querySelectorAll('[data-'+key+']')
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const b of buttons)b.setAttribute('aria-pressed',b===button)
    for(const p of group.querySelectorAll('[data-panel]'))p.hidden=p.dataset.panel!==button.dataset[key]
  })
}
const filters=document.querySelectorAll('[data-filter]')
const topics=document.querySelectorAll('[data-topic]')
for(const button of topics)button.addEventListener('click',()=>{
  for(const other of topics)other.setAttribute('aria-pressed',other===button)
  for(const entry of document.querySelectorAll('[data-subject]')){
    entry.hidden=button.dataset.topic!=='all'&&entry.dataset.subject!==button.dataset.topic
    if(entry.hidden)entry.open=false
  }
})
for(const f of filters)f.addEventListener('click',()=>{
  for(const b of filters)b.setAttribute('aria-pressed',f===b)
  for(const d of document.querySelectorAll('[data-role]')){
    d.hidden=f.dataset.entries?!f.dataset.entries.split(',').includes(String(+d.id.slice(5)-1)):f.dataset.filter!=='-1'&&d.dataset.role!==f.dataset.filter
    if(d.hidden)d.open=false
  }
})
document.getElementById('print')?.addEventListener('click',()=>window.print())
// Keep the active comparison or portfolio filter when switching languages.
for(const selector of selectors){
  if(!search.has(selector))continue
  const controls=[...document.querySelectorAll('[data-'+selector+']')]
  controls.find(control=>control.dataset[selector]===search.get(selector))?.click()
}
function openFragment(){
  let el=document.getElementById(location.hash.slice(1))
  if(!el||el.tagName!=='DETAILS')return
  if(el.hidden)(el.hasAttribute('data-subject')?topics:filters)[0]?.click()
  el.open=true
  const parent=el.parentElement.closest('details')
  if(parent)parent.open=true
  el.scrollIntoView()
}
openFragment()
window.addEventListener('hashchange',openFragment)
let lastRead=null
for(const entry of document.querySelectorAll('details[id]')){
  entry.addEventListener('toggle',()=>{if(entry.open)lastRead=entry})
}
document.querySelector('.lang').addEventListener('click',e=>{
  const a=e.currentTarget
  const current=new URL(a.href)
  for(const selector of selectors){
    const button=document.querySelector('[data-'+selector+'][aria-pressed=true]')
    if(button)current.searchParams.set(selector,button.dataset[selector])
  }
  a.href=current.href
  const expanded=lastRead?.open&&!lastRead.hidden?lastRead:document.querySelector('details[id][open]:not([hidden])')
  const fragment=document.getElementById(location.hash.slice(1))
  a.hash=expanded?.id||(fragment?.tagName==='DETAILS'?'':location.hash)
})

// A fragment keeps both the story and the stop shareable, even from a local file.
const journey=document.getElementById('journey')
if(journey){
  const stops=[...journey.querySelectorAll('[data-stop]')]
  const lenses=[...journey.querySelectorAll('[data-lens]')]
  const tickets=[...journey.querySelectorAll('[data-station]')]
  const back=journey.querySelector('[data-ride="-1"]')
  const forward=journey.querySelector('[data-ride="1"]')
  let view='all', index=0
  function showStation(){
    const [track,station]=location.hash.slice(1).split('/')
    view=lenses.find(b=>b.dataset.lens===track)?.dataset.lens||'all'
    index=Math.max(0,stops.findIndex(b=>b.dataset.stop===station))
    journey.dataset.view=view
    lenses.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lens===view))
    stops.forEach((stop,i)=>{
      if(index===i)stop.setAttribute('aria-current','step')
      else stop.removeAttribute('aria-current')
      stop.classList.toggle('past',i<index)
      tickets[i].hidden=index!==i
      tickets[i].querySelectorAll('[data-story]').forEach(el=>el.hidden=el.dataset.story!==view)
    })
    document.getElementById('counter').textContent=String(index+1).padStart(2,'0')
    back.disabled=index===0
    forward.disabled=index===stops.length-1
    document.querySelector('.lang').hash=location.hash
  }
  const travel=(track,i)=>{
    if(!stops[i])return
    location.hash=track+'/'+stops[i].dataset.stop
    showStation()
  }
  lenses.forEach(b=>b.addEventListener('click',()=>travel(b.dataset.lens,index)))
  stops.forEach((b,i)=>{
    b.addEventListener('click',()=>travel(view,i))
    b.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
      const to={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:stops.length-1}[e.key]
      if(!stops[to])return
      e.preventDefault()
      travel(view,to)
      stops[to].focus()
    })
  })
  for(const b of [back,forward])b.addEventListener('click',event=>{
    travel(view,index+Number(b.dataset.ride))
    const selector=journey.querySelector('.route-selector')
    if(selector.getBoundingClientRect().top<0){
      selector.scrollIntoView({block:'start'})
      if(event.detail===0)stops[index].focus()
    }else if(b.disabled)(b===back?forward:back).focus()
  })
  window.addEventListener('hashchange',showStation)
  showStation()
}

const search=new URLSearchParams(location.search)

for(const group of document.querySelectorAll('[data-switch]')){
  const buttons=group.querySelectorAll('[data-select]')
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const b of buttons)b.setAttribute('aria-pressed',b===button)
    for(const p of group.querySelectorAll('[data-panel]'))p.hidden=p.dataset.panel!==button.dataset.select
  })
}
const filters=document.querySelectorAll('[data-filter]')
for(const f of filters)f.addEventListener('click',()=>{
  for(const b of filters)b.setAttribute('aria-pressed',f===b)
  let first=true
  for(const d of document.querySelectorAll('[data-role]')){
    d.hidden=f.dataset.entries?!f.dataset.entries.split(',').includes(String(+d.id.slice(5)-1)):f.dataset.filter!=='-1'&&d.dataset.role!==f.dataset.filter
    d.open=first&&!d.hidden
    if(!d.hidden)first=false
  }
})
document.getElementById('print')?.addEventListener('click',()=>window.print())
// Keep the active comparison or portfolio filter when switching languages.
for(const selector of ['select','filter']){
  if(!search.has(selector))continue
  const controls=[...document.querySelectorAll('[data-'+selector+']')]
  controls.find(control=>control.dataset[selector]===search.get(selector))?.click()
}
function openFragment(){
  let el=document.getElementById(location.hash.slice(1))
  if(!el||el.tagName!=='DETAILS')return
  if(el.hidden)filters[0]?.click()
  el.open=true
  const parent=el.parentElement.closest('details')
  if(parent)parent.open=true
  el.scrollIntoView()
}
openFragment()
window.addEventListener('hashchange',openFragment)
document.querySelector('.lang').addEventListener('click',e=>{
  const a=e.currentTarget
  const current=new URL(a.href)
  for(const selector of ['select','filter']){
    const button=document.querySelector('[data-'+selector+'][aria-pressed=true]')
    if(button)current.searchParams.set(selector,button.dataset[selector])
  }
  a.href=current.href
  const expanded=[...document.querySelectorAll('details[id][open]')].find(d=>d.getBoundingClientRect().bottom>0&&d.getBoundingClientRect().top<innerHeight)
  a.hash=expanded?.id||location.hash
})

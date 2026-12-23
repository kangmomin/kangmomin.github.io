import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
const root=path.resolve(process.argv[2]||'dist')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const errors=[],warnings=[],urls=new Set()
async function checkWorkflow(p,language){
  await p.locator('.field-link').click()
  assert.equal(new URL(p.url()).hash,'#workflow')
  const values=key=>p.locator('#workflow [data-panel="'+key+'"]:visible dd').allTextContents()
  assert.deepEqual(await values('cost'),['$29.7','$12.7','$39.7','$41.3'])
  assert.deepEqual(await values('ci'),['36%','50%','8%','0%'])
  await p.locator('[data-effort=tokens]').click()
  assert.deepEqual(await values('tokens'),['63M','30M','82M','101M'])
  await p.locator('[data-outcome=merged]').click()
  assert.deepEqual(await values('merged'),['64%','62%','92%','100%'])
  await p.locator('[data-effort=minutes]').press('Enter')
  await p.locator('[data-outcome=fix]').press('Space')
  assert.deepEqual(await values('minutes'),[65,51,88,60].map(n=>n+(language?' min':'분')))
  assert.deepEqual(await values('fix'),['27%','0%','77%','5%'])
  assert.equal(await p.locator('#workflow [data-panel]:visible').count(),2)
  assert.equal(await p.locator('#workflow-data[open]').count(),0)
  await p.locator('#workflow-data summary').click()
  assert.match(await p.locator('#ci-sample').innerText(),/19.*18/)
  assert.deepEqual(await p.locator('.pr-evidence tbody tr:first-child td').allTextContents(),['11','8','13','19'])
  assert.deepEqual(await p.locator('.pr-usage dd').allTextContents(),['$5,620',language?'11.6B':'116억','277','828'])
  const violations=await p.evaluate(async()=>(await window.axe.run('#workflow')).violations.map(v=>v.id))
  assert.deepEqual(violations,[])
}
const test=async(language,route)=>{
  const addr=pathToFileURL(path.join(root,language,route,'index.html')).href
  const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(addr)
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(200)
  assert.equal(await p.locator('html').getAttribute('lang'),language||'ko')
  assert.equal(await p.locator('h1').count(),1)
  assert((await p.title()).includes('kangmomin'))
  assert.equal(await p.locator('.top .brand span').textContent(),'kangmomin')
  assert.doesNotMatch(await p.locator('body').innerText(),/momin[ -]city/i)
  if(!route)assert.equal(await p.locator('h1').innerText(),'kangmomin.')
  if(route==='roadmap')assert.equal(await p.locator('a[href="https://github.com/kangmomin/kangmomin.github.io"]').count(),1)
  for(const href of await p.locator('a[href],link[href],script[src]').evaluateAll(els=>els.map(e=>e.href||e.src))){
    if(href.startsWith('file:')){
      assert(fs.existsSync(fileURLToPath(href)),href)
      const fragment=new URL(href).hash.slice(1)
      if(fragment&&!fragment.includes('/'))assert(fs.readFileSync(fileURLToPath(href),'utf8').includes('id="'+fragment+'"'),href)
    }
    else urls.add(href)
  }
  await p.addScriptTag({path:path.resolve('node_modules/axe-core/axe.min.js')})
  const issues=await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,4).map(n=>n.target.join(' '))]))
  if(issues.length)warnings.push([language,route,issues])
  if(!route){
    assert.equal(await p.locator('.fallback').count(),0,'WebGL initialization')
    assert.equal(await p.locator('.pin').count(),3)
    assert(await p.locator('.road-link').isVisible())
    const start=await p.locator('.pin').first().getAttribute('style')
    await p.locator('#next').click()
    await p.waitForFunction(previous=>document.querySelector('.pin')?.getAttribute('style')!==previous,start,{timeout:10000})
    assert.notEqual(start,await p.locator('.pin').first().getAttribute('style'))
    await p.locator('#motion').click()
    assert.equal(await p.locator('#motion.paused').count(),0)
    await p.locator('#motion').click()
    await p.mouse.move(380,480)
    await p.mouse.down()
    await p.mouse.move(720,490,{steps:4})
    await p.mouse.up()
    assert.equal(p.url(),addr)
  }else if(route==='career'||route==='lab'){
    for(let i=0;i<4;i++){
      await p.locator('[data-select]').nth(i).click()
      const value=['107.4','107.2','108.9','78.8']
      const cost=['$1.08','$9.52','$4.60','$10.20']
      const visible=p.locator('.intro [data-panel]:visible')
      assert.equal(await visible.count(),1)
      assert((await visible.innerText()).includes((route==='lab'?cost:value)[i]))
    }
    if(route==='lab')await checkWorkflow(p,language)
    const entries=p.locator('[data-subject]')
    assert.equal(await entries.count(),route==='career'?16:14)
    assert.equal(await p.locator('[data-subject][open]').count(),0)
    for(const control of await p.locator('[data-topic]').all()){
      await control.click()
      assert.equal(await p.locator('[data-subject]:visible').count(),Number(await control.locator('small').textContent()))
    }
    await p.locator('[data-topic="all"]').click()
    for(const entry of await entries.all()){
      await entry.locator('summary').click()
      assert.equal(await entry.locator('dd:visible').count(),4)
      await entry.locator('summary').click()
    }
    await entries.last().locator('summary').click()
  }else if(route==='studio'){
    const counts=[9,7,1,1,3,4,2]
    for(const [i,n] of counts.entries()){
      await p.locator('.filters button').nth(i).click()
      assert.equal(await p.locator('[data-role]:visible').count(),n)
      assert.equal(await p.locator('[data-role][open]').count(),0)
      const example=p.locator('[data-role]:visible').first()
      await example.locator('summary').click()
      assert(await example.locator('.detail').isVisible())
      await example.locator('summary').click()
    }
  }else if(route==='roadmap'){
    const keys=['all','career','lab','studio']
    const arrow=p.locator('[data-ride="1"]')
    assert(await p.locator('[data-ride="-1"]').isDisabled())
    const stops=p.locator('button[data-stop]')
    assert.equal(await stops.count(),10)
    for(let i=0;i<10;i++){
      await stops.nth(i).click()
      const texts=new Set()
      for(const key of keys){
        await p.locator('[data-lens="'+key+'"]').click()
        const active=p.locator('[data-story]:visible')
        assert.equal(await active.count(),1)
        assert.equal(await active.getAttribute('data-story'),key)
        assert.equal(new URL(p.url()).hash,'#'+key+'/'+await stops.nth(i).getAttribute('data-stop'))
        texts.add(await active.locator('p').textContent())
      }
      assert.equal(texts.size,4)
    }
    assert(await arrow.isDisabled())
    await stops.last().press('Home')
    await arrow.click()
    assert.equal(await p.locator('.rail [aria-current]').getAttribute('data-stop'),'web')
    await p.locator('[data-ride="-1"]').click()
    await stops.first().press('End')
    assert.equal(await p.locator('.rail [aria-current]').getAttribute('data-stop'),'now')
  }else if(route==='resume'){
    await p.evaluate(()=>{window.print=()=>{window.printed=true}})
    await p.locator('#print').click()
    assert(await p.evaluate(()=>window.printed))
  }
  for(const [width,height] of [[320,580],[390,844],[812,375],[768,1024],[1366,768],[1920,820]]){
    await p.setViewportSize({width,height})
    const sw=await p.evaluate(()=>document.documentElement.scrollWidth)
    assert(sw<=width+1,addr+' '+width+' scroll '+sw)
    assert(await p.locator('.lang').evaluate(a=>a.offsetHeight<=40),'Language link wraps at '+width)
    if(route==='lab'){
      const widths=await p.locator('#workflow table').evaluate(el=>[el.scrollWidth,el.parentElement.clientWidth])
      assert(widths[0]<=widths[1]+1,'PR comparison table at '+width)
    }
    if(!route){
      for(let j=0;j<6;j++){
        await p.keyboard.press('ArrowRight')
        await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
        const bad=await p.evaluate(()=>{
          const boxes=[...document.querySelectorAll('.pin,.hero,.dock')].map(e=>e.getBoundingClientRect())
          return boxes.slice(0,3).some((a,i)=>a.left<0||a.right>innerWidth+1||boxes.slice(i+1).some(b=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top))
        })
        if(bad)warnings.push([language,width,height,'pin overlap',j,await p.locator('.pin,.hero,.dock').evaluateAll(items=>items.map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)}))])
      }
    }
  }
  await p.locator('.lang').click()
  await p.waitForLoadState('domcontentloaded')
  assert.equal(await p.locator('html').getAttribute('lang'),language?'ko':'en')
  if(route==='roadmap')assert.equal(new URL(p.url()).hash,'#studio/now')
  if(route==='career'||route==='lab'){
    assert.equal(new URL(p.url()).hash,route==='career'?'#case-16':'#trip')
    assert.equal(await p.locator('[data-subject][open]').count(),1)
  }
  if(route==='lab'){
    assert.equal(await p.locator('[data-panel=minutes]:visible,[data-panel=fix]:visible').count(),2)
    await p.locator('#workflow-data summary').click()
    await p.locator('.lang').click()
    await p.waitForSelector('#workflow-data[open]')
    assert.equal(new URL(p.url()).hash,'#workflow-data')
  }
  if(['career','lab','studio'].includes(route)){
    await p.locator('.road-link').click()
    assert.equal(await p.locator('#journey').getAttribute('data-view'),route)
    if(route==='lab'){
      await p.locator('[data-stop=now]').click()
      await p.locator('.evidence a[href$="#workflow"]:visible').click()
      await p.waitForSelector('#workflow')
      assert.equal(new URL(p.url()).hash,'#workflow')
    }
  }
  await p.close()
  console.log(language||'ko',route||'city','OK')
}
try{
 for(const l of ['','en'])for(const route of ['roadmap','career','lab','studio','resume',''])await test(l,route)
 const p=await browser.newPage()
 await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k.startsWith('webgl')?null:get.call(this,k,...a)}})
 for(const lang of ['','en'])for(const route of ['','roadmap','lab','studio','resume','career']){
   const state=route==='roadmap'?'#lab/now':route==='lab'?'?effort=minutes&outcome=fix#workflow-data':'?ref=portfolio'
   const dest=pathToFileURL(path.join(root,lang,route,'index.html')).href+state
   await p.goto(pathToFileURL(path.join(root,'momin-city',lang,route,'index.html')).href+state,{waitUntil:'commit'})
   await p.waitForURL(dest)
   if(route==='roadmap')assert.equal(await p.locator('.rail [aria-current]').getAttribute('data-stop'),'now')
   if(route==='lab')await p.waitForSelector('#workflow-data[open]')
 }
 console.log('12 previous addresses OK')
 for(const lang of ['','en']){
   const pageUrl=route=>pathToFileURL(path.join(root,lang,route,'index.html')).href
   await p.setViewportSize({width:320,height:580})
   await p.goto(pageUrl(''))
   await p.locator('.quick a[href$="resume/index.html"]').click()
   assert.equal(p.url(),pageUrl('resume'))
   await p.goto(pageUrl(''))
   await p.locator('.quick a[href$="#harness"]').click()
   await p.waitForSelector('#harness[open] summary')
   assert.equal(p.url(),pageUrl('lab')+'#harness')
   await p.evaluate(()=>document.fonts.ready)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   await p.locator('.lang').click()
   await p.waitForSelector('#harness[open] summary')
   assert.equal(await p.locator('html').getAttribute('lang'),lang?'ko':'en')
   assert.equal(new URL(p.url()).hash,'#harness')
   for(const room of ['career','lab','studio']){
     await p.goto(pageUrl(room))
     const links=p.locator('.reading a')
     assert.equal(await links.count(),3)
     for(const link of await links.all()){
       const id=await link.getAttribute('href')
       await link.click()
       await p.waitForSelector(id+'[open]')
     }
   }
 }
 console.log('Reading paths and bilingual harness study OK')
 await p.goto(pathToFileURL(path.join(root,'index.html')).href)
 await p.waitForSelector('.fallback')
 await p.locator('.shortcuts a').nth(2).click()
 assert(p.url().includes('studio/index.html'))
 console.log('No WebGL navigation OK',urls.size,'external URLs')
 console.log('Review',JSON.stringify(warnings))
 assert.deepEqual(errors,[])
 assert.deepEqual(warnings,[])
}finally{await browser.close()}

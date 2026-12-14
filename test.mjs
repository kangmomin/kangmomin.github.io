import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
const root=path.resolve(process.argv[2]||'dist')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const errors=[],warnings=[],urls=new Set()
const test=async(language,route)=>{
  const addr=pathToFileURL(path.join(root,language,route,'index.html')).href
  const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(addr)
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(200)
  assert.equal(await p.locator('html').getAttribute('lang'),language||'ko')
  assert.equal(await p.locator('h1').count(),1)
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
    await p.waitForTimeout(150)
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
      const visible=p.locator('[data-panel]:visible')
      assert.equal(await visible.count(),1)
      assert((await visible.innerText()).includes((route==='lab'?cost:value)[i]))
    }
    const entries=p.locator('[data-subject]')
    assert.equal(await entries.count(),route==='career'?14:9)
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
    const counts=[7,5,1,1,2,4,2]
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
    assert.equal(new URL(p.url()).hash,route==='career'?'#case-14':'#trip')
    assert.equal(await p.locator('[data-subject][open]').count(),1)
  }
  if(['career','lab','studio'].includes(route)){
    await p.locator('.road-link').click()
    assert.equal(await p.locator('#journey').getAttribute('data-view'),route)
  }
  await p.close()
  console.log(language||'ko',route||'city','OK')
}
try{
 for(const l of ['','en'])for(const route of ['roadmap','career','lab','studio','resume',''])await test(l,route)
 const p=await browser.newPage()
 await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k.startsWith('webgl')?null:get.call(this,k,...a)}})
 await p.goto(pathToFileURL(path.join(root,'index.html')).href)
 await p.waitForSelector('.fallback')
 await p.locator('.shortcuts a').nth(2).click()
 assert(p.url().includes('studio/index.html'))
 console.log('No WebGL navigation OK',urls.size,'external URLs')
 console.log('Review',JSON.stringify(warnings))
 assert.deepEqual(errors,[])
 assert.deepEqual(warnings,[])
}finally{await browser.close()}

import * as T from 'three'
import { makeTown } from './model.js'
const $=s=>document.querySelector(s)
const map=$('#map'), pins=[...document.querySelectorAll('.pin')]
function fallback(){
  document.body.classList.add('fallback')
  for(const p of pins)p.removeAttribute('style')
  map.querySelector('canvas').hidden=true
}
try{start()}catch(error){console.warn('Static city', error);fallback()}
function start(){
  const canvas=map.querySelector('canvas')
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'})
  renderer.setClearColor(0,0)
  const scene=new T.Scene()
  const cam=new T.OrthographicCamera(-16,16,10,-10,.1,126)
  const {town,landmarks,traffic}=makeTown(scene)
  const destinations=[...landmarks,traffic[0][0]]
  const links=[...pins,$('.road-link')]
  // The far edge of the model blends into the illustrated skyline.
  const screenHeight={value:1}
  const fade=shader=>{
    shader.uniforms.screenHeight=screenHeight
    shader.fragmentShader="uniform float screenHeight;\n"+shader.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
      float depthFade = smoothstep(0.382,0.563,1.0 - gl_FragCoord.y/screenHeight);
      if(depthFade<0.002) discard;
      gl_FragColor.a *= depthFade;`)
  }
  for(const mesh of [town,...traffic.map(([mesh])=>mesh)]){
    mesh.material.transparent=true
    mesh.renderOrder=mesh===town?-2:-1
    mesh.material.onBeforeCompile=fade
  }
  scene.fog=new T.Fog(0x75466c,44,60)
  const ray=new T.Raycaster(),cursor=new T.Vector2()
  const motion=$('#motion'),mq=matchMedia('(prefers-reduced-motion: reduce)')
  let paused=mq.matches, w,h,vw,vh,ratio,lift,spin=.158,target=spin,drag=null,last=0,elapsed=0,frame=0,lost=false
  function refresh(){
    if(!frame&&!document.hidden&&!lost) frame=requestAnimationFrame(draw)
  }
  function resize(){
    w=map.clientWidth;h=map.clientHeight;ratio=w/h
    vw=Math.max(29, Math.min(41,30+Math.max(0,ratio-1.6)*14))
    vh=vw/ratio
    // Keep the landmarks legible on tall phones without cutting off the outer two.
    lift=Math.min(1.6,Math.max(1,1.28/ratio))
    for(const mesh of landmarks)mesh.scale.y=lift
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,2100/w))
    renderer.setSize(w,h,false);screenHeight.value=canvas.height
    Object.assign(cam,{left:-vw/2,right:vw/2,top:vh/2,bottom:-vh/2})
    cam.updateProjectionMatrix()
    position();refresh()
  }
  function position(){
    const pitch=.39+Math.max(0,1.25-ratio)*.28
    const y=vh*(ratio<.85?.116:.177)/Math.cos(pitch)
    cam.position.set(41*Math.cos(pitch)*Math.sin(spin),41*Math.sin(pitch)+y,41*Math.cos(pitch)*Math.cos(spin))
    cam.lookAt(0,y,0);cam.updateMatrixWorld()
    const points=[[-8.2,4.58,0],[0,4.62,-1.44],[8.2,4.03,.35]].map(([x,b,z],i)=>{
      const v=new T.Vector3(x,b*lift,z).project(cam)
      const pin=pins[i],px=(v.x+1)*w/2,py=(1-v.y)*h/2
      const width=pin.offsetWidth, height=pin.offsetHeight
      return {x:px,y:py,top:py-(ratio<.85?24:32),left:px,width,height,pin}
    })
    points.sort((a,b)=>a.left-b.left)
    const pad=w<560?5:12, hero=$('.hero').getBoundingClientRect()
    const top=hero.bottom-map.getBoundingClientRect().top+12
    const bottom=$('.dock').getBoundingClientRect().top-map.getBoundingClientRect().top-8
    // Clamp vertical positions before resolving collisions. Check every pair,
    // because the far and near buildings can project onto the same column.
    for(const p of points){
      p.top=Math.max((p.left-p.width/2>hero.right+pad*2?Math.max(85,h*.15):top)+p.height,Math.min(bottom,p.top))
      p.left=Math.max(p.width/2+pad,Math.min(w-p.width/2-pad,p.left))
    }
    for(let i=0;i<points.length;i++){
      const p=points[i]
      for(const prev of points.slice(0,i)){
        if(Math.abs(prev.top-p.top)>Math.max(prev.height,p.height)+pad)continue
        p.left=Math.max(p.left,prev.left+(prev.width+p.width)/2+pad)
      }
    }
    for(let i=points.length-1;i>=0;i--){
      const p=points[i]
      p.left=Math.min(w-p.width/2-pad,p.left)
      for(const next of points.slice(i+1)){
        if(Math.abs(next.top-p.top)>Math.max(next.height,p.height)+pad)continue
        p.left=Math.min(p.left,next.left-(next.width+p.width)/2-pad)
      }
      if(p.left-p.width/2<hero.right+pad)p.top=Math.max(top+p.height,p.top)
    }
    for(const p of points){
      const dx=p.x-p.left,dy=p.y-p.top
      Object.assign(p.pin.style,{left:p.left+'px',top:p.top+'px'})
      p.pin.style.setProperty('--line',Math.hypot(dx,dy)+'px')
      p.pin.style.setProperty('--tilt',Math.atan2(-dx,dy)+'rad')
    }
  }
  function draw(now){
    frame=0
    const dt=last?Math.min(.08,(now-last)/1000):0
    last=now
    const turning=Math.abs(target-spin)>.0001
    if(turning){
      spin+=paused||drag?target-spin:(target-spin)*Math.min(1,.055+dt*11)
      position()
    }
    if(!paused)elapsed+=dt
    for(const [mesh,x,speed,width] of traffic)mesh.position.x=((x+elapsed*speed+width/2)%width+width)%width-width/2
    renderer.render(scene,cam)
    if(turning||!paused)refresh()
  }
  function setMotion(off){
    paused=off
    motion.classList.toggle('paused',paused)
    motion.setAttribute('aria-label',paused?motion.dataset.start:motion.dataset.stop)
    refresh()
  }
  const move=delta=>{target+=delta;refresh()}
  $('#prev').onclick=()=>move(-Math.PI/6)
  $('#next').onclick=()=>move(Math.PI/6)
  motion.onclick=()=>setMotion(!paused)
  mq.addEventListener('change',()=>setMotion(mq.matches))
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-Math.PI/6:Math.PI/6)}
  })
  function hit(e){
    const r=map.getBoundingClientRect()
    cursor.set((e.clientX-r.left)/w*2-1,1-(e.clientY-r.top)/h*2)
    ray.setFromCamera(cursor,cam)
    return destinations.indexOf(ray.intersectObjects(destinations,false)[0]?.object)
  }
  function hover(i){
    pins.forEach((pin,j)=>pin.classList.toggle('active',i===j))
    links[3].classList.toggle('active',i===3)
    map.classList.toggle('target',i>=0)
  }
  for(const a of document.querySelectorAll('.shortcuts a')){
    a.onpointerenter=()=>hover(+a.dataset.id);a.onpointerleave=()=>hover(-1)
  }
  map.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    drag={x:e.clientX,y:e.clientY,angle:spin,moved:false}
    target=spin;map.setPointerCapture(e.pointerId);map.classList.add('grabbing');hover(-1)
  }
  map.onpointermove=e=>{
    if(!e.isPrimary)return
    if(!drag){hover(hit(e));return}
    const dx=e.clientX-drag.x
    if(Math.hypot(dx,e.clientY-drag.y)>6)drag.moved=true
    if(drag.moved){target=drag.angle-dx/w*4.7;refresh()}
  }
  map.onpointerleave=()=>hover(-1)
  map.onpointerup=e=>{
    if(!drag||!e.isPrimary)return
    if(!drag.moved)links[hit(e)]?.click()
    drag=null;map.classList.remove('grabbing')
  }
  map.onpointercancel=()=>{drag=null;map.classList.remove('grabbing')}
  document.addEventListener('visibilitychange',()=>{last=0;refresh()})
  canvas.addEventListener('webglcontextlost',()=>{lost=true;cancelAnimationFrame(frame);fallback()})
  new ResizeObserver(resize).observe(map)
  document.fonts.ready.then(resize)
  resize();setMotion(paused)
}

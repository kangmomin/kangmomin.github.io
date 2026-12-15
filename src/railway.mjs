import { stations } from './stations.mjs'
const number=n=>String(n).padStart(2,'0')

// An elevated rail line sits in front of two layers of the city at sunset.
function viaduct(){
 let seed=97
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const buildings=Array.from({length:2},(_,layer)=>{
    let line=''
    for(let x=0;x<960;x+=27){
      const h=Math.round(random()*90+23+layer*21)
      const y=296-h
      let windows=''
      for(let i=1;i*10<h;i++){
        for(let j=0;j<3;j++)if(random()>.58)windows+=`<rect x="${x+j*7+4}" y="${y+i*10}" width="4" height="3"/>`
      }
      line+=`<rect x="${x}" y="${y}" width="29" height="${h}"/><rect x="${x+4}" y="${y-7}" width="14" height="9"/><g fill="#ffb07d" opacity=".65">${windows}</g>`
    }
    return `<g fill="${layer?'#413557':'#a65674'}" transform="translate(0 ${layer?38:-26})">${line}</g>`
 }).join('')
 const carriage=Array.from({length:3},(_,k)=>`<g transform="translate(${k*142} 0)">
   <rect y="3" width="144" height="24" fill="#211d37"/><rect x="22" y="-6" width="83" height="7" rx="3" fill="#98839a"/>
   <rect width="139" height="33" fill="#ffe8bd" rx="5"/><rect y="22" width="139" height="6" fill="#ff634d"/>
   <g fill="#242039"><circle cx="17" cy="34" r="5"/><circle cx="120" cy="34" r="5"/></g>
   ${Array.from({length:8},(_,j)=>`<g transform="translate(${j*17+3} 5)"><rect width="13" height="${j===1||j===6?27:14}" rx="2" fill="#52405a"/><rect x="2" y="2" width="9" height="9" fill="${j%2?'#ffb56a':'#ffe484'}"/></g>`).join('')}
 </g>`).join('')
 return `<svg class="rail-art" viewBox="0 0 960 320" aria-hidden="true">
 <defs><linearGradient id="evening" x2="0" y2="1"><stop stop-color="#33294c"/><stop offset=".54" stop-color="#c66075"/><stop offset="1" stop-color="#ff9a64"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffdd86"/><stop offset="1" stop-color="#ff945c" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#evening)" d="M0 0h960v320H0z"/>
 <circle cx="685" cy="150" r="212" fill="url(#glow)"/><circle cx="685" cy="150" r="85" fill="#ffdc91"/>
 ${Array.from({length:37},()=>`<circle cx="${Math.floor(random()*960)}" cy="${Math.floor(random()*135)}" r="${random()+.4}" fill="#fff4d6" opacity=".78"/>`).join('')}
 <path fill="#ffad8e" opacity=".57" d="M378 103h247l-64-6-48-2-33-5-35 6Zm284 35h211l-42-7-33 2-40-6Zm-331 3h129l-62-8Z"/>
 ${buildings}
 <g transform="rotate(-4 700 230)">
 <g stroke="#28213e" fill="none"><path d="M0 45Q222 130 450 84T910 84l130 30M0 109Q222 169 450 128T910 128l130 24" stroke-width="2"/>
 ${[450,910].map(x=>`<path d="M${x} 68v192m-15-151h49l-33 28" stroke-width="5"/>`).join('')}</g>
 <path fill="#231e39" d="M0 239h1010v20H0zM309 255h21v130h-21zm209 0h21v130h-21zm209 0h21v130h-21zm209 0h21v130h-21z"/>
 <path stroke="#fcab83" stroke-width="4" d="M0 240h1020"/>
 <g transform="translate(439 200)">${carriage}<path d="M420 4h12l11 18v7h-23" fill="#ffe3b8"/><path d="M428 6h6l7 13h-13" fill="#292039"/><circle cx="442" cy="24" r="3" fill="#fffde3"/></g>
 </g></svg>`
}

const symbols=[
  'M15 19H49V45H15ZM23 25h18v14H23ZM8 24h7M8 32h7M8 40h7M49 24h7M49 32h7M49 40h7M24 12v7m8-7v7m8-7v7M24 45v7m8-7v7m8-7v7',
  'M7 12h50v40H7zM7 22h50M13 17h1m5 0h1m5 0h1M23 30l-8 7 8 7m18-14 8 7-8 7m-6-16-6 18',
  'M10 14h13v12H10zM41 14h13v12H41zM26 40h12v12H26zM16 26v7h32v-7M32 33v7',
  'M12 43h40l-5-7v-9a15 15 0 0 0-30 0v9zM27 50q5 7 10 0M32 7v4M8 25q0-10 6-14m42 14q0-10-6-14',
  'M13 11h38v28H13zM22 54l10-15 10 15M7 10h50M21 30l8-7 6 4 9-9',
  'M8 19h48v33H8zM22 19v-8h20v8M8 30q24 12 48 0M28 33h8v7h-8Z',
  'M10 16h44v32H10ZM16 24h32M23 32h18M29 40h6M7 54h50',
  'M8 22a24 24 0 1 1 0 20M12 39l-5 5-4-6M12 32h6l5-10 9 20 7-15 5 5h9',
  'M7 14h50v36H7zM26 23l15 9-15 9ZM7 56h50',
  'M8 11h48v42H8zM17 23l8 8-8 8m15 0h12M8 18h48'
]
export function railway(ctx){
 const {t,icon,brand}=ctx
 const stops=stations(ctx)
 const views={all:t('전체 여정','All stops'),career:t('경력','Career'),lab:t('실험','Lab'),studio:t('협업','Client work')}
 return `<main id="journey" data-view="all">
   <div class="rail-hero">
     ${viaduct()}
     <div class="rail-copy">
       <div class="line-badge"><b>k</b> ${brand} &nbsp;/&nbsp; LINE 01</div>
       <h1>${t('개발 로드맵','My roadmap')}</h1>
       <p>${t('아두이노를 처음 만진 날부터 지금까지, 열 개의 역을 지나왔습니다.','Ten stops from my first Arduino board to the work I do today.')}</p>
     </div>
   </div>
   <div class="rail-body">
   <div class="route-selector">
     <div class="lenses" role="group" aria-label="${t('이야기 선택','Story perspective')}">
     ${Object.entries(views).map(([key,label])=>`<button data-lens="${key}" aria-pressed="${key==='all'}">${label}</button>`).join('')}
     </div>
     <span class="route-count" aria-hidden="true">${t('현재 역','STOP')} <b id="counter">01</b> / 10</span>
   </div>
   <nav class="rail" aria-label="${t('역 선택','Choose a stop')}">
    ${stops.map(({key,date,label},i)=>`<button data-stop="${key}" ${i===0?'aria-current="step"':''} style="--x:${i<5?i+1:10-i};--y:${i<5?1:2}">
      <time>${date}</time><i aria-hidden="true"></i><span>${label}</span></button>`).join('')}
   </nav>
   <div class="tickets" aria-live="polite" aria-atomic="true">
   ${stops.map((s,i)=>`<article class="ticket" data-station="${s.key}" ${i?'hidden':''}>
     <div class="stub" aria-hidden="true"><span>KM — ${number(i+1)}</span><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[i]}"/></svg><i></i></div>
     <div class="story">
     <div class="station-date">${s.when}</div>
     ${Object.entries(views).map(([key,title])=>{
       const part=s[key]
       return `<div data-story="${key}" ${key!=='all'?'hidden':''}>
       <h2>${part.title}</h2><p>${part.body}</p>
       <div class="evidence">${[part.ref,...s.links].filter(Boolean).join('')}</div></div>`
     }).join('')}
     </div>
   </article>`).join('')}
   </div>
   <div class="ride">
     <button data-ride="-1" disabled>${icon('left')} ${t('이전 역','Previous stop')}</button>
     <button data-ride="1">${t('다음 역','Next stop')} ${icon('right')}</button>
   </div>
   </div>
 </main>`
}

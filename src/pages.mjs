import { inside } from './interiors.mjs'
import { railway } from './railway.mjs'
import { skyline } from './sky.mjs'
const icons = {
  arrow:'M5 12h14m-6-6 6 6-6 6',
  external:'M6 18 18 6M6 6h12v12',
  home:'m3 10 9-7 9 7v10h-6v-6H9v6H3Z',
  left:'m14 6-6 6 6 6',
  right:'m10 6 6 6-6 6',
  pause:'M8 5v14M16 5v14',
  play:'M6 4 19 12 6 20Z',
  rotate:'M6 6C1 8 0 14 6 16c4 2 12 1 14-2m-4 5 5-5-5-3M10 6h4m3 0h1',
  print:'M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6Zm11-3h1',
  train:'M5 5q0-3 7-3t7 3v11q0 2-2 2H7q-2 0-2-2zM5 11h14M12 5v6M6 5h12M9 14h.1M15 14h.1M8 18l-3 4m11-4 3 4M7 21h10',
  server:'M3 4h18v6H3zm0 10h18v6H3zM6 7h.5M6 17h.5M16 7h2M16 17h2',
  lab:'M8 3h8m-6 0v7l-6 9a1.3 1.3 0 0 0 1 2h14a1.3 1.3 0 0 0 1-2l-6-9V3M8 14h8',
  studio:'m12 2 9 5v10l-9 5-9-5V7zm0 10v10M3 7l9 5 9-5M7.5 4.5l9 5',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  plus:'M4 12h16M12 4v16',
  down:'M12 4v16m-6-6 6 6 6-6'
}
export const icon=key=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
const brand='kangmomin'
const logo=`<svg viewBox="0 0 32 32" class="logo" aria-hidden="true"><path fill="currentColor" d="M6 1h7l-2 16L22 9h10L18 20l11 11H19l-9-9-1 9H2Z"/></svg>`
export const gh='https://github.com/kangmomin', blog='https://velog.io/@koldin108902/posts'
export const ext=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('external')}</a>`
const social=()=>ext(gh,'GitHub')+ext(blog,'Velog')
export function render(page,en) {
  const t = (ko,english)=>en?english:ko
  const root = (en?'../':'')+(page==='index'?'':'../')
  const link=(name='index',english=en)=>root+(english?'en/':'')+(name==='index'?'':name+'/')+'index.html'
  const name=t('강모민','Momin Kang')
  const areas=[
    ['career','server',t('서버실','Server Room'),t('경력 · 이력서','Career & résumé')],
    ['lab','lab',t('연구실','Lab'),t('실험 · 개발 글','Code & experiments')],
    ['studio','studio',t('스튜디오','Studio'),t('외주 · 협업','Client work')]
  ]
  const title={roadmap:t('개발 로드맵','My roadmap'),index:t('강모민 · 백엔드 개발자','Momin Kang · Backend Engineer'),career:t('백엔드 개발 경력','Backend engineering'),lab:t('개발 실험실','Engineering lab'),studio:t('협업 스튜디오','Selected work'),resume:t('이력서','Résumé')}[page]
  const description={
    index:t('Go 백엔드 개발자 강모민입니다. 온라인 강의 서버 운영, AI 도구 실험, 협업 프로젝트를 기록합니다.','Momin Kang, Go backend engineer. Production cases, AI experiments and client projects.'),
    career:t('진도 저장 쿼리부터 환불 이벤트 처리까지, 강모민이 온라인 강의 서버를 만들고 운영하며 마주친 문제들.','How I built and ran a course backend, from slow progress updates to out-of-order refunds.'),
    lab:t('하네스가 제값을 할까? 같은 앱을 열두 번 만든 실험, 실제 PR 51건 비교와 LoRA 공부 기록.','A harness benchmark across twelve builds, a comparison of 51 pull requests and my notes on LoRA.'),
    studio:t('도매 주문부터 대화형 동화까지, INAB에서 함께 만든 프로젝트 아홉 건과 제가 맡은 일.','Nine client projects at INAB, from wholesale ordering to interactive stories, and my role in each.'),
    roadmap:t('중학교 2학년 때 만난 아두이노부터 지금 만드는 개발 도구까지, 강모민의 개발 기록.','From my first Arduino in middle school to the tools I build for developers today.'),
    resume:t('백엔드 개발자 강모민의 이력서. PostMath와 INAB에서 맡은 일, 기술과 발표 기록.','Momin Kang’s résumé. Backend engineering at PostMath, work at INAB, technical skills and talks.')
  }[page]
  const canonical=english=>'https://kangmomin.github.io/'+(english?'en/':'')+(isHome?'':page+'/')
  const documentTitle=isHome?brand+' — '+title:title+' — '+brand
  const isHome=page==='index'
  const lang=`<a class="lang" href="${link(page,!en)}" lang="${en?'ko':'en'}" hreflang="${en?'ko':'en'}" aria-label="${t('EN · Switch to English','KO · 한국어로 전환')}">${icon('globe')}${t('EN','KO')}</a>`
  const lens=areas.some(([key])=>key===page)?'#'+page+'/maker':''
  const routeLink=`<a class="road-link" href="${link('roadmap')}${lens}" ${page==='roadmap'?'aria-current="page"':''}>${icon('train')}${t('로드맵','Roadmap')}</a>`
  const header=`<header class="top"><a href="${link()}" class="brand" aria-label="${brand} ${t('포트폴리오 홈','home')}">${logo}<span>${brand}</span></a>
    ${isHome?`${routeLink}<nav class="social">${social()}</nav>`:`<nav class="insideNav">${areas.map(([id,,place])=>`<a href="${link(id)}" ${id===page?'aria-current="page"':''}>${place}</a>`).join('')}${routeLink}</nav>`}
    ${lang}</header>`
  const footer=`<footer><a class="brand" href="${link()}">${logo}${brand}</a><span>© 2026 ${name}</span><nav>${social()}</nav></footer>`
  const main=isHome?`
  <main class="portal">
    <div class="sky" aria-hidden="true">${skyline()}</div>
    <div id="map"><canvas aria-hidden="true"></canvas></div>
    <div class="hero"><h1>${brand}<span aria-hidden="true">.</span></h1>
      <p>${t('강모민 · Go 백엔드 개발자','Momin Kang · Go backend engineer')}</p>
      <nav class="quick" aria-label="${t('이력서와 새 글','Résumé and latest note')}">
        <a href="${link('resume')}">${t('이력서','Résumé')} ${icon('arrow')}</a>
        <a href="${link('lab')}#lora">${t('LoRA로 어디까지 깎을 수 있을까?', 'How far can I push LoRA?')} ${icon('arrow')}</a>
      </nav>
    </div>
    <div id="pins">${areas.map(([id,ic,label],i)=>`<a class="pin place${i}" href="${link(id)}" data-id="${i}">${icon(ic)}${label}${icon('external')}<i></i></a>`).join('')}</div>
    <div class="dock">
    <nav class="shortcuts" aria-label="${t('목적별 바로 가기','Destinations')}">${areas.map(([id,ic,label,desc],i)=>`<a class="place${i}" href="${link(id)}" data-id="${i}"><span class="index">0${i+1}</span><span class="place"><b>${label}</b><span>${desc}</span></span>${icon('arrow')}</a>`).join('')}</nav>
    <div class="controls"><span class="hint">${icon('rotate')}${t('드래그로 회전','Drag to rotate')}</span>
    <div class="buttons">
    <button id="prev" aria-label="${t('도시 왼쪽으로 회전','Rotate left')}">${icon('left')}</button>
    <button id="next" aria-label="${t('도시 오른쪽으로 회전','Rotate right')}">${icon('right')}</button>
    <button id="motion" data-stop="${t('움직임 멈추기','Pause motion')}" data-start="${t('움직임 재생','Play motion')}" aria-label="${t('움직임 멈추기','Pause motion')}">${icon('pause')}${icon('play')}</button></div></div></div>
  </main>` : page==='roadmap'?railway({t,icon,link,ext,gh,brand}):inside({page,en,name,t,link,header,footer,areas,icon,ext,gh,blog,social})
  return `<!doctype html>
<html lang="${en?'en':'ko'}"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${documentTitle}</title><meta name="description" content="${description}">
<link rel="canonical" href="${canonical(en)}">
<link rel="alternate" hreflang="ko" href="${canonical(false)}">
<link rel="alternate" hreflang="en" href="${canonical(true)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${documentTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical(en)}">
<meta property="og:image" content="https://kangmomin.github.io/assets/city.png">
<meta name="theme-color" content="${isHome?'#342853':page==='lab'?'#111514':'#fafafa'}">
<link rel="icon" href="${root}assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/base.css"><link rel="stylesheet" href="${root}assets/${isHome?'city':'inside'}.css">
${!isHome?`<link rel="stylesheet" href="${root}assets/railway.css">`:''}
${page==='lab'?`<link rel="stylesheet" href="${root}assets/workflow.css">`:''}
<script defer src="${root}assets/${isHome?'city':'inside'}.js"></script>
</head><body class="${page}">${header}${main}${isHome?'':footer}</body></html>`
}

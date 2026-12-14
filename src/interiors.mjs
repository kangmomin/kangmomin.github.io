import { cases, projects, writing, conditions, measurements } from './content.mjs'
const two=i=>String(i).padStart(2,'0')
export function inside({page,en,name,t,link,icon,ext,gh,blog,social}) {
 const tag=s=>`<div class="tag">${s}</div>`
 const section=(no,title,contents,id='')=>`<section ${id?'id="'+id+'"':''}><div class="sectionHead">${tag(no)}<h2>${title}</h2></div><div class="sectionBody">${contents}</div></section>`
 const button=(url,text)=>`<a class="action" href="${url}">${text} ${icon('arrow')}</a>`
 const record=(title,meta,copy)=>`<article class="record">${meta?tag(meta):''}<h3>${title}</h3><p>${copy}</p></article>`
 const summary=list=>`<dl class="summary">${list.map(([n,label])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>`
 const caseList=cases(t)
 const accordion=(start,end)=>caseList.slice(start,end).map(([head,result,...paras],i)=>`<details id="case-${start+i+1}"><summary><span class="seq">${two(start+i+1)}</span><span><strong>${head}</strong><span>${result}</span></span>${icon('plus')}</summary><div class="detail">${paras.map((p,j)=>`<p ${j===2?'class="note"':''}>${p}</p>`).join('')}</div></details>`).join('')
 const careerText=t('온라인 강의 서비스 백엔드를 첫 커밋부터 만들고 운영합니다. 이전에는 상품·가격 정책, 쿼리 성능과 MSSQL에서 PostgreSQL로의 데이터 이전을 담당했습니다.','I built the course platform backend from the first commit and run it today. Earlier I worked on pricing, query performance and the catalog migration from MSSQL to PostgreSQL.')
 const inabText=t('프로젝트마다 필요한 개발자와 팀을 꾸렸습니다. 통합 주문, 지역 관광, AI 동화 서비스 등 6건을 진행했습니다.','I brought developers together per project. We worked on six engagements including wholesale ordering, tourism and AI storytelling.')
 const jobs=record('PostMath',t('2025.11 — 현재  /  백엔드 개발','2025.11 — Present  /  Backend engineer'),careerText)+record('INAB',t('2023.12 — 2026.01  /  외주 개발 사업 운영','2023.12 — 2026.01  /  Independent developer'),inabText)
 const education=t('경성대학교 소프트웨어학과 휴학 · 부산컴퓨터과학고등학교 소프트웨어학과 졸업','Software, Kyungsung University (on leave) · Software, Busan Computer Science High School (graduated)')
 const talk=t('HYPER-WEB 2023에서 주니어 개발자를 위한 헥사고날 아키텍처를 발표했습니다.','I spoke at HYPER-WEB 2023 about hexagonal architecture for junior developers.')
 const frc=t('F1 게임의 주행 데이터를 팀 단위로 시각화합니다. Go로 UDP 패킷을 읽고 WebRTC로 브라우저에 전달합니다. React 화면에서 필요한 값만 구독해 초당 60회의 불필요한 렌더링을 없앴습니다.','I visualize team telemetry from F1 games. Go reads UDP packets and sends data to the browser via WebRTC. Narrower React subscriptions removed 60 unnecessary renders per second.')
 const experiment=t('회의실 예약 앱을 같은 조건에서 세 번씩 만들었습니다. 하네스를 적용하니 블라인드 리뷰 점수는 3.27에서 4.00으로 올랐고, CLI가 집계한 비용 중앙값은 8.8배가 됐습니다. 가벼운 작업 경로를 만들고 반복은 세 번으로 제한했습니다.','I ran a meeting room booking task three times per setup. With the harness, blind review scores rose from 3.27 to 4.00 and median CLI-reported cost grew 8.8×. I added a lighter workflow and capped loops at three passes.')
 const practice=t('결론을 먼저 쓰고 측정 조건과 한계를 함께 적습니다. 변경이 크면 배포 단위를 나누고 단계마다 되돌리는 방법을 남깁니다.','I lead with results and record test conditions and limits alongside them. For large changes I plan smaller releases with rollback steps for each one.')
 const skills=[
   [t('언어','Languages'),'Go, Java, Kotlin, TypeScript, Python, Rust'],
   [t('서버와 통신','Services'),'Gin, Echo, Spring Boot, gRPC, Pub/Sub, WebRTC, WebSocket'],
   [t('데이터','Data'),'PostgreSQL, MySQL, Redis, Valkey, SQLite'],
   [t('배포와 검증','Delivery'),'Docker, Kubernetes, Argo CD, GCP, GitHub Actions, E2E']
 ]
 const stack=`<dl class="stack">${skills.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`

 if(page==='resume')return `<main>
 <div class="printbar">${button(link('career'),t('경력으로 돌아가기','Back to career'))}<button class="action" id="print">${icon('print')} ${t('인쇄 / PDF 저장','Print / Save PDF')}</button></div>
 <article class="paper">
 ${tag('GO BACKEND ENGINEER')}<h1>${name}</h1>
 <div class="paperlinks"><a href="${gh}">github.com/kangmomin</a> · <a href="${blog}">velog.io/@koldin108902</a></div>
 <p>${practice}</p>
 ${section('01',t('경력','Experience'),jobs)}
 ${section('02',t('기술 사례','Selected work'),caseList.slice(1,4).map(([title,result,p])=>record(title,'',result+' '+p)).join(''))}
 ${section('03',t('개인 프로젝트','Projects'),record('FRC','',''+frc)+record(t('AI 검증 하네스','AI verification harness'),'',experiment))}
 ${section('04',t('기술','Skills'),stack)}
 ${section('05',t('학력과 발표','Education & talk'),`<p>${education}</p><p>${talk}</p>`)}
 </article></main>`
 if(page==='career'){
    const graph=`<div class="report" data-switch>
      <div class="figureTop">${tag('FIG. 01   /   POSTGRESQL')}<span>p50 · ms</span></div>
      <h2>${t('학생 요청 응답 시간','Student request latency')}</h2>
      <div class="choice">${measurements.map((r,i)=>`<button aria-pressed="${i===0}" data-select="${i}">${r[+en]}</button>`).join('')}</div>
      <div aria-live="polite">${measurements.map(([ko,english,pre,post],i)=>`<div data-panel="${i}" ${i?'hidden':''}>
        <h3 class="change">${pre} <span>→</span> <b>${post}</b><small> ms</small></h3>
        <div class="bars">${[pre,post].map((ms,j)=>`<div>${[t('개선 전','Before'),t('개선 후','After')][j]}<div><i style="--width:${ms/1.1}%"></i></div></div>`).join('')}</div>
        <p class="note">${i===2?t('재생 인가는 DB 구간만 측정했습니다.','Playback authorization covers only the database step.'):t('로컬에서 측정한 요청 시간의 중앙값입니다.','Median request latency in the local test.')}</p>
      </div>`).join('')}</div>
      <p class="note">${t('로컬 서버 · PostgreSQL · 외부 서비스 스텁','Local server · PostgreSQL · Stubbed dependencies')}</p>
    </div>`
    return `<main><div class="intro"> <div>${tag('01   /   ENGINEERING REPORT')}
    <h1>${t('백엔드 개발자<br><em>강모민</em>입니다.','<em>Momin Kang</em><br>Backend engineer.')}</h1><p>${t('온라인 강의 서비스의 첫 커밋부터 운영까지 맡고 있습니다. Go로 서버를 만들고, 실제 요청을 보내 결과를 확인합니다.','I built an online course backend in Go from its first commit. I operate it today and verify changes by sending real requests.')}</p>
    <div class="links">${button(link('resume'),t('이력서 보기','Résumé'))}${ext(gh,'GitHub')}</div></div>${graph}</div>
    ${summary([['9.9 ms',t('진도 저장 p50 · 로컬','Progress save p50 · local')],['93%',t('강의 서비스 커밋 · 작성자 기준','Course service commits · by author')],[t('8.8배','8.8×'),t('AI 하네스 실험 비용 · 기본 대비','AI harness experiment cost vs baseline')]])}
    ${section('01 / EXPERIENCE',t('경력','Experience'),jobs+`<p class="note">${t('강의 서비스 전체 브랜치 1,250개 커밋 중 1,166개를 작성했습니다. 병합·버전 커밋이 포함되며, 이 중 871개에 AI 공동 작성 표시가 있습니다.','I authored 1,166 of 1,250 commits across all branches of the course service. This includes merges and version bumps. 871 of my commits carry an AI co-author tag.')}</p>`)}
    ${section('02 / CASES',t('문제 해결 기록','Case studies'),accordion(0,5)+`<details class="more"><summary>${t('사례 6건 더 보기','Six more cases')} ${icon('plus')}</summary>${accordion(5,11)}</details>`)}
    ${section('03 / EXPERIMENT',t('AI 검증 도구','AI tooling'),record(t('도구의 비용도 측정합니다','Measuring my tools'),'',experiment)+button(link('lab'),t('실험 조건 비교','Compare setups')))}
    ${section('04 / PROJECT',t('개인 서비스','Side project'),record('FRC', 'GO  /  WEBRTC  /  REACT',frc)+ext(gh+'/frc.engineer','GitHub'))}
    ${section('05 / SKILLS',t('기술과 활동','Skills & activities'),stack+record(t('학력과 발표','Education and talks'),'',education+'. '+talk)+record(t('수상','Awards'),'',t('STAC 공모전 가작(2021) · 교내 전공실기 공모전 금상(2021), 은상(2023)','STAC honorable mention (2021) · School software competition, gold (2021) and silver (2023)'))+record(t('일하는 방식','How I work'),'',practice))}
    </main>`
 }
 if(page==='lab'){
   const metric=(label,value,frac)=>`<div class="metric"><span>${label}</span><b>${value}</b><i style="--width:${frac*100}%"></i></div>`
   const chart=`<div class="instrument" data-switch><div class="figureTop">${tag('RUN 02   /   2026.11.29')}<span>SONNET · N = 3</span></div>
   <div class="choice">${conditions.map((r,i)=>`<button aria-pressed="${i===1}" data-select="${i}">${r[+en]}</button>`).join('')}</div>
   <div aria-live="polite">${conditions.map(([ko,eng,cost,min,pass,review,lines],i)=>`<div data-panel="${i}" ${i!==1?'hidden':''}>
   <div class="readout"><span>${t('비용 중앙값','Median cost')}</span><strong>$${cost.toFixed(2)}</strong><b>${(cost/1.08).toFixed(1)}×</b></div>
   ${metric(t('실행 시간','Duration'),min+t('분',' min'),min/50)}
   ${metric(t('기능 통과','Checks passed'),pass+' / 45',pass/45)}
   ${metric(t('리뷰 점수','Review score'),review.toFixed(2)+' / 5',review/5)}
   ${metric(t('테스트 코드','Test lines'),lines.toLocaleString('en-US')+t('줄',' lines'),lines/1800)}
   </div>`).join('')}</div>
   <p class="note">${t('회의실 예약 앱 · 조건당 3회 · 기본 조건 대비 CLI 추정 비용','Meeting room app · 3 runs per setup · CLI estimate vs baseline')}</p></div>`
   const repos=[
    ['harness-plugins',t('계획 검토부터 실제 API 호출까지, Claude Code 검증 절차를 묶었습니다.','A Claude Code workflow spanning plan review through real API calls.')],
    ['minmo-cli',t('이슈 하나에 작업 트리 하나를 연결합니다. 터미널과 커밋, PR, 메모를 한 화면에 모았습니다.','One worktree per issue. Terminals, commits, pull requests and notes share a workspace.')],
    ['mica',t('Rust로 SQLite 호환 엔진을 만들고 SQLite의 실행 결과와 대조했습니다.','A SQLite-compatible engine in Rust, checked against SQLite’s own results.')],
    ['frc.engineer',frc]]
   return `<main><div class="intro"><div>${tag('02    /    DEVELOPER LAB    /    '+name)}<h1>${t('AI 도구도<br><em>실험합니다.</em>','I test my<br><em>AI tools.</em>')}</h1><p>${t('8개월 동안 만든 검증 도구가 제값을 할까요? 같은 앱을 네 가지 조건으로 만들어 비용과 리뷰 결과를 비교했습니다.','Was my verification harness worth eight months of work? I compared cost and review scores across four setups for the same app.')}</p>
   <div class="links">${ext(gh+'/harness-plugins','harness-plugins')}${ext(blog,'Velog')}</div></div>${chart}</div>
   ${summary([[t('1,656회','1,656'),t('Claude Code 세션 · 기록 기준','Claude Code sessions logged')],['487',t('하네스 커밋 · 전체 브랜치','Harness commits · all branches')],['4.00 / 5',t('하네스 단독 블라인드 리뷰','Blind review · harness only')]])}
   <p class="note dataDate">${t('세션은 2025.12.23~2026.11.17 캐시 기준입니다. 5월 기록은 0으로 남아 있습니다. 커밋은 2026.04.03~12.10 집계입니다.','Session cache from Dec 23, 2025 to Nov 17, 2026. May was recorded as zero. Commits cover Apr 3 to Dec 10, 2026.')}</p>
   ${section('01 / FINDINGS',t('측정 후 바꾼 것','What changed'),record(t('리뷰 점수와 비용은 함께 올랐습니다','Review scores and cost rose together'),'',experiment)+record(t('기능 검사는 한 항목 차이였습니다','One more functional check passed'),'',t('기본 조건은 43개, 하네스는 44개를 통과했습니다. 스킬만 쓴 조건은 세 번 모두 45개를 통과했습니다. 과제가 작고 표본이 적어 대규모 서비스에도 같은 결과가 나올지는 모릅니다. CLI 비용은 실제 청구액과 다를 수 있습니다.','The baseline passed 43 checks and the harness passed 44. Skills alone passed all 45 on every run. The small sample and task limit what we can infer about larger services. CLI cost estimates can differ from invoices.')))}
   ${section('02 / PRACTICE',t('검증하는 방식','My workflow'),record(t('직접 실행하고 다른 모델로 검토합니다','Run it, then get a second review'),'',t('실패하는 테스트를 먼저 씁니다. 구현 뒤에는 서버를 띄우고 실제 DB와 API로 확인합니다. 다른 모델의 지적도 재현 근거를 살핀 뒤 반영합니다.','I start with a failing test, then run the server against a real database and call its API. I check another model’s review against evidence before making changes.'))+record(t('사용 기록을 네 번 되읽었습니다','Four reviews of my own usage'),'',t('반복이 길어지는 지점과 비용이 집중되는 세션을 추적했습니다. 4월에 만든 하네스에 9월에는 난이도 구분을 넣고, 11월에는 규칙 검사를 lint로 옮겼습니다. 실험 후에는 스킬 8개와 에이전트 4개를 덜어냈습니다.','I tracked long loops and concentrated costs. I added task tiers to my April harness in September, moved mechanical checks to lint in November, and retired eight skills and four agents after the experiment.')))}
   ${section('03 / BUILDS',t('만든 도구와 서비스','Things I built'),repos.map(([repo,text])=>record(ext(gh+'/'+repo,repo),'',text)).join('')+record(ext('https://snap-share.xyz/','snap-share'),'',t('공유 코드로 사진을 골라 ZIP으로 받는 도구입니다.','A share code lets people choose photos and download a ZIP.')))}
   ${section('04 / NOTES',t('글과 발표','Writing & talks'),writing.map(([date,ko,english,slug])=>`<div class="post"><time>${date}</time>${ext('https://velog.io/@koldin108902/'+slug,t(ko,english))}</div>`).join('')+record('HYPER-WEB 2023','2023.11.25',talk)+record(t('동아리와 사내 공유','Teaching and sharing'),'',t('고등학교 동아리에서 HTML부터 React까지 가르쳤습니다. 지금은 동료들에게 API 스키마 생성과 실제 서버 테스트 도구를 공유합니다.','I taught HTML through React at my high school club. Today I share tools for API schemas and server tests with colleagues.')))}
   ${section('05 / PRODUCT',t('제품 안의 AI','AI in production'),record(t('강의부터 퀴즈와 피드백까지','From lectures to quizzes and feedback'),'',t('강의 요약과 개념 퀴즈, 과제 영상 피드백 초안, 스마트펜 필기 분석을 만들었습니다. 요약은 최신 업로드와 일치할 때만 저장하고, 모델 응답의 형식과 길이를 검사합니다. 퀴즈는 강사가 승인한 뒤에만 학생에게 보입니다.','I built lecture summaries, quizzes, video feedback drafts and handwriting analysis. Summaries must match the latest upload, and responses pass schema and length checks. Students only see instructor-approved quizzes.'))+record(caseList[6][0],'',caseList[6][2]))}
   </main>`
 }
 return studio({t,name,tag,icon,section,record,ext,gh,practice,frc,caseList,social})
}

function studio({t,name,tag,icon,section,record,ext,gh,practice,frc,caseList,social}){
 const jobs=projects(t)
 const roles=[t('백엔드','Backend'),t('풀스택','Full stack'),t('프론트엔드','Frontend')]
 const studioArt=`<svg viewBox="0 0 520 460" class="poster" aria-hidden="true">
 <defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5h10M5 0v10" stroke="#482719" stroke-width=".8"/></pattern></defs>
 <g transform="translate(245 224) rotate(-12)">
 <rect x="-146" y="-185" width="306" height="386" fill="url(#grid)" stroke="#301b13" stroke-width="2"/>
 <rect x="-158" y="-198" width="306" height="386" fill="#ff602f" stroke="#301b13" stroke-width="2"/>
 <path stroke="#321c11" stroke-width="1.7" d="M-132 -133H123M-132 133H123"/>
 <g fill="#321c11" font-family="Space,sans-serif" font-weight="700"><text x="-132" y="-149" font-size="30">Studio.</text><text x="84" y="-149" font-size="29">03</text>
 <text x="-132" y="164" font-size="17">MOMIN KANG</text><text x="28" y="164" font-size="17">2023—26</text></g>
 <g transform="translate(-5 0)" fill="#2e1b18">${Array.from({length:10},(_,i)=>`<ellipse rx="119" ry="26" transform="rotate(${i*18})"/>`).join('')}</g>
 <circle cx="-5" r="29" fill="#ffe8bf"/><circle cx="-5" r="12" fill="#ff602f"/>
 </g>
 <g transform="translate(404 285) rotate(14)"><circle r="72" fill="#ffd44b" stroke="#291a17" stroke-width="2"/>
 <g stroke="#28191a" fill="none" stroke-width="4" stroke-linecap="round"><path d="M-34 11Q0 58 34 11"/><ellipse cx="-16" cy="-14" rx="4" ry="11" fill="#28191a"/><ellipse cx="16" cy="-14" rx="4" ry="11" fill="#28191a"/></g></g></svg>`
 return `<main><div class="intro"><div>${tag('03    /    INDEPENDENT WORK')}
 <h1>${t('함께 만든<br><em>일곱 가지 일.</em>','Seven projects,<br><em>built together.</em>')}</h1>
 <p>${t('개발자 강모민입니다. 필요한 기능을 함께 고르고, 결제부터 배포까지 책임졌던 협업 기록을 모았습니다.','I’m Momin Kang. These are seven collaborations where I helped decide what to build and delivered work from payments through release.')}</p>
 <a class="scrollLink" href="#work">${t('프로젝트 둘러보기','Explore the work')} ${icon('down')}</a></div>${studioArt}</div>
 <div class="work" id="work">${tag('SELECTED WORK    /    2023 — 2026')}<h2>${t('협업 프로젝트','Selected work')}</h2>
 <div class="filters" role="group" aria-label="${t('역할과 분야','Role and domain')}">${[t('전체','All'),...roles].map((r,j)=>`<button data-filter="${j-1}" aria-pressed="${j===0}">${r} <sup>${j===0?7:jobs.filter(row=>row[1]===j-1).length}</sup></button>`).join('')}${[[t('결제','Payments'),[0,6]],[t('인증','Sign-in'),[0,1,2,5]],['AI',[2,5]]].map(([title,entries],k)=>`<button data-filter="${3+k}" data-entries="${entries.join(',')}" aria-pressed="false">${title} <sup>${entries.length}</sup></button>`).join('')}</div>
 <div class="catalog" aria-live="polite">${jobs.map(([date,role,title,copy,stack],i)=>`<details data-role="${role}" id="work-${i+1}" ${i?'':'open'}><summary><span class="seq">${two(i+1)}</span><strong>${title}</strong><span class="jobrole">${roles[role]}</span><time>${date}</time>${icon('plus')}</summary><div class="detail"><p>${copy}</p><b>${stack}</b></div></details>`).join('')}</div></div>
 ${section('01 / LIVE',t('운영하는 서비스','Live projects'),record(ext(gh+'/frc.engineer','FRC'),'GO  /  WEBRTC',frc)+record(ext('https://snap-share.xyz/','snap-share'),'GO  /  NEXT.JS',t('사진을 고른 뒤 한 번에 내려받는 도구입니다. 받는 사람은 구글 로그인 없이 공유 코드로 입장합니다.','Recipients can enter a share code, browse photos and download their selection in one ZIP without a Google sign-in.')))}
 ${section('02 / PROCESS',t('일하는 방식','Process'),record(t('만들기 전, 범위부터','Scope first'),'',t('2023년 12월부터 외주 개발을 시작했고 INAB를 운영하며 프로젝트별로 팀을 꾸렸습니다. 첫 논의에서 꼭 필요한 기능과 미뤄도 되는 기능을 나눕니다.','I began client work in December 2023 and formed project teams through INAB. In our first conversation, we separate what the release needs from what can wait.'))+record(t('배포 전, 실제로 확인','Test before release'),'',practice+' '+t('AI와 함께 만든 기능도 실제 서버에 요청을 보내 확인합니다.','I test AI-assisted features by sending requests to a running server.')))}
 ${section('03 / EXPERTISE',t('주요 개발 분야','Expertise'),[2,8,10].map(i=>record(caseList[i][0],'',caseList[i][1]+' '+caseList[i][2])).join('')+record(t('AI 기능 연동','AI integration'),'GO  /  JAVA  /  KOTLIN  /  POSTGRESQL',t('동화 생성과 강의 요약, 퀴즈 초안을 구현했습니다. 긴 작업은 백그라운드에서 진행하고 결과 형식을 검사한 뒤 전달합니다.','I built story generation, lecture summaries and quiz drafts. Long jobs run in the background, and their results are validated before delivery.')))}
 </main>`
}

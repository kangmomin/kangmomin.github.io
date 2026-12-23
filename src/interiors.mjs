import { cases, projects, writing, conditions, measurements } from './content.mjs'
import { careerRecords, labRecords, studyList, deliveries } from './experience.mjs'
import { workflow, fieldLink } from './workflow.mjs'
const two=i=>String(i).padStart(2,'0')
export function inside({page,en,name,t,link,icon,ext,gh,blog,social}) {
 const tag=s=>`<div class="tag">${s}</div>`
 const section=(no,title,contents,id='')=>`<section ${id?'id="'+id+'"':''}><div class="sectionHead">${tag(no)}<h2>${title}</h2></div><div class="sectionBody">${contents}</div></section>`
 const button=(url,text)=>`<a class="action" href="${url}">${text} ${icon('arrow')}</a>`
 const record=(title,meta,copy)=>`<article class="record">${meta?tag(meta):''}<h3>${title}</h3><p>${copy}</p></article>`
 const summary=list=>`<dl class="summary">${list.map(([n,label])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>`
 const caseList=cases(t)
 const context={t,icon,gh,ext}
 const trail=(label)=>`<a class="backstory" href="${link('roadmap')}#${page}/maker">${icon('train')} ${label} ${icon('arrow')}</a>`
 const careerText=t('온라인 강의 서비스 백엔드를 첫 커밋부터 만들고 운영합니다. 이전에는 상품·가격 정책, 쿼리 성능과 MSSQL에서 PostgreSQL로의 데이터 이전을 담당했습니다. 2026년 12월에는 쿠폰 결제와 스마트펜 필기 분석 리포트를 운영에 배포했습니다.','I built the course platform backend from the first commit and run it today. Earlier I worked on pricing, query performance and the catalog migration from MSSQL to PostgreSQL. In December 2026 I released coupon checkout and smartpen handwriting reports to production.')
 const inabText=t('프로젝트마다 필요한 개발자와 팀을 꾸렸습니다. 통합 주문, 지역 관광, AI 동화 서비스 등 약 40건을 진행했습니다.','I brought developers together per project. We worked on about 40 engagements including wholesale ordering, tourism and AI storytelling.')
 const jobs=record('PostMath',t('2025.11 — 현재  /  백엔드 개발','2025.11 — Present  /  Backend engineer'),careerText)+record('INAB',t('2023.12 — 2026.01  /  외주 개발 사업 운영','2023.12 — 2026.01  /  Independent developer'),inabText)
 const education=t('경성대학교 소프트웨어학과 휴학 · 부산컴퓨터과학고등학교 소프트웨어학과 졸업','Software, Kyungsung University (on leave) · Software, Busan Computer Science High School (graduated)')
 const talk=t('HYPER-WEB 2023에서 주니어 개발자를 위한 헥사고날 아키텍처를 발표했습니다.','I spoke at HYPER-WEB 2023 about hexagonal architecture for junior developers.')
 const crossoverUrl='https://backgongdang.org/crossover-2026'
 const talk2=t('백공 CROSSOVER 2026에서 AI 트렌드와 하네스 실험 결과, lint 적용 뒤의 사용 경험을 발표했습니다.','I spoke at Baekgong CROSSOVER 2026 about AI trends, my harness experiments and what changed after moving checks to lint.')
 const frc=t('F1 게임의 주행 데이터를 팀 단위로 시각화합니다. Go로 UDP 패킷을 읽고 WebRTC로 브라우저에 전달합니다. React 화면에서 필요한 값만 구독해 초당 60회의 불필요한 렌더링을 없앴습니다. 약 649MB 기록의 요약 조회는 로컬에서 7.89초에서 0.73초로 줄였습니다.','I visualize team telemetry from F1 games. Go reads UDP packets and sends data to the browser via WebRTC. Narrower React subscriptions removed 60 unnecessary renders per second. Storing summaries apart from replays cut a local summary read on a 649 MB record from 7.89 s to 0.73 s.')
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
 ${section('05',t('학력과 발표','Education & talk'),`<p>${education}</p><p>${t('발표: 백공 CROSSOVER 2026(AI 하네스 실험) · HYPER-WEB 2023(헥사고날 아키텍처)',talk2+' '+talk)}</p>`)}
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
    <h1>${t('백엔드 개발자<br><em>강모민</em>입니다.','<em>Momin Kang</em><br>Backend engineer.')}</h1><p>${t('PostMath에서 온라인 강의 서버를 Go로 만들고 운영합니다. 학생 한 명의 진도를 저장하는데 왜 4만 행 넘게 읽는지, 환불 처리가 끝난 강의가 왜 다시 열릴 수 있는지 들여다봅니다.','I build and run the Go backend for online courses at PostMath. Why read over 40,000 rows to save one student’s progress? How could a refunded course reopen? These are two problems I worked on.')}</p>
    <div class="links">${button(link('resume'),t('이력서 보기','Résumé'))}${ext(gh,'GitHub')}</div></div>${graph}</div>
    ${readingList(t,icon,[
      ['case-2','POSTGRESQL','진도 한 번 저장하는데 4.3만 행을 30번 읽었다','43,000 rows, 30 times, for one progress update'],
      ['case-3','EVENTS','결제보다 환불 알림이 먼저 온다면?','When the refund arrives before the payment'],
      ['case-16','AI · COST','문항마다 모델을 호출해야 했을까?','One model call per question?']
    ])}
    ${summary([['9.9 ms',t('진도 저장 p50 · 로컬','Progress save p50 · local')],['93%',t('강의 서비스 커밋 · 작성자 기준','Course service commits · by author')],[t('8.8배','8.8×'),t('AI 하네스 실험 비용 · 기본 대비','AI harness experiment cost vs baseline')]])}
    ${section('01 / EXPERIENCE',t('경력','Experience'),jobs+`<p class="note">${t('강의 서비스 전체 브랜치 1,250개 커밋 중 1,166개를 작성했습니다. 병합·버전 커밋이 포함되며, 이 중 871개에 AI 공동 작성 표시가 있습니다.','I authored 1,166 of 1,250 commits across all branches of the course service. This includes merges and version bumps. 871 of my commits carry an AI co-author tag.')}</p>`)}
    ${section('02 / CASES',t('문제 해결 기록','Case studies'),studyList(context,careerRecords(t,caseList),{data:t('데이터','Data'),ops:t('운영','Operations'),design:t('설계','Design')}),'cases')}
    ${section('03 / EXPERIMENT',t('AI 검증 도구','AI tooling'),record(t('도구의 비용도 측정합니다','Measuring my tools'),'',experiment)+button(link('lab'),t('실험 조건 비교','Compare setups')))}
    ${section('04 / PROJECT',t('개인 서비스','Side project'),record('FRC','GO  /  WEBRTC  /  REACT',frc)+ext(gh+'/frc.engineer','GitHub')+trail(t('첫 서버부터 현재까지','Trace my backend career')))}
    ${section('05 / SKILLS',t('기술과 활동','Skills & activities'),stack+record(t('학력과 발표','Education and talks'),'',education+'. '+talk2+' '+talk)+record(t('수상','Awards'),'',t('STAC 공모전 가작(2021) · 교내 전공실기 공모전 금상(2021), 은상(2023)','STAC honorable mention (2021) · School software competition, gold (2021) and silver (2023)'))+record(t('일하는 방식','How I work'),'',practice))}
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
    ['harness-plugins',t('계획 검토부터 실제 API 호출까지, Claude Code 검증 절차를 묶었습니다. Claude Code와 Codex 사이에서 진행 상태와 검증 결과를 넘겨받습니다.','A Claude Code workflow spanning plan review through real API calls. Claude Code and Codex can hand off progress and verification results to each other.')],
    ['minmo-cli',t('이슈 하나에 작업 트리 하나를 연결합니다. 터미널과 커밋, PR, 메모를 한 화면에 모았습니다.','One worktree per issue. Terminals, commits, pull requests and notes share a workspace.')],
    ['mica',t('Rust로 SQLite 호환 엔진을 만들고 SQLite의 실행 결과와 대조했습니다.','A SQLite-compatible engine in Rust, checked against SQLite’s own results.')],
    ['frc.engineer',frc],
    ['quicknote',t('앱을 켜고 곧바로 Markdown으로 적을 수 있는 Windows 메모장입니다. Tauri로 만들었습니다.','An instant Markdown notepad for Windows, built with Tauri.')],
    ['cpm',t('Codex 플러그인을 터미널에서 관리하기 위해 만든 명령줄 도구입니다.','A command-line manager for Codex plugins.')]]
   return `<main><div class="intro"><div>${tag('02    /    DEVELOPER LAB    /    '+name)}<h1>${t('비용이<br><em>8.8배?</em>','<em>8.8×</em><br>the cost?')}</h1><p>${t('8개월 동안 만든 하네스로 회의실 예약 앱을 만들어봤습니다. 블라인드 리뷰 점수는 3.27점에서 4.00점으로 올랐습니다. 근데 CLI 추정 비용 중앙값도 기본 설정의 8.8배가 됐습니다. 어디까지 자동화할 만할까요?', 'I spent eight months building a harness, then tried it on a meeting-room booking app. Blind reviews went from 3.27 to 4.00 out of 5. Median estimated CLI cost went up 8.8×. Which checks were worth keeping?')}</p>
   <div class="links">${fieldLink(t,icon)}${ext(gh+'/harness-plugins','harness-plugins')}${ext(blog,'Velog')}</div></div>${chart}</div>
   ${readingList(t,icon,[
     ['lora','READING NOTE','LoRA로 어디까지 깎을 수 있을까?','How far can I push LoRA?'],
     ['harness','EXPERIMENT','같은 앱을 열두 번 만들었다','Building the same app twelve times'],
     ['telemetry','FRC','앞차를 놓친 코너를 찾고 싶었다','Where did I lose the car ahead?']
   ])}
   ${notebook(t,icon,ext)}
   ${summary([[t('1,656회','1,656'),t('Claude Code 세션 · 기록 기준','Claude Code sessions logged')],['487',t('하네스 커밋 · 전체 브랜치','Harness commits · all branches')],['4.00 / 5',t('하네스 단독 블라인드 리뷰','Blind review · harness only')]])}
   <p class="note dataDate">${t('세션은 2025.12.23~2026.11.17 캐시 기준입니다. 5월 기록은 0으로 남아 있습니다. 커밋은 2026.04.03~12.10 집계입니다.','Session cache from Dec 23, 2025 to Nov 17, 2026. May was recorded as zero. Commits cover Apr 3 to Dec 10, 2026.')}</p>
   ${workflow(context)}
   ${section('01 / EXPERIMENTS',t('실험과 개선 기록','Experiments'),studyList(context,labRecords(t),{ai:'AI',vision:t('이미지','Vision'),engine:t('성능','Performance'),ops:t('운영','Operations')}),'experiments')}
   ${section('02 / PRACTICE',t('검증하는 방식','My workflow'),record(t('직접 실행하고 다른 모델로 검토합니다','Run it, then get a second review'),'',t('실패하는 테스트를 먼저 씁니다. 구현 뒤에는 서버를 띄우고 실제 DB와 API로 확인합니다. 다른 모델의 지적도 재현 근거를 살핀 뒤 반영합니다.','I start with a failing test, then run the server against a real database and call its API. I check another model’s review against evidence before making changes.'))+record(t('사용 기록을 네 번 되읽었습니다','Four reviews of my own usage'),'',t('반복이 길어지는 지점과 비용이 집중되는 세션을 추적했습니다. 4월에 만든 하네스에 9월에는 난이도 구분을 넣고, 11월에는 규칙 검사를 lint로 옮겼습니다. 실험 후에는 스킬 8개와 에이전트 4개를 덜어냈습니다.','I tracked long loops and concentrated costs. I added task tiers to my April harness in September, moved mechanical checks to lint in November, and retired eight skills and four agents after the experiment.')))}
   ${section('03 / BUILDS',t('만든 도구와 서비스','Things I built'),record(t('어느 코너에서 벌어졌지?','Which corner cost me time?'),'',t('F1 게임에서 앞차를 놓치면 어느 코너에서 차이가 벌어졌는지 궁금합니다. 인물 사진을 찍고 나면 사진 속 사람이 어떤 컷을 고를지 궁금합니다. 그래서 주행 기록을 다시 보는 도구와 사진을 함께 고르는 갤러리를 만들었습니다.','When I lose the car ahead in an F1 game, I want to know which corner opened the gap. After a portrait shoot, I want to know which frames the person would pick. So I built a tool for replaying laps and a gallery for choosing photos together.'))+repos.map(([repo,text])=>record(ext(gh+'/'+repo,repo),'',text)).join('')+record(ext('https://snap-share.xyz/','snap-share'),'',t('공유 코드로 사진을 골라 ZIP으로 받는 도구입니다.','A share code lets people choose photos and download a ZIP.')))}
   ${section('04 / NOTES',t('글과 발표','Writing & talks'),writing.map(([date,ko,english,slug])=>`<div class="post"><time>${date}</time>${ext('https://velog.io/@koldin108902/'+slug,t(ko,english))}</div>`).join('')+record(ext(crossoverUrl,t('백공 CROSSOVER 2026','Baekgong CROSSOVER 2026')),'2026.12.19',t('「고능한 AI 부리기: 바이브코딩에 절여진 회사에 종사하며 느낀점」을 발표했습니다. AI 트렌드, 하네스 실험 결과, 규칙 검사를 lint로 옮긴 뒤의 사용 경험과 실험 결과를 공유했습니다.','My talk was “Putting capable AI to work: notes from a company steeped in vibe coding.” I covered AI trends, my harness experiments and the results of moving rule checks to lint.'))+record('HYPER-WEB 2023','2023.11.25',talk)+record(t('동아리와 사내 공유','Teaching and sharing'),'',t('고등학교 동아리에서 HTML부터 React까지 가르쳤습니다. 지금은 동료들에게 API 스키마 생성과 실제 서버 테스트 도구를 공유합니다.','I taught HTML through React at my high school club. Today I share tools for API schemas and server tests with colleagues.')))}
   ${section('05 / PRODUCT',t('제품 안의 AI','AI in production'),record(t('강의부터 퀴즈와 피드백까지','From lectures to quizzes and feedback'),'',t('강의 요약과 개념 퀴즈, 과제 영상 피드백 초안, 스마트펜 필기 분석을 만들었습니다. 영상이 다시 올라오면 이전 요약을 저장하지 않고 모델 응답의 형식과 길이를 검사합니다. 퀴즈는 강사가 승인한 뒤에만 학생에게 보입니다.','I built lecture summaries, quizzes, video feedback drafts and handwriting analysis. Summaries must match the latest upload, and responses pass schema and length checks. Students only see instructor-approved quizzes.'))+trail(t('실험으로 돌아보는 개발 로드맵','Explore my experiments over time')))}
   </main>`
 }
 return studio({t,tag,icon,section,record,ext,gh,trail})
}

function studio({t,tag,icon,section,record,ext,gh,trail}){
 const stories=deliveries(t)
 const steps=[t('요청','Need'),t('작업','Work'),t('결과','Outcome')]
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
 <h1>${t('같이 만든<br><em>아홉 가지.</em>','Nine projects,<br><em>built together.</em>')}</h1>
 <p>${t('한 번에 최대 100만 건을 돌려주는 도매처 API가 있었습니다. 주문이 들어올 때마다 이걸 다 받아와야 할까요? INAB에서 맡았던 일 중 아홉 건을 골라, 어디까지 직접 작업했는지 적었습니다.', 'One supplier’s API returned up to a million records at once. Did we need all of them for every order? Here are nine projects from INAB and what I handled on each.')}</p>
 <a class="scrollLink" href="#work">${t('프로젝트 둘러보기','Explore the work')} ${icon('down')}</a></div>${studioArt}</div>
 ${readingList(t,icon,[
   ['work-1','COMMERCE','한 번에 최대 100만 건이 오는 API','A million records in one response'],
   ['work-3','AI · CHAT','동화가 끝나도 대화는 계속된다','Keeping the conversation going after the story'],
   ['work-7','INTEGRATION','외부 검사가 실패한 다음에는?','What if the external check fails?']
 ])}
 <div class="work" id="work">${tag('SELECTED WORK    /    2023 — 2026')}<h2>${t('협업 프로젝트','Selected work')}</h2>
 <div class="filters" role="group" aria-label="${t('역할과 분야','Role and domain')}">${[t('전체','All'),...roles].map((r,j)=>`<button data-filter="${j-1}" aria-pressed="${j===0}">${r} <sup>${j===0?jobs.length:jobs.filter(row=>row[1]===j-1).length}</sup></button>`).join('')}${[[t('결제','Payments'),[0,7,8]],[t('인증','Sign-in'),[0,1,2,5]],['AI',[2,5]]].map(([title,entries],k)=>`<button data-filter="${3+k}" data-entries="${entries.join(',')}" aria-pressed="false">${title} <sup>${entries.length}</sup></button>`).join('')}</div>
 <div class="catalog" aria-live="polite">${jobs.map(([date,role,title,,stack],i)=>{
   const [outcome,...paragraphs]=stories[i]
   return `<details data-role="${role}" id="work-${i+1}">
     <summary><span class="seq">${two(i+1)}</span><strong>${title}</strong><span class="jobrole">${roles[role]}</span><time>${date}</time>${icon('plus')}<span class="outcome">${outcome}</span></summary>
     <div class="detail">${paragraphs.length?`<dl>${paragraphs.map((text,j)=>`<div><dt>${steps[j]}</dt><dd>${text}</dd></div>`).join('')}</dl>`:''}<b>${stack}</b></div></details>`
 }).join('')}</div></div>
 ${section('01 / LIVE',t('운영하는 서비스','Live projects'),record(ext(gh+'/frc.engineer','FRC'),'GO  /  WEBRTC',t('같은 팀의 드라이버와 엔지니어가 주행 데이터를 함께 보는 서비스입니다. 드라이버는 Windows 설치 프로그램으로 데이터를 보내고 팀은 브라우저에서 확인합니다.','Drivers and engineers on the same team share race data. Drivers send telemetry through a Windows app and the team follows it in a browser.'))+record(ext('https://snap-share.xyz/','snap-share'),'GO  /  NEXT.JS',t('사진을 고른 뒤 한 번에 내려받는 도구입니다. 받는 사람은 구글 로그인 없이 공유 코드로 입장합니다.','Recipients can enter a share code, browse photos and download their selection in one ZIP without a Google sign-in.')))}
 ${section('02 / PROCESS',t('함께 일하는 방식','Working together'),record(t('만들기 전, 범위부터','Scope first'),'',t('2023년 12월부터 외주 개발을 시작했고 INAB를 운영하며 프로젝트별로 팀을 꾸렸습니다. 첫 논의에서 꼭 필요한 기능과 미뤄도 되는 기능을 나눕니다.','I began client work in December 2023 and formed project teams through INAB. We separate what the release needs from what can wait.'))+record(t('납품 전, 사용자의 순서대로','Test the customer journey'),'',t('결제와 인증처럼 여러 서비스를 오가는 기능은 실제 서버에 요청을 보내 확인합니다. 상담 결제 서비스에서는 결제를 마치고 돌아오는 경로까지 브라우저에서 확인했습니다.','I check flows such as sign-in and payments against running services. For the consultation project, that included what the customer saw after returning from checkout.'))+trail(t('첫 협업부터 납품까지','From teammates to clients')))}
 ${section('03 / EXPERTISE',t('제품을 운영하며','After release'),record(t('구매한 강의 중 일부만 환불한다면','Refunding part of a course bundle'),t('결제 · 수강권','PAYMENTS  /  ACCESS'),t('장바구니에 여러 강의가 들어 있어도 수강권마다 결제와 취소 상태를 판단합니다. 운영자가 먼저 환불한 뒤 결제사 알림이 또 와도 같은 취소 건을 중복 처리하지 않습니다.','Each enrollment carries its own payment and cancellation status. A later payment notification does not repeat a refund that an operator already issued.'))+record(t('업로드와 재생 사이의 대기','The wait between upload and playback'),t('영상 · 인코딩','VIDEO  /  ENCODING'),t('첫 영상의 인코딩이 끝나기를 기다리지 않고 다음 파일을 올릴 수 있도록 업로드와 영상 준비 단계를 분리했습니다. 재생은 준비가 끝난 영상에만 허용합니다.','I separated file transfer from video preparation so the next upload can start while encoding continues. Playback is limited to ready videos.')))}
 </main>`
}

// Selected cases use the same fragment IDs as the existing filter and language controls.
function readingList(t,icon,items){
  return `<nav class="reading" aria-label="${t('추천 기록','Selected stories')}">${items.map(([id,category,ko,en])=>
    `<a href="#${id}"><span>${category}</span><strong>${t(ko,en)}</strong>${icon('arrow')}</a>`
  ).join('')}</nav>`
}

function notebook(t,icon,ext){
  const p=(ko,en)=>`<p>${t(ko,en)}</p>`
  return `<details class="notebook" id="lora">
    <summary><span class="tag">FIELD NOTE　/　2026.12.23</span><strong>${t('LoRA로 어디까지 깎을 수 있을까?', 'How far can I push LoRA?')}</strong>${icon('plus')}</summary>
    <article aria-label="${t('LoRA 공부 기록','Reading notes on LoRA')}">
      ${p('“근데 이렇게 하면 이런 경우에 문제가 생기는 거 아닌가?”','“Hang on. Wouldn’t this break if that happened?”')}
      ${p('AI한테 코드를 짜달라고 해놓고 내가 또 물어본다. 그럼 얘가 코드를 고친다. 다음에 비슷한 작업을 시키면 난 또 비슷한 얘기를 한다.', 'I ask an AI to write some code, then I ask it that question. It fixes the code. Next time I ask it to do something similar, I catch myself asking pretty much the same question.')}
      ${p('이럴 거면 내가 주는 피드백을 모아뒀다가 주기적으로 학습시키면 되지 않을까 싶었다. 그러다 LoRA를 찾아봤다.', 'I started wondering whether I could save those reviews and periodically fine-tune a model on them. That’s how I ended up reading about LoRA.')}
      <h3>${t('가운데 있는 4가 마음에 안 든다','I want to change the 4 in the middle')}</h3>
      ${p('LoRA는 기존 가중치를 그대로 두고 작은 행렬 두 개를 학습시킨다. 둘을 곱한 값을 기존 가중치에 더한다. 일단 스케일링은 빼고 보자.', 'LoRA freezes the original weights and trains two smaller matrices. Their product gets added to the original weights. I’m leaving out the scale factor here.')}
      ${p('4,096 × 4,096짜리 행렬 하나면 파라미터가 16,777,216개다. rank를 8로 두면 두 행렬을 합쳐서 65,536개다. 약 0.39%. 근데 곱하고 나면 크기는 똑같이 4,096 × 4,096이다. 그럼 어차피 다 바꿀 수 있는 거 아닌가?', 'One 4,096 × 4,096 matrix has 16,777,216 parameters. At rank 8 the two factors have 65,536 between them. About 0.39%. But multiply them and you’re back to 4,096 × 4,096. Couldn’t I change every entry anyway?')}
      <figure>
        <pre aria-hidden="true">1  2  3        1  2  3
2  <b>4</b>  6   →    2  <b>5</b>  6
3  6  9        3  6  9</pre>
        <figcaption>${t('변화량 행렬에서 가운데 4만 5로 바꾸면 rank가 1에서 2가 된다.', 'Changing just the central 4 to 5 takes this update from rank 1 to rank 2.')}</figcaption>
      </figure>
      ${p('왼쪽은 [1, 2, 3]을 세로로 한 번, 가로로 한 번 놓고 곱한 결과다. 두 번째 줄은 첫 줄의 두 배고 세 번째 줄은 세 배다. 가운데만 5로 바꾸는 순간 두 번째 줄이 첫 줄의 배수가 아니게 된다. rank 1로는 오른쪽을 만들 수가 없다.', 'On the left I multiplied the column [1, 2, 3] by the row [1, 2, 3]. Every row is a multiple of the first. Change that 4 to a 5 and the second row breaks the pattern. No rank-one product can give me the matrix on the right.')}
      ${p('그럼 다음 달에 피드백을 더 모아서 또 학습시키면?', 'What if I collect another month of feedback and train again?')}
      ${p('같은 rank 8 어댑터를 계속 학습시키면 더 나은 값을 찾을 순 있다. 그래도 그 행렬에 더하는 변화량의 rank는 여전히 최대 8이다. 기존 가중치에 병합하고 새 어댑터를 붙이면 얘기가 좀 달라진다. 두 번 합친 변화량은 최대 16까지 갈 수 있다. 꼭 16이 된다는 얘기는 아니다.', 'More training can find better values for the same rank-8 adapter. The update to that matrix still has rank at most 8. Merge it and train a fresh adapter, though, and the combined update can reach rank 16. It doesn’t have to.')}
      <p>${ext('https://arxiv.org/abs/2405.09673','LoRA Learns Less and Forgets Less')}${t('에선 코딩과 수학을 학습시켰을 때 흔히 쓰는 낮은 rank 설정이 풀 파인튜닝보다 덜 배웠다고 한다. 대신 다른 분야에서 기존 성능을 더 잘 유지했다.', ' reports that in its coding and math experiments, typical low-rank settings learned less than full fine-tuning but retained more performance on unrelated tasks.')}</p>
      ${p('사실 여기까지 보고 내가 학습시키려던 걸 다시 생각해봤다.', 'That got me thinking about what I was going to feed the model.')}
      <blockquote>${t('이거 왜 Service에서 처리함? Repository로 옮겨줘.', 'Why is this in the service? Move it to the repository.')}</blockquote>
      ${p('이런 걸 수백 번 학습시키면 어디까지가 Repository의 역할인지 판단을 잘하게 될까? 아님 그냥 내가 Service에 뭘 작성하는 걸 싫어한다고 생각할까?', 'After a few hundred of those, would it get better at deciding what belongs in a repository? Or would it just learn that I don’t like seeing code in services?')}
      ${p('애초에 내가 잘못 리뷰한 거면?', 'What if my review was wrong in the first place?')}
      <div class="sources">${ext('https://arxiv.org/abs/2106.09685',t('LoRA 원 논문','LoRA paper'))} · ${ext('https://arxiv.org/abs/2307.05695','ReLoRA')}</div>
    </article>
  </details>`
}

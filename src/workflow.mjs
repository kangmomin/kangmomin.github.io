// Counts cover the whole version group. The report uses a separate denominator for CI.
const cohorts = [
  {version:'≤0.24',     prs:11, lines:1484, cost:29.7, per100:1.99, minutes:65, tokens:63,  ci:36, fix:27, merged:64},
  {version:'0.25.x',    prs:8,  lines:1129, cost:12.7, per100:1.37, minutes:51, tokens:30,  ci:50, fix:0,  merged:62},
  {version:'0.27–0.28', prs:13, lines:1298, cost:39.7, per100:2.17, minutes:88, tokens:82,  ci:8,  fix:77, merged:92},
  {version:'0.29–0.30', prs:19, lines:876,  cost:41.3, per100:3.65, minutes:60, tokens:101, ci:0,  fix:5,  merged:100}
]
const count=cohorts.reduce((n,c)=>n+c.prs,0)
export function fieldLink(t,icon){
  return `<a class="field-link" href="#workflow">${t('실제 PR '+count+'건 비교','Compare '+count+' real PRs')} ${icon('down')}</a>`
}

export function workflow({t,icon}){
  const rate=v=>v+'%'
  const effort=[
    ['cost',t('비용','Cost'),t('PR당 비용 중앙값','Median cost per PR'),v=>'$'+v.toFixed(1),50,
     t('세션 비용을 해당 세션에서 만든 PR 수로 나눴습니다.','I split each session’s cost equally among the PRs it produced.')],
    ['minutes',t('시간','Time'),t('활동 시간 중앙값','Median active time'),v=>v+t('분',' min'),100,
     t('0.27–0.28에서 0.29–0.30으로 넘어가며 활동 시간 중앙값은 28분 줄었습니다.','Median active time fell by 28 minutes between 0.27–0.28 and 0.29–0.30.')],
    ['tokens',t('토큰','Tokens'),t('토큰 수 중앙값','Median tokens per PR'),v=>v+'M',120,
     t('1M은 100만 토큰입니다. 0.29–0.30의 중앙값은 1억 100만 토큰입니다.','One M represents a million tokens. The median reached 101 million in 0.29–0.30.')]
  ]
  const outcomes=[
    ['ci',t('CI 실패','CI failures'),t('CI 테스트가 실패한 PR','PRs with failing CI tests'),rate,100,
     t('0.29–0.30의 PR은 19건이고, 분석지에서 CI 실패를 집계한 분모는 18건입니다.','The report uses 18 PRs for CI failures in 0.29–0.30, out of 19 PRs overall.')],
    ['fix',t('추가 수정','Fixes'),t('PR을 연 뒤 수정 커밋을 추가한 비율','PRs with follow-up fixes'),rate,100,
     t('PR을 연 뒤 Fix 커밋을 추가한 비율입니다. 0.27–0.28에는 연속된 마이그레이션 작업이 있었습니다.','This counts PRs with a Fix commit after opening. The 0.27–0.28 group included a multi-step migration.')],
    ['merged',t('머지','Merged'),t('머지된 PR','Merged PRs'),rate,100,
     t('브랜치 이름 규칙 때문에 닫고 다시 만든 PR도 있어 머지율만으로 품질을 판단하기 어렵습니다.','Some PRs were closed and reopened under new branch names, which affects the merge rate.')]
  ]
  const plot=(group,label,metrics)=>`<div class="pr-plot" data-switch="${group}">
    <div class="pr-controls" role="group" aria-label="${label}">
      ${metrics.map(([key,name],i)=>`<button data-${group}="${key}" aria-pressed="${i===0}">${name}</button>`).join('')}
    </div>
    <div aria-live="polite" aria-atomic="true">
    ${metrics.map(([key,,title,format,limit,note],i)=>`<figure data-panel="${key}" ${i?'hidden':''}>
      <figcaption>${title}</figcaption>
      <dl class="pr-columns">${cohorts.map(c=>`<div>
        <dt>${c.version}</dt>
        <dd><span style="--fill:${c[key]/limit*100}%"><b>${format(c[key])}</b></span></dd>
      </div>`).join('')}</dl>
      <p class="note">${note}</p>
    </figure>`).join('')}
    </div></div>`
  const rows=[
    ['prs',t('전체 PR 수','Total PRs'),String],
    ['lines',t('변경 줄 수','Lines changed'),v=>v.toLocaleString('en-US')],
    ...effort.map(([key,label,,format])=>[key,label,format]),
    ['per100',t('100줄당 비용','Cost per 100 lines'),v=>'$'+v.toFixed(2)],
    ...outcomes.map(([key,label,,format])=>[key,label,format])
  ]
  const usage=[
    [t('비용','Cost'),'$5,620'],[t('토큰','Tokens'),t('116억','11.6B')],
    [t('세션','Sessions'),'277'],[t('커밋','Commits'),'828']
  ]
  return `<section id="workflow" aria-labelledby="workflow-title">
    <div class="sectionHead">
      <div class="tag">FIELD STUDY &nbsp; / &nbsp; 2026.11.18 — 12.10</div>
      <h2 id="workflow-title">${t('하네스 버전별 PR '+count+'건 비교',count+' PRs across harness versions')}</h2>
    </div>
    <p class="pr-lead">${t('0.25.x에서 0.29–0.30으로 넘어가며 PR당 비용 중앙값은 <b>$12.7에서 $41.3</b>로 올랐습니다. CI 테스트가 실패한 PR은 <b>8건 중 4건에서 18건 중 0건</b>으로 줄었습니다.','From 0.25.x to 0.29–0.30, median cost per PR rose <b>from $12.7 to $41.3</b>. PRs with failing CI tests dropped <b>from 4 of 8 to 0 of 18</b>.')}</p>
    <div class="pr-pair">
      ${plot('effort',t('투입 지표','Resource metric'),effort)}
      ${plot('outcome',t('PR 결과 지표','PR outcome metric'),outcomes)}
    </div>
    <p class="pr-limit">${t('버전 구간마다 작업 종류가 달랐고 표본도 8~19건이었습니다. 이 차이가 하네스 업데이트 때문인지는 따로 확인해야 합니다.','Each group had 8 to 19 PRs and a different mix of tasks. These observations cannot isolate the effect of the harness updates.')}</p>
    <details id="workflow-data">
      <summary><strong>${t('버전별 수치와 측정 방법','Version breakdown and methods')}</strong>${icon('plus')}</summary>
      <div class="pr-evidence">
        <div>
        <table aria-describedby="ci-sample">
          <caption>${t('워크플로를 사용한 백엔드 PR','Backend PRs using the workflow')}</caption>
          <thead><tr><th scope="col">${t('버전','Version')}</th>${cohorts.map(c=>`<th scope="col">${c.version.replace('–','–<wbr>')}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(([key,title,format])=>`<tr><th scope="row">${title}</th>${cohorts.map(c=>`<td>${format(c[key])}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <p id="ci-sample" class="note">${t('0.29–0.30의 전체 PR은 19건입니다. CI 실패는 분석지 요약에 따라 18건 중 0건으로 표시했습니다.','The 0.29–0.30 group has 19 PRs in total. The report’s CI summary records 0 failures in 18 PRs.')}</p>
        </div>
        <div class="pr-method">
          <h3>${t('무엇을 바꿨나','What changed')}</h3>
          <p>${t('0.25.x에서 가벼운 작업 경로를 만들고, 0.27–0.28에서 코드 규칙 검사와 검증 단계를 추가했습니다. 0.29–0.30에서는 반복을 세 번으로 제한하고 E2E 결과 집계를 고쳤습니다. 푸시 전에 작업의 전제도 확인하도록 했습니다.','I added a lightweight path in 0.25.x and convention checks and verification steps in 0.27–0.28. In 0.29–0.30 I capped loops at three passes, corrected end-to-end test reporting and added a check for assumptions before pushing.')}</p>
          <h3>${t('어떻게 집계했나','How I counted')}</h3>
          <p>${t('백엔드 저장소 한 곳에서 워크플로를 실행해 만든 개발 브랜치 PR과 세션 기록을 연결했습니다. PR을 만든 날 해당 세션에서 가장 자주 등장한 공통 플러그인 버전으로 분류했습니다.','I matched workflow sessions to PRs targeting the development branch of one backend repository. I assigned each PR the most frequent common plugin version in its session on the day it opened.')}</p>
          <p>${t('변경 줄 수와 비용, 활동 시간, 토큰은 PR별 값의 중앙값입니다. 100줄당 비용과 비율은 분석지의 집계값을 썼습니다. 추가 수정은 PR을 연 뒤 Fix 커밋이 붙은 경우입니다. 0.31.0은 PR이 4건이라 비교에서 뺐습니다.','Lines changed, cost, active time and tokens are medians across PRs. Cost per 100 lines and percentages come directly from the report. Fixes count PRs with a Fix commit after opening. I excluded 0.31.0 because it had only four PRs.')}</p>
        </div>
      </div>
    </details>
    <div class="pr-usage">
      <div><h3>${t('전체 저장소 사용량','Usage across all repositories')}</h3><span>2026.11.16 — 12.14</span></div>
      <dl>${usage.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </div>
  </section>`
}

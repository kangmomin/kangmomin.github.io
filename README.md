# kangmomin

Go 백엔드 개발자 강모민의 한국어·영어 포트폴리오입니다. 3D 도시의 서버실에서는 PostgreSQL 성능 개선 전후를 비교하고, 연구실에서는 AI 개발 도구의 실험 결과를 살펴볼 수 있습니다. 스튜디오에는 협업 프로젝트 7건을 모았습니다.

[포트폴리오](https://kangmomin.github.io/) · [English](https://kangmomin.github.io/en/) · [개발 로드맵](https://kangmomin.github.io/roadmap/) · [한국어 이력서 PDF](resume/Momin-Kang-ko.pdf) · [English résumé PDF](resume/Momin-Kang-en.pdf) · [Velog](https://velog.io/@koldin108902/posts)

![노을을 배경으로 한 kangmomin 포트폴리오의 서버실과 연구실, 스튜디오](docs/preview.png)

## 전철로 따라가는 개발 로드맵

메인의 전철을 누르거나 상단의 로드맵을 선택하세요. 중학교 때 처음 만진 아두이노부터 현재까지 열 개의 역에 네 가지 이야기가 있습니다. 같은 역에서 관점을 바꿀 수 있고 선택한 이야기의 주소를 공유할 수 있습니다.

- [서버실](https://kangmomin.github.io/career/#cases)에서 데이터, 운영, 설계에 관한 16건의 문제 해결 기록을 펼쳐 볼 수 있습니다.
- [연구실](https://kangmomin.github.io/lab/#experiments)에는 AI, 이미지 처리, 데이터 전송, SQL 엔진 등 10건의 실험 기록을 모았습니다.
- [스튜디오](https://kangmomin.github.io/studio/#work)에서는 협업 프로젝트 7건을 역할과 분야별로 살펴볼 수 있습니다.

![연구실 관점으로 본 강의 운영 시기의 로드맵](docs/roadmap.png)

## 하네스 실험과 실제 PR 비교

[예약 앱 실험](https://kangmomin.github.io/lab/#harness)에서는 같은 과제를 네 조건에서 각각 세 번 실행했습니다. [실제 PR 51건 비교](https://kangmomin.github.io/lab/#workflow)에서는 2026년 11월 18일부터 12월 10일까지 한 백엔드 저장소의 워크플로 기록을 네 버전 구간으로 나눠 살펴봤습니다.

두 그래프에서 비용·시간·토큰과 CI 실패·추가 수정·머지 비율을 각각 선택할 수 있습니다. [측정 방법과 표](https://kangmomin.github.io/lab/#workflow-data)에는 버전별 표본 수와 CI 집계 범위를 표시했습니다. 작업 종류와 표본 수가 달라 버전 변경의 효과를 단정하기 어렵습니다. 하단의 전체 저장소 사용량은 11월 16일부터 12월 14일까지 따로 집계했습니다.

![하네스 버전별 PR당 비용 중앙값과 CI 실패율 비교](docs/workflow.png)

## 로컬에서 실행하기

Node.js 24와 npm으로 빌드했습니다.

```sh
git clone https://github.com/kangmomin/kangmomin.github.io.git
cd kangmomin.github.io
npm ci
npm run build
```

브라우저에서 `dist/index.html`을 엽니다. 도시를 가로로 드래그하거나 좌우 방향키로 회전하고 건물을 선택하세요. 하단의 바로 가기 메뉴로도 이동할 수 있습니다. WebGL을 지원하지 않는 브라우저에서는 정지 이미지와 바로 가기가 표시됩니다.

GitHub Pages는 `gh-pages` 브랜치의 루트에서 배포합니다. 빌드할 때 이전 경로인 `/momin-city/` 아래에도 한영 12개 페이지의 이동 파일을 만듭니다. 이전 링크에 담긴 언어, 비교 조건, 로드맵 역과 상세 기록을 유지하려면 이 파일도 함께 배포하세요.

| 내용 | 한국어 | English |
| --- | --- | --- |
| 도시 | `dist/index.html` | `dist/en/index.html` |
| 로드맵 | `dist/roadmap/index.html` | `dist/en/roadmap/index.html` |
| 서버실 · 경력 | `dist/career/index.html` | `dist/en/career/index.html` |
| 연구실 · 실험 | `dist/lab/index.html` | `dist/en/lab/index.html` |
| 스튜디오 · 협업 | `dist/studio/index.html` | `dist/en/studio/index.html` |
| 인쇄용 이력서 | `dist/resume/index.html` | `dist/en/resume/index.html` |

## 소스 구성

- `src/content.mjs`에 성능 수치, AI 실험 조건, 사례, 프로젝트 및 글 목록이 있습니다.
- `src/experience.mjs`에서 개선 기록과 협업 사례를, `src/stations.mjs`와 `src/railway.mjs`에서 로드맵 원고와 노선도 화면을 관리합니다.
- `src/workflow.mjs`와 `src/workflow.css`에서 연구실의 PR 비교 데이터와 그래프, 전체 저장소 사용량을 관리합니다.
- `src/interiors.mjs`에서 본문, 도표, 이력서를 조립합니다. 한글과 영문은 같은 위치에서 편집할 수 있습니다.
- `src/pages.mjs`에서 문서 제목, 언어 링크와 도시의 메뉴를 설정합니다.
- `src/model.js`, `src/city.js`, `src/sky.mjs`에서 도시의 모형, 카메라와 노을을 그립니다. 모형을 크게 바꿀 때는 `assets/city.png`와 `assets/phone.png`의 정지 화면도 교체하세요.
- `src/base.css`는 한글 제목 서체를 화면별로 구분합니다. 도시와 로드맵은 검은고딕, 서버실은 원티드 산스, 연구실은 도현체, 스튜디오는 송명체를 사용합니다. `src/city.css`, `src/inside.css`, `src/railway.css`에 각 화면의 스타일이 있습니다.
- 글꼴과 Three.js의 라이선스는 빌드된 `assets` 폴더에 들어 있습니다.

## 브라우저 테스트

```sh
npx playwright install chromium
npm test
```

설치된 Chromium을 사용하려면 `CHROME_BIN`에 실행 파일 경로를 지정할 수 있습니다. 테스트는 두 언어의 12개 문서를 열고 로드맵의 역과 관점 전환, 링크, 화면 폭, 그래프 전환, 사례 필터, 인쇄 버튼, 모션 제어, WebGL 대체 화면, 자동 접근성 검사를 실행합니다.

## 콘텐츠 기준

경력과 프로젝트는 2026년 12월 14일 기준입니다. 측정 환경과 집계 범위는 각 수치 옆 또는 해당 사례에 적었습니다. 외주 프로젝트는 기능을 설명하는 이름으로 표시했습니다.

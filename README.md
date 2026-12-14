# Momin City

Go 백엔드 개발자 강모민의 한국어·영어 포트폴리오입니다. 3D 도시의 서버실에서는 PostgreSQL 성능 개선 전후를 비교하고, 연구실에서는 AI 개발 도구의 실험 결과를 살펴볼 수 있습니다. 스튜디오에는 협업 프로젝트 7건을 모았습니다.

[한국어 이력서 PDF](resume/Momin-Kang-ko.pdf) · [English résumé PDF](resume/Momin-Kang-en.pdf) · [Velog](https://velog.io/@koldin108902/posts)

![노을이 지는 Momin City의 서버실과 연구실, 스튜디오](docs/preview.png)

## 로컬에서 실행하기

Node.js 24와 npm으로 빌드했습니다.

```sh
git clone https://github.com/kangmomin/momin-city.git
cd momin-city
npm ci
npm run build
```

브라우저에서 `dist/index.html`을 엽니다. 도시를 가로로 드래그하거나 좌우 방향키로 회전하고 건물을 선택하세요. 하단의 바로 가기 메뉴로도 이동할 수 있습니다. WebGL을 지원하지 않는 브라우저에서는 정지 이미지와 바로 가기가 표시됩니다.

| 내용 | 한국어 | English |
| --- | --- | --- |
| 도시 | `dist/index.html` | `dist/en/index.html` |
| 서버실 · 경력 | `dist/career/index.html` | `dist/en/career/index.html` |
| 연구실 · 실험 | `dist/lab/index.html` | `dist/en/lab/index.html` |
| 스튜디오 · 협업 | `dist/studio/index.html` | `dist/en/studio/index.html` |
| 인쇄용 이력서 | `dist/resume/index.html` | `dist/en/resume/index.html` |

## 소스 구성

- `src/content.mjs`에 성능 수치, AI 실험 조건, 사례, 프로젝트 및 글 목록이 있습니다.
- `src/interiors.mjs`에서 본문, 도표, 이력서를 조립합니다. 한글과 영문은 같은 위치에서 편집할 수 있습니다.
- `src/pages.mjs`에서 문서 제목, 언어 링크와 도시의 메뉴를 설정합니다.
- `src/model.js`, `src/city.js`, `src/sky.mjs`에서 도시의 모형, 카메라와 노을을 그립니다. 모형을 크게 바꿀 때는 `assets/city.png`와 `assets/phone.png`의 정지 화면도 교체하세요.
- `src/base.css`, `src/city.css`, `src/inside.css`에 공통, 도시, 본문 및 인쇄 스타일이 있습니다.
- 글꼴과 Three.js의 라이선스는 빌드된 `assets` 폴더에 들어 있습니다.

## 브라우저 테스트

```sh
npx playwright install chromium
npm test
```

설치된 Chromium을 사용하려면 `CHROME_BIN`에 실행 파일 경로를 지정할 수 있습니다. 테스트는 두 언어의 10개 문서를 열고 로컬 링크, 화면 폭, 그래프 전환, 사례 필터, 인쇄 버튼, 모션 제어, WebGL 대체 화면, 자동 접근성 검사를 실행합니다.

## 콘텐츠 기준

경력과 프로젝트는 2026년 12월 14일 기준입니다. 측정 환경과 집계 범위는 각 수치 옆 또는 해당 사례에 적었습니다. 외주 프로젝트는 기능을 설명하는 이름으로 표시했습니다.

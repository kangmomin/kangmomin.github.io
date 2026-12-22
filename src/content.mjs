export const measurements = [
  ['진도 저장','Progress',107.4,9.9],['출석','Attendance',107.2,9.4],
  ['재생 인가','Playback',108.9,9.9],['배지 조회','Badges',78.8,8.3]
]
export const conditions = [
  ['기본','Baseline',1.08,5.5,43,3.27,0],
  ['하네스','Harness',9.52,46.7,44,4.00,1654],
  ['스킬','Skills',4.60,15.9,45,3.13,238],
  ['하네스 + 스킬','Both',10.20,39.9,44,3.73,1029]
]
export const cases=t=>[
  [t('첫 커밋에서 강의 서비스 운영까지','From the first commit to a running course platform'),
   t('5개월 동안 수강권, 영상 진도, 결제와 학습 보상까지 구축했습니다.','I built enrollment, video progress, payment handling and rewards in five months.'),
   t('2026년 7월, 헬스 체크와 DB 연결부터 시작했습니다. 서비스 간 연동이 늘어나자 계층 간 의존 방향과 오류 응답 형식, 라우트 목록을 테스트로 고정했습니다.','I started in July 2026 with a health check and a database connection. As integrations grew, I wrote tests for dependency boundaries, error responses and the route inventory.'),
   t('REST 경로 약 100개, DB 마이그레이션 122개, 테스트 파일 212개 중 실제 DB 통합 테스트 파일은 27개입니다. 기능별 배포와 롤백 순서도 남겼습니다.','The service has about 100 REST routes, 122 migrations and 212 test files, including 27 for integration with a real database. I recorded deployment and rollback steps for each feature.'),
   t('작성자 기준 1,166건 중 871건에 AI 공동 작성 표시가 있습니다. 커밋 비율은 코드 기여량이나 단독 작업 비율을 뜻하지 않습니다.','Of my 1,166 commits, 871 carry an AI co-author tag. Commit share does not measure lines of code or work done alone.')],
  [t('학생 요청이 과거 기록까지 읽던 이유','Why student requests scanned old records'),
   t('진도 저장의 로컬 p50을 107.4ms에서 9.9ms로 줄였습니다.','Local median latency for progress saves dropped from 107.4 to 9.9 ms.'),
   t('과거 기록을 읽는 쿼리가 활성 상태만 담은 부분 인덱스를 쓸 수 없었습니다. 조회와 잠금 조건에 맞춰 인덱스 4개를 추가하고 보상 계산은 요약부터 읽도록 바꿨습니다.','A history query could not use an index covering only active rows. I added four indexes matching the query and lock conditions, then made reward calculations fetch a summary first.'),
   t('실제 PostgreSQL에서 잠금 경합을 만들어 5초 뒤 503 응답과 잠금 해제 후 정상 응답을 확인했습니다. 마이그레이션을 되돌린 뒤 다시 적용해 봤습니다.','I reproduced lock contention in PostgreSQL and confirmed a 503 after five seconds and a successful response after releasing the lock. I rolled back and reapplied the migration.'),
   t('로컬 서버와 PostgreSQL에서 외부 서비스를 스텁으로 대체했습니다. 5초는 잠금 한 번의 대기 상한입니다.','The local server used PostgreSQL and stubbed external services. The five-second limit applies to each lock wait.')],
  [t('환불이 결제 완료보다 먼저 오면','When a refund arrives before payment'),
   t('이벤트 순서가 바뀌거나 중복돼도 수강권 상태를 유지합니다.','Enrollment stays consistent when events repeat or arrive out of order.'),
   t('주문 준비 단계에서 만든 대기 중 수강권에만 결제를 연결했습니다. 취소가 먼저 도착하면 주문 참조가 남은 환불 상태로 바꿔 늦은 결제가 덮어쓰지 못하게 했습니다.','I matched payments only to pending enrollments created during checkout. An early cancellation keeps its order reference and marks the enrollment refunded, preventing a late payment from reactivating it.'),
   t('묶을 수 없는 이벤트는 재전달 큐와 경보로 보냅니다. 운영자 환불도 같은 처리기를 사용하며, 장바구니 항목별 부분 취소까지 확장했습니다.','Unmatched events go to a retry queue and raise an alert. Manual refunds use the same handler. I extended the flow to support partial cancellations by cart item.')],
  [t('테이블 하나를 없애기 위한 일곱 단계','Seven stages to retire a table'),
   t('수강권부터 정산과 리포트까지, 시즌 기준을 코스 기준으로 이전했습니다.','I moved enrollments, settlements and reports from seasons to courses.'),
   t('만료일, 학습 달력, 채팅, 보상이 같은 기준을 읽고 있었습니다. 먼저 RFC로 의존성을 정리하고 변경을 7개 작업으로 나눴습니다.','Expiration rules, calendars, chat and rewards relied on the same table. I mapped their dependencies in an RFC and split the change into seven ordered tasks.'),
   t('새 컬럼을 채우고 읽기 경로부터 전환한 뒤 이전 API와 권한, 오류 코드, 테이블을 제거했습니다. 이전 서버 버전으로 되돌리기 어려운 구간은 배포 전에 표시했습니다.','I backfilled the new columns and switched reads before removing old APIs, permissions, errors and the table. I flagged the stages where reverting the application image would be unsafe.')],
  [t('검색 결과가 65,535개를 넘을 때','Beyond 65,535 bind parameters'),
   t('결과를 잘라내지 않고 PostgreSQL 배열 하나로 전달했습니다.','One array parameter carries the entire result set.'),
   t('검색한 ID마다 바인드 변수를 만들던 방식을 바꿨습니다. 저장소 안에서만 배열을 쓰고 API와 유스케이스 호출 방식은 유지했습니다.','I replaced a bind parameter per ID with an array in the repository layer. Callers in the API and use case layers stayed unchanged.'),
   t('제외 조건의 NULL 처리도 확인했습니다. ID가 10개, 100개, 7만 개일 때 생성된 SQL의 구조와 길이를 회귀 테스트로 남겼습니다.','I checked NULL handling in exclusion queries and added regression tests for SQL structure and length at 10, 100 and 70,000 IDs.'),
   t('SQL 생성 테스트입니다. 운영 DB 부하를 측정한 값은 없습니다.','The tests cover SQL generation. Production database load was outside their scope.')],
  [t('영상 업로드와 인코딩 분리','Decoupling uploads from encoding'),t('파일 이동 직후 업로드 슬롯을 반환합니다.','An upload slot is released as soon as the file moves.'),t('업로드와 인코딩을 별도 상태로 나누고 이전 상태가 맞을 때만 다음 단계로 진행합니다. 전사에는 필요한 영상 구간만 읽어 디스크에 음성 파일만 남겼습니다.','I separated upload and encoding states and guarded each transition with the previous state. For transcription I streamed only the required video ranges and kept just the audio on disk.')],
  [t('실패해도 이어서 정산하는 배치','Resumable reward settlements'),t('마지막으로 완료한 위치부터 작업을 재개합니다.','Processing resumes at the last committed item.'),t('대상마다 트랜잭션을 나눴습니다. 한 번의 호출이 20초를 넘기면 마지막 커서를 돌려주고, 재실행 시 원장의 유일 키로 중복 지급을 막았습니다.','I gave each recipient a transaction. A 20-second budget returns a cursor to the last committed item. A unique key in the ledger prevents duplicate payouts during retries.')],
  [t('반복되는 정렬 쿼리 줄이기','Removing repeated sorting work'),t('메인 쿼리를 약 200초에서 19초까지 단축했습니다.','The main query fell from about 200 seconds to 19.'),t('상관 서브쿼리의 반복을 GROUP BY와 JOIN으로 합쳤습니다. 스테이징 또는 로컬 실행 계획 기준이며 19초는 캐시가 데워진 상태입니다. 남은 병목은 별도로 기록했습니다.','I combined repeated correlated subqueries with GROUP BY and JOIN. These are staging or local query plans. The 19-second run used a warm cache, and I documented the remaining bottleneck.')],
  [t('5GiB 업로드 경계 처리','Handling a 5 GiB upload limit'),t('요청을 받는 시간과 후처리 시간을 분리했습니다.','The upload and post-processing stages have independent deadlines.'),t('헤더와 실제 스트림 양쪽에서 크기를 검사했습니다. 축소한 한도로 경계 사례 5개와 실제 TCP 연결에서의 조기 거절을 확인했습니다. 운영 환경에서 5GiB 파일을 올린 시험은 진행하지 않았습니다.','I checked both the declared and streamed sizes. I tested five boundary cases at a reduced limit, including early rejection over TCP. I did not upload a full 5 GiB file in production.')],
  [t('상품 데이터를 PostgreSQL로 이전','Migrating the catalog to PostgreSQL'),t('원본과 이전 결과를 단계별로 대조했습니다.','I compared source and destination records after each stage.'),t('MSSQL 상품을 여러 판매 단위로 나누는 Go CLI를 만들었습니다. 보정 작업을 한 실행기로 묶고 비교기 3종으로 매핑과 이전 결과를 확인했습니다.','I built a Go CLI to split MSSQL products into sales units, consolidated the repair jobs and wrote three comparators to verify mappings and migrated records.')],
  [t('권한과 재고 정합성','Authorization and inventory integrity'),t('접근 권한을 한 곳에서 검사하고 재고 변경을 원자화했습니다.','I centralized permission checks and made stock updates atomic.'),t('문의 처리 경로 7곳의 권한 검증을 유스케이스 계층으로 옮겼습니다. 재고 변경은 결과가 음수가 되지 않는 조건을 붙여 한 번의 UPDATE로 처리했습니다.','I moved authorization for seven support handlers into the use case layer and guarded each stock update with a nonnegative balance check in the same statement.')]
]
export const projects=t=>[
 ['2023.12 – 2025.06',1,t('도매 통합 주문','Wholesale ordering'),t('주문부터 결제, 인증, 메일 알림까지 맡았습니다. 한 번에 최대 100만 건을 반환하는 외부 API에 캐시를 적용하고, 비용 대비 효과가 작은 기능은 기획 단계에서 정리했습니다.','I built checkout, payments, authentication and email alerts. I cached supplier responses of up to a million records and worked with the client to cut low-value features before implementation.'),'Kotlin · Spring Boot · Svelte · PostgreSQL · Redis'],
 ['2024.11',0,t('지역 관광 서비스','Local tourism'),t('소셜 로그인 세 종류와 문자 인증을 연결했습니다. 기존 코드를 정리하고 반복 조회에 캐시를 적용했습니다.','I integrated three social sign-in providers and SMS verification, refactored existing code and cached repeat lookups.'),'Java · Spring Boot · MySQL · Redis · S3'],
 ['2024.12 – 2025.02',0,t('대화형 동화','Interactive stories'),t('회원과 채팅, 미디어 관리를 담당했습니다. 언어 모델이 이야기를 만들고 대화를 이어 가는 흐름과 예약 작업을 구현했습니다.','I handled accounts, chat and media. I built the language model integration for ongoing conversations and story generation, plus scheduled jobs.'),'Java · Spring Boot · PostgreSQL · Redis'],
 ['2025.01',0,t('비공개 프로젝트','Confidential project'),t('기술 구성만 공개합니다. 기간은 착수 월 기준입니다.','Only the stack and start month are public.'),'Java · Spring Boot · MySQL · Docker'],
 ['2025.03 – 05',2,t('웹 서비스 유지보수','Web maintenance'),t('React 화면에 기능을 더하고 오류를 수정했습니다. 중복 코드를 정리하고 서버 쪽에서 개선할 지점도 전달했습니다.','I added React features and fixed UI issues, removed duplicate code and documented opportunities for backend improvements.'),'React'],
 ['2025.07 – 08',0,t('일기 기반 동화 생성','Diary to storybook'),t('문자 인증, 언어 모델 서버 연동과 동화 생성 과정을 맡았습니다. 사용자가 기다리지 않아도 되도록 완성되면 푸시 알림을 보냈습니다.','I integrated SMS verification and an LLM service to turn diary entries into stories. A push notification lets readers know when a story is ready.'),'Java · Spring Boot · MySQL · Redis · Docker · S3'],
 ['2025.10 – 12',0,t('진료 지원 서비스','Clinical decision support'),t('입력 저장과 외부 검사의 트랜잭션을 나누고 알림 재시도 기준을 정했습니다.','I separated saving from an external check and defined when notifications retry.'),'Java · Spring Boot · JPA · MySQL · FCM'],
 ['2026.07',0,t('상담 결제 서비스','Consultation payments'),t('결제 후 복귀 흐름을 복구하고 상담원용 비밀번호 재설정 기능을 구현했습니다. 실제 브라우저를 이용한 테스트 19건을 통과했습니다.','I repaired the redirect after checkout and implemented password resets for consultants. All 19 end-to-end browser tests passed.'),'Express · Playwright'],
 ['2026.10 – 11',0,t('다중 사이트 주문·정산','Multi-site orders and settlement'),t('기존 서버를 Go로 옮기며 결제와 취소의 잠금 순서, 원장 고유 키, 사이트 개설 복구를 구현했습니다.','While moving an existing server to Go, I implemented lock ordering for payments and cancellations, unique ledger keys and recovery for site provisioning.'),'Go · PostgreSQL · OpenAPI · Next.js · Docker']
]
export const writing=[
 ['2025.06.28','Vibe Coding 은 실패한 단어다.','Why “Vibe Coding” failed as a term','Vibe-Coding-은-실패한-단어다'],
 ['2023.10.24','개발은 어떻게 공부하는 것이 좋을까?','How should you learn programming?','개발은-어떻게-공부하는-것이-좋을까'],
 ['2023.09.22','헥사고날 아키텍처','Hexagonal architecture','SW-아키텍처-패턴-알아보기-2-헥사고날-아키텍처'],
 ['2023.08.09','레이어드 아키텍처','Layered architecture','SW-아키텍처-패턴-알아보기-2-레이어드-아키텍처'],
 ['2023.08.07','MVC 패턴','The MVC pattern','SW-아키텍처-패턴-알아보기-1-MVC-패턴'],
 ['2023.08.07','2단계 인증은 왜 사용하는 걸까?','Why use two-step verification?','2단계-인증은-왜-사용하는-걸까']
]

# C1 리뷰 처리표 — P2 Day 11~20

- 계획서: `docs/superpowers/plans/2026-11-28-C1.md`
- BASE: `b55f141` (위치 file:line은 이 커밋 기준)
- 리뷰 방법: 단계마다 인지적 워크스루 네 질문(CW1 목표 / CW2 행동 발견 / CW3 연결 / CW4 피드백) + CONTENT-GUIDE 7.1·7.2 + dispatch-templates §B 1~6 + 계획서 Review Focus 내용 1~5
- 심각도: Critical(더 갈 수 없음·작업을 잃음) / Important(막힘·틀린 생각·안 배운 것·개요 계약 위반) / Minor(그 밖)

## 1. 처리표

| id | Day | 위치 | 근거 | 이유 | 수정안 | 심각도 | 처리 | 확인 수단 |
|---|---|---|---|---|---|---|---|---|
| C1-001 | 12 | `p2/day-12.md:96` | lint:time-steps | 단계 시간 합 5+12+12+12+10 = 51분인데 따라하기는 50분 | 단계 하나를 1분 줄인다 | Minor | 열림 | lint |
| C1-002 | 19 | `p2/day-19.md:452` | 실행(Task 2) · CW4 | 3단계 `practice.sql`(415행)에는 `SELECT`가 5개라 `.read` 결과도 5개인데 본문은 "여섯 개"라고 한다. 학습자가 세어 보고 하나가 빠졌다고 생각한다 | "다섯 개"로 고친다 | Important | 열림 | 실행 |

## 2. 상태 원장

(Day마다 Task 3·4가 채운다)

## 3. 실행 기준 (고치기 전, 클라우드 Linux, .NET SDK 10.0.115, dotnet-ef 10.0.14, sqlite3 3.45.1 + Python sqlite3 3.53.1)

추출: CONTENT-GUIDE 6.2 `extract-blocks.mjs` 원문 그대로. 끝 상태는 각 Day의 `:::answer 오늘 끝 상태 전체 코드` 안 블록만, 앞 Day 결과 위에 덮어 놓았다(학습자 폴더와 같은 누적).

| Day | 명령 | 결과 | 다른 점 |
|---|---|---|---|
| lint | `npm run lint:days -- --only p2-d10,…,p2-d20` | Day 11개, 오류 2개(Day 10 `time-tasks` 22≠25, Day 12 `time-steps`), 확인 6개(모두 Day 10) | Day 10은 읽기 전용이라 고치지 않는다 → 로드맵 Q4 넘김 |
| check | `npm run check -- --only p2-d11,…,p2-d20` | 검사 통과: Day 155개, 페이지 4개(6초) | 없음 |
| 11 | `dotnet new console -n HubConsole -o cs-practice` 위에 끝 상태 → `dotnet build` / `dotnet run` | 경고 0·오류 0, 출력 `--- 1. 메서드 ---` … `abc → False, 0` | 없음(끝 상태 안내 문장과 일치) |
| 12 | 끝 상태 4파일 덮기 → build / run | 경고 0·오류 0, 마지막 줄 `StreamerCard { Id = 1, Name = 달빛곰, Platform = chzzk }` | 날짜 줄은 실행일(2026-11-28)에 따라 11-29·11-30·12-02(+1·+2·+4일). 본문 280행 "날짜는 오늘에 따라 달라요"의 규칙과 같음 |
| 13 | 끝 상태 3파일 → build / run | 경고 0·오류 0, 마지막 네 줄 `True`/`False`/`False`/`False` | 없음 |
| 14 | 끝 상태 2파일 → build / run | 경고 0·오류 0, 마지막 두 줄 `별빛여우`/`아기곰`, `ListWhereIterator\`1[HubConsole.Streamer]` 줄도 본문 294·572행과 같음 | 없음 |
| 15 | 끝 상태 2파일 → build / run | 경고 0·오류 0, 약 6초 뒤 `finally 실행`으로 끝 | 과제 1 예외 문장 `The input string 'abc' was not in a correct format.`은 영어(런타임 메시지). 한국어 Windows 표시는 L2 |
| 16 | `.http` 요청 3개 | 미실행 | 대상이 학습자 개인 GitHub Pages 주소(`내아이디`)라 재현할 주소가 없다 |
| 17 | 본문 명령 `dotnet new sln -n StreamerHub` / `dotnet new web -n StreamerHub.Api` / `dotnet sln add StreamerHub.Api` → 끝 상태 4파일 → build → `dotnet run`(launchSettings 프로필 그대로) → curl | 경고 0·오류 0, `Now listening on: http://localhost:5250`, `/` 200 `스트리머 허브 API예요`, `/api/streamers` 200 `application/json; charset=utf-8` `["달빛곰","픽셀토끼","노을고양이"]` | 템플릿은 `StreamerHub.slnx`를 만든다(본문 42행과 같음). 템플릿은 `.http` 파일을 만들지 않는다 → Task 4에서 본문이 새로 만들게 하는지 확인 |
| 18 | 끝 상태 3파일 → build → run → `.http` 요청 9개 curl | 경고 0·오류 0. 200 / 200 / 201 + `Location: /api/streamers/4` / 204 / 204 / 404 / 404(`abc`) / `?q=곰` 달빛곰 1명. 모두 `.http` 주석의 상태 코드와 같음 | 없음 |
| 19 | sqlite3 3.45.1 `.read practice.sql`(끝 상태) | 결과 7묶음, 마지막 `Name`/`달빛곰`/`픽셀토끼`, `.tables` → `Schedules  Streamers`(본문 539행과 같음) | 3단계 파일(415행)은 결과 5묶음 → C1-002. 학습자 버전은 3.54.1(바깥 사실), 이 컨테이너는 3.45.1 |
| 20 | 본문 명령 `dotnet add package …Sqlite --version 10.0.14`, `…Design --version 10.0.14` → csproj | 본문 끝 상태 csproj와 **바이트까지 같음** | 없음 |
| 20 | `dotnet tool install --global dotnet-ef --version 10.0.14` → `dotnet-ef --version` | 둘째 줄 `10.0.14` | 없음 |
| 20 | 끝 상태 6파일 → build → `dotnet ef migrations add InitialCreate` → `migrations list` → `database update` → `migrations list` | 경고 0·오류 0, `Migrations` 3파일, `(Pending)` → `Done.` → 이름만, `streamerhub.db` 생김, `"Name" TEXT NOT NULL`, 표 `Streamers`·`__EFMigrationsHistory`·`__EFMigrationsLock`·`sqlite_sequence` | 없음. 서버를 켜면 `/` 200, `/api/streamers` 200 |

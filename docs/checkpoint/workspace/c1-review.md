# C1 리뷰 처리표 — P2 Day 11~20

- 계획서: `docs/superpowers/plans/2026-11-28-C1.md`
- BASE: `b55f141` (위치 file:line은 이 커밋 기준)
- 리뷰 방법: 단계마다 인지적 워크스루 네 질문(CW1 목표 / CW2 행동 발견 / CW3 연결 / CW4 피드백) + CONTENT-GUIDE 7.1·7.2 + dispatch-templates §B 1~6 + 계획서 Review Focus 내용 1~5
- 심각도: Critical(더 갈 수 없음·작업을 잃음) / Important(막힘·틀린 생각·안 배운 것·개요 계약 위반) / Minor(그 밖)

## 1. 처리표

| id | Day | 위치 | 근거 | 이유 | 수정안 | 심각도 | 처리 | 확인 수단 |
|---|---|---|---|---|---|---|---|---|
| C1-001 | 12 | `p2/day-12.md:96` | lint:time-steps | 단계 시간 합 5+12+12+12+10 = 51분인데 따라하기는 50분 | 단계 하나를 1분 줄인다 | Minor | 고침 `day-12.md:10` 개념 이해 22→21분, 따라하기 50→51분(단계 시간은 실제 분량이라 그대로 두고 머리 내역을 맞췄다) | lint |
| C1-002 | 19 | `p2/day-19.md:452` | 실행(Task 2) · CW4 | 3단계 `practice.sql`(415행)에는 `SELECT`가 5개라 `.read` 결과도 5개인데 본문은 "여섯 개"라고 한다. 학습자가 세어 보고 하나가 빠졌다고 생각한다 | "다섯 개"로 고친다 | Important | 열림 | 실행 |
| C1-003 | 11~15, 20 | `day-11.md:446,749`, `day-12.md:225,685`, `day-13.md:206,783`, `day-14.md:141-149,609`, `day-15.md:184,681`, `day-20.md:226,325` | 7.1 "명령마다 예상 출력" · CW4 · Microsoft Learn [Terminal logger is default (.NET 9)](https://learn.microsoft.com/dotnet/core/compatibility/sdk/9.0/terminal-logger) | .NET 9부터 대화형 터미널(VS Code 터미널 포함)의 `dotnet build`는 터미널 로거가 기본이라 `0 Warning(s)`·`0 Error(s)` 줄 대신 `Build succeeded in 1.2s`(경고가 있으면 `Build succeeded with 1 warning(s) in 1.3s`) 한 줄로 끝난다[측정: SDK 10.0.115, `dotnet build -tl:on`]. 본문은 `0 Warning(s)`만 성공 기준으로 적어 학습자가 그 글자를 찾지 못한다 | Day 11 6단계에 두 모양을 설명하고, 나머지는 "경고 없이 `Build succeeded`로 끝나요"로 바꾼다. Day 9·10(같은 표기)은 범위 밖 → 넘김 | Important | 고침(Day 11~15) `day-11.md:445-449,751`, `day-12.md:685`, `day-13.md:783`, `day-14.md:140-153,613`, `day-15.md:184,681`. Day 20은 Task 4. Day 9·10은 넘김(Task 5) | 실행·읽기 |
| C1-004 | 12 | `day-12.md:224-226` | 실행 · CW4 | 3단계는 `Program.cs`를 비운 상태(1단계)에서 `dotnet build`를 시키고 성공이라고 하지만, 진입점이 없어 `error CS5001: Program does not contain a static 'Main' method suitable for an entry point`가 난다[측정: Streamer.cs·Schedule.cs + 빈 Program.cs]. 🧯에도 없다 | 3단계에서는 빌드하지 않고, 지금 빌드하면 CS5001이 나는 이유를 한 문장으로 적는다 | Important | 고침 `day-12.md:224-226` | 실행 |
| C1-005 | 13 | `day-13.md:205-207` | 실행 · CW4 | C1-004와 같은 원인: 1단계에서 `Program.cs`를 비우고 2단계 성공 문장이 `dotnet build` 성공을 요구한다. 빈 `Program.cs`면 `CS5001` | 2단계에서는 빌드하지 않고 이유를 한 문장으로, Day 12 3단계로 연결 | Important | 고침 `day-13.md:206` | 실행(C1-004와 같은 조건) |
| C1-006 | 10→11 | 이음매 | 7.1 시작 상태 · 개요 Day 11 | Day 10 끝 상태(`cs-practice\Program.cs` 하나 + csproj)와 Day 11 `📂 시작 상태` 15~21행 대조 | — | — | 일치(지적 없음) | 읽기 |
| C1-007 | 11 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 11 · Review Focus 2 | 단계 6개 모두 어디서/무엇을/`:::success`, 경고 실험(61,19)과 예외 줄이 실행과 같고, 한국어 컴파일러 문장 안내가 687행에 있다. 담당 용어 5개(컬렉션·List·Dictionary·nullable·out 매개변수) 정의 정확 | — | — | 지적 없음(C1-003 외) | 읽기·실행 |
| C1-008 | 12 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 12 | 과제 1 `Post.cs` 만들고 지우기(개요 "해 보고 되돌리기"), 과제 2 CS0122, 과제 3 `with` 출력이 실행과 같다. 담당 용어 8개 정확. 🧯 5개 모두 모음에 있음(lint) | — | — | 지적 없음(C1-001·003·004 외) | 읽기·실행·lint |
| C1-009 | 13 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 13 | 과제 1 블록 본문(식 본문은 Day 14) 개요 그대로, 과제 3 `is string text &&` 출력 `True/False/False/False` 실행과 같음. 🧯 6개 | — | — | 지적 없음(C1-003·005 외) | 읽기·실행·lint |
| C1-010 | 14 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 14 | 1단계가 찾게 하는 줄 `public List<Schedule> Schedules { get; set; } = new List<Schedule>();`이 Day 12 끝 상태 13행과 같다. `ListWhereIterator` 줄, 쪽 나누기 결과 실행과 같음. 🧯 5개 | — | — | 지적 없음(C1-003 외) | 읽기·실행·lint |
| C1-011 | 15 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 15 | `using` 순서, `WhenAll` 약 1초, 과제 1 예외 문장(런타임 메시지는 한국어 Windows에서도 영어 — 검증 기록 "새로 확인한 사실" 1) 확인. 1단계 빌드는 Day 14 `Program.cs`가 남아 있어 CS5001이 나지 않는다 | — | — | 지적 없음(C1-003 외) | 읽기·실행·lint |

## 2. 상태 원장

(Day마다 Task 3·4가 채운다)

### Day 11 끝
- VS Code: `C:\dev\cs-practice` 열림, 터미널 `PS C:\dev\cs-practice>`
- 파일: `HubConsole.csproj`(그대로), `Program.cs`(오늘 바꿈), `bin\`, `obj\`
- Git: 연습 폴더는 Git 밖(개요 1장). `streamer-hub` 변화 없음
- 켜진 서버: 없음 → Day 12 시작 상태 12~21행과 일치

### Day 12 끝
- 파일: + `Streamer.cs`, `Schedule.cs`, `StreamerCard.cs`. `Post.cs`는 과제 1에서 지움 → Day 13 시작 상태 15~19행과 일치

### Day 13 끝
- 파일: + `Users.cs`, `Notifiers.cs`(과제 1 `Moderator`, 과제 3 `IRule`·`NotEmptyRule` 포함) → Day 14 시작 상태 15~18행과 일치

### Day 14 끝
- 파일: `Streamer.cs`(Label 추가), `Program.cs` 바꿈 → Day 15 시작 상태 15~18행과 일치

### Day 15 끝 (이음매 15→16 기준)
- VS Code: `C:\dev\cs-practice` 열림. 파일: + `StreamerStore.cs`. 4단계 `var missing = …` 줄 지움
- 터미널: `PS C:\dev\cs-practice>`. 켜진 서버 없음. 설치: .NET 10 SDK, C# 확장(새로 설치한 것 없음)
- 다음: Day 16은 `C:\dev\http-practice`(새로)와 `C:\dev\streamer-hub\README.md`를 쓴다(개요 Day 16)

## L2 후보 (C1이 바꾼 Windows 쪽 문장)

- `day-11.md:445`: "VS Code 터미널에서는 보통 `Build succeeded in 1.2s`처럼 한 줄로 끝나요" — 한국어 Windows 11 + VS Code 통합 터미널(PowerShell 5.1)에서 `dotnet build`의 마지막 줄 모양(터미널 로거 한 줄 / `0 Warning(s)` 두 줄)을 본다. 경고가 있을 때 `Build succeeded with 1 warning(s) in …s`인지, 한국어 SDK에서 이 줄이 한국어로 나오는지도 본다
- `day-12.md:225`, `day-13.md:206`: 빈 `Program.cs`에서 `dotnet build`의 `CS5001` 문장(한국어 SDK에서는 한국어 문장, 번호는 같음)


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

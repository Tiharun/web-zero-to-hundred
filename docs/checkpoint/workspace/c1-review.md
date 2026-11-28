# C1 리뷰 처리표 — P2 Day 11~20

- 계획서: `docs/superpowers/plans/2026-11-28-C1.md`
- BASE: `b55f141` (위치 file:line은 이 커밋 기준)
- 리뷰 방법: 단계마다 인지적 워크스루 네 질문(CW1 목표 / CW2 행동 발견 / CW3 연결 / CW4 피드백) + CONTENT-GUIDE 7.1·7.2 + dispatch-templates §B 1~6 + 계획서 Review Focus 내용 1~5
- 심각도: Critical(더 갈 수 없음·작업을 잃음) / Important(막힘·틀린 생각·안 배운 것·개요 계약 위반) / Minor(그 밖)
- **집계(C1 끝)**: 처리표 26행 = 지적 12건(Critical 0 / Important 6: C1-002·003·004·005·012·018 / Minor 6: C1-001·013·016·021·022·023) + 확인 기록 14행(지적 없음·이음매 일치). 처리: 고침 12, 기각 0, 넘김 1(C1-003 중 Day 9 → 로드맵 11장 C6 행). **Critical·Important 열림 0건.** 이음매 10→11(C1-006)·15→16(C1-015)·20→개요 21(C1-025) 모두 일치. 로컬 대기: `docs/local-queue.md` #5(L2), #6(L5). 마지막 lint: "검사한 Day 10개, 오류 0개, 확인 0개"

## 1. 처리표

| id | Day | 위치 | 근거 | 이유 | 수정안 | 심각도 | 처리 | 확인 수단 |
|---|---|---|---|---|---|---|---|---|
| C1-001 | 12 | `p2/day-12.md:96` | lint:time-steps | 단계 시간 합 5+12+12+12+10 = 51분인데 따라하기는 50분 | 단계 하나를 1분 줄인다 | Minor | 고침 `day-12.md:10` 개념 이해 22→21분, 따라하기 50→51분(단계 시간은 실제 분량이라 그대로 두고 머리 내역을 맞췄다) | lint |
| C1-002 | 19 | `p2/day-19.md:452` | 실행(Task 2) · CW4 | 3단계 `practice.sql`(415행)에는 `SELECT`가 5개라 `.read` 결과도 5개인데 본문은 "여섯 개"라고 한다. 학습자가 세어 보고 하나가 빠졌다고 생각한다 | "다섯 개"로 고친다 | Important | 고침 `day-19.md:453` "여섯 개" → "다섯 개" | 실행 |
| C1-003 | 11~15, 20 | `day-11.md:446,749`, `day-12.md:225,685`, `day-13.md:206,783`, `day-14.md:141-149,609`, `day-15.md:184,681`, `day-20.md:226,325` | 7.1 "명령마다 예상 출력" · CW4 · Microsoft Learn [Terminal logger is default (.NET 9)](https://learn.microsoft.com/dotnet/core/compatibility/sdk/9.0/terminal-logger) | .NET 9부터 대화형 터미널(VS Code 터미널 포함)의 `dotnet build`는 터미널 로거가 기본이라 `0 Warning(s)`·`0 Error(s)` 줄 대신 `Build succeeded in 1.2s`(경고가 있으면 `Build succeeded with 1 warning(s) in 1.3s`) 한 줄로 끝난다[측정: SDK 10.0.115, `dotnet build -tl:on`]. 본문은 `0 Warning(s)`만 성공 기준으로 적어 학습자가 그 글자를 찾지 못한다 | Day 11 6단계에 두 모양을 설명하고, 나머지는 "경고 없이 `Build succeeded`로 끝나요"로 바꾼다. Day 9(같은 표기)는 범위 밖 → 넘김 | Important | 고침 `day-11.md:445-449,751`, `day-12.md:685`, `day-13.md:783`, `day-14.md:140-153,613`, `day-15.md:184,681`, `day-20.md:226,325`. Day 9는 넘김(로드맵 11장 C6 행, Day 10에는 이 표기 없음) | 실행·읽기 |
| C1-004 | 12 | `day-12.md:224-226` | 실행 · CW4 | 3단계는 `Program.cs`를 비운 상태(1단계)에서 `dotnet build`를 시키고 성공이라고 하지만, 진입점이 없어 `error CS5001: Program does not contain a static 'Main' method suitable for an entry point`가 난다[측정: Streamer.cs·Schedule.cs + 빈 Program.cs]. 🧯에도 없다 | 3단계에서는 빌드하지 않고, 지금 빌드하면 CS5001이 나는 이유를 한 문장으로 적는다 | Important | 고침 `day-12.md:224-226` | 실행 |
| C1-005 | 13 | `day-13.md:205-207` | 실행 · CW4 | C1-004와 같은 원인: 1단계에서 `Program.cs`를 비우고 2단계 성공 문장이 `dotnet build` 성공을 요구한다. 빈 `Program.cs`면 `CS5001` | 2단계에서는 빌드하지 않고 이유를 한 문장으로, Day 12 3단계로 연결 | Important | 고침 `day-13.md:206` | 실행(C1-004와 같은 조건) |
| C1-006 | 10→11 | 이음매 | 7.1 시작 상태 · 개요 Day 11 | Day 10 끝 상태(`cs-practice\Program.cs` 하나 + csproj)와 Day 11 `📂 시작 상태` 15~21행 대조 | — | — | 일치(지적 없음) | 읽기 |
| C1-007 | 11 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 11 · Review Focus 2 | 단계 6개 모두 어디서/무엇을/`:::success`, 경고 실험(61,19)과 예외 줄이 실행과 같고, 한국어 컴파일러 문장 안내가 687행에 있다. 담당 용어 5개(컬렉션·List·Dictionary·nullable·out 매개변수) 정의 정확 | — | — | 지적 없음(C1-003 외) | 읽기·실행 |
| C1-008 | 12 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 12 | 과제 1 `Post.cs` 만들고 지우기(개요 "해 보고 되돌리기"), 과제 2 CS0122, 과제 3 `with` 출력이 실행과 같다. 담당 용어 8개 정확. 🧯 5개 모두 모음에 있음(lint) | — | — | 지적 없음(C1-001·003·004 외) | 읽기·실행·lint |
| C1-009 | 13 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 13 | 과제 1 블록 본문(식 본문은 Day 14) 개요 그대로, 과제 3 `is string text &&` 출력 `True/False/False/False` 실행과 같음. 🧯 6개 | — | — | 지적 없음(C1-003·005 외) | 읽기·실행·lint |
| C1-010 | 14 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 14 | 1단계가 찾게 하는 줄 `public List<Schedule> Schedules { get; set; } = new List<Schedule>();`이 Day 12 끝 상태 13행과 같다. `ListWhereIterator` 줄, 쪽 나누기 결과 실행과 같음. 🧯 5개 | — | — | 지적 없음(C1-003 외) | 읽기·실행·lint |
| C1-011 | 15 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 15 | `using` 순서, `WhenAll` 약 1초, 과제 1 예외 문장(런타임 메시지는 한국어 Windows에서도 영어 — 검증 기록 "새로 확인한 사실" 1) 확인. 1단계 빌드는 Day 14 `Program.cs`가 남아 있어 CS5001이 나지 않는다 | — | — | 지적 없음(C1-003 외) | 읽기·실행·lint |
| C1-012 | 16 | `day-16.md:576-584`, `troubleshooting/p2-days-11-20.md:316-325` | 7.1 "오류 메시지는 원문 그대로" · 7.2 존재하지 않는 출력 · Review Focus 1 | 🧯 예시 `Invoke-WebRequest : A parameter cannot be found that matches parameter name 'i'.`는 근거가 없다. PowerShell은 매개변수 이름을 앞부분으로 맞추므로 `-i`는 `Invoke-WebRequest`의 `-InFile`로 읽힌다[검색: PS 5.1에서 `curl -i -d …`가 `Missing an argument for parameter 'InFile'`을 냈다는 사례, deborahwrites.co.uk "When curl isn't curl"]. 그러면 주소가 `InFile`로 들어가 필수 `Uri`를 묻는 입력 줄에서 멈출 수 있는데, 본문에는 빠져나오는 법이 없다 | 지어낸 원문 블록을 지우고, 원인(별칭, `-i`→`-InFile`)과 증상 두 가지(빨간 오류 / `Uri:` 입력 대기)를 쓰고, `Ctrl + C`로 빠져나온 뒤 `curl.exe`를 쓰게 한다. 원문 확정은 L2 | Important | 고침 `day-16.md:576-580`, 모음 `p2-days-11-20.md:316-321`(제목은 그대로) | 읽기·검색 · L2 넘김 |
| C1-013 | 16 | `day-16.md:325` | 7.1 명령 예상 출력 | 커밋 예상 출력 `1 file changed, 16 insertions(+)`는 붙여 넣을 때 둔 빈 줄 수에 따라 달라지는데 "해시는 달라요"만 적었다 | "해시와 줄 수는 달라요" | Minor | 고침 `day-16.md:325` | 읽기 |
| C1-014 | 16 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 16 · Review Focus 1 | 과제 3·🧯가 `curl.exe`를 쓰고 이유를 적었다. `## 개발 환경` 줄은 Day 2·3 README에 있다. 응답 예시의 `v001`·`기타로 연주하는 신청곡`·`Content-Length: 810`이 P1 레퍼런스 `data/videos.json`(810바이트)과 같다. 담당 용어 10개 정확. `.http` 요청 3개는 학습자 개인 Pages 주소라 실행하지 않았다 | — | — | 지적 없음(C1-012·013 외) | 읽기·측정(레퍼런스 파일) |
| C1-015 | 15→16 | 이음매 | 7.1 시작 상태 · Review Focus 3 | Day 15 끝(`cs-practice`, 서버 없음)과 Day 16 시작 상태 12~22행: 연습 폴더 `C:\dev\http-practice`는 2단계에서 `mkdir`로 만들고 `code C:\dev\http-practice`로 연다. 5단계는 `code C:\dev\streamer-hub`로 프로젝트를 다시 열고 터미널 위치를 확인한다 | — | — | 일치(지적 없음) | 읽기 |
| C1-016 | 17 | `day-17.md:182` | 7.1 Windows 함정 · CW4 | `dotnet new`가 "command not found"로 실패하면 — bash 문구다. PowerShell 5.1은 `'dotnet' 용어가 … 인식되지 않습니다`(Day 9 466~472행) | PowerShell 문구로 바꾼다 | Minor | 고침 `day-17.md:182` | 읽기(Day 9 대조) |
| C1-017 | 17 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 17 · Review Focus 3·4 | `dotnet new sln/web`·`sln add` 출력, `.slnx`, `dotnet run`·`dotnet watch` 시작 줄, 핫 리로드(`File updated: ./Program.cs` → `Hot reload succeeded.`, 2초), 포트 충돌 문장(`Failed to bind to address http://127.0.0.1:5250: address already in use.`)이 실행과 같다. 7단계 끝과 체크리스트에서 서버를 `Ctrl + C`로 끈다. 커밋 8파일 목록(템플릿은 `.http`를 만들지 않고 6단계가 만든다) 일치 | — | — | 지적 없음(C1-003·016 외) | 실행(pty `dotnet watch`)·읽기 |
| C1-018 | 18 | `day-18.md:218` | 실행 · CW4 · 7.1 | 3단계는 `dotnet watch`가 켜진 채 `Program.cs`를 통째로 바꾸고 "저장하는 순간 반영돼요"라고 하지만, 새 `MapGet`은 다시 시작해야 반영돼 `/api/streamers/1`이 404다[측정: 저장 8초 뒤 404, 터미널은 `Hot reload succeeded.`]. 또 `nextId`를 4단계 전까지 쓰지 않아 `warning CS0219`(⚠)가 보이는데 설명이 없다 | `Ctrl + R`을 필수 단계로 쓰고 🧯 "코드를 저장했는데 새 주소가 404예요"로 잇는다. CS0219는 4단계에서 사라지는 경고라고 미리 적는다 | Important | 고침 `day-18.md:218-222` | 실행(pty `dotnet watch`) |
| C1-019 | 18 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 18 · Review Focus 4 | 9가지 요청의 상태 코드·`Location: /api/streamers/4`·camelCase 본문이 실행과 같다. 라우트·엔티티 속성·상태 코드가 레퍼런스 README "API 한눈에 보기"·`Entities/Streamer.cs`(특성 빼고)와 같다. "과제 후 커밋"에서 서버를 끄고 커밋해 Day 19 시작 상태와 맞는다 | — | — | 지적 없음(C1-018 외) | 실행·읽기 |
| C1-020 | 19 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 19 | SQLite 문법임을 밝히고(서버형 DB는 `:::info`), 값은 작은따옴표 리터럴만 쓰며 SQL을 문자열로 이어 붙이는 코드는 없다(7.2). `.tables`·`.schema`·`SELECT` 출력과 오류 문장 3개(`Parse error: near "SELEC"`, `no such table`, `NOT NULL constraint failed … (19)`)가 sqlite3 3.45.1과 같다(대화형은 `near line 1`이 빠짐) | — | — | 지적 없음(C1-002 외) | 실행(sqlite3 3.45.1) |
| C1-021 | 20 | `day-20.md:288` | 7.1 | "기존 맨 위 4줄:" 아래 블록은 5줄이고 바로 아래는 "이 5줄을" | "5줄"로 맞춘다 | Minor | 고침 `day-20.md:288` | 읽기 |
| C1-022 | 20 | `day-20.md:403` | 7.1 문장 | "이 책의 기록에는 맨 위에 보이지 않는 글자(BOM)가 있어도" — 무엇을 가리키는지 알 수 없다 | "파일 맨 앞에 눈에 보이지 않는 글자(BOM)가 들어 있을 수 있는데 괜찮아요" | Minor | 고침 `day-20.md:403` | 읽기 |
| C1-023 | 20 | `day-20.md:623,1106` | CHECKPOINT 9장 교훈 3(과제 후 커밋 필수) · 이음매 20→21 | 과제 1·3이 README를 바꾸는데 "올리지 않으면 다음 커밋에 포함돼요"로 커밋을 선택으로 둬서, Day 21을 바뀐 파일이 남은 채 시작할 수 있다 | 과제 후 커밋을 필수로, 체크리스트에 `working tree clean` | Minor | 고침 `day-20.md:623,1106` | 읽기 |
| C1-024 | 20 | 전체 | CW1~4 · 7.1 · 7.2 · 개요 Day 20 · Review Focus 5 | 시간 22+80+12+6 = 120, 단계 합 80(lint). 패키지 두 개와 `dotnet-ef`가 모두 10.0.14. 설치 직후 "터미널을 닫았다 열면"(169행)과 인식 안 되면 새 터미널(183행). 연결 문자열 `Data Source=streamerhub.db`에 비밀값 없음, 루트 `.gitignore`에 `*.db`·`*.db-shm`·`*.db-wal`. `dotnet add package` 결과 csproj가 본문과 바이트 동일, 마이그레이션 3파일·`.tables`(뒤 공백까지)·`.schema Streamers`가 실행과 같다. 서버는 켜지 않고 끝난다 | — | — | 지적 없음(C1-003·021·022·023 외) | 실행·lint·읽기 |
| C1-025 | 20→21 | 이음매 | 개요 Day 21 시작 상태(737~750행) | Day 20 끝 원장과 개요 Day 21 시작 상태의 파일 목록 대조: `.gitignore`, `Data\AppDbContext.cs`, `Entities\Streamer.cs`, `Migrations\` 3개, `streamerhub.db`, csproj·appsettings·Program·`.http`·launchSettings가 모두 같다. 설치: dotnet-ef 10.0.14, sqlite3 | — | — | 일치(지적 없음) | 읽기 |
| C1-026 | 16~20 | 담당 용어 39개 | 개요 각 Day "용어(사전 담당)" · 4장 | 모두 `glossary/p2.md`에 있고 처음 등장 Day가 맞으며 정의가 본문·실행과 어긋나지 않는다(직렬화의 camelCase는 실행으로 확인) | — | — | 지적 없음 | 읽기·실행 |
| C1-027 | 11~15, 20 | C1-003이 고친 곳 모두(`day-11.md:445-449,751`, `day-12.md:685`, `day-13.md:783`, `day-14.md:140-153,613`, `day-15.md:184,681`, `day-20.md:226,325`) | L2 실측(로컬, 2026-11-29, `p2-days-11-20.md` "C1 리뷰 L2 재검증") · 7.1 "명령마다 예상 출력" | 한국어 Windows(표시 언어 ko-KR, SDK 10.0.402)의 대화형 콘솔에서는 `dotnet build`가 `성공 빌드(1.1초)`, 경고가 있으면 `1 경고와 함께 성공 빌드(1.3초)`로 끝나고, 터미널 로거가 꺼진 모양은 `빌드했습니다.`/`경고 0개`/`오류 0개`다. 본문의 성공 기준 "`Build succeeded`로 끝나고 `warning(s)` 개수가 붙지 않아요"는 한국어 학습자가 찾을 수 없다 | 두 언어 모양을 함께 적는다(예: "`성공 빌드(…초)` 또는 `Build succeeded in …s`"). 성공 기준은 언어와 무관한 것(경고 개수 0/없음, 빨간 `error` 없음)으로 쓴다. Day 9(넘김 C6)도 같은 원인 | Important | 넘김: 로컬 대기 #7(다음 클라우드 세션) | L2 실측 |
| C1-028 | 12 | `day-12.md:225` | L2 실측 · Day 11:689(문장 대신 `CS` 번호로 찾기) | 한국어 SDK의 CS5001 문장은 `CSC : error CS5001: 프로그램에는 진입점에 적합한 정적 'Main' 메서드가 포함되어 있지 않습니다.`인데 본문은 영어 문장만 옮겼다. 번호는 같아 Day 11:689 안내로 찾을 수는 있다(Day 13:206은 번호만 써서 일치) | 한국어 문장을 함께 적거나 번호만 남긴다 | Minor | 넘김: 로컬 대기 #7 | L2 실측 |
| C1-029 | 16 | `day-16.md:576-580`, 모음 `p2-days-11-20.md:316-321` | L2 실측 · C1-012 "원문 확정은 L2" | PS 5.1(ko-KR)에서 `curl -i <주소>`는 `cmdlet Invoke-WebRequest(명령 파이프라인 위치 1)` / `다음 매개 변수에 대한 값을 제공하십시오.` / `Uri:`에서 멈추고 `Ctrl + C`로 빠져나온다. 본문 원인·해결과 **일치** | 확정된 원문을 🧯 두 곳에 `text` 블록으로 넣는다(C1-012 수정안의 남은 부분) | Minor | 넘김: 로컬 대기 #7 | L2 실측 |
| C1-030 | 17, 18 | `day-17.md:340`, `day-18.md:218-220` | L2 실측 · 7.1 | SDK 10.0.402의 `dotnet watch`는 저장 뒤 `Hot reload succeeded.` 대신 `dotnet watch 🔥 C# and Razor changes applied in 962ms.`를 찍고, 경로는 `.\Program.cs`(Windows)다. Day 18 3단계는 그 앞에 `warning CS0219: 'nextId' 할당되었지만 사용되지 않았습니다.`(한국어)와 `warning ENC0118: 애플리케이션을 다시 시작할 때까지는 '최상위 코드'을(를) 변경해도 … Press "Ctrl + R" to restart.`가 나온다. Day 17 3번은 "`Hot reload succeeded.`가 나오는지 봐요"라 학습자가 그 글자를 찾지 못한다. `Ctrl + R` 뒤 `Now listening on`·200은 일치 | Day 17:340·18:220의 성공 문구를 `C# and Razor changes applied`(버전에 따라 `Hot reload succeeded.`)로, 경로를 `.\Program.cs`로, Day 18:218의 CS0219를 번호 중심으로 쓰고 `ENC0118`(다시 시작하라는 경고)을 한 줄 설명한다. 클라우드 SDK 10.0.115는 `Hot reload succeeded.`를 찍었으므로 버전 차이일 수 있다[추측] | Important | 넘김: 로컬 대기 #7 | L2 실측 |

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

### Day 16 끝
- 파일: + `C:\dev\http-practice\practice.http`(Git 밖), `streamer-hub\README.md`(API 설계 표 + 과제 1의 게시판 4줄). 커밋 `day16: API 설계 초안`, `day16: 게시판 API 설계` push
- VS Code: `C:\dev\streamer-hub`, 터미널 `PS C:\dev\streamer-hub>`, `git status` clean. 설치: + REST Client(`humao.rest-client`). 켜진 서버 없음 → Day 17 시작 상태 12~23행과 일치

### Day 17 끝
- 파일: + `.gitignore`(bin/obj), `server\StreamerHub.slnx`, `server\StreamerHub.Api\`(csproj·Program·appsettings 2개·`Properties\launchSettings.json`(5250, http 하나)·`StreamerHub.Api.http`). 커밋 `day17: 첫 웹 API` push
- 과제 3개 모두 되돌림(5250, 3명, `/api/nope` 삭제). 서버 `Ctrl + C`로 끔 → Day 18 시작 상태 12~22행과 일치(Day 18은 서버를 1단계에서 켠다)

### Day 18 끝
- 파일: + `Entities\Streamer.cs`, `Program.cs`(메모리 CRUD 5개 + `?q=`), `.http`(요청 9개, 과제 확인용 2개는 지움). 커밋 `day18: 메모리 CRUD API`, `day18: 이름 검색 과제` push. 서버 끔 → Day 19 시작 상태 12~24행과 일치

### Day 19 끝
- 파일: + `C:\dev\sql-practice\practice.sql`, `practice.db`(Git 밖). 설치: + sqlite3(winget `SQLite.SQLite`). VS Code는 `C:\dev\sql-practice`, sqlite3는 `.quit` → Day 20 시작 상태 12~24행(1단계가 `streamer-hub`를 다시 연다)과 일치

### Day 20 끝 (이음매 20→개요 21)
- 파일: csproj(PackageReference 2개 10.0.14), `Entities\Streamer.cs`(`[MaxLength]`), + `Data\AppDbContext.cs`, `appsettings.json`(ConnectionStrings), `Program.cs`(`AddDbContext`), + `Migrations\` 3개, + `streamerhub.db`(커밋 안 함), `.gitignore`(`*.db` 3줄 추가), README(과제 1 표·과제 3 버전 2줄)
- 설치: + dotnet-ef 10.0.14(전역). 서버 꺼짐. `git status` clean(C1-023 수정 뒤 과제 후 커밋 필수) → 개요 Day 21 시작 상태(737~750행)와 파일 목록 일치. 개요 Day 21의 "실행 중이어야 할 것: 서버 `dotnet watch`"는 Day 21이 켤 일이다

## L2 후보 (C1이 바꾼 Windows 쪽 문장)

- `day-11.md:445`: "VS Code 터미널에서는 보통 `Build succeeded in 1.2s`처럼 한 줄로 끝나요" — 한국어 Windows 11 + VS Code 통합 터미널(PowerShell 5.1)에서 `dotnet build`의 마지막 줄 모양(터미널 로거 한 줄 / `0 Warning(s)` 두 줄)을 본다. 경고가 있을 때 `Build succeeded with 1 warning(s) in …s`인지, 한국어 SDK에서 이 줄이 한국어로 나오는지도 본다
- `day-12.md:225`, `day-13.md:206`: 빈 `Program.cs`에서 `dotnet build`의 `CS5001` 문장(한국어 SDK에서는 한국어 문장, 번호는 같음)
- `day-16.md:578-580`, 모음 `p2-days-11-20.md:316-321`: Windows PowerShell 5.1에서 `curl -i https://내아이디.github.io/my-creator-site/data/videos.json`을 쳤을 때 실제로 보이는 것(빨간 오류의 원문 / `Uri:` 입력 대기), 입력 대기에서 `Ctrl + C`로 빠져나오는지. 원문이 확정되면 🧯에 `text` 블록으로 넣는다
- `day-17.md:182`: 새 PowerShell에서 `dotnet`이 인식되지 않을 때의 한국어 문구(Day 9 472행과 같은지)
- `day-18.md:218-222`: VS Code 터미널의 `dotnet watch`에서 `Program.cs` 저장 뒤 `warning CS0219` 줄 모양과 `Ctrl + R` 다시 시작 뒤 `Now listening on` 줄
- 결과(로컬, 2026-11-29): `day-16`·`day-17:182`는 일치, 나머지는 처리표 C1-027~030으로 남기고 본문 수정은 로컬 대기 #7(다음 클라우드 세션)로 넘겼다. 출력 원문은 `docs/verification/p2-days-11-20.md` "C1 리뷰 L2 재검증".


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

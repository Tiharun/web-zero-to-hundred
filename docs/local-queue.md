# 로컬 대기 목록

클라우드 세션이 할 수 없어 로컬(사용자의 Windows 11 PC) 세션으로 넘긴 일이다. 기준은 통합 로드맵 10.1절과 `CLAUDE.md` 규칙 12·13이다.

- 클라우드 세션: 로컬 전용 일(L1~L5)을 만나면 "대기" 표에 한 행을 더하고, 사용자에게 "이건 로컬에서 해야 합니다"라고 바로 말한다.
- 로컬 세션: 시작하면 이 문서를 읽고 대기 항목을 종류별로 묶어 처리한다. 끝나면 "완료" 표로 옮기고 결과를 적는다.
- 화면 조작에 Computer Use를 쓰지 않는다(규칙 13). 명령은 PowerShell, 웹 화면은 Playwright·앱 안 브라우저, 그 밖의 Windows 화면은 사용자에게 단계별 절차를 주고 결과를 받는다.
- 번호는 겹치지 않게 이어 붙인다. 지운 번호를 다시 쓰지 않는다.

| 종류 | 뜻 |
|---|---|
| L1 | 시각 테스트 비교·기준 이미지 갱신(Windows 기준 이미지) |
| L2 | Windows 실기 확인(교재가 안내하는 Windows 화면·명령·설치) |
| L3 | 시안 선택 페이지를 보여 주고 고르게 하기 |
| L4 | 이 PC에만 있는 것(설치된 앱, 로그인된 브라우저, 비밀값, GPU, 화면 낭독기, 휴대폰 실기기, 프린터) |
| L5 | 공개 주소 전 페이지 점검 |

## 대기

| # | 마일스톤 | 종류 | 무엇을 | 왜 로컬인가 | 로컬 절차 | 관련 커밋 |
|---|---|---|---|---|---|---|
| 1 | E1 ③ | L2 | P1 Day 1~30이 안내하는 Windows 화면·명령을 실제 Windows 11에서 확인한다. `docs/CHECKPOINT.md` 10장의 미확인 항목(한국어 Windows 메뉴 문구, VS Code, Edge 개발자 도구의 Lighthouse·Network request blocking, SmartScreen·UAC, 설치 프로그램, PowerShell 5.1 출력과 오류 문구)이 대상이다 | 클라우드 세션은 리눅스이고 학습자는 Windows 11에서 따라 한다 | ① 점검표 만들기는 E1 클라우드에서 끝났다: `docs/verification/p1-windows-checklist.md`(명령 W-C 19개(원래 53개를 묶음), 화면·메뉴 W-G 79개, 오류 문구 W-E 28개, 결과 칸 126개가 `미확인`) ② 점검표 4장의 차터 A~E를 한 번에 하나씩 한다(A·E는 로컬 세션이 PowerShell·Edge로 직접, B·C·D는 사용자에게 단계별 절차를 주고 본 문구를 받는다. 시간 상자 A·B 90분, C·D·E 60분). 결과 칸에 `일치` / `다름: <본 문구 그대로>` / `확인 못 함: <이유>`를 쓰고 5장 세션 기록을 채운다 ③ 본문과 다른 항목은 5장 "발견"에 `Day:줄 \| 본문 문구 \| 실제 문구`로 모은다 ④ 끝나면 이 행을 완료 표로 옮기고, 발견이 있으면 본문 수정 일을 다음 클라우드 세션 몫으로 대기 표에 새 행으로 남긴다 | 1c6e7a2, 1b9178d·9aed2f7(추출기), 점검표는 이 행을 고친 커밋 |
| 2 | M14 | L4 | Edge에서 Day 1 인쇄 미리보기(Ctrl+P)를 열어 셸이 빠지고 정답·증상이 펼쳐지는지, 다크 테마에서도 라이트 색인지 본다. 가능하면 실제 프린터로 한 장 찍는다 | M14는 헤드리스 Chromium의 `page.pdf()`로만 확인했다. 실제 브라우저 인쇄 창과 프린터는 이 PC에만 있다 | ① 로컬에서 루트 `index.html`을 연다(배포 뒤에는 공개 주소) ② 설정에서 테마를 다크로 바꾸고 `#/day/p1-d01`로 간다 ③ Ctrl+P → 미리보기에 상단 바·사이드바·퀘스트 로그가 없고, 정답 3개·증상 6개가 펼쳐져 있고, 바탕이 흰색인지 사용자가 확인한다 | 1c6e7a2 |
| 4 | E1 | L4 | 이 PC의 Windows 에디션·빌드를 확인하고, Docker Desktop이 설치되어 있으면 실행되는지 본다(통합 로드맵 13장 "Windows 11 Home의 Docker Desktop 지원. E1에서 이 PC의 에디션으로 확인한다") | 에디션·빌드와 설치된 앱은 이 PC에만 있다. 클라우드에는 Docker 데몬도 없다 | ① PowerShell: `(Get-CimInstance Win32_OperatingSystem) \| Select-Object Caption, Version, BuildNumber` ② `docker version`(없으면 "설치 안 됨"으로 적고 설치하지 않는다. 설치는 사용자 승인 뒤, 로드맵 결정 9) ③ 결과와 `external-facts.md` 9장(현행 요구 목록이 Home을 명시하지 않음, 23H2/빌드 22631 이상)을 대조해 `docs/verification/e1-environment.md` 5장의 해당 줄을 결과로 바꾼다 | 이 행을 더한 커밋 |
| 5 | C1 | L2 | C1이 바꾼 P2 Day 11~20의 Windows 쪽 문장 5곳이 한국어 Windows 11 + VS Code 통합 터미널(PowerShell 5.1)에서 실제로 맞는지 본다. ① `day-11.md:445` `dotnet build` 끝 모양(터미널 로거 한 줄 `Build succeeded in …s` / `0 Warning(s)` 두 줄), 경고가 있을 때 `Build succeeded with 1 warning(s) in …s`인지, 한국어 SDK에서 이 줄이 한국어로 나오는지 ② `day-12.md:225`·`day-13.md:206` 빈 `Program.cs`에서 `dotnet build`의 `CS5001` 문장 ③ `day-16.md:578-580`(모음 `p2-days-11-20.md:316-321`) `curl -i <주소>`를 쳤을 때 실제 화면(빨간 오류 원문 또는 `Uri:` 입력 대기)과 `Ctrl + C`로 빠져나오는지 ④ `day-17.md:182` `dotnet`이 인식되지 않을 때 한국어 문구 ⑤ `day-18.md:218-222` `dotnet watch` 중 저장 뒤 `warning CS0219` 줄과 `Ctrl + R` 다시 시작 뒤 `Now listening on` | 클라우드는 리눅스라 터미널 로거 자동 켜짐·PowerShell 매개변수 해석·한국어 SDK 문장을 볼 수 없다(C1은 `-tl:on`·pty로 영어 출력만 측정) | ① 로컬 세션이 `C:\dev\cs-practice`(없으면 `dotnet new console -n HubConsole -o C:\dev\cs-practice`)에서 ①②를 PowerShell로 직접 실행해 출력을 그대로 적는다 ② ③은 사용자에게 절차를 준다: VS Code 터미널에서 `curl -i https://<내 아이디>.github.io/my-creator-site/data/videos.json` → 보인 문구를 그대로 받고, 멈췄으면 `Ctrl + C` ③ ④는 새 PowerShell 창에서 `$env:Path = ''`를 친 뒤 `dotnet`을 쳐서 문구를 얻는다(그 창에서만 바뀌고, 창을 닫으면 원래대로 돌아온다) ④ ⑤는 `C:\dev\streamer-hub`가 없으면 C1 검증 기록의 끝 상태로 스크래치에 만들고 `dotnet watch`를 켠 채 Day 18 3단계 코드를 저장한다 ⑤ 본문과 다르면 `docs/checkpoint/workspace/c1-review.md` 처리표에 새 행을 더하고, 본문 수정은 다음 클라우드 세션 몫으로 이 표에 새 행을 남긴다. 결과는 `docs/verification/p2-days-11-20.md` "C1 리뷰 재검증" 절의 L2 줄을 바꾼다 | 3403b65, 737a1d6 |
| 6 | C1 | L5 | P2 Day 11~20 공개 뒤 공개 주소 전 페이지 점검 | 공개 주소 점검은 로컬 전용(CLAUDE.md 규칙 10·12) | ① 사용자가 작업 브랜치를 배포 브랜치 `claude/gifted-goldberg-u1f9c6`에 병합·push하고 Actions(test → build → deploy)가 성공한 것을 확인한다 ② 로컬에서 `cd textbook` → `npm run check:site -- https://tiharun.github.io/web-zero-to-hundred/` → 5폭 각 "문제 0개"(C1 클라우드 `_site` 기준 방문 수는 검증 기록에 적었다) ③ 브라우저로 `#/day/p2-d11`~`#/day/p2-d20`이 "준비 중"이 아닌 본문으로 열리는지 본다 | 이 행을 더한 커밋 |

## 완료

| # | 마일스톤 | 종류 | 무엇을 | 결과 | 날짜 |
|---|---|---|---|---|---|
| 3 | M14 | L5 | 배포 뒤 공개 주소 전 페이지 점검 | 배포 568c36c(Actions build·deploy 성공) 뒤 `npm run check:site -- https://tiharun.github.io/web-zero-to-hundred/` → 320·375·768·1280·1920px 각 "방문 168개, 문제 0개", 합계 840개 문제 0개, 30초 | 2026-11-29 |

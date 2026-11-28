# 나의 크리에이터 홈페이지 Windows 실기 점검표 (자동 추출 초안)

- 원본: `textbook/content/p1/day-NN.md`
- 만든 명령: `npm run winsteps -- --project p1`
- 본문 없음: 없음
- 만든 날: 2026-11-28(E1 클라우드 세션). 1·3장은 자동 추출 그대로이고, 2장은 자동 후보 391개에서 손으로 골랐다(아래 2장 머리). 4·5장은 손으로 썼다.
- 누가 채우나: 로컬(Windows 11) 세션. `docs/local-queue.md` #1. 클라우드에서는 채우지 않는다(CLAUDE.md 규칙 12).

### 결과 칸에 쓰는 값

| 값 | 쓸 때 |
|---|---|
| `일치` | 본문이 말한 명령 출력·화면 문구·버튼 이름이 실제와 같다(본문이 "달라도 돼요"라고 한 숫자·경로·이름 차이는 일치로 본다) |
| `다름: <본 문구 그대로>` | 실제 문구가 다르다. 본 것을 바꾸거나 줄이지 않고 그대로 적고, 5장 세션 기록의 "발견"에도 한 줄 적는다 |
| `확인 못 함: <이유>` | 이미 설치됨, 원격 저장소 없음, 재현 조건 없음, 계정 필요처럼 확인할 수 없었다 |

### 개인정보 규칙(CLAUDE.md 규칙 8)

- 사용자 이름이 든 경로는 `C:\Users\<사용자>`로 가린다. 이메일·GitHub 아이디는 본문의 예시 값(`달빛곰`, `moonbear@example.com`, `<내 아이디>`)으로 바꿔 적는다.
- Windows 화면 스크린샷은 커밋하지 않는다. 본 문구를 글자로 옮긴다.
- 연습 폴더(`C:\dev\wzh-l2\`)는 학습자 폴더(`C:\dev\my-creator-site`)와 따로 둔다.

## 1. 명령 (W-C)

| id | 명령 | 나오는 Day | 본문이 말하는 결과 | 결과 |
|---|---|---|---|---|
| W-C01 | `cd C:\dev\my-creator-site` | p1-d07:126 | 아무것도 나오지 않고 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. | 일치(출력 없음, 다음 줄 프롬프트) |
| W-C02 | `git --version` | p1-d07:136 | 예상 출력(숫자는 달라도 돼요):<br>`git version 2.56.0.windows.4` | 일치: `git version 2.56.0.windows.1`(숫자 차이) |
| W-C03 | `git config --global user.name "달빛곰"`<br>`git config --global user.email "moonbear@example.com"`<br>`git config --global init.defaultBranch main` | p1-d07:158 | 세 줄 모두 아무것도 나오지 않고 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. 설정이 잘 되었는지 확인해요. | 일치(세 줄 모두 출력 없음) |
| W-C04 | `git config --global --list` | p1-d07:166 | 예상 출력(이름과 이메일은 내가 입력한 값이에요. 다른 줄이 더 있어도 돼요):<br>`user.name=달빛곰`<br>`user.email=moonbear@example.com`<br>`init.defaultbranch=main` | 일치: `user.name=달빛곰` / `user.email=moonbear@example.com` / `init.defaultbranch=main` |
| W-C05 | `git init` | p1-d07:216 | 예상 출력(경로는 내 컴퓨터에 따라 달라요):<br>`Initialized empty Git repository in C:/dev/my-creator-site/.git/` | 일치: `Initialized empty Git repository in C:/dev/wzh-l2/my-creator-site/.git/`(경로 차이) |
| W-C06 | `git status` | p1-d07:228 | 예상 출력:<br>`On branch main`<br>`No commits yet`<br>`Untracked files:`<br>`  (use "git add <file>..." to include in what will be committed)`<br>`	about.html`<br>`	contact.html`<br>`	contents.html`<br>`	images/`<br>`	index.html`<br>`	schedule.html`<br>`nothing added to commit but untracked files present (use "git add" to track)`<br>`On branch main`<br>`No commits yet`<br>`Changes to be committed:`<br>`  (use "git rm --cached <file>..." to unstage)`<br>`	new file:   about.html`<br>`	new file:   contact.html`<br>`	new file:   contents.html`<br>`	new file:   images/logo.svg`<br>`	new file:   images/profile.svg`<br>`	new file:   index.html`<br>`	new file:   schedule.html` | 일치(add 전·후 두 출력 모두 글자까지 같음, 빈 줄 위치만 본문 표에서 빠짐) |
| W-C07 | `git add .` | p1-d07:253, p1-d11, p1-d12, p1-d13, p1-d14, p1-d15, p1-d16, p1-d19, p1-d20 | `add` 뒤에 한 칸 띄우고 점(`.`)이 있어요. 점은 "이 폴더의 모든 파일"이라는 뜻이에요. 아무것도 나오지 않으면 성공이에요. Git이 줄바꿈 때문에 `warning: in the working copy of …`를 보여 줘도 그냥 무시해도 되는 안내예요. 다시 상태를 봐요.<br>예상 출력: 보통 아무것도 나오지 않고 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. 아래처럼 `warning`이 나오면 Windows와 Git의 줄바꿈 방식이 달라서 나오는 안내예요. 무시해도 돼요(파일 이름은 달라도 돼요).<br>`warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it` | 일치(출력 없음. 파일을 CRLF로 둬서 `warning: in the working copy of …`는 나오지 않았다. LF 파일의 경고는 재지 않음) |
| W-C08 | `git commit -m "Day 1~6: 첫 페이지들"` | p1-d07:283, p1-d11, p1-d12, p1-d13, p1-d14, p1-d15, p1-d16, p1-d19, p1-d20 | 예상 출력(번호와 숫자는 달라도 돼요):<br>예상 출력(`a1b2c3d` 같은 해시와 숫자는 달라도 돼요):<br>`[main (root-commit) 01f3f48] Day 1~6: 첫 페이지들`<br>` 7 files changed, 247 insertions(+)`<br>` create mode 100644 about.html`<br>` create mode 100644 contact.html`<br>` create mode 100644 contents.html`<br>` create mode 100644 images/logo.svg`<br>` create mode 100644 images/profile.svg`<br>` create mode 100644 index.html`<br>` create mode 100644 schedule.html`<br>`[main a1b2c3d] Day 11: Flexbox, 메뉴와 버튼`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 12: Grid 카드 레이아웃`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 13: 반응형 웹 (768px 미디어 쿼리)`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 14: CSS 변수, 호버 효과`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 15: JavaScript 시작, main.js 연결`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 16: 시간대별 인사말 (if/else if)`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 19: 영상 데이터 객체 배열과 배열 메서드`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)`<br>`[main a1b2c3d] Day 20: DOM으로 영상 카드 그리기`<br>` 7 files changed, 120 insertions(+), 12 deletions(-)` | 일치: `[main (root-commit) 7a2a1bb] Day 1~6: 첫 페이지들` / ` 7 files changed, 247 insertions(+)` / `create mode` 7줄. 이어진 커밋은 `[main 2e83513] Day 11: Flexbox, 메뉴와 버튼` 모양 |
| W-C09 | `git branch -M main` | p1-d07:315 | 아무것도 나오지 않고 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. 이제 원격 저장소의 주소를 `origin`이라는 이름으로 연결해요. 아래 주소는 예시예요. 5단계의 GitHub 저장소 페이지에서 보이는 주소(`https://github.com/아이디/my-creator-site.git`)를 복사해서, `moonbear-dev` 자리가 내 아이디인 주소로 바꿔 입력해요. 아래 코드 상자의 복사 버튼을 누르면 예시 아이디 `moonbear-dev`가 그대로 들어가요. 붙여 넣은 뒤 `moonbear-dev`를 지우고 **내 아이디**를 꼭 넣어요. | 일치(출력 없음) |
| W-C10 | `git remote add origin https://github.com/moonbear-dev/my-creator-site.git` | p1-d07:321 | 아무것도 나오지 않으면 성공이에요. 마지막으로 푸시해요. `-u`는 "앞으로 `git push`만 쳐도 이곳에 올려요"라고 기억시키는 옵션이에요. | 일치(출력 없음) |
| W-C11 | `git push -u origin main` | p1-d07:327 | 처음 푸시할 때 Git이 GitHub 로그인을 요청하는 창을 띄울 수 있어요. 브라우저가 열리면 **Sign in with your browser**(브라우저로 로그인)를 눌러 GitHub 계정으로 로그인하고 허용해요. 창의 모양은 버전에 따라 달라요(실기 확인은 못 했어요). 터미널이 멈춘 것처럼 보이면 로그인 창이 VS Code 뒤에 숨어 있을 수 있어요. 작업 표시줄에서 브라우저나 로그인 창을 찾아 로그인을 끝내요. 창을 닫아 버렸다면 `git push -u origin main`을 다시 입력해요. 이 줄에서 `Repository not found` 같은 오류가 나오면 아래 🧯 "푸시 주소·로그인 오류"를 보세요. | 확인 못 함: 원격 없음(GitHub 로그인 창은 계정 필요). 로컬 bare 저장소로 푸시한 출력은 `To C:/dev/wzh-l2/remote.git` / ` * [new branch]      main -> main` / `branch 'main' set up to track 'origin/main'.` |
| W-C12 | `git log --oneline` | p1-d07:360 | 예상 출력(앞의 7글자는 달라도 돼요):<br>`01f3f48 Day 1~6: 첫 페이지들` | 일치: `7a2a1bb Day 1~6: 첫 페이지들` |
| W-C13 | `git config --global core.editor "code --wait"` | p1-d07:582 | 아무것도 나오지 않고 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. 이 설정이 없어도 `git commit -m "…"`처럼 메시지를 직접 쓰면 편집기는 열리지 않아요. | 일치(출력 없음) |
| W-C14 | `git config --global user.name "달빛곰"`<br>`git config --global user.email "moonbear@example.com"` | p1-d07:614 | `[main (root-commit) …]` 줄이 나오면 해결된 거예요. | 일치: 설정 뒤 `[main (root-commit) 021c260] test`. 설정 전 오류는 `Author identity unknown` / `*** Please tell me who you are.` … `fatal: unable to auto-detect email address (got '<사용자>@<PC 이름>.(none)')` |
| W-C15 | `git remote -v` | p1-d07:652 | 예상 출력(주소는 내 아이디에 따라 달라요):<br>`origin	https://github.com/내아이디/my-creator-site.git (fetch)`<br>`origin	https://github.com/내아이디/my-creator-site.git (push)` | 일치: `origin	https://github.com/moonbear-dev/my-creator-site.git (fetch)` / `(push)` |
| W-C16 | `git remote set-url origin https://github.com/moonbear-dev/my-creator-site.git` | p1-d07:665 | 주소가 맞는데 403이나 `Authentication failed`가 나오면 브라우저에서 GitHub에 내 계정으로 로그인되어 있는지 보고, `git push -u origin main`을 다시 입력해요. 로그인 창이 뜨면 이번에는 닫지 말고 끝까지 로그인해요.<br>아무것도 나오지 않으면 성공이에요. 이어서 `git push -u origin main`을 입력해요. | 일치(출력 없음, 주소는 로컬 bare 저장소로 바꿨다) |
| W-C17 | `git push` | p1-d11:422, p1-d12, p1-d13, p1-d14, p1-d15, p1-d16, p1-d19, p1-d20 | 예상 출력(숫자는 달라도 돼요. 진행 상황 줄이 더 많이 나올 수도 있어요):<br>`To https://github.com/<내 아이디>/my-creator-site.git`<br>`   a1b2c3d..e4f5a6b  main -> main` | 일치(형식): `   7a2a1bb..2e83513  main -> main`. `To` 줄은 로컬 bare 저장소 주소라 GitHub 주소 모양은 확인 못 함 |
| W-C18 | `git add .`<br>`git commit -m "Day 21: 모바일 메뉴와 카테고리 버튼"`<br>`git push` | p1-d21:497, p1-d22, p1-d23, p1-d24, p1-d25, p1-d26, p1-d27, p1-d28, p1-d29, p1-d30 | `git add .`는 출력이 없어요. 다음 줄에 `PS C:\dev\my-creator-site>`가 다시 보이면 성공이에요. `git commit` 예상 출력(해시와 숫자는 달라도 돼요):<br>`git commit` 예상 출력(해시와 숫자는 달라도 돼요):<br>`[main 3f2a9c1] Day 21: 모바일 메뉴와 카테고리 버튼`<br>` 8 files changed, 95 insertions(+), 13 deletions(-)`<br>`[main 8c1d0e7] Day 22: 다크 모드와 테마 저장`<br>` 7 files changed, 58 insertions(+), 1 deletion(-)`<br>`[main 5b7e2a4] Day 23: 영상 필터와 검색`<br>` 3 files changed, 92 insertions(+), 13 deletions(-)`<br>`[main 9d4c6b2] Day 24: 문의 폼 검증`<br>` 4 files changed, 230 insertions(+), 21 deletions(-)`<br>`[main 2e8f1a6] Day 25: videos.json과 fetch`<br>` 5 files changed, 65 insertions(+), 16 deletions(-)`<br>`[main 7a3b9d5] Day 26: 방송 일정과 카운트다운`<br>` 4 files changed, 157 insertions(+), 9 deletions(-)`<br>`[main 4c0e7f3] Day 27: OBS 카운트다운 오버레이`<br>` 3 files changed, 141 insertions(+)`<br>`[main 6d2a8c0] Day 28: 접근성, SEO, 파비콘`<br>` 8 files changed, 110 insertions(+), 15 deletions(-)`<br>`[main 1b9e4d8] Day 29: README와 정리`<br>` 1 file changed, 79 insertions(+)`<br>`[main 0f7c3a9] Day 30: 최종 점검과 회고`<br>` 1 file changed, 27 insertions(+)` | 일치: add 출력 없음, `[main 4f1d634] Day 21: 모바일 메뉴와 카테고리 버튼` / ` 1 file changed, 1 insertion(+)`, push `   2e83513..4f1d634  main -> main`(원격은 로컬 bare) |
| W-C19 | `(Get-ChildItem -Recurse -File).Count` | p1-d29:422 | 예상 출력(Windows 11 기본 PowerShell 기준, 숨김 폴더인 `.git`은 세지 않아요):<br>`22` | 일치: 완성본(`reference/p1-my-creator-site`) + `git init`에서 `22`(`.git`은 `Hidden, Directory`라 세지 않음). **다름**: `.vscode\settings.json` 하나를 두면 `23` — 본문 "`.vscode` 폴더가 있어도 괜찮아요"와 "22가 아니면 목록에 없는 파일"이 부딪힌다(5장 발견) |

## 2. 화면·메뉴 (W-G)

자동 후보 391개 중 79개를 남겼다(번호는 자동 초안의 번호를 그대로 둔다). 남긴 기준: 학습자가 Windows·Edge·VS Code 화면에서 보거나 눌러야 하는 버튼·메뉴·창 문구가 있는 행. 뺀 것: 개념 설명·참고 링크·다음 Day 예고, 같은 화면을 다시 가리키는 행(Day마다 반복되는 "파일 확장명이 켜져 있어요", "소스 제어 패널", "`F12` → **Console**" 등은 처음 나온 행 하나만), 체크리스트·성공 상자처럼 앞 단계의 결과를 되풀이하는 행, OS와 무관한 웹 서비스 화면(GitHub·YouTube).

`확인할 것`은 문장에서 굵은 글자·따옴표 문구·단축키를 뽑은 것이다. 화면에서 이 문구를 찾아 본 그대로 적는다. `차터`는 4장의 세션이다.

| id | 위치 | 섹션 | 문장 | 확인할 것 | 차터 | 결과 |
|---|---|---|---|---|---|---|
| W-G004 | p1-d01:121 | 1단계 · 파일 탐색기 열기 (2분) | **무엇을:** 노란 폴더 모양 아이콘(**파일 탐색기**)을 클릭해요. 아이콘이 안 보이면 키보드의 Windows 로고 키(⊞)를 누른 채로 `E`를 눌러요. 이 교재는 이렇게 두 키를 함께 누르는 것을 `Win + E`처럼 `+`로 적어요. | 파일 탐색기 / Win + E | B | 미확인 |
| W-G006 | p1-d01:149 | 3단계 · `C:\dev` 폴더 만들기 (5분) | **어디서:** 파일 탐색기 → 왼쪽 탐색 창의 **내 PC** → **로컬 디스크 (C:)** | 내 PC / 로컬 디스크 (C:) | B | 미확인 |
| W-G007 | p1-d01:155 | 3단계 · `C:\dev` 폴더 만들기 (5분) | 도구 모음 맨 왼쪽의 **새로 만들기**(⊕ 모양)를 클릭하고 **폴더**를 클릭해요. 단축키 `Ctrl + Shift + N`을 눌러도 돼요. | 새로 만들기 / 폴더 / Ctrl + Shift + N | B | 미확인 |
| W-G008 | p1-d01:158 | 3단계 · `C:\dev` 폴더 만들기 (5분) | :::warn 관리자 권한을 묻는 창이 뜨면<br>이름을 정하는 순간 "Destination Folder Access Denied"(대상 폴더 액세스 거부) 창이 뜨면 **계속**을 누르고, "사용자 계정 컨트롤" 창이 뜨면 **예**를 눌러요. 비밀번호를 묻는데 모른다면 [문제 해결 모음](#/page/troubleshooting)에서 그 이름의 항목을 보세요. 해결한 뒤에는 아래 4단계로 이어가면 돼요.<br>::: | 계속 / 예 / "Destination Folder Access Denied" / "사용자 계정 컨트롤" | B | 미확인 |
| W-G011 | p1-d01:191 | 5단계 · 메모장을 열고 `hello.html`로 먼저 저장하기 (7분) | **어디서:** 작업 표시줄의 **시작** 버튼(⊞) → 검색 → **메모장** | 시작 / 메모장 | B | 미확인 |
| W-G012 | p1-d01:196 | 5단계 · 메모장을 열고 `hello.html`로 먼저 저장하기 (7분) | 메모장 왼쪽 위의 **파일** 메뉴를 누르고 **다른 이름으로 저장**을 클릭해요(영어 Windows: **File → Save as**). 단축키는 `Ctrl + Shift + S`예요. | 파일 / 다른 이름으로 저장 / File → Save as / Ctrl + Shift + S | B | 미확인 |
| W-G016 | p1-d01:273 | 7단계 · 브라우저로 열기 (5분) | Edge를 처음 여는 컴퓨터라면 시작 설정 화면이 먼저 나올 수 있어요. 로그인하지 않아도 돼요. 화면 안내에 따라 넘기거나 닫으면 내 파일이 열려요. | Edge 첫 실행 설정 화면이 나오는지, 로그인 없이 넘기거나 닫을 수 있는지(버튼 문구) | C | 미확인 |
| W-G017 | p1-d01:274 | 7단계 · 브라우저로 열기 (5분) | 어떤 앱으로 열지 묻는 창이 뜨면 **Microsoft Edge**(또는 Google Chrome)를 고르고 **항상**을 눌러요(창의 문구는 버전에 따라 조금 달라요). | Microsoft Edge / 항상 | B | 미확인 |
| W-G019 | p1-d01:290 | 7단계 · 브라우저로 열기 (5분) | 파일 탐색기 `C:\dev\hello`에서 `hello.html`을 오른쪽 클릭하고 **연결 프로그램 → 메모장**을 골라요. | 연결 프로그램 → 메모장 | B | 미확인 |
| W-G020 | p1-d01:291 | 7단계 · 브라우저로 열기 (5분) | 목록에 메모장이 없으면 **다른 앱 선택**에서 메모장을 고르고 **한 번만**을 눌러요. **항상**을 누르면 더블클릭할 때도 메모장이 열려 버려요. 이미 **항상**을 눌렀다면 `hello.html`을 오른쪽 클릭하고 **연결 프로그램 → 다른 앱 선택**에서 **Microsoft Edge**(또는 Chrome)를 골라 **항상**을 눌러 되돌려요. | 다른 앱 선택 / 한 번만 / 항상 / 연결 프로그램 → 다른 앱 선택 / Microsoft Edge | B | 미확인 |
| W-G024 | p1-d01:431 | ✅ 정답 | 그리고 파일 탐색기의 **보기 → 표시 → 파일 확장명**이 체크되어 있어야 해요.<br>::: | 보기 → 표시 → 파일 확장명 | B | 미확인 |
| W-G036 | p1-d02:49 | 명령 팔레트와 자동 저장 | **[[명령 팔레트]]**(command palette)는 VS Code의 거의 모든 기능을 이름으로 찾아 실행하는 입력 칸이에요. `Ctrl + Shift + P`를 누르면 화면 위쪽에 열려요. 메뉴가 어디 있는지 몰라도 기능 이름의 일부만 치면 목록이 좁혀져서, 앞으로 가장 자주 쓰게 될 키예요. | Ctrl + Shift + P | D | 미확인 |
| W-G038 | p1-d02:73 | 1단계 · VS Code 설치 파일 내려받기 (5분) | :::success<br>다운로드 목록에 `VSCodeUserSetup-` 뒤에 숫자가 붙은 `.exe` 파일이 보여요. 이 파일은 관리자 권한 없이 내 계정에만 설치하는 **User setup**이에요. 파일 이름이 `VSCodeSetup`으로 시작하면 관리자 권한이 필요한 System setup이에요. 아래 🧯 자주 막히는 곳의 "관리자 암호를 물어요"를 보세요. 다운로드 폴더에서 파일이 안 보이면 같은 곳의 "설치 파일이 안 보여요"를 보세요.<br>::: | 다운로드 목록의 파일 이름 `VSCodeUserSetup-…` / User setup | B | 미확인 |
| W-G039 | p1-d02:83 | 2단계 · 설치 마법사 따라가기 (10분) | "Windows의 PC 보호" 같은 파란 경고 창이나 사용자 계정 컨트롤 창이 뜨면, 게시자가 **Microsoft Corporation**인지 확인하고 진행해요. 문구와 진행 방법은 아래 🧯 자주 막히는 곳의 두 번째 항목(파란 "Windows의 PC 보호" 창)에 있어요. | Microsoft Corporation / "Windows의 PC 보호" | B | 미확인 |
| W-G040 | p1-d02:85 | 2단계 · 설치 마법사 따라가기 (10분) | 설치 위치와 시작 메뉴 폴더 화면은 바꾸지 않고 **다음**을 눌러요. | 다음 | B | 미확인 |
| W-G041 | p1-d02:116 | 4단계 · 한국어 팩 설치 (6분) | **어디서:** VS Code 활동 막대의 **확장** 아이콘(네모 네 개 모양). 단축키는 `Ctrl + Shift + X`예요. | 확장 / Ctrl + Shift + X | D | 미확인 |
| W-G042 | p1-d02:132 | 5단계 · Live Preview 설치 (4분) | **어디서:** VS Code의 **확장** 화면(`Ctrl + Shift + X`) | 확장 / Ctrl + Shift + X | D | 미확인 |
| W-G043 | p1-d02:196 | 8단계 · Live Preview로 미리 보기 (7분) | 아이콘이 안 보이면 `Ctrl + Shift + P`로 명령 팔레트를 열고 `Live Preview: Show Preview`를 입력해서 나오는 항목을 `Enter`로 실행해요. 비슷한 이름에 `(Internal Browser)`나 `(External Browser)`가 붙은 항목이 따로 보이면, 괄호 없이 `Show Preview`만 있는 항목이나 `Internal Browser`가 붙은 항목을 골라요. `External Browser`는 Edge 같은 별도 브라우저로 열어요. | Ctrl + Shift + P | D | 미확인 |
| W-G053 | p1-d02:388 | 파란 "Windows의 PC 보호" 창이나 "이 앱이 디바이스를 변경하도록 허용하시겠어요?" 창이 떠요 | **원인:** Windows는 내려받은 실행 파일을 처음 실행할 때 게시자를 확인하라고 알려 줘요. 처음 보는 프로그램이면 파란 경고(Microsoft Defender SmartScreen)가 뜨고, 설치할 때 사용자 계정 컨트롤(UAC) 창이 뜰 수도 있어요. 문구는 Windows 버전에 따라 조금 달라요. | SmartScreen 파란 경고 창의 제목·버튼 문구(**추가 정보**·**실행** 등, 본문이 말하는 문구와 대조) | B | 미확인 |
| W-G054 | p1-d02:394 | 파란 "Windows의 PC 보호" 창이나 "이 앱이 디바이스를 변경하도록 허용하시겠어요?" 창이 떠요 | 사용자 계정 컨트롤 창이면 게시자를 확인하고 **예**를 클릭해요. User setup은 보통 이 창이 뜨지 않아요. | 예 | B | 미확인 |
| W-G056 | p1-d02:399 | 설치할 때 관리자 암호를 물어요 (VSCodeSetup 파일을 받았어요) | **원인:** 내려받은 파일 이름이 `VSCodeSetup-…`으로 시작하면 모든 사용자용으로 `Program Files`에 설치하는 System setup이에요. 이 방식은 관리자 권한이 필요해서 관리자 암호를 물어요. 이 교재는 관리자 권한이 필요 없는 User setup(`VSCodeUserSetup-…`)을 써요. | `VSCodeSetup-…`(System setup)을 실행하면 관리자 암호 창이 뜨는지 | B | 미확인 |
| W-G058 | p1-d02:414 | 한국어 팩을 설치했는데 메뉴가 영어예요 | `Ctrl + Shift + P`를 눌러 명령 팔레트를 열어요. | Ctrl + Shift + P | D | 미확인 |
| W-G079 | p1-d06:78 | 개발자 도구: 웹페이지의 엑스레이 | :::warn 개발자 도구는 Edge나 Chrome에서 열어요<br>VS Code 안의 Live Preview 미리 보기 창은 Edge나 Chrome이 아니라서 `F12`를 눌러도 개발자 도구가 열리지 않아요. 개발자 도구가 필요할 때는 이 둘 중 하나로 열어요. | F12 | D | 미확인 |
| W-G084 | p1-d06:278 | 4단계 · 브라우저에서 열고 개발자 도구 켜기 (8분) | 키보드 `F12`를 눌러요. 노트북은 `Fn + F12`일 수 있어요. `Ctrl + Shift + I`를 눌러도 되고, 페이지의 빈 곳을 오른쪽 클릭해서 **검사**를 눌러도 돼요. | 검사 / F12 / Fn + F12 / Ctrl + Shift + I | C | 미확인 |
| W-G085 | p1-d06:279 | 4단계 · 브라우저에서 열고 개발자 도구 켜기 (8분) | 개발자 도구가 화면 오른쪽이나 아래에 열려요. 위쪽 탭에서 **Elements**를 클릭해요(한국어 화면은 **요소**일 수 있어요). 메뉴 이름은 브라우저 버전에 따라 조금 달라요. | Elements / 요소 | C | 미확인 |
| W-G088 | p1-d06:293 | 5단계 · Elements 패널 탐험하기 (8분) | 개발자 도구 맨 왼쪽 위의 **요소 선택 도구**(네모 안에 화살표 모양)를 클릭하고, 페이지의 "이런 방송을 해요" 제목 위에 마우스를 올려요. 올릴 때마다 화면에 영역이 색으로 표시돼요. | 요소 선택 도구 / "이런 방송을 해요" | C | 미확인 |
| W-G100 | p1-d06:785 | 개발자 도구가 영어로 나와요 | 한국어로 바꾸고 싶다면 개발자 도구 오른쪽 위 톱니바퀴(설정)에서 언어 항목을 고르고 다시 시작해요. 이름은 버전에 따라 조금 달라요. | 개발자 도구 설정(톱니바퀴)의 언어 항목 이름 | C | 미확인 |
| W-G106 | p1-d07:94 | 2단계 · 설치 마법사 따라가기 (10분) | **무엇을:** 파일을 실행하고, 사용자 계정 컨트롤 창이 뜨면 게시자를 확인한 뒤 **예**를 클릭해요. 사용권 화면에서 **Next**를 누른 뒤, 아래 화면에서는 이렇게 골라요. 나머지 화면은 아무것도 바꾸지 않고 **Next**를 눌러요. | 예 / Next | B | 미확인 |
| W-G107 | p1-d07:97 | 2단계 · 설치 마법사 따라가기 (10분) | "Choosing the default editor used by Git" 화면에서 목록을 열어 **Use Visual Studio Code as Git's default editor**를 골라요. VS Code가 목록에 없으면 VS Code를 먼저 설치해야 해요. 아래 🧯 자주 막히는 곳의 "설치 마법사의 편집기 목록에 VS Code가 없어요"를 보세요. | "Choosing the default editor used by Git" / Use Visual Studio Code as Git's default editor | B | 미확인 |
| W-G108 | p1-d07:103 | 2단계 · 설치 마법사 따라가기 (10분) | :::info 화면 문구가 조금 달라도 괜찮아요<br>설치 마법사는 버전마다 화면 순서와 문구가 조금 달라질 수 있어요. 같은 위치의 같은 뜻의 선택지를 고르면 돼요. 확신이 안 서는 화면은 기본값을 그대로 둬도 이 교재를 따라가는 데 문제없어요. 다만 편집기(VS Code)와 첫 브랜치 이름(`main`)만 위처럼 고르는 걸 권해요.<br>::: | Git 설치 마법사의 화면 순서(편집기·첫 브랜치 이름 화면이 있는지) | B | 미확인 |
| W-G109 | p1-d07:107 | 2단계 · 설치 마법사 따라가기 (10분) | :::success<br>설치가 끝나고 마법사가 닫혀요. 시작 메뉴에서 `git`을 검색하면 **Git Bash**, **Git GUI** 같은 항목이 보여요. 교재에서는 이 프로그램들을 쓰지 않고 VS Code의 터미널을 써요.<br>::: | Git Bash / Git GUI | B | 미확인 |
| W-G110 | p1-d07:120 | 3단계 · VS Code를 다시 열고 터미널로 `git` 확인하기 (9분) | 시작 메뉴에서 VS Code를 다시 실행해요. 열려 있던 폴더가 `my-creator-site`가 아니라면 **파일 → 최근 항목 열기**에서 `C:\dev\my-creator-site`를 골라요. | 파일 → 최근 항목 열기 | D | 미확인 |
| W-G111 | p1-d07:121 | 3단계 · VS Code를 다시 열고 터미널로 `git` 확인하기 (9분) | 맨 위 메뉴 **터미널 → 새 터미널**을 클릭해요. 단축키는 `` Ctrl + Shift + ` ``예요(`Esc` 키 아래, `1` 키 왼쪽의 `` ` `` 키를 써요. `` Ctrl + ` ``는 터미널 창을 보였다 숨겼다 하는 키예요). | 터미널 → 새 터미널 / ``Ctrl + Shift + ` `` / ``Ctrl + ` `` | D | 미확인 |
| W-G113 | p1-d07:376 | 9단계 · 소스 제어 패널과 숨김 폴더 `.git` 알아보기 (3분) | **어디서:** VS Code 왼쪽 활동 막대의 **소스 제어** 아이콘(가지가 갈라지는 모양). 단축키는 `Ctrl + Shift + G`예요. | 소스 제어 / Ctrl + Shift + G | D | 미확인 |
| W-G114 | p1-d07:389 | 9단계 · 소스 제어 패널과 숨김 폴더 `.git` 알아보기 (3분) | :::warn `.git` 폴더는 지우지 마세요<br>파일 탐색기에서 **보기 → 표시 → 숨긴 항목**을 켜면 `C:\dev\my-creator-site` 안에 `.git` 폴더가 보여요. 모든 기록이 이 폴더에 들어 있어서, 지우면 기록이 모두 사라져요. 직접 고치거나 지우지 않아요. 보고 나면 **숨긴 항목**을 다시 꺼도 돼요.<br>::: | 보기 → 표시 → 숨긴 항목 / 숨긴 항목 | B | 미확인 |
| W-G115 | p1-d07:421 | ✅ 정답 | **소스 제어** 아이콘(`Ctrl + Shift + G`)을 클릭해요. **변경 사항** 아래에 `about.html`이 `M`(Modified, 수정됨) 표시와 함께 보여요. | 소스 제어 / 변경 사항 / Ctrl + Shift + G | D | 미확인 |
| W-G118 | p1-d07:575 | 설치 마법사의 편집기 목록에 VS Code가 없어요 | **원인:** VS Code가 설치되어 있지 않거나, 설치 직후라서 마법사가 아직 찾지 못했어요. 이 화면은 Git이 커밋 메시지 같은 글을 쓸 때 열 편집기를 고르는 곳이라서, 지금 못 골라도 Git은 동작해요. | VS Code가 없을 때 Git 설치 마법사의 편집기 목록에서 VS Code 항목이 비활성인지 | D | 미확인 |
| W-G123 | p1-d09:197 | 4단계 · `header`와 `footer`에 클래스 붙이기 (6분) | `Ctrl + Shift + H`를 눌러요. 왼쪽에 검색 패널이 열리고 **바꾸기** 칸이 함께 보여요. | 바꾸기 / Ctrl + Shift + H | D | 미확인 |
| W-G126 | p1-d09:230 | 6단계 · 개발자 도구 Styles 창으로 실험하기 (6분) | `F12`를 눌러 개발자 도구를 열고 **Elements** 탭을 클릭해요. | Elements / F12 | C | 미확인 |
| W-G132 | p1-d09:719 | 고쳤는데 화면이 그대로예요 (캐시) | 개발자 도구를 연 상태에서 새로 고침 버튼을 오른쪽 클릭해 **캐시 비우기 및 강력 새로 고침**을 고를 수도 있어요. 이름은 버전에 따라 조금 달라요. | 캐시 비우기 및 강력 새로 고침 | C | 미확인 |
| W-G140 | p1-d10:641 | 6단계 · 화면으로 확인하기 (5분) | 개발자 도구(`F12`)의 **Elements**에서 `<header>` 안의 `<div class="container header-inner">`를 클릭하고 **Computed** 탭의 상자 그림을 봐요. | Elements / Computed / "container header-inner" / F12 | C | 미확인 |
| W-G148 | p1-d11:173 | 3단계 · 나머지 네 페이지의 머리글 고치기 (8분) | 모두 끝났는지 확인해요. `Ctrl + Shift + F`(**파일에서 찾기**)를 누르고 검색 칸에 `aria-current`를 입력해요. | 파일에서 찾기 / Ctrl + Shift + F | D | 미확인 |
| W-G159 | p1-d12:142 | 1단계 · 썸네일 그림 3개 만들기 (10분) | 파일 탐색기에서 `C:\dev\my-creator-site\images` 폴더를 열고 `thumb-game.svg`를 더블클릭해 봐요. 보통 Edge가 열려요. 다른 앱이 열리면 닫고, 파일을 Edge 창으로 끌어다 놓거나 파일을 오른쪽 클릭 → **연결 프로그램**에서 Edge를 골라요(메뉴 이름은 버전에 따라 조금 다를 수 있어요). | 연결 프로그램 | B | 미확인 |
| W-G163 | p1-d12:318 | 6단계 · 개발자 도구로 칸의 선 보기 (6분) | :::success<br>`grid` 배지를 누르면 카드 칸마다 보라색 점선이 그려지고, 창 폭에 따라 칸 수가 바뀌어요. 배지가 안 보이면 `<div class="card-grid">` 줄이 맞는지, `display: grid;`가 저장됐는지 확인하세요. 개발자 도구의 정확한 모양은 브라우저 버전에 따라 조금 달라요.<br>::: | `grid` 배지와 보라색 점선 | C | 미확인 |
| W-G167 | p1-d12:764 | 썸네일이 안 보여요 (깨진 그림 아이콘) | 이름이 다르면 파일을 오른쪽 클릭 → **이름 바꾸기**로 고치거나, 닫혀 있는 파일이라면 탐색기에서 `F2`로 바꿔요. | 이름 바꾸기 / F2 | D | 미확인 |
| W-G176 | p1-d13:102 | 1단계 · 기기 모드로 지금 모습 보기 (8분) | 개발자 도구 패널을 클릭한 뒤 `Ctrl + Shift + M`을 눌러 기기 모드를 켜요(페이지를 클릭한 상태에서는 다른 기능이 열릴 수 있어요). 안 되면 개발자 도구 왼쪽 위의 휴대폰·태블릿 모양 아이콘을 클릭해요. | Ctrl + Shift + M | C | 미확인 |
| W-G190 | p1-d14:847 | 인터넷 주소에서만 그림이 깨져요 | 깨진 그림을 오른쪽 클릭 → **이미지 주소 복사**로 주소를 보면 파일 이름이 보여요. 또는 `F12`를 누르고 위쪽 탭에서 **Network**(네트워크)를 눌러 `Ctrl + F5`로 다시 불러온 뒤 빨간 줄(404)을 찾아요. | 이미지 주소 복사 / Network / F12 / Ctrl + F5 | C | 미확인 |
| W-G196 | p1-d15:112 | 1단계 · 콘솔을 열고 계산해 보기 (5분) | 개발자 도구 위쪽 탭에서 **Console**(콘솔)을 클릭해요. 한국어 화면은 **콘솔**일 수 있어요. | Console / 콘솔 | C | 미확인 |
| W-G197 | p1-d15:144 | 2단계 · js 폴더와 main.js 만들기 (5분) | :::warn main.js를 더블클릭하지 마세요<br>Windows에서는 `.js` 파일을 더블클릭하면 브라우저가 아니라 Windows가 스크립트로 실행하려고 해서 오류 창이 뜰 수 있어요(창의 문구는 버전에 따라 달라요). 이 파일은 **VS Code에서 열어서 편집**하고, 직접 열지 않아요. 파일 탐색기에서 실수로 열었다면 오류 창을 닫기(`확인`)만 하면 돼요.<br>::: | VS Code에서 열어서 편집 | B | 미확인 |
| W-G206 | p1-d15:840 | 콘솔에 아무것도 안 나와요 | 개발자 도구 Console 창 위쪽의 **기본 수준**(Default levels) 목록을 눌러 **정보**(Info) 항목이 체크되어 있는지 봐요. 화면 문구는 버전에 따라 조금 다를 수 있어요. | 기본 수준 / 정보 | C | 미확인 |
| W-G207 | p1-d15:853 | Uncaught SyntaxError: Invalid or unexpected token | 오류 줄 오른쪽의 파일 이름과 줄 번호(`main.js:6`)를 읽어요. 링크를 누르면 개발자 도구의 Sources 화면이 열리는데, 거기서 고치면 새로 고침할 때 사라져요. 줄 번호만 보고 VS Code에서 그 줄을 고쳐요. | 콘솔 오류 줄 오른쪽 `main.js:6` 링크 → Sources 화면 | C | 미확인 |
| W-G220 | p1-d17:137 | 2단계 · lab.html 만들고 열기 (6분) | 탐색기의 빈 곳을 오른쪽 클릭 → **새 파일**을 클릭하고 이름 `lab.html`을 입력한 뒤 `Enter`를 눌러요. | 새 파일 | D | 미확인 |
| W-G224 | p1-d17:585 | 브라우저 탭이 멈췄어요 (무한 반복) | 탭이 응답하지 않는다는 창이 뜨면 **페이지 닫기**를 눌러요. 안 되면 `Ctrl + Shift + Esc`로 **작업 관리자**를 열고 브라우저(Edge 또는 Chrome) 항목을 골라 **작업 끝내기**를 눌러요. | 페이지 닫기 / 작업 관리자 / 작업 끝내기 / Ctrl + Shift + Esc | C | 미확인 |
| W-G251 | p1-d20:1121 | 썸네일 그림이 안 보여요 | 개발자 도구 **Network** 탭에서 빨간 줄(404)이 있는지 봐요. 저장하고 새로 고침해서 그림이 보이면 해결이에요. | Network | C | 미확인 |
| W-G253 | p1-d21:139 | 1단계 · index.html 머리글에 메뉴 버튼 넣기 (8분) | **어디서:** VS Code → 왼쪽 탐색기(`Ctrl + Shift + E`) → `index.html` 더블클릭 | Ctrl + Shift + E | D | 미확인 |
| W-G254 | p1-d21:307 | 3단계 · style.css: 좁은 화면에서 메뉴 숨기기 (12분) | **어디서:** Edge(또는 Chrome)에서 연 `index.html` → `F12` → 개발자 도구 왼쪽 위의 **기기 모드** 아이콘(휴대폰과 태블릿이 겹친 모양, `Ctrl + Shift + M`) | 기기 모드 / F12 / Ctrl + Shift + M | C | 미확인 |
| W-G255 | p1-d21:309 | 3단계 · style.css: 좁은 화면에서 메뉴 숨기기 (12분) | **무엇을:** 화면 위쪽 막대에서 크기를 **Responsive**(반응형)로 두고 가로 폭 칸에 `360`을 입력해요. Live Preview의 미리 보기 창에서는 개발자 도구가 열리지 않으니, 미리 보기 창 위쪽 주소 칸의 주소(`http://127.0.0.1:3000/index.html`, 숫자는 달라도 돼요)를 복사해서 Edge 주소창에 붙여 열어요. 파일을 더블클릭해서 열었다면 이미 브라우저이니 그대로 `F12`를 눌러요. | Responsive / F12 | C | 미확인 |
| W-G261 | p1-d21:536 | 과제 2 · 위임 없이 쓰면? (보통 ⭐⭐, 8분) | 영상 페이지에서 `F12` → **Console**에 아래 코드를 붙여 넣고 `Enter`를 눌러요. 붙여 넣기를 막는 경고가 나오면 Day 15에서 배운 대로 `allow pasting`을 직접 입력한 뒤 붙여 넣어요. | 콘솔 붙여넣기 경고 문구 / `allow pasting` | C | 미확인 |
| W-G267 | p1-d22:281 | 5단계 · Application 패널에서 저장된 값 보기 (8분) | **어디서:** Edge(또는 Chrome)에서 연 페이지 → `F12` → 개발자 도구 위쪽 탭 줄의 **Application**(애플리케이션) 탭 | Application / F12 | C | 미확인 |
| W-G268 | p1-d22:298 | 6단계 · 처음 방문한 사람처럼 확인하기 (7분) | **어디서:** Windows 설정 → **개인 설정** → **색** → **모드 선택**(영어 Windows: **Settings → Personalization → Colors → Choose your mode**) | 개인 설정 / 색 / 모드 선택 / Settings → Personalization → Colors → Choose your mode | B | 미확인 |
| W-G270 | p1-d22:310 | 6단계 · 처음 방문한 사람처럼 확인하기 (7분) | Windows 설정을 건드리고 싶지 않다면 개발자 도구에서 흉내 낼 수도 있어요. 개발자 도구에서 `Ctrl + Shift + P`(명령 메뉴)를 누르고 `Rendering`을 입력해 **Show Rendering**을 고르면 **Rendering** 패널이 열려요(오른쪽 위 `⋮` → **More tools**(도구 더 보기) → **Rendering**으로도 열려요). 그 안의 **Emulate CSS media feature prefers-color-scheme**(`prefers-color-scheme` 미디어 기능 에뮬레이션) 목록에서 `prefers-color-scheme: dark`를 고른 뒤 `F5`를 눌러요. 패널의 위치와 이름은 버전에 따라 조금 다를 수 있어요. 브라우저 자체의 테마 설정이 `prefers-color-scheme`에 영향을 줄 수 있으니 결과가 이상하면 이 Rendering 방법을 써요. | Show Rendering / Rendering / More tools / Emulate CSS media feature prefers-color-scheme / Ctrl + Shift + P / F5 | C | 미확인 |
| W-G272 | p1-d22:316 | 7단계 · 커밋·푸시 (5분) | **무엇을:** **메시지** 칸에 `Day 22: 다크 모드와 테마 저장`을 입력하고 **커밋** → **변경 내용 동기화**를 눌러요. 명령으로 한다면 VS Code 터미널(PowerShell)에서 아래를 한 줄씩 실행해요. | 메시지 / 커밋 / 변경 내용 동기화 | D | 미확인 |
| W-G294 | p1-d25:118 | 🛠️ 따라하기 | **어디서:** VS Code 왼쪽 탐색기 → `contents.html` 위에서 오른쪽 클릭 → **미리 보기 표시**(영어: **Show Preview**) | 미리 보기 표시 / Show Preview | D | 미확인 |
| W-G297 | p1-d25:128 | 1단계 · data 폴더와 videos.json 만들기 (8분) | 탐색기의 빈 곳(또는 `my-creator-site` 폴더 이름)에서 오른쪽 클릭 → **새 폴더**를 눌러 `data`를 입력하고 `Enter`를 눌러요. | 새 폴더 | D | 미확인 |
| W-G301 | p1-d25:310 | 6단계 · 더블클릭으로 열어서 오류 상자 보기 (5분) | **어디서:** 파일 탐색기 → `C:\dev\my-creator-site\contents.html` 더블클릭 (브라우저로 열려요) → `F12` → **Console**(콘솔) | 파일로 연 `contents.html`(file://)의 콘솔 오류 문구(fetch 실패) | C | 미확인 |
| W-G327 | p1-d27:304 | 3단계 · countdown.js A: 주소에서 값 꺼내 제목 바꾸기 (8분) | :::success<br>주소가 `…/countdown.html?title=저녁%20방송&start=20:00`으로 바뀌고(주소 칸이 빈칸을 `%20`으로 바꿔요), 개발자 도구 **Elements**에서 `<h1 id="title" class="title">저녁 방송</h1>`을 볼 수 있어요. 시간은 아직 `--:--:--`이에요. 4~5단계에서 움직이게 해요.<br>::: | 주소 칸이 빈칸을 `%20`으로 보여 주는지 / Elements | C | 미확인 |
| W-G335 | p1-d27:487 | 8단계 · (선택) OBS Studio에 띄워 보기 (9분) | 사이트에서 Windows용 설치 프로그램을 내려받아 실행해요(작성 기준 33.0.1, 작성 기준일 2026-11. 파일 이름 예: `OBS-Studio-33.0.1-Windows-x64-Installer.exe`). | OBS 33.0.1 설치 파일 이름 `OBS-Studio-33.0.1-Windows-x64-Installer.exe` | B | 미확인 |
| W-G336 | p1-d27:488 | 8단계 · (선택) OBS Studio에 띄워 보기 (9분) | 사용자 계정 컨트롤 창("이 앱이 디바이스를 변경하도록 허용하시겠어요?" 같은 문구, 버전에 따라 다를 수 있어요)이 뜨면 **예**를 눌러요. | 예 / "이 앱이 디바이스를 변경하도록 허용하시겠어요?" | B | 미확인 |
| W-G337 | p1-d27:489 | 8단계 · (선택) OBS Studio에 띄워 보기 (9분) | 설치 마법사의 기본 선택을 유지하며 **다음** → **설치** → **마침**을 눌러요. | 다음 / 설치 / 마침 | B | 미확인 |
| W-G338 | p1-d27:493 | 8단계 · (선택) OBS Studio에 띄워 보기 (9분) | OBS를 실행해요. 처음에 자동 구성 마법사가 나오면 건너뛰어도 돼요. | OBS 첫 실행 자동 구성 마법사와 건너뛰는 버튼 문구 | B | 미확인 |
| W-G349 | p1-d28:419 | 8단계 · Lighthouse로 검사하기 (9분) | **어디서:** Edge → InPrivate 창(`Ctrl + Shift + N`) → 주소 입력 (Chrome도 같은 탭이 있어요. Chrome에서는 시크릿 창, 단축키는 같은 `Ctrl + Shift + N`이에요.) | Ctrl + Shift + N | C | 미확인 |
| W-G350 | p1-d28:424 | 8단계 · Lighthouse로 검사하기 (9분) | `F12`를 눌러 개발자 도구를 열고 위쪽 탭 줄에서 **Lighthouse**를 눌러요. 안 보이면 오른쪽 끝 `»`(더 보기) 안에 있어요. Edge와 Chrome 모두 같은 이름의 탭이 있어요. 탭의 이름·위치와 버튼 이름은 버전에 따라 다를 수 있어요(Windows 화면은 직접 확인하지 못했어요, 실기 미확인). | Lighthouse / F12 | C | 미확인 |
| W-G351 | p1-d28:430 | 8단계 · Lighthouse로 검사하기 (9분) | 예를 들어 어제(Day 27) 상태의 홈 페이지를 검사하면 SEO 91점(**Document does not have a meta description**, 설명 없음)과 권장 사항 96점이었고, 오늘 끝 상태에서는 네 범주 모두 100점이었어요(Lighthouse 12.8.2, 모바일 기본 설정). 내 점수는 환경에 따라 달라도 돼요. | Document does not have a meta description | C | 미확인 |
| W-G357 | p1-d28:1137 | Lighthouse 탭이 안 보여요 | **해결:** Edge(또는 Chrome)에서 Live Preview 주소나 배포 주소를 연 뒤 `F12` → `»`를 눌러 **Lighthouse**를 찾아요. 검사가 "페이지를 불러오지 못했어요" 같은 오류로 끝나면 그 주소가 브라우저에서 열리는지 먼저 확인해요. Live Preview 주소는 VS Code가 꺼져 있으면 연결이 거부되니, 그럴 땐 배포 주소로 검사해요. | `»` 안의 **Lighthouse** / 오류 문구 "페이지를 불러오지 못했어요" | C | 미확인 |
| W-G366 | p1-d29:167 | 1단계 · 시작 전에 커밋이 깨끗한지 확인하기 (3분) | :::success<br>**변경 내용** 목록이 비어 있고 "변경 내용이 없습니다" 같은 문구가 보이거나, 파일이 하나도 없어요(문구는 버전에 따라 달라요). 만약 파일이 보인다면 먼저 **메시지** 칸에 `Day 29: 시작 전 정리`를 입력하고 **커밋** → **변경 내용 동기화**를 눌러 깨끗하게 만들어요. 오늘 연습은 "변경이 0개"인 상태에서만 안전해요.<br>::: | 변경 내용 / 메시지 / 커밋 / 변경 내용 동기화 / "변경 내용이 없습니다" / "변경이 0개" | D | 미확인 |
| W-G369 | p1-d29:266 | 5단계 · 중단점으로 변수 값 보기 (12분) | **어디서:** Edge(또는 Chrome)에서 Live Preview 주소로 연 일정 페이지(`http://127.0.0.1:3000/schedule.html`, 숫자는 달라도 돼요) → `F12` → 위쪽 탭 줄의 **Sources**(소스) | Sources / F12 | C | 미확인 |
| W-G370 | p1-d29:275 | 5단계 · 중단점으로 변수 값 보기 (12분) | 키보드 `F10`(**Step over**, 다음 줄로)을 한 번 눌러요(노트북에서 `F10`·`F8`이 밝기·볼륨 키로 먹으면 `Fn`과 함께 누르거나, 개발자 도구 오른쪽 위의 ▶(Resume)·⤼(Step over) 버튼을 눌러요). 이제 Scope에 `totalSeconds: 숫자`가 생겨요. 한 번 더 `F10`을 누르면 `days: 숫자`가 생겨요. | Step over / F10 / F8 / Fn | C | 미확인 |
| W-G374 | p1-d29:397 | 7단계 · README.md 쓰기 (12분) | 미리 보기를 열어요. `Ctrl + Shift + V`를 눌러요(또는 편집기 오른쪽 위의 **미리 보기** 아이콘, 책과 돋보기 모양). 이름은 버전에 따라 다를 수 있어요. | 미리 보기 / Ctrl + Shift + V | D | 미확인 |
| W-G381 | p1-d29:694 | 멈춘 채로 페이지가 움직이지 않아요 | **해결:** 개발자 도구에서 `F8`(**Resume**, 재생 모양 버튼)을 눌러 계속 실행해요. | Resume / F8 | C | 미확인 |

## 3. 오류 문구 (W-E)

| id | 위치 | 증상 | 문구 | 결과 |
|---|---|---|---|---|
| W-E01 | p1-d01:457 | 파일 이름이 hello.html.txt로 저장돼요 (더블클릭하면 메모장이 열려요) | `확장명을 변경하면 파일을`<br>`사용할 수 없게 될 수도 있습니다.`<br>`변경하시겠습니까?` | 미확인 |
| W-E02 | p1-d07:557 | git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. | `git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.`<br>`At line:1 char:1`<br>`+ git --version`<br>`+ ~~~`<br>`    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException`<br>`    + FullyQualifiedErrorId : CommandNotFoundException` | 일치(한국어 PowerShell 5.1): `git : 'git' 용어가 cmdlet, 함수, 스크립트 파일 또는 실행할 수 있는 프로그램 이름으로 인식되지 않습니다. 이름이 정확한지 확인하고 경로가 포함된 경우 경로가 올바른지 검증한 다음 다시 시도하십시오.` / `위치 줄:1 문자:17` / `+ … git --version` / `    + CategoryInfo          : ObjectNotFound: (git:String) [], CommandNotFoundException`. 본문 괄호 안 한국어 문장과 같다. 영어 블록은 영어 Windows 기준이라 확인 못 함 |
| W-E03 | p1-d07:592 | Author identity unknown (이름과 이메일을 알려 달라는 오류) | `Author identity unknown`<br>`*** Please tell me who you are.`<br>`Run`<br>`  git config --global user.email "you@example.com"`<br>`  git config --global user.name "Your Name"`<br>`to set your account's default identity.`<br>`Omit --global to set the identity only in this repository.`<br>`fatal: unable to auto-detect email address (got 'user@PC.(none)')` | 일치: 마지막 줄은 `fatal: unable to auto-detect email address (got '<사용자>@<PC 이름>.(none)')`(본문은 `user@PC` 자리표시) |
| W-E04 | p1-d07:626 | error: src refspec main does not match any | `error: src refspec main does not match any`<br>`error: failed to push some refs to 'https://github.com/moonbear-dev/my-creator-site.git'` | 일치: `error: src refspec main does not match any` / `error: failed to push some refs to '…'`(원격은 로컬 bare라 주소만 다름) |
| W-E05 | p1-d07:658 | 푸시 주소·로그인 오류 (remote origin already exists / Repository not found / Authentication failed) | `origin	https://github.com/내아이디/my-creator-site.git (fetch)`<br>`origin	https://github.com/내아이디/my-creator-site.git (push)` | 일치(`git remote -v` 형식은 W-C15). 함께 낸 오류: `error: remote origin already exists.`, 없는 저장소로 push `remote: Repository not found.` / `fatal: repository 'https://github.com/moonbear-dev/no-such-repo-wzh-l2.git/' not found`. `Authentication failed`는 계정이 필요해 확인 못 함 |
| W-E06 | p1-d07:676 | ! [rejected] main -> main (fetch first) | `To https://github.com/moonbear-dev/my-creator-site.git`<br>` ! [rejected]        main -> main (fetch first)`<br>`error: failed to push some refs to 'https://github.com/moonbear-dev/my-creator-site.git'`<br>`hint: Updates were rejected because the remote contains work that you do not`<br>`hint: have locally. This is usually caused by another repository pushing to`<br>`hint: the same ref. If you want to integrate the remote changes, use`<br>`hint: 'git pull' before pushing again.`<br>`hint: See the 'Note about fast-forwards' in 'git push --help' for details.` | 일치: ` ! [rejected]        main -> main (fetch first)`, `hint:` 5줄 글자까지 같음(원격은 로컬 bare라 `To`·`error:` 줄 주소만 다름) |
| W-E07 | p1-d14:825 | 주소를 열었더니 404 There isn't a GitHub Pages site here. | `404`<br>`There isn't a GitHub Pages site here.` | 일치: 없는 주소 `https://tiharun.github.io/wzh-no-such-site/` → HTTP 404, 화면 글자 `404` / `There isn't a GitHub Pages site here.` |
| W-E08 | p1-d15:845 | Uncaught SyntaxError: Invalid or unexpected token | `Uncaught SyntaxError: Invalid or unexpected token` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E09 | p1-d16:600 | 소개 페이지에서 Uncaught TypeError: Cannot set properties of null | `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E10 | p1-d16:624 | Uncaught TypeError: Assignment to constant variable. | `Uncaught TypeError: Assignment to constant variable.` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E11 | p1-d16:637 | Uncaught SyntaxError: Unexpected token '{' | `Uncaught SyntaxError: Unexpected token '{'` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E12 | p1-d17:591 | for 괄호에서 Identifier 'i' has already been declared | `Uncaught SyntaxError: Identifier 'i' has already been declared` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E13 | p1-d18:629 | Uncaught SyntaxError: Unexpected token '>' (화살표 함수) | `Uncaught SyntaxError: Unexpected token '>'` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E14 | p1-d18:642 | Identifier ... has already been declared | `Uncaught SyntaxError: Identifier 'greet' has already been declared` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E15 | p1-d19:566 | Uncaught SyntaxError: Unexpected token '{' (객체 사이 쉼표) | `Uncaught SyntaxError: Unexpected token '{'` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E16 | p1-d19:580 | Cannot read properties of undefined (reading 'category') | `Uncaught TypeError: Cannot read properties of undefined (reading 'category')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E17 | p1-d19:593 | map이나 filter 결과를 쓰려는데 변수가 없대요 | `Uncaught ReferenceError: titles is not defined` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E18 | p1-d20:1078 | Cannot set properties of null (setting 'textContent') | `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E19 | p1-d20:1093 | Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'. | `Uncaught TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E20 | p1-d21:1245 | Uncaught TypeError: Cannot read properties of null (reading 'addEventListener') | `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E21 | p1-d21:1271 | 카테고리 버튼을 눌렀는데 콘솔에 undefined가 나와요 | `선택한 카테고리: undefined` | 일치: `console.log('선택한 카테고리:', button.dataset.category)`(HTML은 `data-catagory`)의 인자가 `undefined`라 `선택한 카테고리: undefined`로 찍힘 |
| W-E22 | p1-d22:588 | Cannot read properties of null (reading 'setAttribute') | `Uncaught TypeError: Cannot read properties of null (reading 'setAttribute')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E23 | p1-d23:780 | Includes is not a function 같은 오류가 나요 | `Uncaught TypeError: video.title.toLowerCase(...).Includes is not a function` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E24 | p1-d24:1120 | TypeError: Cannot set properties of null (setting 'textContent') | `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E25 | p1-d24:1130 | TypeError: validators[input.id] is not a function | `Uncaught TypeError: validators[input.id] is not a function` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E26 | p1-d24:1140 | 닉네임 칸에서 콘솔에 Pattern attribute value … is not a valid regular expression | `Pattern attribute value [A-Za-z0-9가-힣_{2,20} is not a valid regular expression: Uncaught SyntaxError: Failed to read the 'patternMismatch' property from 'ValidityState': Invalid regular expression: /[A-Za-z0-9가-힣_{2,20}/v: Invalid character in character class` | 일치(Edge 158 콘솔, 글자까지 같음. 본문은 Chrome 기준이라고 적었지만 Edge도 같다) |
| W-E27 | p1-d25:1348 | SyntaxError: await is only valid in async functions… | `Uncaught SyntaxError: await is only valid in async functions and the top level bodies of modules` | 일치(Edge 158.0.4370.45 콘솔, 본문 원인대로 낸 오류) |
| W-E28 | p1-d25:1364 | 서버 응답 코드: 404 (Network에서 videos.json이 빨간 404) | `Failed to load resource: the server responded with a status of 404 (Not Found)` | 일치(Edge 158 콘솔: `Failed to load resource: the server responded with a status of 404 (Not Found)`, 이어서 `서버 응답 코드: 404`) |

## 4. 세션(차터)

세션 기반 테스트 관리(SBTM)의 방식을 쓴다: 한 세션은 끊지 않고 하는 정해진 길이의 일이고, 세션마다 목표(차터)를 정하고 끝나면 세션 기록을 남긴 뒤 짧게 되짚는다(디브리핑)[출처: Jonathan Bach, "Session-Based Test Management", STQE 2000 — https://www.satisfice.us/articles/sbtm.pdf, 검색 결과의 발췌로 확인]. 이 점검은 탐색이 아니라 본문과의 **대조**라서, 차터는 "어느 행을 어떤 수단으로 몇 분 안에 대조한다"로 쓴다. 한 번에 하나씩 하고, 시간 상자를 넘기면 남은 행은 다음 세션으로 넘긴다.

공통 준비(처음 한 번): 아래 환경 값을 5장 "환경"에 적는다.

```powershell
[System.Environment]::OSVersion.Version
$PSVersionTable.PSVersion
git --version
code --version
```

- Windows 화면 문구: `Win + R` → `winver` → 창의 버전 줄(사용자가 읽어 준다).
- Edge: 주소 표시줄에 `edge://version` → 첫 줄.

| 차터 | 목표 | 대상 | 시간 상자 | 준비 | 확인 방법(CLAUDE.md 규칙 13) |
|---|---|---|---|---|---|
| A PowerShell 명령과 출력 | 1장 명령을 Day 순서대로 실행해 출력이 "본문이 말하는 결과"와 같은지 본다 | W-C01~W-C19 | 90분 | Windows PowerShell 5.1 창, 빈 연습 폴더 `C:\dev\wzh-l2\`(그 안에 Day 1~6 결과와 같은 파일을 만들어 `my-creator-site` 대신 쓴다) | 로컬 세션이 직접 실행한다. 원격 저장소가 필요한 `git push`·`git pull`은 사용자가 승인한 연습 저장소로 하거나 `확인 못 함: 원격 없음`. 전역 Git 설정(`git config --global`)은 바꾸기 전 값을 적어 두고 끝나면 되돌린다 |
| B Windows 화면·설치 프로그램·SmartScreen·UAC | 파일 탐색기·메모장·연결 프로그램·Windows 설정과 설치 마법사의 화면 문구를 대조한다 | 2장 차터 `B` 행(28개) + 설치 구간 전체: VS Code 설치 `p1-d02:77`~`96`, Git 설치 `p1-d07:90`~`110`, Chrome 설치 `p1-d02:215`~`233`, OBS 설치 `p1-d27:479`~`505` | 90분 | 사용자가 Windows 11 PC 앞에 있을 것 | 사용자에게 단계별 절차(어디를 열고, 무엇을 누르고, 무엇이 보여야 하는지)를 주고 본 문구를 받는다. 이미 설치된 앱은 다시 설치하지 않는다: 설치 파일을 다시 받아 첫 화면만 열어 문구를 본 뒤 **취소**하거나 `확인 못 함: 이미 설치됨`. 새 도구 설치는 사용자 승인 뒤(로드맵 결정 9) |
| C Edge·개발자 도구 | Edge와 개발자 도구의 탭·버튼·메뉴 이름을 대조한다 | 2장 차터 `C` 행(30개) | 60분 | Edge에서 `reference/p1-my-creator-site/index.html`을 연다(학습자 결과와 같은 완성본) | 사용자 절차: 브라우저, 탭 이름, 메뉴 순서, 단축키, 기대 문구를 단계별로 준다(basic-work-rules 6-6). 한국어 Edge와 영어 탭 이름(Elements/요소)이 섞이는 행은 둘 다 적는다 |
| D VS Code 화면·메뉴 | VS Code의 활동 막대·명령 팔레트·소스 제어·탐색기 메뉴 이름을 대조한다 | 2장 차터 `D` 행(21개) + VS Code 첫 화면·한국어 팩·Live Preview·폴더 열기·자동 저장 구간 `p1-d02:97`~`214` | 60분 | VS Code(한국어 팩, Live Preview), 연습 폴더를 연 창 | 사용자 절차. 한국어 팩이 있는 화면 기준으로 적고, 본문이 영어 이름을 같이 적은 행은 영어 화면 이름도 대조한다 |
| E 오류 문구 | 3장 오류 문구를 일부러 내서 본문 문구와 대조한다 | W-E01~W-E28 | 60분 | 차터 A의 연습 폴더, Edge | W-E01~W-E07(파일 탐색기·Git·GitHub Pages): 낼 수 있는 것만 낸다(없는 명령, 잘못된 브랜치 이름 등). 원격 저장소·GitHub 계정이 필요한 것은 `확인 못 함: 원격 없음`. W-E08~W-E28(브라우저 콘솔): Edge 콘솔에 오류를 내는 한 줄을 입력해 문구를 본다(예: `const a = 1; a = 2;` → W-E10). 재현 조건을 만들 수 없으면 `확인 못 함: 재현 조건 없음` |

## 5. 세션 기록

차터마다 아래 한 벌을 채운다. 결과 칸(1~3장)과 같은 날 채운다.

### 세션 A

- 환경: Windows `10.0.26300.0`(Windows 11 Pro 26H2, 빌드 26300.10075, 표시 언어 우선순위 `ko-KR`) / `winver` 확인 못 함(창 문구는 사용자가 읽어야 함, 차터 B에서) / PowerShell `5.1.26100.10068` / Edge `158.0.4370.45`(`msedge.exe` 파일 버전. `edge://version` 첫 줄은 차터 C에서) / VS Code `1.148.0` / Git `git version 2.56.0.windows.1`
- 시작·끝: 2026-11-29, 준비·실행·기록 약 20분(시간 상자 90분). 실행 자체는 4초
- 시간 나눔: 준비 약 10분(Day 1~6 끝 상태 추출, 격리 방법 정하기) / 대조 약 5분 / 다름 조사·기록 약 5분
- 테스트 노트:
  - 연습 폴더 `C:\dev\wzh-l2\my-creator-site`에 Day 6 끝 상태 6파일 + Day 5 `images\profile.svg`를 본문 블록 원문 그대로(CONTENT-GUIDE 6.2 `extract-blocks.mjs`) 두고, VS Code가 Windows에서 저장하듯 CRLF로 맞췄다.
  - 전역 Git 설정은 바꾸지 않았다: `GIT_CONFIG_GLOBAL`을 연습 폴더 안 빈 파일로 돌려 W-C03·04·13·14가 그 파일에만 쓰게 했다. 시스템 설정은 그대로(`core.autocrlf=true`, `init.defaultbranch=master`, `credential.helper=manager`) — 학습자가 Git 설치 마법사 기본값으로 얻는 상태와 같다고 본다[추측: 설치 마법사 화면은 차터 B].
  - 원격은 로컬 bare 저장소(`C:\dev\wzh-l2\remote.git`)로 대신했다. `git remote add`(W-C10)는 GitHub 예시 주소 그대로 넣고, 푸시 전에 `set-url`(W-C16)로 bare 저장소로 바꿨다.
  - Git 메시지 언어: 앱 Terminal 패널(PowerShell 5.1, `CurrentUICulture : ko-KR`)에서도 `fatal: not a git repository …`가 영어로 나와, Git 출력은 로컬 세션 도구로 잰 것과 학습자 화면이 같다고 판단했다.
  - W-C19는 Day 29 끝 상태 대신 완성본 `reference/p1-my-creator-site`를 복사해 `git init` 뒤 셌다(22). `.vscode\settings.json`을 더하면 23.
- 발견(본문 수정 필요):
  - `p1-d29:432 | 22가 아니면 목록에 없는 파일이 있는 거예요(…) \`.vscode\` 폴더가 있어도 괜찮아요. | \`.vscode\`는 숨김 폴더가 아니라 안의 파일도 세진다: \`.vscode\settings.json\` 하나면 \`23\`. "있어도 괜찮지만 그 안 파일 수만큼 늘어나요"처럼 고치거나 \`.vscode\`를 빼고 세는 명령을 준다`
- 이슈:
  - W-C11·W-C17·W-C18의 GitHub 쪽(로그인 창, `To https://github.com/…` 줄)은 GitHub 계정·원격 저장소가 필요해 확인 못 함. 연습 저장소를 쓰려면 사용자 승인이 필요하다(점검표 4장 A 준비).
  - W-C07의 LF→CRLF 경고는 CRLF 파일로만 재서 경고가 나는 경우는 보지 않았다(본문은 두 경우 모두 받아 준다).
- 디브리핑: 19행 중 일치 18(W-C17·18은 형식만), 확인 못 함 1(W-C11), 발견 1(W-C19 `.vscode`). 남은 행 없음. 다음 클라우드 세션 몫: Day 29:432 문장(로컬 대기 #7과 별도 행)

### 세션 B

- 환경:
- 시작·끝:
- 시간 나눔:
- 테스트 노트:
- 발견(본문 수정 필요):
- 이슈:
- 디브리핑:

### 세션 C

- 환경:
- 시작·끝:
- 시간 나눔:
- 테스트 노트:
- 발견(본문 수정 필요):
- 이슈:
- 디브리핑:

### 세션 D

- 환경:
- 시작·끝:
- 시간 나눔:
- 테스트 노트:
- 발견(본문 수정 필요):
- 이슈:
- 디브리핑:

### 세션 E

- 환경: 세션 A와 같음. 콘솔은 설치된 Microsoft Edge 158.0.4370.45(Playwright 1.63.0 `chromium.launch({ channel: 'msedge' })`, 헤드리스). 한국어 PowerShell 문구는 Claude 앱 Terminal 패널(PowerShell 5.1, `CurrentUICulture : ko-KR`)
- 시작·끝: 2026-11-29, 약 20분(시간 상자 60분). 콘솔 21개 실행 13초
- 시간 나눔: 준비(본문 원인 문장 읽고 재현 코드 쓰기) 약 10분 / 대조 약 5분 / 기록 약 5분
- 테스트 노트:
  - W-E08~W-E28: 행마다 본문 🧯의 **원인** 문장대로 틀린 코드를 한 페이지씩 만들어 `127.0.0.1` 로컬 서버로 열고, CDP `Runtime.exceptionThrown`·`Log.entryAdded`·`Runtime.consoleAPICalled`로 콘솔 줄을 DevTools 모양(`Uncaught ` + 오류 이름·문장)으로 모았다. 21개 모두 본문 문구와 글자까지 같다. V8·Blink 오류 문장은 한국어 표시 언어에서도 영어였다(`locale: 'ko-KR'` 컨텍스트).
  - W-E02: 한국어 PowerShell에서 `$env:Path = ''` 뒤 `git --version`.
  - W-E03·W-E04·W-E06: `GIT_CONFIG_GLOBAL`로 격리한 연습 저장소와 로컬 bare 원격으로 냈다. W-E06 첫 시도는 bare 저장소의 HEAD가 시스템 기본 `master`라 다른 클론이 `master`로 올려 거절이 안 났다 → `git clone -b main`으로 다시 냈다.
  - W-E05: `remote origin already exists`는 로컬로, `Repository not found`는 없는 GitHub 저장소 주소로 push해서 봤다(아무것도 올라가지 않음).
  - W-E07: 공개 도메인의 없는 경로를 `curl.exe`로 받았다.
- 발견(본문 수정 필요): 없음. (W-E02는 본문이 한국어 문장을 괄호 안에 "나올 수 있어요(문구는 버전에 따라 조금 달라요)"로 적었는데, 실측과 같으므로 단정형으로 바꾸고 한국어 블록(`위치 줄:1 문자:1`)을 더하는 것은 선택 사항이다)
- 이슈:
  - W-E01(파일 탐색기 확장명 변경 확인 창)은 Windows 화면이라 사용자 확인이 필요하다 → 차터 B와 함께 한다.
  - W-E05 `Authentication failed`, W-E06의 GitHub 주소 모양은 계정이 필요해 확인 못 함.
  - 헤드리스 Edge로 잰 콘솔 문구다. 개발자 도구 창의 표시 모양(빨간 줄, 파일:줄 링크)은 차터 C에서 사용자가 본다.
- 디브리핑: 28행 중 일치 27, 남은 1(W-E01 → 차터 B). 본문 수정 필요 없음.

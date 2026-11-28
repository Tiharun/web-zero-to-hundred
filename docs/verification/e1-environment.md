# E1 환경 검증 기록 (클라우드 세션)

- 측정일: 2026-11-28
- 세션: 클라우드(claude.ai/code, Ubuntu 24.04 x86_64, `CLAUDE_CODE_REMOTE=true`)
- 계획서: `docs/superpowers/plans/2026-11-28-E1.md` / 기준: 통합 로드맵 11.3 E1 행(완료 기준 ① 도구 버전 표 ② 완성본 테스트 출력 ③ 실기 확인 기록)
- 세션 시작 훅 요약: `[클라우드 준비] 8초, 성공 9개, 실패 0개` — 단, Chromium은 `158.0.8127.36 (이미지에 있던 브라우저 …)`였다(아래 1.1).
- 허용 목록을 고친 뒤 다시 실행: `[클라우드 준비] 20초, 성공 9개, 실패 0개`, `ok   Chromium 153.0.8010.12 (Playwright 1.63.0 기대 버전)`.

## 1. 도구 버전 표

판정 규칙: **정확히**(버전 문자열이 같아야 함) / **같은 주 버전** / **이상**. 판정은 `같음` 또는 `다름: <차이>`.

| 도구 | 기대(출처) | 측정 | 판정 규칙 | 판정 | 확인 명령 |
|---|---|---|---|---|---|
| Node / npm | 22.x(`CHECKPOINT.md` 5.1, `engines` ≥ 22) | v22.23.5 / 10.9.9 | 같은 주 버전 | 같음 | `node --version`, `npm --version` |
| fontTools / brotli | 4.66.1 / 1.2.1(`cloud-setup.md` 3절) | 4.66.1 / 1.2.1 | 정확히 | 같음 | `python3 -c "import importlib.metadata as m;print(m.version('fonttools'),m.version('brotli'))"` |
| Playwright(전역) | 1.63.0(`CHECKPOINT.md` 5.1) | 1.63.0 | 정확히 | 같음 | `node -p "require('playwright/package.json').version"` |
| 기대 Chromium | 전역 Playwright의 `playwright-core/browsers.json` | `1.63.0 1243 153.0.8010.12` | 기준값 | — | 로드맵 8.2절 2번 명령 |
| 실제 Chromium | 153.0.8010.12 | 처음 158.0.8127.36(이미지 `/opt/pw-browsers`) → 고친 뒤 153.0.8010.12(`/opt/wzh-playwright`) | 정확히(기대 Chromium과) | 같음(허용 목록 수정 뒤) | `node -e "require('playwright').chromium.launch().then(async b=>{console.log(b.version());await b.close()})"` |
| .NET SDK | 10.x(`CHECKPOINT.md` 5.1) | 10.0.115 `[/usr/lib/dotnet/sdk]` | 같은 주 버전 | 같음 | `dotnet --list-sdks` |
| Rust / cargo | 1.97.0 + `wasm32-unknown-unknown` | rustc 1.97.0 (2d8144b78 2026-07-07), cargo 1.97.0, 타깃 `wasm32-unknown-unknown`·`x86_64-unknown-linux-gnu` | 같은 버전 / 포함 | 같음 | `rustc --version`, `cargo --version`, `rustup target list --installed` |
| wasm-bindgen | 0.2.130(P3 `Cargo.lock`) | 0.2.130 | 정확히 | 같음 | `wasm-bindgen --version` |
| PostgreSQL | 16.x, 테스트 계정 접속 | psql 16.15, 서버 `PostgreSQL 16.15 (Ubuntu 16.15-0ubuntu0.24.04.1)`, `wzh`로 `image_donation_test` 접속 성공 | 같은 주 버전 | 같음 | `psql --version`, `PGPASSWORD=wzh psql -h 127.0.0.1 -U wzh -d image_donation_test -tAc 'select version()'` |
| Git | 2.4x 이상 | 2.43.0 | 이상 | 같음 | `git --version` |
| Docker | 선택(`CHECKPOINT.md` 5.1) | CLI는 있으나 데몬 없음(`/var/run/docker.sock` 없음) | 기록만 | 데몬 없음, 스모크 미실행 | `docker info --format '{{.ServerVersion}}'` |

11행 중 판정 대상 9행(기준값인 기대 Chromium, 기록만 하는 Docker 제외): 같음 9, 다름 0(Chromium은 허용 목록 수정 뒤 같음).

### 1.1 Chromium을 맞춘 과정

- 원인 [측정]: 훅 로그(`/tmp/wzh-cloud-setup.log`)의 내려받기가 `403 … request blocked: no rule or allowlist entry allows host "cdn.playwright.dev"`로 5번 실패했다. 환경 설정(`get_environment`)을 보니 허용 목록에 `cdn.playwrigh.dev`(끝의 `t`가 빠진 오타)와 `playwright.download.prss.microsoft.com`이 있었다. 오타 때문에 실제 주소가 막혔다.
- 조치: 환경 도구(`update_environment`, 사용자 승인 창)로 `cdn.playwrigh.dev`를 지우고 `cdn.playwright.dev`를 더했다. 다른 설정은 그대로다.
- 결과 [측정]: `bash scripts/cloud-setup.sh` 20초, 성공 9개, `Chromium 153.0.8010.12 (Playwright 1.63.0 기대 버전)`. `/opt/wzh-playwright`에 `chromium-1243`·`chromium_headless_shell-1243`·`ffmpeg-1011`.
- 주의 [측정]: 세션 중에 스크립트를 직접 실행하면 `CLAUDE_ENV_FILE`이 비어 있어 환경 변수가 이후 명령에 들어가지 않는다(`echo $PLAYWRIGHT_BROWSERS_PATH` → `/opt/pw-browsers`). 이 세션의 브라우저 명령은 앞에 `PLAYWRIGHT_BROWSERS_PATH=/opt/wzh-playwright`를 붙였다. 다음 세션부터는 시작 훅이 이 값을 넣는다.

## 2. 교재 기준선

화면을 바꾸지 않은 상태(E1은 `textbook/src/`를 고치지 않는다)에서 한 번씩 돌렸다. 시간은 bash `time`의 `real`이다. 클라우드는 4코어·메모리 15 GB이고 메모리는 재지 않았다(CLAUDE.md 규칙 10).

| 명령 | 이 PC(M14) | 클라우드 결과 | 클라우드 시간 | Chromium |
|---|---|---|---|---|
| `npm test` | 353/353, 30초 | 365/365(353 + 추출기 12. 개수는 TAP 요약 `# tests 365`, `# fail 0`) | 47초 | — |
| `npm run check -- --allow-missing` | "검사 통과: Day 155개, 페이지 4개", 5초 | "검사 통과: Day 155개, 페이지 4개, 결과 크기 8.01 MB" | 7초 | — |
| `npm run test:e2e`(같은 파일 묶음을 `node --test` + spec·JUnit 리포터로) | 277/277, 152초 | 277/277(JUnit XML: testcase 277, failure 0, skipped 0) | 142초 | 153.0.8010.12 |
| `npm run build:site` | — | `_site/index.html`·`_site/404.html`(7.04 MB) | 8초 | — |
| `npm run check:site -- http://127.0.0.1:8123/`(로컬 `_site`, `python3 -m http.server`) | 5폭 각 168/0, 28초 | 320·375·768·1280·1920 각 "방문 168개, 문제 0개", 합계 840개 문제 0개 | 17초 | 153.0.8010.12 |
| `npm run test:visual` | 228/228, 217초 | 하지 않음(로컬 전용 L1. 화면이 바뀌지 않아 이번 마일스톤은 로컬 대기도 만들지 않음) | — | — |

- 그 뒤 추출기에 재현 테스트 4개를 더했다(Task 4에서 찾은 키워드 결함 2개, 최종 검토에서 찾은 "명령 다음 번호 단계를 결과로 못 읽음"과 "결과가 아닌 다음 행동 단계를 결과로 읽음" 2개). 단위 총수는 369이고, 마감 때 `npm test`를 한 번 더 돌려 확인했다(6장).
- 바이트 불변: 루트 `index.html` sha256 `940c734a…faedac`가 점검 전후 같다. `git status --short`에 빌드 결과가 없다(`_site/`는 git 제외).
- 예상과 실제: e2e는 3~5분을 예상했고 2분 22초였다(단위 테스트가 이 PC보다 1.6배 느려 늦을 것으로 봤으나 e2e는 오히려 빨랐다. 브라우저 일이 많은 묶음은 CPU 4코어가 충분했다고 본다[추측]). `check:site`는 1분 예상, 17초.

## 3. 완성본 기준선

한 번에 하나씩 순서대로 돌렸다(시간이 다음 예상의 근거라서). 브라우저 흐름 테스트는 Chromium 153.0.8010.12. `TEST_DATABASE_URL`은 P3 명령에만 `postgres://…/viewer_arena_test`로 넣고 SP는 비워 두었다(`cloud-setup.md` 3절). 노드 테스트 개수는 JUnit XML에서 셌다.

| 완성본 | 층 | 명령 | 기대 | 결과(통과/전체, 건너뜀) | 시간 |
|---|---|---|---|---|---|
| P1 | 흐름 | `node --test tests/reference/p1.test.mjs` | 20/20 | 20/20, 건너뜀 0 | 24.5초 |
| P2 | 자체 | `reference/p2-streamer-hub/server`에서 `dotnet test` | Failed 0 | `Passed!  - Failed: 0, Passed: 23, Skipped: 0, Total: 23` | 42.4초(NuGet 복원 포함) |
| P2 | 흐름 | `node --test tests/reference/p2.e2e.test.mjs`(안에서 `npm run build`·`dotnet publish`) | 6/6 | 6/6, 건너뜀 0 | 12.5초 |
| P3 | 자체 | `reference/p3-viewer-arena`에서 `TEST_DATABASE_URL=… cargo test --workspace` | `ok`만, `leaderboard_db` 2개 실행 | `test result: ok` 9줄, 합계 50 passed(11+2+24+4+9, 테스트 없는 대상 4개), ignored 0, `leaderboard_db` 2개 통과 | 39.3초 |
| P3 | 빌드 | `cargo build -p server --release` → `client`에서 `npm ci`·`npm run wasm`·`npm run build`(`tsc && vite build`) | 성공 | 모두 종료 코드 0(패키지 20개, wasm `release` 빌드, 18 modules) | 56.7초 + 0.9초 + 8.3초 + 0.4초 |
| P3 | 흐름 | `node --test tests/reference/p3.e2e.test.mjs` | 4/4 | 4/4, 건너뜀 0 | 5.3초 |
| P3 | 정적 검사 | `cargo fmt --all --check`, `cargo clippy --workspace --all-targets -- -D warnings`, `cargo clippy -p game-core -p game-wasm --target wasm32-unknown-unknown -- -D warnings` | 경고 0 | 셋 다 종료 코드 0, 경고 0 | 0초 + 26초 + 9초 |
| SP | 자체 | `reference/sp-image-donation/server`에서 `dotnet test` | 54/54 | `Passed!  - Failed: 0, Passed: 54, Skipped: 0, Total: 54` | 26.4초 |
| SP | 자체(화면) | `client`에서 `npm ci`·`npm test`·`npm run build`(`tsc -b && vite build`) | Vitest 8개, 빌드 성공 | `Test Files 2 passed`, `Tests 8 passed`, 빌드 성공 | 3.1초 + 1.4초 + 0.8초 |
| SP | 흐름 | `node --test tests/reference/sp.e2e.test.mjs` | 1/1 | 1/1, 건너뜀 0 | 7.7초 |

- 합계: 자체 테스트 135개(P2 23 + P3 50 + SP 54 + SP 화면 8), 흐름 테스트 31개(P1 20 + P2 6 + P3 4 + SP 1), 실패 0, 건너뜀 0.
- P2 `dotnet test` 23개: 테스트 코드의 `[Fact]`·`[Theory]` 표시는 21개이고 `[Theory]`의 데이터 줄이 사례를 더한다. README 테스트 표는 이름 단위라 개수를 따로 적지 않았다.
- 정리: `git status --short`가 비었다. 빌드 결과(`target/`, `client/dist/`, `client/src/wasm/`, `server/ImageDonation.Api/wwwroot/`, `bin/`, `obj/`, `node_modules/`)는 각 완성본의 `.gitignore`가 막는다(`git check-ignore`로 확인). 띄운 서버는 테스트가 스스로 껐다(대기 포트가 시작 전과 같음: 2024·5432와 기반 서비스 둘).
- SP `npm run lint`(oxlint)는 돌리지 않았다: 잠금 파일이 oxlint 1.90.0을 고정하고 코드가 바뀌지 않았으므로 결과가 README 검증 표("경고 0")와 같다. P3 clippy는 기존 기록(`docs/checkpoint/workspace/task-20-report.md`)에 rustc 버전이 없어 같은 버전이라는 근거가 없으므로 돌렸다.
- 예상과 실제: 계획은 합계 약 25분(추측)이었고 실제는 약 4분(229.7초) + 정적 검사 35초였다. P3 `cargo`가 가장 길 것으로 봤는데 `cargo test` 39초·release 57초로 끝났다. `target/`에 이전 빌드 캐시가 있었는지는 확인하지 않았다(5장).

## 4. 결정과 출처

| 결정 | 근거 |
|---|---|
| 버전 고정 파일(`global.json`, `rust-toolchain.toml`)을 완성본에 더하지 않고, 고정은 1장 표의 판정 규칙으로 한다 | [검색] `global.json`이 없으면 .NET CLI는 설치된 가장 높은 SDK를 쓰고, 파일에 버전을 적으면 `rollForward` 기본값은 `latestPatch`(같은 주·부·기능 대역 안에서만 올림)다 — [Microsoft Learn: global.json overview](https://learn.microsoft.com/en-us/dotnet/core/tools/global-json), [Select the .NET version to use](https://learn.microsoft.com/en-us/dotnet/core/versions/selection). 클라우드 SDK는 10.0.115(1xx 대역), 학습자 SDK는 10.0.403(4xx, `external-facts.md` 0.3)이라 10.0.115를 박으면 학습자 PC에서 실패한다. [검색] `rust-toolchain.toml`의 `[toolchain] channel`이 있으면 rustup이 그 툴체인을 쓰고 없으면 설치한다 — [rustup book: Overrides](https://rust-lang.github.io/rustup/overrides.html). Day 본문은 두 파일을 만들지 않으므로 완성본이 학습자 결과와 같으려면 파일을 두지 않는다 |
| 판정 규칙 세 가지: 정확히(Playwright 1.63.0, wasm-bindgen 0.2.130, Chromium 153.0.8010.12) / 같은 주 버전(.NET 10, PostgreSQL 16, Node 22) / 이상(Git, `engines` ≥ 22) | [측정] 정확히가 필요한 셋은 다른 버전이면 결과가 달라진다: 전역 Playwright가 정한 브라우저 리비전(`browsers.json` 1243), P3 `Cargo.lock`의 wasm-bindgen 0.2.130(CLI와 라이브러리 버전이 같아야 함) |
| 테스트 증거: `node --test`는 spec + 내장 JUnit 리포터를 함께 켜고, 개수는 XML의 `testcase`·`failure`·`skipped`에서 센다. `dotnet test`·`cargo test`·Vitest는 도구 요약 줄을 옮긴다 | [측정] Node 22.23.5에서 `--test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=<파일>`이 두 출력을 함께 만든다(e2e·완성본 흐름에서 확인). `npm test -- <옵션>`처럼 npm 스크립트 뒤에 붙이면 적용되지 않았다(TAP 출력, XML 없음) — 그래서 `npm test`는 TAP 요약 줄로 셌다. [검색] 리포터마다 목적지를 짝지어 주는 규칙: [nearform: writing a Node.js test reporter](https://nearform.com/blog/writing-a-node-js-test-reporter), Node.js 공식 문서 "Test runner — Reporters" |
| 점검표 형식: SBTM의 차터·시간 상자·세션 기록(테스트 노트·버그·이슈)·디브리핑을 대조 작업에 맞춰 쓴다 | [검색] 세션은 끊지 않고 하는 정해진 길이의 차터 단위 일이고, 세션 기록에 CHARTER·TASK BREAKDOWN·TEST NOTES·BUGS·ISSUES가 있으며, 버그는 제품 품질 문제·이슈는 테스트 과정·프로젝트 문제로 나눈다 — [Jonathan Bach, Session-Based Test Management (STQE, 2000)](https://www.satisfice.us/articles/sbtm.pdf). 원문 PDF는 이 세션의 네트워크에서 열지 못해 검색 결과의 발췌로 확인했다 |
| 화면 후보 규칙을 넓힘(띄어 쓴 단축키, `→ **버튼**` 메뉴 경로) | [측정] P1 본문은 단축키를 `Ctrl + Shift + G`처럼 띄어 써서 `Ctrl+Shift+P` 키워드가 0번 맞았다. 메뉴 경로 블록 17개(VS Code 소스 제어 **커밋** → **변경 내용 동기화**, Windows 설정 → **개인 설정** → **색** 등)가 키워드로는 일부만 잡혔다. 재현 테스트 2개를 먼저 쓰고 고쳤다(`tests/unit/winsteps.test.mjs`) |
| Chromium 맞추기: 허용 목록 오타 수정 | [측정] 1.1절 |

## 5. 확인하지 못한 것

- Windows 11 실기(P1 Day 1~30의 화면·명령·오류 문구): 로컬 대기 #1, 점검표 `docs/verification/p1-windows-checklist.md`.
- 이 PC의 Windows 에디션과 Docker Desktop 실행 여부(로드맵 13장 "E1에서 이 PC의 에디션으로 확인"): 로컬 대기 #4에서 확인함(2026-11-29, 로컬 세션).
  - [측정] `(Get-CimInstance Win32_OperatingSystem)` → Caption `Microsoft Windows 11 Pro`, Version `10.0.26300`, BuildNumber `26300`. 레지스트리 `DisplayVersion` `26H2`, UBR `10075`, EditionID `Professional`.
  - [측정] Docker Desktop 4.93.0(사용자 설치, `%LOCALAPPDATA%\Programs\DockerDesktop`), WSL 3.0.5.0. Docker Desktop을 켜기 전 `docker version`은 클라이언트 29.8.1만 나오고 `failed to connect to the docker API at npipe:////./pipe/dockerDesktopLinuxEngine`로 끝났다. Docker Desktop을 실행한 뒤 `docker info` → 서버 29.8.1, `linux`, `Docker Desktop (containerized)`로 응답했다. 이미지 pull·컨테이너 실행은 하지 않았다.
  - 대조: `external-facts.md` 9장 요구(Pro 23H2/빌드 22631 이상, WSL 2.1.5 이상)를 이 PC는 만족한다(26300 ≥ 22631, WSL 3.0.5.0 ≥ 2.1.5). 이 PC는 Pro라서 **Windows 11 Home에서 되는지는 여전히 확인되지 않음**이다. 교재의 Docker 없는 경로 병행(같은 문서 9장 결론)은 그대로 둔다.
- `--env-setup`이 Setup script의 약 5분 제한 안에 끝나는지, Setup script 캐시가 실제로 재사용되는지(`cloud-setup.md` 5.2).
- 학습자 SDK 대역(10.0.4xx)에서의 완성본 테스트. 클라우드는 10.0.115(1xx)만 돌렸다.
- Docker 스모크(P3·SP `docker compose`). 이 클라우드에는 Docker 데몬이 없다.
- P3 `cargo` 빌드 시간은 `target/` 캐시가 이미 있었는지 확인하지 않고 쟀다(`cargo test` 39초, release 57초). 빈 캐시에서의 시간은 모른다.
- SP `npm run lint`는 돌리지 않았다(3장: 잠금 파일이 oxlint 1.90.0을 고정, README 기록 인용).

## 6. 마감 실행

- 최종 검토에서 추출기 결함 하나를 찾았다: 명령 블록 바로 다음이 번호 목록의 다음 단계("3. 아무것도 나오지 않고 … 성공이에요")이면 그 문장을 결과로 읽지 못해 P1 점검표 W-C13·14·16의 "본문이 말하는 결과"가 비어 있었다. 재현 테스트(`command followed by the next numbered step takes that step as its expectation`)가 실패하는 것을 본 뒤 고쳤다. 이어서 W-C14처럼 다음 항목이 결과가 아니라 다음 행동("다시 `git commit`을 입력해요")인 경우를 재현 테스트(`a follow-up action step is skipped for the step that states the result`)로 잡고, 뒤따르는 목록에서 결과를 말하는 항목(성공·해결·나오면·보이면 등)을 먼저 고르게 고쳤다. 점검표는 점검표 1장만 다시 만들었다(2~5장은 그대로, 3장은 새 초안과 같음을 확인).
- `npm test`: 369/369 통과, 9.5초. 첫 실행(365개, 47초)보다 빠른 것은 첫 실행이 글꼴 서브셋 캐시(`textbook/.cache/fonts/`)를 만들었기 때문으로 본다[추측: 캐시 생성 시각을 확인하지 않음]. 다음 클라우드 세션의 예상 시간은 첫 실행 47초, 그 뒤 10초로 잡는다.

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

11행 중 판정 대상 10행: 같음 10, 다름 0(Chromium은 허용 목록 수정 뒤 같음). Docker는 기록만.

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

- 그 뒤 추출기에 재현 테스트 2개를 더했다(Task 4에서 찾은 키워드 결함). 단위 총수는 367이다. 추출기는 빌드·앱이 import하지 않으므로(grep) 그 파일만 다시 돌렸다: `node --test tests/unit/winsteps.test.mjs` 14/14.
- 바이트 불변: 루트 `index.html` sha256 `940c734a…faedac`가 점검 전후 같다. `git status --short`에 빌드 결과가 없다(`_site/`는 git 제외).
- 예상과 실제: e2e는 3~5분을 예상했고 2분 22초였다(단위 테스트가 이 PC보다 1.6배 느려 늦을 것으로 봤으나 e2e는 오히려 빨랐다. 브라우저 일이 많은 묶음은 CPU 4코어가 충분했다고 본다[추측]). `check:site`는 1분 예상, 17초.

# 클라우드 세션 환경 준비

클라우드 세션(claude.ai/code, Ubuntu 24.04)이 이 저장소의 빌드·테스트와 완성본(P1~SP) 테스트를 돌릴 수 있게 도구를 설치하고 확인하는 방법이다. 작업 위치 기준은 통합 로드맵 10.1절과 `CLAUDE.md` 규칙 10·12·13이다.

- 스크립트: `scripts/cloud-setup.sh` 하나. 몇 번을 돌려도 이미 있는 것은 건너뛴다.
- 자동 실행: `.claude/settings.json`의 SessionStart 훅이 세션이 시작·재개될 때마다 실행한다. 사용자가 따로 넣을 것은 없다.
- 선택: 클라우드 환경의 Setup script에 한 줄을 넣으면 설치 결과가 캐시되어 세션 시작이 빨라진다(아래 2절).

## 1. 무엇이 자동으로 도는가

| 단계 | 언제 | 하는 일 |
|---|---|---|
| SessionStart 훅 | 클라우드 세션이 시작·재개될 때마다 | `bash "$CLAUDE_PROJECT_DIR/scripts/cloud-setup.sh"`. 없는 도구만 설치하고, PostgreSQL을 켜고, 이후 명령이 쓸 환경 변수를 넣고, 결과 요약을 Claude의 문맥에 남긴다. 제한 시간 900초 |
| 로컬(Windows) 세션 | 같은 훅이 돈다 | `uname`이 Linux가 아니거나 `CLAUDE_CODE_REMOTE`가 `true`가 아니면 바로 끝난다(측정: 이 PC에서 0.2초, 종료 코드 0) |

- 훅은 실패해도 세션을 막지 않는다(항상 종료 코드 0). 실패 항목은 요약의 `실패` 줄로 보인다.
- 저장소가 여러 개인 클라우드 세션에서는 저장소의 `.claude/settings.json` 훅이 로드되지 않는다[출처: [클라우드 환경](https://code.claude.com/docs/en/cloud-environments)]. 이 저장소 하나만 연 세션을 쓴다. 훅이 안 돌았으면 세션에서 `bash scripts/cloud-setup.sh`를 직접 실행한다(이때도 `CLAUDE_CODE_REMOTE=true`가 있어야 돈다).

### 세션 시작 요약 읽는 법

훅이 출력하는 첫 줄과 항목은 이렇다(시뮬레이션 출력 그대로).

```text
[클라우드 준비] 33초, 성공 9개, 실패 0개 (자세한 로그: /tmp/wzh-cloud-setup.log)
  ok   Node v22.23.5
  ok   fontTools 4.66.1, brotli 1.2.1
  ok   Playwright 1.63.0 (전역)
  ok   Chromium 153.0.8010.12 (Playwright 1.63.0 기대 버전)
  ok   .NET SDK 10.0.115
  ok   rustc 1.100.1 + wasm32-unknown-unknown
  ok   wasm-bindgen 0.2.130
  ok   PostgreSQL 16.15 켜짐, 테스트 계정 wzh·DB 4개
  ok   textbook npm ci
[클라우드 세션] CLAUDE.md 규칙 12: … 규칙 13: Computer Use 금지.
```

- 성공 9개가 정상이다. `--env-setup` 모드는 PostgreSQL과 `npm ci`를 하지 않아 7개다.
- 마지막 줄은 규칙 12(로컬 전용 일은 `docs/local-queue.md`에 적고 먼저 알린다)와 규칙 13을 세션 문맥에 다시 넣기 위한 것이다.
- 클라우드 세션은 첫 응답에서 이 요약(성공·실패 수)을 사용자에게 한 줄로 알린다.

## 2. 클라우드 환경 설정(사용자가 한 번)

claude.ai/code → 환경 선택 메뉴 → 쓰는 환경의 설정(편집) 화면에서 한다. 화면 이름은 [클라우드 환경](https://code.claude.com/docs/en/cloud-environments) 문서 기준이며 이 PC에서 화면을 직접 보지는 못했다(사용자 확인 필요).

### 2.1 Setup script (선택, 권장)

```bash
curl -fsSL https://raw.githubusercontent.com/tiharun/web-zero-to-hundred/refs/heads/claude/gifted-goldberg-u1f9c6/scripts/cloud-setup.sh | bash -s -- --env-setup
```

- Setup script는 새 세션이 시작될 때 Claude Code가 뜨기 전에 root로 실행되고, 약 5분 안에 끝나면 파일 시스템 스냅샷이 약 7일 동안 다음 세션의 시작점으로 재사용된다[출처: [클라우드 환경](https://code.claude.com/docs/en/cloud-environments), [Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)].
- 저장소 복제와의 순서가 문서에 적혀 있지 않아, 저장소 파일 대신 공개 저장소의 원본 주소에서 받는다. `raw.githubusercontent.com`은 기본 허용 목록에 있다[출처: 같은 문서].
- `--env-setup`은 도구만 설치한다(PostgreSQL 켜기, `npm ci`, 환경 변수는 세션마다 훅이 한다). 켜진 서비스는 스냅샷에 남지 않기 때문이다.
- 넣지 않아도 된다. 그러면 첫 세션의 훅이 같은 설치를 하므로 시작이 몇 분 늦다(시뮬레이션: 전부 없는 상태에서 약 5분).
- 스크립트를 고쳐 배포 브랜치에 push하면, 다음 캐시 갱신(약 7일, 또는 Setup script를 바꿀 때) 뒤에 반영된다. 그 전에도 훅이 빠진 도구를 채운다.

### 2.2 네트워크

- 수준: **Limited**(기본) + **Allow package managers** 켬. 아래 설치는 대부분 기본 허용 목록으로 된다(npm, PyPI, crates.io, `static.rust-lang.org`, GitHub 릴리스, Ubuntu apt).
- 허용 도메인에 두 개를 더한다: `cdn.playwright.dev`, `playwright.download.prss.microsoft.com`. Playwright 1.63.0이 기대하는 Chromium을 받는 주소다.
  - 더하지 않으면 이미지에 이미 있는 브라우저로 대신 돈다. 요약에 `(이미지에 있던 브라우저 …)`로 보이고, 버전이 달라 e2e 결과가 로컬과 다를 수 있다.
  - 이미지에도 쓸 브라우저가 없으면 `실패 Chromium 실행 실패`로 보인다. 이때 e2e·`check:site`는 돌 수 없다.

## 3. 설치·확인하는 것

버전은 `docs/CHECKPOINT.md` 5.1 표, `docs/research/external-facts.md`와 같다.

| # | 항목 | 버전 | 방법 | 확인 |
|---|---|---|---|---|
| 1 | Node.js | 22 이상 | 이미지 기본(설치하지 않음) | `node --version` |
| 2 | fontTools·brotli (글꼴 서브셋, 빌드 필수) | 4.66.1 / 1.2.1 | `pip install --break-system-packages`(안 되면 일반 `pip install`) | `importlib.metadata` 버전 비교 |
| 3 | 전역 Playwright + Chromium | 1.63.0 | `npm install -g playwright@1.63.0` → `install-deps chromium` → `install chromium`(`/opt/wzh-playwright`) | Chromium을 실제로 띄워 버전 출력 |
| 4 | .NET SDK (P2·SP) | 10.x | `apt-get install dotnet-sdk-10.0`(Ubuntu 24.04 기본 저장소) | `dotnet --list-sdks` |
| 5 | Rust + `wasm32-unknown-unknown` (P3) | stable | rustup이 없으면 `static.rust-lang.org`의 `rustup-init`, 그다음 `rustup target add` | `rustup target list --installed` |
| 6 | wasm-bindgen-cli (P3) | 0.2.130 정확히 | GitHub 릴리스의 `x86_64-unknown-linux-musl` 묶음 + `.sha256sum` 검사. 안 되면 `cargo install --locked` | `wasm-bindgen --version` |
| 7 | PostgreSQL 16 (P3·SP) | 이미지 기본 | 훅에서만: `service postgresql start`, 테스트 계정 `wzh`·DB 4개 생성(`docs/CHECKPOINT.md` 5.4) | `wzh`로 `image_donation_test` 접속 |
| 8 | 교재 의존성 | `package-lock.json` | 훅에서만: `textbook`에서 `npm ci`. 잠금 파일의 sha256이 바뀌었을 때만 | `node_modules/.wzh-lock-sha256` |

훅이 이후 Bash 명령에 넣는 환경 변수(`CLAUDE_ENV_FILE`):

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `NODE_PATH` | `npm root -g` 경로 | 전역 Playwright를 `require`(CHECKPOINT 5.2) |
| `PLAYWRIGHT_BROWSERS_PATH` | `/opt/wzh-playwright` 또는 이미지 경로 | 위 3번에서 실행 확인된 브라우저 |
| `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD` | `1` | 테스트 중 브라우저를 다시 받지 않게 |
| `PATH` | 앞에 `~/.cargo/bin` | rustup·wasm-bindgen |
| `DOTNET_CLI_TELEMETRY_OPTOUT`, `DOTNET_NOLOGO` | `1` | .NET 출력 정리 |
| `WZH_P3_TEST_DATABASE_URL` | `postgres://wzh:wzh@127.0.0.1:5432/viewer_arena_test` | P3 DB 테스트에 명령마다 넣는다(아래) |

### 테스트 DB 주소(`TEST_DATABASE_URL`)는 전역으로 넣지 않는다

같은 이름을 두 완성본이 다른 형식으로 읽는다. 전역으로 넣으면 한쪽이 깨진다(시뮬레이션에서 확인: `postgres://` 값을 넣자 SP e2e가 `fe_sendauth: no password supplied`로 실패).

- P3(Rust): `postgres://…` 형식. 없으면 DB 테스트를 건너뛴다. 명령마다 넣는다:

  ```bash
  TEST_DATABASE_URL="$WZH_P3_TEST_DATABASE_URL" cargo test --workspace
  ```

- SP(.NET `ApiFactory.cs`, `tests/reference/sp.e2e.test.mjs`): `Host=…;Port=…;Database=…;Username=…;Password=…` 형식. 비워 두면 기본값(`wzh`/`wzh`, `image_donation_test`)을 쓴다. 그대로 실행한다.

## 4. 실패할 때

먼저 `/tmp/wzh-cloud-setup.log`에서 실패한 명령(`$ …` 줄)과 그 아래 출력을 본다. 고친 뒤 `bash scripts/cloud-setup.sh`를 다시 실행하고(빠진 것만 설치), 결과를 사용자에게 알린다. 네트워크 허용 목록이나 환경 설정처럼 사용자가 바꿔야 하는 것은 아래 절차를 그대로 전한다.

| 요약의 실패 줄 | 흔한 원인 | 할 일 |
|---|---|---|
| Node 22 이상이 없음 | 이미지가 바뀜 | 사용자에게 알린다. 교재 빌드·테스트 전부가 막힌다 |
| fontTools·brotli 설치 실패 | PyPI 차단, pip 정책 | 네트워크가 "Allow package managers"인지 사용자에게 확인을 부탁한다. 빌드(`npm run build`)가 글꼴 단계에서 멈춘다 |
| 전역 Playwright 설치 실패 | npm 차단 | 위와 같다 |
| Chromium 실행 실패 | 브라우저 다운로드 도메인 차단, 이미지에도 브라우저 없음 | 2.2절의 두 도메인을 허용 목록에 더해 달라고 사용자에게 부탁한다. 그동안 e2e·`check:site`는 "실행 못 함"으로 보고한다 |
| .NET 10 SDK 설치 실패 | apt 차단, 패키지 이름 변경 | 로그의 `apt-get` 출력을 본다. P2·SP 완성본 테스트만 막힌다 |
| Rust wasm32 타깃 준비 실패 | `static.rust-lang.org` 차단 | P3 완성본만 막힌다 |
| wasm-bindgen 0.2.130 설치 실패 | GitHub 릴리스와 crates.io 모두 실패 | P3 완성본만 막힌다. 다른 버전으로 바꾸지 않는다(`Cargo.lock`과 같아야 한다) |
| PostgreSQL 시작 실패, 테스트 계정 접속 실패 | 서비스 시작 지연, 인증 설정 | `service postgresql status`, 로그의 `psql` 오류를 본다. P3 DB·SP 테스트만 막힌다 |
| textbook npm ci 실패 | npm 차단, 잠금 파일 문제 | `cd textbook && npm ci` 출력을 본다 |
| 요약이 아예 없다 | 훅이 로드되지 않음(저장소 여러 개인 세션 등) | `bash scripts/cloud-setup.sh`를 직접 실행한다 |

## 5. 검증 기록

### 5.1 Docker 시뮬레이션 (2026-11-29, 로컬 Docker, Ubuntu 24.04 x86_64)

클라우드 이미지와 비슷하게 만든 컨테이너(Node 22, Python 3 + pip, apt의 rustc·cargo, PostgreSQL 16, root)에서 돌렸다. 네트워크는 제한하지 않았다.

| 실행 | 시간 | 결과 |
|---|---|---|
| `--env-setup`(도구 없음 → 설치) | 291초 | 성공 7개, 실패 0개(Chromium 153.0.8010.12, .NET SDK 10.0.115, rustc 1.100.1, wasm-bindgen 0.2.130 등) |
| 훅 첫 실행(그 뒤) | 11초 | 성공 9개(PostgreSQL 16.15 + 계정·DB 4개, `npm ci` 추가) |
| 훅 두 번째 실행 | 2초 | 성공 9개(전부 건너뜀) |
| `npm test` | — | 353개 통과 |
| e2e 인쇄 묶음 | — | 5개 통과 |
| `tests/reference/p1.test.mjs`, `p2.e2e.test.mjs` | — | 20개, 6개 통과 |
| `tests/reference/sp.e2e.test.mjs` | — | 처음 0/2 실패(전역 `TEST_DATABASE_URL` 형식 충돌) → 전역 설정을 빼고 1/1 통과 |
| P3 `cargo test -p server --test leaderboard_db`(`TEST_DATABASE_URL="$WZH_P3_TEST_DATABASE_URL"`) | — | 2개 통과 |
| P3 `cargo build -p server --release` + `client`의 `npm ci`·`npm run wasm`·`npm run build` → `tests/reference/p3.e2e.test.mjs` | 98초(이전 빌드 캐시 있음) | 4개 통과 |

### 5.2 확인하지 못한 것

- Setup script 캐시가 실제로 재사용되는지(첫 세션의 훅이 8초였으므로 도구는 이미 있었다. 캐시 덕인지 이미지 덕인지는 가리지 못했다).
- `--env-setup`이 약 5분 제한 안에 끝나는지. 시뮬레이션은 291초였다. 실제 이미지는 Rust·브라우저가 이미 있어 더 짧을 것으로 추측한다. 넘으면 캐시되지 않을 뿐 훅이 같은 설치를 한다.
- 환경 설정 화면의 실제 메뉴 이름(사용자 확인 필요).

### 5.3 실제 클라우드 세션 (2026-11-28, E1)

- 첫 훅 요약: `[클라우드 준비] 8초, 성공 9개, 실패 0개`. 그런데 Chromium 줄은 `158.0.8127.36 (이미지에 있던 브라우저 …)`였다. 로그에 `cdn.playwright.dev` 내려받기가 프록시 403으로 5번 막힌 기록이 있었다.
- 원인: 환경의 허용 도메인에 `cdn.playwrigh.dev`(오타)가 들어 있었다. 사용자 승인 창(`update_environment`)으로 `cdn.playwright.dev`로 바로잡았다.
- 바로잡은 뒤 `bash scripts/cloud-setup.sh`: 20초, 성공 9개, `Chromium 153.0.8010.12 (Playwright 1.63.0 기대 버전)`.
- 세션 중에 스크립트를 직접 실행하면 `CLAUDE_ENV_FILE`이 없어 환경 변수가 이후 명령에 들어가지 않는다. 그 세션에서는 브라우저 명령 앞에 `PLAYWRIGHT_BROWSERS_PATH=/opt/wzh-playwright`를 붙인다. 다음 세션은 시작 훅이 넣는다.
- 도구 버전 실측 표: `docs/verification/e1-environment.md` 1장.

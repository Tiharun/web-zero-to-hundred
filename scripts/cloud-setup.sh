#!/usr/bin/env bash
# 클라우드 세션(Ubuntu 24.04) 준비: 교재 빌드·테스트 도구와 완성본(P1~SP) 테스트 도구를 설치하고 확인한다.
# 두 가지로 실행된다. 몇 번을 돌려도 이미 있는 것은 건너뛴다.
#   1) SessionStart 훅(.claude/settings.json): 클라우드 세션이 시작·재개될 때마다. 로컬(Windows)에서는 바로 끝난다.
#   2) 클라우드 환경의 Setup script: curl … | bash -s -- --env-setup  (저장소가 없어도 도구만 설치하고 캐시된다)
# 기준: docs/cloud-setup.md, 통합 로드맵 10.1절. 버전은 docs/CHECKPOINT.md 5.1·docs/research/external-facts.md 와 같다.

MODE=hook
[ "${1:-}" = "--env-setup" ] && MODE=env-setup

case "$(uname -s)" in
  Linux) ;;
  *) exit 0 ;;
esac
if [ "$MODE" = hook ] && [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

PLAYWRIGHT_VERSION=1.63.0
FONTTOOLS_VERSION=4.66.1
BROTLI_VERSION=1.2.1
WASM_BINDGEN_VERSION=0.2.130
DOTNET_PACKAGE=dotnet-sdk-10.0
PW_DIR=/opt/wzh-playwright
# TEST_DATABASE_URL 은 전역으로 넣지 않는다: P3(Rust)는 postgres:// 형식, SP(.NET·sp.e2e)는 Host=…; 형식으로 같은 이름을 읽는다.
# SP 는 비워 두면 기본값(wzh/wzh, image_donation_test)을 쓰고, P3 는 명령마다 TEST_DATABASE_URL="$WZH_P3_TEST_DATABASE_URL" 로 넣는다.
PG_URL_P3=postgres://wzh:wzh@127.0.0.1:5432/viewer_arena_test

LOG=/tmp/wzh-cloud-setup.log
: > "$LOG"
START=$(date +%s)
OK=()
FAIL=()

SUDO=""
if [ "$(id -u)" -ne 0 ] && command -v sudo >/dev/null 2>&1; then SUDO="sudo -n"; fi

REPO="${CLAUDE_PROJECT_DIR:-}"
if [ -z "$REPO" ]; then
  REPO="$(cd "$(dirname "${BASH_SOURCE[0]:-.}")/.." 2>/dev/null && pwd)"
fi
[ -f "$REPO/textbook/package.json" ] || REPO=""

log() { printf '%s\n' "$*" >>"$LOG"; }
run() { log "\$ $*"; "$@" >>"$LOG" 2>&1; }
ok() { OK+=("$1"); }
fail() { FAIL+=("$1"); }

APT_UPDATED=0
apt_install() {
  if [ "$APT_UPDATED" = 0 ]; then
    run timeout 180 $SUDO env DEBIAN_FRONTEND=noninteractive apt-get update -q && APT_UPDATED=1
  fi
  run timeout 300 $SUDO env DEBIAN_FRONTEND=noninteractive apt-get install -y -q --no-install-recommends "$@"
}

# 1. Node.js 22 이상
NODE_MAJOR=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
if [ "$NODE_MAJOR" -ge 22 ]; then ok "Node $(node --version)"; else fail "Node 22 이상이 없음(지금 $(node --version 2>/dev/null || echo 없음))"; fi

# 2. Python fontTools·brotli (글꼴 서브셋, 빌드 필수)
py_ok() {
  python3 - "$FONTTOOLS_VERSION" "$BROTLI_VERSION" <<'PY' >/dev/null 2>&1
import sys
from importlib.metadata import version
sys.exit(0 if version("fonttools") == sys.argv[1] and version("brotli") == sys.argv[2] else 1)
PY
}
if ! py_ok; then
  run timeout 240 python3 -m pip install -q --break-system-packages "fonttools==$FONTTOOLS_VERSION" "brotli==$BROTLI_VERSION" \
    || run timeout 240 python3 -m pip install -q "fonttools==$FONTTOOLS_VERSION" "brotli==$BROTLI_VERSION"
fi
if py_ok; then ok "fontTools $FONTTOOLS_VERSION, brotli $BROTLI_VERSION"; else fail "fontTools·brotli 설치 실패(pip, 로그 참고)"; fi

# 3. 전역 Playwright 1.63.0과 Chromium
GLOBAL_ROOT=$(npm root -g 2>/dev/null)
pw_version() { node -p "require('$GLOBAL_ROOT/playwright/package.json').version" 2>/dev/null; }
if [ "$(pw_version)" != "$PLAYWRIGHT_VERSION" ]; then
  run timeout 240 $SUDO npm install -g -q "playwright@$PLAYWRIGHT_VERSION"
fi
if [ "$(pw_version)" = "$PLAYWRIGHT_VERSION" ]; then ok "Playwright $PLAYWRIGHT_VERSION (전역)"; else fail "전역 Playwright $PLAYWRIGHT_VERSION 설치 실패"; fi

PW_CLI="$GLOBAL_ROOT/playwright/cli.js"
if [ -f "$PW_CLI" ]; then
  if [ ! -f /tmp/wzh-pw-deps.ok ]; then
    run timeout 300 $SUDO node "$PW_CLI" install-deps chromium && touch /tmp/wzh-pw-deps.ok
  fi
  $SUDO mkdir -p "$PW_DIR" 2>/dev/null && $SUDO chmod 777 "$PW_DIR" 2>/dev/null
  run timeout 240 env -u PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD PLAYWRIGHT_BROWSERS_PATH="$PW_DIR" node "$PW_CLI" install chromium
fi
launch_version() {
  NODE_PATH="$GLOBAL_ROOT" PLAYWRIGHT_BROWSERS_PATH="$1" timeout 60 node -e "
    const { chromium } = require('playwright');
    chromium.launch({ args: ['--enable-unsafe-swiftshader'] }).then(async (b) => { console.log(b.version()); await b.close(); }).catch(() => process.exit(1));
  " 2>>"$LOG"
}
BROWSERS_PATH=""
BROWSER_NOTE=""
if v=$(launch_version "$PW_DIR"); then
  BROWSERS_PATH="$PW_DIR"; BROWSER_NOTE="Chromium $v (Playwright $PLAYWRIGHT_VERSION 기대 버전)"
elif [ -n "${PLAYWRIGHT_BROWSERS_PATH:-}" ] && v=$(launch_version "$PLAYWRIGHT_BROWSERS_PATH"); then
  BROWSERS_PATH="$PLAYWRIGHT_BROWSERS_PATH"; BROWSER_NOTE="Chromium $v (이미지에 있던 브라우저. 기대 버전을 받으려면 환경 허용 도메인에 cdn.playwright.dev, playwright.download.prss.microsoft.com 추가)"
fi
if [ -n "$BROWSERS_PATH" ]; then ok "$BROWSER_NOTE"; else fail "Chromium 실행 실패: 환경 허용 도메인에 cdn.playwright.dev, playwright.download.prss.microsoft.com 추가 필요(로그 참고)"; fi

# 4. .NET 10 SDK (P2·SP 완성본). Ubuntu 24.04 기본 저장소에 있다
if ! dotnet --list-sdks 2>/dev/null | grep -q '^10\.'; then
  apt_install "$DOTNET_PACKAGE"
fi
if v=$(dotnet --list-sdks 2>/dev/null | grep '^10\.' | head -1 | cut -d' ' -f1) && [ -n "$v" ]; then ok ".NET SDK $v"; else fail ".NET 10 SDK 설치 실패(apt $DOTNET_PACKAGE, 로그 참고)"; fi

# 5. Rust + wasm32 타깃 + wasm-bindgen-cli 0.2.130 (P3 완성본)
CARGO_BIN="$HOME/.cargo/bin"
export PATH="$CARGO_BIN:$PATH"
if ! command -v rustup >/dev/null 2>&1; then
  if run timeout 120 curl -fsSL -o /tmp/rustup-init https://static.rust-lang.org/rustup/dist/x86_64-unknown-linux-gnu/rustup-init; then
    chmod +x /tmp/rustup-init
    run timeout 300 /tmp/rustup-init -y --no-modify-path --profile minimal --default-toolchain stable
  fi
fi
if command -v rustup >/dev/null 2>&1; then
  rustup target list --installed 2>/dev/null | grep -q '^wasm32-unknown-unknown$' || run timeout 240 rustup target add wasm32-unknown-unknown
fi
if rustup target list --installed 2>/dev/null | grep -q '^wasm32-unknown-unknown$'; then ok "$(rustc --version | cut -d' ' -f1-2) + wasm32-unknown-unknown"; else fail "Rust wasm32-unknown-unknown 타깃 준비 실패(로그 참고)"; fi

if [ "$(wasm-bindgen --version 2>/dev/null | cut -d' ' -f2)" != "$WASM_BINDGEN_VERSION" ]; then
  WB="wasm-bindgen-$WASM_BINDGEN_VERSION-x86_64-unknown-linux-musl"
  WB_URL="https://github.com/wasm-bindgen/wasm-bindgen/releases/download/$WASM_BINDGEN_VERSION/$WB.tar.gz"
  if run timeout 120 curl -fsSL -o "/tmp/$WB.tar.gz" "$WB_URL" && run timeout 60 curl -fsSL -o "/tmp/$WB.tar.gz.sha256sum" "$WB_URL.sha256sum" \
    && (cd /tmp && sha256sum -c "$WB.tar.gz.sha256sum" >>"$LOG" 2>&1); then
    mkdir -p "$CARGO_BIN" && tar -xzf "/tmp/$WB.tar.gz" -C /tmp \
      && find "/tmp/$WB" -maxdepth 2 -type f -name 'wasm-bindgen*' -exec install -m 755 {} "$CARGO_BIN/" \; >>"$LOG" 2>&1
  else
    command -v cargo >/dev/null 2>&1 && run timeout 600 cargo install wasm-bindgen-cli --version "$WASM_BINDGEN_VERSION" --locked
  fi
fi
if [ "$(wasm-bindgen --version 2>/dev/null | cut -d' ' -f2)" = "$WASM_BINDGEN_VERSION" ]; then ok "wasm-bindgen $WASM_BINDGEN_VERSION"; else fail "wasm-bindgen $WASM_BINDGEN_VERSION 설치 실패(로그 참고)"; fi

# 6. PostgreSQL 16: 켜고 테스트 전용 계정·DB를 만든다(docs/CHECKPOINT.md 5.4). 켜진 상태는 캐시되지 않아 세션마다 켠다
if [ "$MODE" = hook ]; then
  if command -v pg_isready >/dev/null 2>&1 || [ -x /usr/lib/postgresql/16/bin/pg_ctl ]; then
    pg_isready -q -h 127.0.0.1 2>/dev/null || run $SUDO service postgresql start
    for _ in 1 2 3 4 5 6 7 8 9 10; do pg_isready -q -h 127.0.0.1 2>/dev/null && break; sleep 1; done
    pg_sql() { if [ "$(id -u)" -eq 0 ]; then runuser -u postgres -- psql -qAtc "$1"; else $SUDO -u postgres psql -qAtc "$1"; fi; }
    if pg_isready -q -h 127.0.0.1 2>/dev/null; then
      [ "$(pg_sql "SELECT 1 FROM pg_roles WHERE rolname='wzh'" 2>>"$LOG")" = 1 ] || pg_sql "CREATE ROLE wzh LOGIN SUPERUSER PASSWORD 'wzh'" >>"$LOG" 2>&1
      for db in viewer_arena viewer_arena_test image_donation image_donation_test; do
        [ "$(pg_sql "SELECT 1 FROM pg_database WHERE datname='$db'" 2>>"$LOG")" = 1 ] || pg_sql "CREATE DATABASE $db OWNER wzh" >>"$LOG" 2>&1
      done
      if PGPASSWORD=wzh psql -h 127.0.0.1 -U wzh -d image_donation_test -qAtc 'SELECT 1' >/dev/null 2>>"$LOG"; then ok "PostgreSQL $(psql --version | awk '{print $3}') 켜짐, 테스트 계정 wzh·DB 4개"; else fail "PostgreSQL 테스트 계정 접속 실패(로그 참고)"; fi
    else
      fail "PostgreSQL 시작 실패(로그 참고)"
    fi
  else
    fail "PostgreSQL 이 이미지에 없음"
  fi
fi

# 7. 교재 의존성(textbook/npm ci). package-lock.json 이 바뀌었을 때만 다시 설치한다
if [ -n "$REPO" ]; then
  LOCK_HASH=$(sha256sum "$REPO/textbook/package-lock.json" | cut -d' ' -f1)
  STAMP="$REPO/textbook/node_modules/.wzh-lock-sha256"
  if [ "$(cat "$STAMP" 2>/dev/null)" != "$LOCK_HASH" ]; then
    (cd "$REPO/textbook" && run timeout 300 npm ci --no-audit --no-fund) && echo "$LOCK_HASH" > "$STAMP"
  fi
  if [ "$(cat "$STAMP" 2>/dev/null)" = "$LOCK_HASH" ]; then ok "textbook npm ci"; else fail "textbook npm ci 실패(로그 참고)"; fi
fi

# 8. 이후 셸 명령이 쓸 환경 변수(SessionStart 훅의 CLAUDE_ENV_FILE)
if [ "$MODE" = hook ] && [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  {
    echo "export NODE_PATH=\"$GLOBAL_ROOT\""
    [ -n "$BROWSERS_PATH" ] && echo "export PLAYWRIGHT_BROWSERS_PATH=\"$BROWSERS_PATH\""
    echo "export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1"
    echo "export PATH=\"$CARGO_BIN:\$PATH\""
    echo "export DOTNET_CLI_TELEMETRY_OPTOUT=1"
    echo "export DOTNET_NOLOGO=1"
    echo "export WZH_P3_TEST_DATABASE_URL=\"$PG_URL_P3\""
  } >> "$CLAUDE_ENV_FILE"
fi

ELAPSED=$(( $(date +%s) - START ))
echo "[클라우드 준비] ${ELAPSED}초, 성공 ${#OK[@]}개, 실패 ${#FAIL[@]}개 (자세한 로그: $LOG)"
for item in "${OK[@]}"; do echo "  ok   $item"; done
for item in "${FAIL[@]}"; do echo "  실패 $item"; done
if [ "$MODE" = hook ]; then
  echo "[클라우드 세션] CLAUDE.md 규칙 12: 로컬 전용 일(L1 시각 테스트, L2 Windows 실기, L3 시안 선택, L4 이 PC 전용, L5 공개 주소 점검)은 docs/local-queue.md 에 적고 \"이건 로컬에서 해야 합니다\"라고 먼저 알린다. 규칙 13: Computer Use 금지."
  [ "${#FAIL[@]}" -gt 0 ] && echo "[클라우드 준비] 실패 항목은 docs/cloud-setup.md 의 \"실패할 때\"를 보고 고친 뒤 사용자에게 알린다."
fi
exit 0

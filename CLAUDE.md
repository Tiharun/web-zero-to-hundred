# CLAUDE.md — 웹 제로 투 헌드레드

## 목적

프로그래밍 지식 0%인 초보자가 Day 1부터 155 Day까지 막힘 없이 혼자 따라가는 **단일 오프라인 HTML 교재**(`index.html`)를 만든다.

## 스택

- 교재 빌드: Node.js 22 이상(ESM), esbuild 0.28.2, marked 18.1.2, highlight.js 11.12.0.
- 교재 앱: 프레임워크 없는 바닐라 JS. 해시 라우터(`#/day/…`), 진도는 localStorage.
- 콘텐츠: `textbook/content/curriculum.json`과 Markdown(Day 본문·용어·문제 해결·부록).
- 글꼴 서브셋(빌드 필수): Python 3 + fontTools + brotli. 결과는 `textbook/.cache/fonts/`에 캐시한다.
- 테스트: `node:test`. 브라우저 테스트는 **전역 설치한** Playwright 1.63.0과 Chromium을 쓴다. 저장소 package.json에는 Playwright가 없다. 시각 테스트는 pixelmatch 8.0.0·pngjs 7.0.0(devDependencies).
- 배포: push하면 `.github/workflows/deploy.yml`이 테스트 → 빌드 → GitHub Pages. 공개 주소는 `curriculum.json`의 `url`, 공개할 Day 범위는 `textbook/content/published.json`.
- 완성본 코드(`reference/`): P1 정적 사이트, P2 이후는 .NET 10·Rust·PostgreSQL을 쓴다. 필요한 도구와 버전은 `docs/CHECKPOINT.md` 5장을 따른다.
- 산출물 조건: 파일 하나, 외부 요청 0(글꼴·스크립트·이미지 모두 안에 넣는다).

## 명령

`textbook/` 폴더에서 실행한다.

```bash
npm ci
```

```bash
npm run build
```

- 결과는 저장소 루트의 `index.html`이다.
- 옵션: `--check`(검사만), `--allow-missing`(없는 Day는 "준비 중" 화면), `--published`(`published.json` 범위 밖 Day는 "준비 중"), `--notfound`(404.html용), `--content <dir>`, `--out <file>`.
- `npm run build`는 배포본과 같은 규칙(`--published --allow-missing`)으로 저장소 루트 `index.html`을 만든다. 다른 조합은 `node build.mjs <옵션>`으로 직접 실행한다.

```bash
npm test
```

```bash
npm run check -- --allow-missing
```

```bash
npm run test:e2e
```

```bash
npm run test:visual
```

- 375·768·1280 × 라이트·다크 기준 이미지(`tests/visual/baseline/`)와 비교한다. 기준 이미지는 이 PC(Windows)에서만 만들고, 의도한 변경이면 사용자 승인 뒤 `npm run test:visual:update`. 자세한 것은 `tests/visual/README.md`.

```bash
npm run build:site
```

- 배포 묶음 `_site/index.html`·`_site/404.html`을 만든다(git 제외).

```bash
npm run check:site -- https://tiharun.github.io/web-zero-to-hundred/
```

- 전 페이지 점검: 사이트맵의 모든 화면과 404 두 개를 320·375·768·1280·1920px로 열어 렌더·가로 스크롤·콘솔 오류·외부 요청을 본다. 로컬 서버 주소도 된다.
- e2e·시각·전 페이지 점검 전에 `NODE_PATH`를 `npm root -g`의 출력 경로로 맞춘다(`docs/CHECKPOINT.md` 5.2).
- 기준선: `npm test`, `check`, `test:e2e`, `test:visual`이 모두 통과해야 한다. 클라우드 세션은 `test:visual`을 로컬 대기로 넘긴다(규칙 12).

완성본 테스트는 저장소 루트에서 파일 하나씩 실행한다.

```bash
node --test tests/reference/p1.test.mjs
```

홈 시안은 저장소 루트에서 빌드한다. 이 폴더는 로컬 전용이고 git에서 제외되어 있다. Python 3과 fontTools, brotli가 필요하다.

```bash
node design-system/web-zero-to-hundred/prototype/build-home.mjs
```

## 문서 지도

경로와 역할만 적는다. 내용은 각 문서를 연다.

| 문서 | 경로 | 역할 |
|---|---|---|
| 재개 안내 | `docs/CHECKPOINT.md` | 현재 위치, 환경 준비, 재개 순서, 확정 결정. 새 세션이 먼저 읽는다 |
| PRODUCT | `PRODUCT.md` | 사용자, 목적, 성공 기준, 브랜드 약속, 제품 원칙, 접근성 |
| DESIGN | `DESIGN.md` | 색·글꼴·간격·모서리·깊이·모션 토큰과 Named Rules. 시각 값의 유일한 기준 |
| specs | `docs/superpowers/specs/2026-11-01-web-zero-to-hundred-design.md` | 원 설계서. 교재 전체의 최상위 기준 |
| specs | `docs/superpowers/specs/2026-11-11-textbook-redesign-design.md` | 교재 디자인 개편 설계서 |
| specs | `docs/superpowers/specs/2026-11-12-unified-roadmap-design.md` | 통합 로드맵: 작업 방식(Native), 마일스톤 M0~Q5와 완료 기준. 다음 할 일은 여기 11장 |
| plans | `docs/superpowers/plans/2026-11-12-m0-skeleton-deploy.md` | M0 계획서(골격·배포, 완료) |
| plans | `docs/superpowers/plans/2026-11-01-web-zero-to-hundred.md` | 구현 계획서(Task 1~37) |
| brief | `design-system/web-zero-to-hundred/pages/home.md` | 홈 화면 brief: 섹션, 우선순위, 상태, 지키는 선 |
| 콘텐츠 규칙 | `docs/CONTENT-GUIDE.md` | Day 본문·용어·문제 해결 작성 규칙과 리뷰 체크리스트 |
| 외부 사실 | `docs/research/external-facts.md` | 버전·설치 명령·URL과 출처. 이런 값은 여기서만 인용한다 |
| 라이선스 | `THIRD-PARTY-NOTICES.md` | 제3자 글꼴·라이브러리의 라이선스와 넣는 방식 |
| 기본 작업 규칙 | `docs/basic-work-rules.md` | 작업 순서(시작·조사·구현·실행·보고)마다 지킬 규칙. 시간 낭비 없이 실행하는 기준(4절) |
| 로컬 대기 | `docs/local-queue.md` | 클라우드 세션이 넘긴 로컬 전용 일(L1~L5)의 대기·완료 표. 로컬 세션이 시작할 때 읽는다(규칙 12) |
| 클라우드 환경 | `docs/cloud-setup.md` | 클라우드 세션 도구 준비(`scripts/cloud-setup.sh`, SessionStart 훅), 환경 설정, 실패할 때 할 일 |
| 테스트 오프로드 | `docs/cloud-offload.md` | 테스트를 로컬·클라우드 어디서 돌릴지 판정, 보내기·회수 절차. 이 프로젝트 적용은 아래 규칙 10. 로컬 세션이 무거운 테스트를 보낼 때 쓴다 |
| 진행 기록 | `docs/checkpoint/workspace/` | 진행 기록(`progress.md`), 판정(`rulings.md`), Task별 지시문·보고서 |
| 검증 기록 | `docs/verification/` | Day 묶음마다 직접 따라 해 본 결과 |
| 디자인 리서치 | `design-system/web-zero-to-hundred/research.md` | 팔레트·글꼴 비교 자료. 결정 문서가 아니다 |
| DB 검색 원본 | `design-system/web-zero-to-hundred/MASTER.md` | 검색 도구 출력 원본. 결정 문서가 아니며 DESIGN.md와 다르다 |
| 보관본 | `docs/checkpoint/CHECKPOINT-2026-11-06.md`, `CHECKPOINT-2026-11-05.md` | 이전 체크포인트(Subagent 방식 시절). 최신과 다르면 무시한다 |
| GLOSSARY | 없음 | 프로젝트 용어집은 아직 없다. `textbook/content/glossary/`는 교재 안의 용어 사전이다 |
| adr | 없음 | 결정 기록은 `rulings.md`와 CHECKPOINT 3장에 있다 |

여러 문서의 내용이 서로 다르면 이 순서로 따른다.

1. 시각 값은 `DESIGN.md`를 따른다.
2. 홈 화면의 구성은 `pages/home.md`를 따른다.
3. 교재 범위와 기능은 원 설계서를 따른다.

## 코드 위치

- 빌드: `textbook/build.mjs`, `textbook/lib/`(조립·검증·Markdown·용어, `site.mjs` 사이트맵·아이콘 채우기·파비콘, `styles.mjs` 스타일 순서·토큰 검사, `fonts.mjs` 글꼴 서브셋, `figures.mjs` 그림 등록표 id 읽기)
- 앱: `textbook/src/app/`(`main.js`, `router.js`, `progress.js`, `storage.js`, `search.js`, 모션 도우미 `motion.js`, `views/`, 아이콘 `views/icons.js`, 토스트 `views/toast.js`, 보상 사건 계산 `reward.js`, 보상 Modal `views/rewardmodal.js`, 용어 서랍 `views/termdrawer.js`, 그림 틀 공용 부품 `views/figure.js`), 그림 모듈 `textbook/src/figures/`(등록표 `index.js`)
- 스타일·틀: `textbook/src/styles/`(`tokens.css` → `base` → `shell` → `components` → `home` → `day` → `pages` → `figures` → `print` 순서로 합친다), `textbook/src/template.html`
- 테스트: `tests/unit/`, `tests/build/`, `tests/e2e/`, `tests/visual/`, `tests/reference/`, 도우미 `tests/helpers/`(정적 서버, 브라우저, `site-check.mjs`), 픽스처 `tests/fixtures/`
- 배포: `.github/workflows/deploy.yml`, 공개 범위 `textbook/content/published.json`

## 규칙

### 1. 색과 글꼴은 DESIGN.md 안에서만 쓴다

- 색·글꼴·크기·간격·모서리·그림자·모션 값은 DESIGN.md의 토큰(`var(--…)`)으로만 쓴다.
- 토큰 블록 밖에 색 값이나 `font-family`를 직접 쓰지 않는다.
- 새 값이 꼭 필요하면 먼저 DESIGN.md를 고칠 안을 사용자에게 보여 주고 승인을 받는다. 그다음 코드를 고친다.
- Named Rules(One Pink, Real Progress 등)를 어기는 표현을 만들지 않는다.

### 2. 사이트 이름과 주소는 한 곳에서 관리한다

- 사이트 이름의 기준은 `textbook/content/curriculum.json`의 `title` 하나다. 앱은 실행할 때 이 값을 쓴다(`views/shell.js`, `main.js`).
- `template.html`의 `<title>`과 `.brand` 글자는 스크립트가 돌기 전에 보이는 대체값이다. 이름을 바꿀 때 같이 맞춘다.
- 공개 주소는 같은 파일의 `url` 키 하나다(404 빌드의 홈 링크, `check:site`의 기준). 코드에 직접 쓰지 않는다.

### 3. 공용 컴포넌트를 다시 쓴다

- 화면을 만들 때는 먼저 `textbook/src/app/views/common.js`를 쓴다(`h`, `meter`, `breadcrumb`, `card`, `primaryButton`, `textLink`, `chips`, `notice`, `lockScreen`, `notFoundScreen`, `minutesText` 등). 아이콘은 `views/icons.js`(`icon`, `px`).
- 모양은 DESIGN.md Components에 정의된 부품을 따른다.
- 같은 모양을 새로 만들지 않는다. 없는 부품이 필요하면 공용 위치에 추가한다.

### 4. 완료를 말하기 전에 증거를 보인다

- 실제로 돌린 테스트 명령과 그 출력(통과 수, 실패 내용)을 보고에 넣는다.
- 화면을 바꿨다면 스크린샷을 보인다. 375·768·1280 세 폭에서 찍고, 라이트·다크를 모두 확인한다(`npm run test:visual`이 같은 조건이다).
- 직접 확인하지 못한 것(다른 브라우저, 실기기, 화면 낭독기 등)은 "확인하지 못함"이라고 적는다.
- Playwright는 `file:` 주소를 쓸 수 없다. 로컬 서버(`127.0.0.1`)로 띄워 확인한다.

### 5. 지켜 온 작업 규칙

- 버전·명령·URL 같은 외부 사실은 `external-facts.md`에 있는 값만 쓴다. 없으면 그 문서를 먼저 고친다.
- 실행 방식은 Native다: `executing-plans`로 한 세션이 한 마일스톤을 끝까지 한다(통합 로드맵 10장). 서브에이전트와 자식 세션을 쓰지 않고, 구현·리뷰·조사는 나누지 않는다.
- 실행 위치는 혼합이다(사용자, 2026-11-29): M14 다음부터 마일스톤은 사용자가 만든 클라우드 세션이 하고, Windows가 있어야 하는 일만 로컬 세션이 모아서 한다. 기준은 통합 로드맵 10.1절, 지킬 것은 규칙 12·13이다.
- 작업 에이전트는 공유 문서(`external-facts.md`, `CONTENT-GUIDE.md`, `_outline.md`, 기존 용어집)를 고치지 않는다. 새로 확인한 사실은 자기 검증 기록에 적는다.
- 커밋과 push는 요청이 있을 때만 한다. 커밋할 때는 Task에 해당하는 경로만 고른다.
- 저장소 파일에 모델 식별자나 개인정보를 쓰지 않는다.
- 게임 어휘(퀘스트, 월드, 레벨, XP)는 라벨에만 쓴다. 지어낸 수치(연속 학습일, 순위, 후기)는 넣지 않는다.

### 6. 반응형 레이아웃

- 모든 화면은 DESIGN.md Layout의 **The Fluid Rule**을 따른다. 320px(WCAG 1.4.10 Reflow)부터 넓은 화면까지 한 마크업으로 맞추고, 가로 스크롤은 0이다.
- 폭은 고정 px 대신 `%`·`minmax()`·`max-width`·컨테이너 쿼리로 정한다. 바뀌는 지점은 DESIGN.md의 브레이크포인트·컨테이너 쿼리 표의 값만 쓴다.
- 화면을 바꿨으면 3폭 × 2테마 시각 테스트와 5폭 전 페이지 점검(`check:site`)을 통과해야 완료다.

### 7. 미루지 않는다

- 작업 중에 찾은 작은 문제는 그 작업 안에서 고친다. "보류"로 남기지 않는다.
- 최종 검토의 Minor도 같다. 스킬(executing-plans 등)이 "deferred minors"로 넘기라고 해도 이 규칙이 우선한다. 찾은 즉시 재현 테스트 → 수정 → 전체 테스트로 끝낸다.
- 다른 마일스톤의 화면이 있어야 할 수 있는 일은 그 자리에서 통합 로드맵 11장의 해당 행에 `(Mn에서 넘김: …)`으로 적는다. 대화나 원장에만 남기지 않는다.
- 계정·되돌릴 수 없는 일(이력 재작성, force push, 결제)처럼 사용자 결정이 필요한 것만 멈추고, 그 절차를 알려 준다.

### 8. 보안: 공개 저장소에 올리지 않는 것

이 저장소는 GitHub에 공개된다. 한 번 push한 것은 지워도 이력·복제본에 남는다고 본다.

- 비밀값(비밀번호, API 키, 토큰, 연결 문자열, 인증서·개인 키)은 커밋하지 않는다. `.env`·`appsettings.*.local.json`·user-secrets에 두고, 저장소에는 자리표시 값만 든 `.env.example`만 둔다.
- 개인정보(실명, 이메일, 전화번호, 로컬 사용자 경로 `C:\Users\…`, 계정 화면이 찍힌 스크린샷)를 파일·커밋 메시지에 넣지 않는다. 검증 스크린샷은 교재 화면만 찍는다.
- 쿠키·세션 상태(Playwright `storage-state`, `.har`), 로컬 DB(`*.db`, `*.sqlite`), 생성물·캐시, 로컬 도구 작업 공간(`.superpowers/`, `.claude/settings.local.json`, `design-system/…/prototype/`)은 `.gitignore`로 막는다.
- 새 도구나 기능이 로컬 파일을 만들면, 그 파일을 만들기 전에 루트 `.gitignore`에 규칙을 먼저 추가한다. `.git/info/exclude`는 이 PC에만 적용되므로 공유해야 할 규칙은 거기에 두지 않는다.
- 커밋 전에 `git status --short`와 `git diff --cached --stat`으로 올라갈 파일을 확인하고, 아래 검사가 아무것도 출력하지 않아야 커밋한다.

```bash
git diff --cached -U0 | grep -nE '(AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_|sk-[A-Za-z0-9_-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[baprs]-|AIza[0-9A-Za-z_-]{35})'
```

- 테스트용 비밀번호는 테스트 코드 안에서 매번 만들거나(`newPassword()`) 누가 봐도 가짜인 값(`change-me-…`)만 쓴다.
- 비밀값을 이미 push했다면 지우는 것만으로 끝나지 않는다. 먼저 그 키를 폐기·재발급하고, 이력 정리는 사용자 승인 뒤에 한다.

### 9. 기본 작업 규칙

- `docs/basic-work-rules.md`를 따른다. 1~5절은 작업 단계(시작 → 조사 → 구현 → 실행 → 보고)에 들어갈 때 그 절을 확인하고, 0·6·7절은 해당할 때마다, 8절은 답을 보내기 전에 확인한다.
- 이 파일의 프로젝트 규칙과 다르면 이 파일이 먼저다(예: 브라우저 테스트는 `basic-work-rules.md` 7절의 도구보다 저장소의 `tests/helpers/browser.mjs`를 쓴다).
- 시간 낭비를 막는 기준(4절)을 매번 지킨다.
  - 실행 전에 예상 시간과 근거를 말한다. 근거는 `docs/CHECKPOINT.md` 0장 기준선의 실측 시간(예: e2e 277개 약 2.5분, `check:site` 5폭 약 30초)과 테스트 개수다.
  - 2분 넘는 명령은 `run_in_background`로 돌린다. 고정 `sleep`이나 넉넉한 타이머로 기다리지 않는다. 기다리는 동안 다음 단계를 준비한다.
  - 예상 시간의 1.5배가 지나면 바로 출력과 프로세스를 본다. 멈췄으면 기다리지 않고 원인을 찾는다.
  - 실패하면 로그·캡처부터 보고, 실패한 항목만 다시 돌린다. 같은 방법이 2번 실패하면 방법을 바꾼다.

### 10. 검증은 증명할 수 있는 가장 싼 수단으로

- 작업·테스트·시험·측정은 증명할 수 있는 가장 싼 수단으로 확인한다. 비용은 코드 읽기 < 타입 검사 < 단위 테스트 < e2e 순이다(시각 비교·전 페이지 점검은 e2e와 같은 브라우저 비용이다). 싼 수단으로 증명되는 것을 비싼 수단으로 다시 확인하지 않는다.
  - 이 프로젝트에는 타입 검사 단계가 없다(바닐라 JS, `tsconfig`·`jsconfig` 없음). 그다음 싼 수단은 단위·빌드 테스트다.
- 층마다 맡는 것이 정해져 있다. 한 사실은 한 층에서만 증명한다(자세한 표는 통합 로드맵 8장).
  - **로직**(진도·해금·레벨·검색·라우터·보상 사건 계산, 빌드 검증)은 단위·빌드 테스트(`node:test`, `tests/unit/`·`tests/build/`)로 본다.
  - **페이지 동작**(클릭·키보드·포커스·저장·화면 전환·콘솔 오류)은 Playwright e2e(`tests/e2e/`)로 본다. 로직의 경계값을 e2e에서 다시 세지 않는다. e2e는 그 값이 화면에 이어지는지 대표 한 경우만 본다.
  - **시각 품질**은 375·768·1280 × 라이트·다크 스크린샷 대조(`tests/visual/`, pixelmatch)로 본다. 시각 테스트로 동작을 확인하지 않는다.
- 순서: 바꾼 부분과 관련된 테스트 파일 하나 → 그 층 전체 → 마지막에 기준선(`npm test`, `check`, `test:e2e`, `test:visual`)을 1회. 그 뒤로 바뀐 것이 없으면 다시 돌리지 않는다. 클라우드 세션의 기준선은 `test:visual`을 뺀 셋과 로컬 `_site`의 `check:site`이고, `test:visual`은 로컬 대기(L1)로 넘긴다.
- 어디서 돌릴지는 지금 세션이 클라우드인지 로컬인지에 따라 아래 표로 정한다(규칙 12). 로컬 세션이 무거운 실행을 클라우드로 보낼 때는 `docs/cloud-offload.md` 절차와 통합 로드맵 8.2절의 값을 쓴다.

| 실행 | 이 PC 기록(M14) | 클라우드 세션에서 | 로컬 세션에서 |
|---|---|---|---|
| `npm test`, `npm run check`, 테스트 파일 하나, 실패한 테스트 디버깅 | test 30초, check 5초 | 그 세션에서 | 그 세션에서 |
| `npm run test:e2e` 전체 | 277개 152초, 메모리 최대 +6.12 GB | 그 세션에서 | 그 세션에서(사용자 결정, 2026-11-29: 실측을 보고 로컬 유지) |
| e2e 3회 이상 반복(불안정 테스트 찾기, 고쳐졌는지 확인) | — | 그 세션에서 | `cloud-offload.md` 절차로 클라우드에 보낸다 |
| `npm run check:site` (로컬 `_site`) | 5폭 28초, +0.49 GB | 그 세션에서 | 그 세션에서 |
| `npm run test:visual`, `test:visual:update` | 228개 217초, +1.95 GB | **하지 않는다** → 로컬 대기 L1 | 그 세션에서(Windows 기준 이미지) |
| `npm run check:site -- <공개 주소>` | — | **하지 않는다** → 로컬 대기 L5 | 그 세션에서 |
| 사용자에게 보여 줄 스크린샷 | — | Playwright로 찍어 보인다(리눅스 렌더링이라고 밝힌다) | 그 세션에서 |
| `tests/reference/` 완성본 테스트(P1·P2·P3·SP) | — | 그 세션에서(도구 준비는 통합 로드맵 10.1절) | 이 PC에 도구가 없으면 클라우드 세션 몫 |

- 기준선 실행마다 소요 시간을 기록해 보고한다. 로컬 세션은 메모리 최대 증가량도 기록한다(측정 방법은 통합 로드맵 8.2절).

- 테스트 중에 git 히스토리를 읽는 것은 없다[측정: `tests/`·`textbook/lib/` grep]. 그래서 히스토리 없는 스냅샷으로도 돈다.

### 11. 선택지를 고르는 시안 페이지

디자인·문안·부품·그림 방식처럼 사용자가 여러 안 중에서 골라야 하는 사안은 시안 페이지로 보여 준다. 페이지는 고르기 쉽고, 고른 결과를 한 번에 복사해 AI 작업자에게 붙여 넣을 수 있게 만든다.

- 위치: `design-system/web-zero-to-hundred/prototype/`(git 밖). `127.0.0.1` 로컬 서버나 앱 안 브라우저로 열어 보여 준다. 그래서 시안을 보여 주고 고르게 하는 일은 로컬 전용(L3)이다. 클라우드 세션에서 고를 사안이 생기면 규칙 12대로 알린다.
- 사안(결정할 항목)마다 번호를 붙이고, 그 안의 선택지를 나란히 놓는다. 선택지마다 짧은 id(`A`·`B`·`C`), 이름, 다른 안과의 차이 한 줄을 붙인다.
- 추천안에는 "추천" 표시와 이유 한 줄을 붙인다. 페이지에 "추천안 모두 고르기" 버튼을 둔다.
- 선택지 카드 전체를 눌러 고른다(사안마다 라디오 그룹, 키보드로도 고를 수 있게). 고른 상태가 한눈에 보인다. 사안마다 메모 칸을 둔다(비워도 된다).
- 화면 시안은 실제 크기로 보여 준다. 375·768·1280 폭과 라이트·다크를 같은 페이지에서 바꿔 볼 수 있게 한다.
- `DESIGN.md`에 없는 값을 쓰는 선택지에는 "새 값" 표시와 그 값을 적는다. 고르면 규칙 1대로 `DESIGN.md` 수정안부터 승인받는다.
- 화면 아래에 고정된 "선택 복사" 버튼을 둔다. 누르면 모든 사안의 선택을 아래 형식의 일반 텍스트 하나로 클립보드에 복사한다. 고르지 않은 사안은 `미선택`으로 넣어 빠진 것이 보이게 한다. 복사가 막힌 환경을 위해 같은 텍스트를 읽기 전용 텍스트 상자에도 보여 준다.

```text
[시안 선택] <시안 이름> (<시안 파일 경로>)
1. <사안 이름>: B <선택지 이름>
   메모: <메모>
2. <사안 이름>: 미선택
```

- 사용자가 붙여 넣은 이 텍스트를 받으면 사안마다 고른 안을 그대로 반영한다. `미선택`이나 메모의 질문은 반영 전에 묻는다.

### 12. 클라우드 세션은 로컬에서 해야 하는 일을 먼저 알린다

사용자는 클라우드 세션에서 마일스톤을 진행한다(사용자, 2026-11-29). 사용자가 잊고 있어도 세션이 먼저 "로컬에서 해야 한다"고 말해야 한다. 자세한 기준은 통합 로드맵 10.1절이다.

- 세션을 시작하면 지금 위치부터 확인한다. 환경 변수 `CLAUDE_CODE_REMOTE`가 `true`면 클라우드 세션이고, 없고 운영체제가 Windows면 로컬 세션이다.
- 클라우드 세션은 SessionStart 훅의 `[클라우드 준비]` 요약(성공·실패 수)을 첫 응답에서 한 줄로 알리고, 실패가 있으면 `docs/cloud-setup.md` 4절대로 처리한다.
- 로컬 전용 일(클라우드에서 하지 않는다):
  - **L1** 시각 테스트 비교와 기준 이미지 갱신(`test:visual`, `test:visual:update`)
  - **L2** Windows 실기 확인: 교재가 안내하는 Windows 11 화면·메뉴 문구, PowerShell 5.1 출력, 설치 프로그램, SmartScreen·UAC, Edge·VS Code 화면, Windows 경로·레지스트리를 다루는 코드
  - **L3** 시안 선택 페이지를 보여 주고 고르게 하기(규칙 11)
  - **L4** 이 PC에만 있는 것: 설치된 앱, 로그인된 브라우저, 저장소에 없는 `.env`·비밀값, 실제 GPU·화면 낭독기·휴대폰 실기기
  - **L5** 공개 주소 전 페이지 점검(`check:site -- <공개 주소>`)
- 클라우드 세션에서 위 일을 만나면:
  1. 흉내 내거나 건너뛰지 않는다. 리눅스 결과로 "확인했다"고 쓰지 않는다.
  2. `docs/local-queue.md`의 "대기" 표에 한 행을 더한다(번호, 마일스톤, L 종류, 무엇을, 왜, 로컬 절차, 관련 커밋).
  3. 바로 사용자에게 이 형식으로 말한다: **"이건 로컬에서 해야 합니다: <무엇>. 이유: <L 종류와 한 줄>. `docs/local-queue.md` <번호>에 절차를 적었습니다."**
  4. 클라우드에서 할 수 있는 나머지는 이어 한다. 로컬 결과가 있어야만 진행되면 거기서 멈추고 그렇게 말한다.
  5. 마일스톤 보고는 "클라우드 부분 완료, 로컬 대기 n건(번호)"으로 나눈다. 로컬 대기가 남았으면 "완료"라고 하지 않는다. `progress.md`에는 `Mn: cloud complete (local pending: #…)`로 적는다.
- 로컬 세션은 시작할 때 `git pull`로 배포 브랜치를 맞추고 `docs/local-queue.md`의 대기 항목을 종류별로 묶어 처리한다. 끝난 항목은 "완료" 표로 옮기고 결과를 적는다.
- 브랜치: 배포 브랜치는 `claude/gifted-goldberg-u1f9c6` 하나다(push하면 Pages 배포). 클라우드 세션은 자기 작업 브랜치에 커밋하고, 마일스톤을 마치면 사용자 확인을 받아 배포 브랜치에 병합·push한다. force push는 하지 않는다. 마일스톤은 한 번에 하나만 진행한다.

### 13. 화면 조작에 Computer Use를 쓰지 않는다

사용자 결정(2026-11-29): Computer Use(`mcp__computer-use__*` 도구, 데스크톱 화면을 찍고 클릭하는 방식)는 느리고 답답하므로 **어떤 세션에서도 쓰지 않는다**. 사용자가 다시 허락하기 전까지 예외는 없다.

- 명령으로 확인되는 것(버전, 설치 여부, 명령 출력·오류 문구, 파일·레지스트리)은 PowerShell로 확인한다.
- 웹 화면(교재, 브라우저에서 여는 페이지)은 Playwright(`tests/helpers/browser.mjs`)나 앱 안 브라우저 도구로 확인한다.
- 그 밖의 Windows 화면(설치 마법사, Windows 설정, SmartScreen·UAC 창, VS Code 메뉴 등)은 사용자에게 단계별 절차를 준다. 어디를 열고 무엇을 누르며 무엇이 보여야 하는지 적고, 사용자가 보고 알려 준 결과를 기록한다(전역 규칙 5장 확인 절차 안내 방식).

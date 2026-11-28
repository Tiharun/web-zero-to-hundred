# 통합 로드맵 — 설계서

- 작성일: 2026-11-12 · 상태: 사용자 검토 대기
- 이 문서가 하는 일: 여러 세션에 나뉘어 있던 두 흐름(본문 작성, 디자인 개편)을 하나로 합치고, 교재 사이트를 100% 완성할 때까지의 구조·검증·마일스톤을 정한다.
- 근거 표시: **[측정]** 이 저장소·PC에서 직접 확인 / **[검색]** 출처 링크 있음(맨 끝) / **[선택]** 이 설계서에서 정한 값 / **[추측]** 확인 전.

## 1. 문서 관계

| 문서 | 이 설계서와의 관계 |
|---|---|
| `DESIGN.md` | 시각 값의 유일한 기준. 이 설계서는 값을 다시 정하지 않는다 |
| `design-system/web-zero-to-hundred/pages/home.md` | 홈 구성의 기준. 그대로 따른다 |
| 원 설계서(2026-11-01) | 교재 범위·기능·콘텐츠 형식의 기준. 그대로 따른다 |
| 개편 설계서(2026-11-11) | 3~10장(뼈대, 가독성, 부품, 모션, 그림, 접근성, 성능)은 세부 기준으로 유지한다. **12장 구현 순서(자식 세션, 단계 A~E)는 이 설계서 11장이 대체한다** |
| 계획서(2026-11-01) T16~T37 | 남은 작업 내용은 유지한다. **실행 방식과 순서는 이 설계서가 대체한다**(12장 대응표) |
| `docs/CHECKPOINT.md` 3장 "Subagent 방식", 7·8장 | 이 설계서 10장이 대체한다. M0에서 문서를 고친다 |
| `docs/basic-work-rules.md` | 모든 작업 단계의 기본 규칙. 이 설계서 10장이 따른다(사용자, 2026-11-28) |
| `docs/cloud-offload.md` | 테스트 실행 위치(로컬·클라우드)와 보내기·회수 절차. 이 설계서 8.2절이 이 프로젝트에 적용한다(사용자, 2026-11-28) |
| `rulings.md` R1~R62 | 유지한다. 실행 방식에 관한 판정(병렬, NO GIT, 동시 실행 수, 모델 배정)만 효력을 잃는다 |

## 2. 이번에 확정한 결정 (사용자, 2026-11-11~12)

1. **작업 방식은 Native**: superpowers `executing-plans`로, 에이전트나 세션을 나누지 않고 한 세션이 한 마일스톤을 끝까지 한다.
2. **배포는 GitHub Pages**.
3. **범위는 155 Day 전부**와 사이트 전체.
4. **스크린샷 대조**: 375·768·1280 폭. 눈으로 대조한 뒤 승인된 화면을 기준 이미지로 저장하고 이후 자동 비교한다.
5. **접근안은 제자리 개편**: 기존 빌드·로직·테스트를 유지하고 스타일과 화면을 마일스톤마다 교체한다. 홈은 승인된 시안 코드를 옮겨 온다.
6. **진도 내보내기·불러오기**(다른 컴퓨터에서 이어 하기)는 필수 기능이다. 이미 설정 화면에 있다[측정: `views/settings.js`, e2e 2개]. 유지하고 새 디자인을 입히며 배포본에서 왕복을 확인한다.
7. 본문은 묶음마다 **작성 세션과 리뷰·수정 세션을 나눈다**.
8. P2·P3·SP에도 **핵심 그림을 최대 6개씩** 넣는다. "모든 Day 전용 그림"은 계속 보류한다.
9. Rust·PostgreSQL·Docker 같은 **도구 설치는 사용자 승인 뒤**에 한다.
10. **게임 틀**(사용자, 2026-11-13): 게임 느낌을 더 살린다. 화면의 틀(머리·진행 표시·조작 부품·아래쪽)은 게임 UI처럼, 글 열은 반듯한 교재처럼 둔다. 기준은 `DESIGN.md` 개요의 The Game Frame Rule이고, 이후 마일스톤의 새 화면·부품도 이 규칙으로 만든다.
11. **검증 비용·테스트 오프로드·시안 선택 페이지**(사용자, 2026-11-28): 검증은 증명할 수 있는 가장 싼 수단으로 하고(8.1), 테스트 실행 위치는 `docs/cloud-offload.md`로 정하며(8.2), 작업은 `docs/basic-work-rules.md`를 따르고, 선택지를 고르는 시안은 한 번에 복사할 수 있는 선택 페이지로 보여 준다(10장).

## 3. 현재 상태 [측정, 2026-11-12, `f898950`]

- 본문: P1 Day 1~30 리뷰 통과. P2 Day 1~10 리뷰 통과. P2 Day 11~20은 본문·문제 해결 모음·검증 기록이 커밋되어 있으나(`8e87d42`) 진행 기록에 리뷰 줄이 없다. P2 Day 21 이후, P3, SP, 부록(설치·단축키·로드맵), README, HANDOFF는 없다.
- 완성본 코드 4개와 개요 4개는 리뷰 통과. `curriculum.json`에 Day 155개가 병합되어 있다.
- 디자인: `PRODUCT.md`, `DESIGN.md`, `home.md` 확정. 홈 시안 승인(로컬 전용 폴더). 앱 코드(`textbook/src`)는 옛 디자인 그대로다.
- 기준선(인계 시점 기록): 단위·빌드 168, e2e 26. M0에서 다시 실행해 확인한다.
- 저장소는 공개 상태이고 GitHub Pages는 꺼져 있다. 브랜치는 `claude/gifted-goldberg-u1f9c6` 하나다.
- 이 PC의 도구: 전역 Playwright 1.63.0은 설치되어 있다. Rust·wasm-bindgen·PostgreSQL은 설치되어 있지 않았고 Docker Desktop은 꺼져 있었다(2026-11-07 기록, E1에서 재확인).

## 4. 전역 제약

1. **토큰만 쓴다.** 색·글꼴·크기·간격·모서리·턱·모션 값은 `DESIGN.md`의 토큰(`var(--…)`)으로만 쓴다. 빌드 테스트가 토큰 파일 밖의 색 값(`#hex`, `rgb(`, `hsl(`)과 `font-family` 선언을 오류로 막는다. 새 값이 필요하면 `DESIGN.md` 수정안을 먼저 승인받는다.
2. **사이트 이름과 주소는 한 곳.** `textbook/content/curriculum.json`의 `title`(이름)과 `url`(공개 주소, M0에서 추가) 두 키가 유일한 원천이다. `template.html`의 `<title>`·`.brand` 대체값과 메타 태그는 빌드가 이 값으로 채운다. 코드와 본문에 이름·주소를 직접 쓰지 않는다. 빌드 테스트가 다른 곳의 주소 문자열을 막는다.
3. **파일 하나, 외부 요청 0건.** `index.html`을 더블클릭해도 동작한다. 글꼴·스크립트·그림은 모두 안에 넣는다.
4. **Named Rules를 지킨다.** One Pink, Paper Check, Real Progress, Label-Only Pixel, One Big Number, Solid Ledge, Press, Two Icon, Tooltip Raise, Fluid, Game Frame.
5. **지어낸 수치를 넣지 않는다.** 화면의 모든 숫자는 진도 데이터에서 계산한다.
6. **외부 사실은 `docs/research/external-facts.md`에서만 인용한다.** 없으면 그 문서를 먼저 고친다.
7. 저장소 파일에 모델 식별자와 개인정보를 쓰지 않는다. 커밋과 push는 사용자가 요청할 때만 한다.
8. **반응형.** 모든 화면은 `DESIGN.md` Layout의 The Fluid Rule을 따른다: 320px(WCAG 1.4.10 Reflow)부터 넓은 화면까지 한 마크업, 정해진 브레이크포인트·컨테이너 쿼리만, 가로 스크롤 0. 화면을 바꾼 마일스톤은 320·375·768·1280 전 페이지 점검(`npm run check:site`)과 3폭 × 2테마 시각 테스트를 통과해야 끝난다.
9. **미루지 않는다.** 마일스톤 중에 찾은 작은 문제는 그 마일스톤 안에서 고친다. 다른 마일스톤의 화면이 있어야 할 수 있는 일은 그 자리에서 이 설계서 11장의 해당 행에 "(Mn에서 넘김: …)"으로 적는다. 보류 목록에만 남기지 않는다.

## 5. 컴포넌트 구조

의존 방향은 화면 → 공용 → 로직 한 방향이다. 로직은 DOM을 쓰지 않는다.

| 층 | 파일 (`textbook/src/app/` 기준) | 책임 | 상태 |
|---|---|---|---|
| 로직 | `progress.js`, `storage.js`, `router.js`, `search.js` | 진도·해금·저장·검색·경로. 순수 함수 | 유지 |
| 로직 | `level.js` | XP·레벨 계산(DESIGN.md HUD 공식) | 신규 |
| 로직 | `trail.js` | 월드맵 뱀 배치 좌표와 경로 계산 | 신규 |
| 공용 | `views/common.js` | `h`, `meter`, `breadcrumb`, `linkButton`, `lockScreen`, `minutesText` + 카드, 주 버튼, 칩, 알림 상자 | 확장 |
| 공용 | `views/icons.js` | 선 아이콘, 도트 아이콘(격자 문자열 → SVG) | 신규 |
| 공용 | `views/overlay.js` | Drawer, Modal, Dropdown. `<dialog>` 기반, 포커스 복귀, `closedby` 대체 | 신규 |
| 공용 | `views/toast.js` | 업적 토스트(`role="status"`) | 신규 |
| 공용 | `motion.js` | 동작 줄이기 감지, Reveal, stagger, Tilt, Magnetic, Shake, 세션 1회 기록, 화면 전환 래퍼 | 신규 |
| 화면 | `views/shell.js` | 상단 바, 사이드바, 서랍, 테마·월드 메뉴 | 개편 |
| 화면 | `views/home.js` + `views/hud.js`, `views/worldmap.js` | 홈 조립, 레벨 패널, 지도 | 개편·신규 |
| 화면 | `views/day.js` + `views/questlog.js` | Day 읽기·조작, 퀘스트 로그 | 개편·신규 |
| 화면 | `views/project.js`, `views/page.js`, `views/search.js`, `views/settings.js` | 월드, 부록, 검색, 설정 | 개편 |
| 그림 | `views/figure.js`, `src/figures/<id>.js` | 그림 틀, 그림마다 `mount(el, { reducedMotion }) → dispose()` | 신규 |
| 스타일 | `src/styles/` (`tokens`, `base`, `shell`, `components`, `home`, `day`, `pages`, `figures`, `print`) | 빌드가 이 순서로 이어 붙인다. 토큰은 `tokens.css`에만 둔다 | `styles.css` 분리 |
| 빌드 | `build.mjs`, `lib/` + `lib/fonts.mjs`, `lib/figures.mjs` | 글꼴 서브셋·내장, `:::figure` 검증과 그림 코드 묶기 | 확장 |

규칙:
- 화면 파일은 조립만 한다. 같은 모양이 두 화면에 필요하면 공용으로 올린다.
- 화면 함수의 입력은 `ctx`(`cur`, `prog`, `now`, `store`, 갱신 함수)뿐이다.
- 글꼴 원본과 OFL 문서는 저장소에 둔다(`textbook/fonts/`). 서브셋 도구와 캐시 방식은 M1 계획에서 실측으로 정한다(시안은 Python fontTools를 썼다[측정]).

## 6. 데이터 흐름

**빌드 시점**
`curriculum.json` + Markdown → `lib/` 검증(섹션 순서, 블록 짝, 내부 링크, 용어 중복, `:::figure`의 id·캡션·대체 설명) → Day HTML(`<template>`), 검색 색인, 글꼴, 그림 코드, 앱 스크립트, 스타일을 `index.html` 하나에 넣는다. 검증 실패는 빌드 중단이다.

**실행 시점**
1. `main.js`가 내장 데이터 `cur`과 저장소의 진도를 읽고 `normalizeProgress`로 정리해 `prog`를 만든다.
2. 해시가 바뀌면 `router`가 경로를 정하고 화면 함수가 `ctx`만 보고 본문을 그린다.
3. 사용자가 누르면 `progress.js`의 순수 함수가 새 `prog`를 돌려준다 → 저장 → 셸과 본문을 다시 그린다.
4. 레벨·XP·지도 상태·"오늘"은 저장하지 않고 매번 `prog`에서 계산한다.
5. 완료 전후의 `prog`를 비교해 보상 사건(Day 완료, 레벨업, 월드 클리어, 해금)을 만들고 토스트·Modal에 넘긴다.
6. 저장 위치: 진도는 `localStorage` `wzh:v1:progress`, 테마는 기존 키, "세션에 한 번" 모션 기록은 `sessionStorage`. 그 밖의 상태는 저장하지 않는다.
7. 백업: 내보내기는 `prog`를 JSON 파일로 내려받는다. 불러오기는 파일 검증 → 덮어쓰기 확인 Modal → `prog` 교체 → 저장 순서다.

## 7. 에러·빈 상태

| 상황 | 화면 | 확인 방법 |
|---|---|---|
| 저장소 사용 불가 | 맨 위 한 줄 알림(`role="status"`), 메모리 진도로 동작 | e2e |
| 진도 0(첫 방문) | 퀘스트 = Day 1, "처음이면 시작하기부터", LV 1·XP 0 | e2e, 스크린샷 |
| 다음 Day 미작성 | "준비 중" 안내 + 복습 링크, 칸은 점선 | e2e |
| 월드 마지막 Day 완료 | 월드 클리어 표시 + 다음 월드 안내 | e2e, 스크린샷 |
| 열린 Day 모두 완료 | 졸업 로드맵 링크 | e2e |
| 잠긴 월드·페이지 | 점선 카드, 누르면 Shake + 이유 문장. 본문은 보이지 않는다 | e2e |
| 완료 조건 미충족 | "Day 완료"를 누르면 Shake + 이유 문장 | e2e |
| 없는 주소 | 404 화면 + 홈 링크 | e2e |
| 검색어 없음 / 결과 0 | 바로 가기 목록 / "결과 없음" 안내 | e2e |
| 백업 파일 손상·다른 교재 | 진도 유지 + 오류 문장 | e2e |
| 백업에 모르는 Day | 확인 뒤 불러오고 건너뛴 수를 알린다 | e2e |
| WebGL 불가·그림 오류 | 같은 id의 정적 SVG + 대체 설명 | e2e |
| 글꼴 로드 실패 | 맑은 고딕으로 표시 | 스크린샷(글꼴 차단) |
| 브라우저 기능 미지원 | 기능 감지 뒤 애니메이션 없이 동작 | 단위 |
| 화면 그리다 예외 | 본문 자리에 오류 안내 + 홈 링크. 셸은 유지 | e2e |
| JS 꺼짐 | 빌드가 미리 그린 기본 상태가 보인다 | e2e |

Skeleton 자리표시는 3D 그림 준비와 검색 첫 계산에만 쓴다(개편 설계서 3.5).

## 8. 테스트 전략

| 층 | 도구 | 대상 |
|---|---|---|
| 단위 | `node:test` | `level.js`, `trail.js`, `motion.js`(동작 줄이기면 최종 상태, stagger 상한 8), 보상 사건 계산, 기존 진도·저장·검색·라우터·렌더러 |
| 빌드 | `node:test` | 외부 URL 0건, 토큰 밖 색·`font-family` 0건, 이름·주소 단일 원천, `:::figure` 검증, 크기 예산, 글꼴 내장 |
| 페이지 동작 | Playwright e2e | 7장 표 전체, Drawer·Modal·Dropdown·Accordion 키보드와 포커스 복귀, Day 완료 흐름, 백업 왕복, 검색, 콘솔 오류 0, 360px 가로 스크롤 0, 전 Day 스모크, 전 페이지 점검 4폭(320·375·768·1280) |
| 시각 품질 | Playwright 스크린샷 + `pixelmatch` | 375·768·1280 × 라이트·다크 |
| 콘텐츠 | 실행 검증 | Day 본문의 코드를 실제로 실행하고 `docs/verification/`에 기록 |
| 완성본 | `tests/reference/` | 완성본 4개(E1에서 클라우드 기준선을 만들었다: `docs/verification/e1-environment.md` 3장. 10.1절에 따라 이 PC 기준선은 만들지 않는다) |

시각 품질 절차:
1. 새 화면이나 바뀐 화면은 3폭 × 2테마로 찍어 승인 시안·`DESIGN.md`와 눈으로 대조하고 사용자에게 보여 준다.
2. 승인되면 `tests/visual/baseline/`에 기준 이미지로 커밋한다.
3. 이후 마일스톤은 `npm run test:visual`로 자동 비교한다. 다르면 실패하고 차이 이미지를 남긴다. 의도한 변경이면 1번부터 다시 한다.
4. 흔들림을 없애기 위해 동작 줄이기를 켜고, 시간과 진도를 고정한 픽스처로 찍는다.
5. 기준 이미지는 이 PC(Windows)에서만 찍고 비교한다. CI는 단위·빌드·e2e만 돌린다[선택. 운영체제마다 글자 렌더링이 달라질 수 있어서다. 추측이며 M0에서 실측한다].

마일스톤 공통 완료 조건: `npm test`, `npm run check -- --allow-missing`, `npm run test:e2e`, `npm run test:visual` 통과와 그 출력. 확인하지 못한 것(Safari, 실기기, 화면 낭독기)은 "확인하지 못함"으로 적는다.

### 8.1 검증 비용 (사용자, 2026-11-28)

- 작업·테스트·시험·측정은 증명할 수 있는 가장 싼 수단으로 확인한다. 비용은 코드 읽기 < 타입 검사 < 단위 테스트 < e2e 순이다. 시각 비교와 전 페이지 점검은 브라우저를 띄우므로 e2e와 같은 비용으로 본다.
- 이 저장소에는 타입 검사 단계가 없다[측정: 바닐라 JS, `tsconfig`·`jsconfig` 없음]. 코드 읽기 다음은 단위·빌드 테스트다.
- 싼 수단으로 증명되는 것을 비싼 수단으로 다시 확인하지 않는다. 한 사실은 위 표의 한 층에서만 증명한다.
  - 로직은 단위 테스트, 페이지 동작은 Playwright e2e, 시각 품질은 375·768·1280 × 라이트·다크 스크린샷 대조로 본다.
  - 로직의 경계값(레벨 공식, 해금 조건, 백업 검증)은 단위 테스트에서 모두 센다. e2e는 그 결과가 화면과 저장에 이어지는지 대표 경우 하나만 본다.
  - 시각 테스트로 동작을, e2e로 픽셀을 확인하지 않는다.
- 새 테스트를 쓸 때도 같다. 단위 테스트로 쓸 수 있는 검사를 e2e로 쓰지 않는다.
- 실행 순서: 바꾼 부분과 관련된 테스트 파일 하나 → 그 층 전체 → 마지막에 공통 완료 조건 4개를 1회. 그 뒤로 바뀐 것이 없으면 다시 돌리지 않는다.
- 실행 시간과 기다리는 방식은 `docs/basic-work-rules.md` 4절을 따른다(예상 시간과 근거를 먼저 말하고, 2분 넘으면 백그라운드, 예상의 1.5배가 지나면 바로 진단).

### 8.2 실행 위치: 로컬과 클라우드 (사용자, 2026-11-28)

- 테스트를 어디서 돌릴지는 `docs/cloud-offload.md` 1절로 판정하고, 클라우드로 보낼 때는 같은 문서 2~6절 절차를 그대로 따른다. 이 프로젝트에 적용한 판정 표는 `CLAUDE.md` 규칙 10에 하나만 둔다.
- 요약: 단위·빌드·파일 하나·시각 테스트·`check:site`는 로컬이다. 시각 테스트는 Windows 기준 이미지와 비교하므로 로컬 전용이다(위 시각 품질 절차 5). e2e 전체와 3회 이상 반복은 클라우드로 보낸다. 다만 **M14는 모든 테스트를 로컬에서 돌린다**(사용자, 2026-11-28). M14 실측(e2e 152초, 메모리 최대 +6.12 GB)을 보고 사용자가 그 뒤 마일스톤도 e2e 전체를 로컬에서 돌리기로 정했다(2026-11-29).
- 로컬 실행의 시간·메모리 측정: 기준선 명령(`npm test`, `check`, `test:e2e`, `test:visual`, `check:site`)을 돌릴 때마다 소요 시간과 실행 중 메모리 최대 증가량(시작 전 사용량 대비, 1초 간격 표본)을 보고에 적는다. `textbook/`에서 PowerShell로 돌린다. 이 측정은 다른 앱의 메모리 변화도 함께 잡으므로, 측정 중에는 다른 무거운 작업을 하지 않는다[측정: 이 PC에서 1.4GB를 잡는 Node 프로세스로 확인했더니 1.42GB 증가가 나왔다, 2026-11-28].
  ```powershell
  $cmd = 'run','test:e2e'; $o = Get-CimInstance Win32_OperatingSystem; $b = $o.TotalVisibleMemorySize - $o.FreePhysicalMemory; $t = Get-Date
  $p = Start-Process -FilePath npm.cmd -ArgumentList $cmd -NoNewWindow -PassThru; $null = $p.Handle
  $peak = $b; while (-not $p.HasExited) { $o = Get-CimInstance Win32_OperatingSystem; $u = $o.TotalVisibleMemorySize - $o.FreePhysicalMemory; if ($u -gt $peak) { $peak = $u }; Start-Sleep -Milliseconds 1000 }
  "종료 코드 {0}, {1:N0}초, 메모리 최대 증가 {2:N2} GB" -f $p.ExitCode, ((Get-Date) - $t).TotalSeconds, (($peak - $b)/1MB)
  ```
  - e2e와 시각 테스트는 `NODE_PATH`가 필요하다. 같은 셸에서 먼저 `$env:NODE_PATH = (npm root -g)`를 실행한다.
  - 다른 명령은 `$cmd`만 바꾼다(예: `'test'`, `'run','check','--','--allow-missing'`).
- 클라우드 결과도 완료 증거다. 보고에는 보고서 첫 줄(`RESULT: …`), 스냅샷 커밋, 결과 브랜치 이름, `cloud-offload.md` 6절 3번 무결성 검사 결과를 넣는다.
- 클라우드에서 실패하면 그 테스트만 로컬에서 좁혀 재현한 뒤 고친다(`cloud-offload.md` 1절).

클라우드 지시문(`cloud-offload.md` 5절)의 빈칸에 넣을 값. 이 저장소는 러너가 `node:test`이고 Playwright가 전역 설치라서(`docs/CHECKPOINT.md` 5.2), 5절에 적힌 `@playwright/test` 전용 명령·옵션을 아래로 바꾼다.

1. 의존성 설치(저장소 루트에서). CI(`.github/workflows/deploy.yml`)와 같은 순서다.
   ```bash
   pip install fonttools brotli
   (cd textbook && npm ci)
   npm install -g playwright@1.63.0
   env -u PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD -u PLAYWRIGHT_BROWSERS_PATH npx -y playwright@1.63.0 install --with-deps chromium
   ```
   - `pip`이 `externally-managed-environment`로 거부하면 `python3 -m venv ~/wzh-venv`에 설치하고 `~/wzh-venv/bin`을 `PATH` 앞에 둔다. 빌드는 `PATH`에서 `python`, 없으면 `python3`을 찾는다[측정: `textbook/lib/fonts.mjs`].
   - 셸 변수는 명령 사이에 남지 않는다. `NODE_PATH`는 아래 명령마다 앞에 붙인다.
2. 기대 브라우저 버전(전역 Playwright가 쓰는 `playwright-core`에서 읽는다). 이 PC 출력은 `1.63.0 1243 153.0.8010.12`다[측정, 2026-11-28].
   ```bash
   NODE_PATH="$(npm root -g)" node -p "const p=require('path'),d=p.dirname(require.resolve('playwright-core/package.json',{paths:[p.dirname(require.resolve('playwright/package.json'))]})),b=require(d+'/browsers.json').browsers.find(x=>x.name==='chromium');require(d+'/package.json').version+' '+b.revision+' '+b.browserVersion"
   ```
3. 환경 맞추기: 없음. 글꼴은 빌드가 서브셋으로 만들어 `index.html` 안에 넣으므로 시스템 글꼴을 준비하지 않는다. 3D 그림은 `tests/helpers/browser.mjs`가 `--enable-unsafe-swiftshader`로 띄운다.
4. 테스트 명령(`textbook/`에서). 동시 실행은 2로 둔다. 사람이 읽는 출력(spec)과 기계용 결과(JUnit XML)를 함께 남긴다[측정: 이 옵션 조합이 이 PC의 Node에서 두 출력을 모두 만든다, 2026-11-28].
   ```bash
   env -u PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD -u PLAYWRIGHT_BROWSERS_PATH NODE_PATH="$(npm root -g)" node --test --test-concurrency=2 --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=results.xml "../tests/e2e/**/*.test.mjs"
   ```
5. 반복: Playwright의 `--repeat-each` 대신 셸 반복으로 같은 명령(또는 파일 하나)을 N회 돌리고, 회차마다 `results-<회차>.xml`을 남긴다. flaky는 회차 사이에 통과와 실패가 섞인 테스트를 이 파일들에서 센다.
6. 실패 재확인: Playwright의 `--last-failed` 대신, spec 출력의 실패 목록에 찍힌 파일만 같은 명령으로 1회 다시 돌린다.
7. 기준 이미지는 클라우드에서 만들거나 비교하지 않는다(`tests/visual/`은 보내지 않는다).

## 9. 배포

- GitHub Actions가 push마다 설치 → 단위·빌드 테스트 → e2e → 빌드 → Pages 배포를 한다. 테스트가 실패하면 배포하지 않는다.
- 액션: `actions/checkout@v7.0.1`, `actions/setup-node@v7.1.0`, `actions/setup-python@v7.1.0`, `actions/configure-pages@v6.0.0`, `actions/upload-pages-artifact@v5.0.0`, `actions/deploy-pages@v5.0.1`. 배포 job 권한은 `pages: write`, `id-token: write`[측정: `gh api …/releases/latest`, 각 README, 2026-11-12. `external-facts.md` 14.1]. 워크플로는 `.github/workflows/deploy.yml`.
- 배포본에는 **리뷰를 통과한 Day만** 넣는다. 나머지는 "준비 중" 화면이다(R55 유지). 목록 파일은 `textbook/content/published.json`(`{ "프로젝트 id": [처음, 끝] }`)이고 `npm run build:site`(`--published`)가 읽는다. 리뷰(R) 세션이 끝나면 이 파일에 범위를 한 줄 더한다.
- 저장소 루트의 `index.html`도 같은 규칙으로 빌드해 커밋한다(오프라인 사용).
- 공개 주소는 `curriculum.json`의 `url` 값이다.
- Pages 켜기와 첫 배포는 저장소 설정을 바꾸므로 M0에서 사용자 확인을 받고 한다.

## 10. 작업 방식 (Native, 혼합 위치)

- 마일스톤 하나 = 세션 하나 = 구현 계획 하나. `writing-plans`로 계획을 쓰고 `executing-plans`로 같은 세션이 실행한다. 서브에이전트와 자식 세션을 쓰지 않는다. M14까지는 로컬 세션이 했고 클라우드는 8.2절이 판정한 테스트 실행에만 썼다. **M14 다음부터는 사용자가 만든 클라우드 세션이 마일스톤을 하고, Windows가 있어야 하는 일만 로컬에서 한다(10.1절).**
- **계획서 이름**(사용자, 2026-11-28): `writing-plans`로 쓰는 계획서는 `docs/superpowers/plans/<작성일 YYYY-MM-DD>-<마일스톤 id>.md`로 저장한다(예: `2026-11-13-M1.md`). 마일스톤 id는 11장 표의 표기 그대로 쓴다(`M14`, `E1`, `C1`, `Q1`). 스킬 기본값(`<날짜>-<기능 이름>.md`)보다 이 규칙이 먼저다. 이미 있는 계획서는 다른 문서가 경로로 가리키므로 이름을 바꾸지 않는다.
- 모든 단계에서 `docs/basic-work-rules.md`를 따른다. 이 설계서·`CLAUDE.md`의 프로젝트 규칙과 다르면 프로젝트 규칙이 먼저다.
- 세션 시작: `CLAUDE.md` → `docs/CHECKPOINT.md` → `docs/local-queue.md`(로컬 대기) → 이 설계서 11장에서 다음 마일스톤 → 그 마일스톤 계획 순서로 읽는다.
- 세션 끝: 완료 기준을 증거(테스트 출력, 스크린샷, 공개 주소)와 함께 보고하고, `progress.md`에 `Mn: complete` 줄을 남기고, `CHECKPOINT.md`의 현재 위치를 고친다. 커밋·push는 사용자 요청에 따른다.
- 본문: 작성 세션(W)은 개요·CONTENT-GUIDE에 맞춰 쓰고 코드를 실행 검증한다. 리뷰 세션(R)은 새 세션이 초보자 눈으로 처음부터 따라 하며 CONTENT-GUIDE 체크리스트로 점검하고, Critical·Important와 막힘에 영향을 주는 Minor를 고친다. 나머지 Minor는 보류 목록에 적는다.
- 판정이 필요하면 `rulings.md`에 R63부터 이어 적는다.
- 화면을 바꾸는 마일스톤은 `DESIGN.md`에 없는 값이 필요해지면 멈추고 수정안을 승인받는다.
- **선택지를 고르는 시안**(사용자, 2026-11-28): 디자인·문안·부품·그림 방식처럼 사용자가 여러 안 중에서 골라야 하는 사안은 시안 선택 페이지로 보여 준다. 사용자가 쉽게 고르고, 고른 결과를 한 번에 복사해 AI 작업자에게 붙여 넣을 수 있어야 한다. 페이지 구성(사안 번호, 선택지 id·차이·추천 표시, 카드 눌러 고르기, 3폭 × 2테마 전환, "선택 복사" 버튼과 복사 텍스트 형식)은 `CLAUDE.md` 규칙 11에 하나만 둔다. 8장 시각 품질 절차 1번에서 고를 안이 둘 이상이면 이 페이지로 보여 준다.

### 10.1 작업 위치: 클라우드 세션과 로컬 (사용자, 2026-11-29)

M14 다음 마일스톤부터는 **혼합 방식**이다. 마일스톤은 사용자가 만든 클라우드 세션이 계획부터 커밋까지 하고, Windows가 있어야만 되는 일은 로컬(사용자의 Windows 11 PC) 세션이 모아서 한다. 이 절이 작업 위치의 기준이고, 매 세션이 자동으로 읽는 요약은 `CLAUDE.md` 규칙 12·13에 둔다.

**지금 어디인지 아는 법**: 환경 변수 `CLAUDE_CODE_REMOTE`가 `true`면 클라우드 세션이다(클라우드가 자동으로 넣는 값이고 설정 파일로는 바꿀 수 없다[출처: [환경 변수](https://code.claude.com/docs/en/env-vars)]). 값이 없고 운영체제가 Windows(`win32`)면 로컬 세션이다.

#### 로컬 전용 일 (클라우드에서 하지 않는다)

| id | 일 | 왜 로컬인가 |
|---|---|---|
| L1 | 시각 테스트 비교(`npm run test:visual`)와 기준 이미지 갱신(`test:visual:update`) | 기준 이미지가 이 PC(Windows)의 렌더링이다. 리눅스에서는 화면이 같아도 실패한다 |
| L2 | Windows 실기 확인: 교재가 안내하는 Windows 11 화면·메뉴 문구, PowerShell 5.1 출력과 오류 문구, 설치 프로그램, SmartScreen·UAC, Edge·VS Code 화면, Windows 경로·레지스트리를 다루는 코드 | 클라우드 세션은 Ubuntu 리눅스다. 학습자는 Windows 11에서 따라 한다 |
| L3 | 시안 선택 페이지(`CLAUDE.md` 규칙 11)를 사용자에게 보여 주고 고르게 하기 | 시안 폴더가 git 밖이고, 사용자가 이 PC의 로컬 서버·앱 안 브라우저로 본다 |
| L4 | 이 PC에만 있는 것이 필요한 일: 설치된 앱, 로그인된 브라우저, 저장소에 없는 `.env`·비밀값, 실제 GPU·화면 낭독기·휴대폰 실기기 | 클라우드에 없다 |
| L5 | 공개 주소 전 페이지 점검(`npm run check:site -- <공개 주소>`) | 클라우드 네트워크(제한됨)에서 공개 주소를 열 수 있는지 확인되지 않았다 |

그 밖의 일(계획, 구현, Day 본문 작성·리뷰, 단위·빌드 테스트, e2e, 로컬 `_site` 전 페이지 점검, 완성본 4개 테스트, 사용자에게 보여 줄 스크린샷)은 클라우드 세션에서 한다. 사용자에게 보여 주는 스크린샷은 리눅스에서 찍어도 된다(글꼴이 `index.html` 안에 들어 있다). 단, 기준 이미지 비교는 L1이다.

#### 마일스톤별 위치

| 마일스톤 | 클라우드 | 로컬 |
|---|---|---|
| E1 | ① 도구 설치·버전 표 ② 완성본 4개 테스트(`tests/reference/`) | ③ P1 Windows 실기 확인(L2) |
| C1~C32 Day 작성(W)·리뷰(R)·통합·그림 | 본문, 코드 실행 검증, 그림, 테스트 | Day가 안내하는 Windows 화면·명령의 실기 확인(L2), 화면을 바꾼 경우 시각 비교(L1). C7·C20·C31의 "실기 확인"은 L2다 |
| C33~C35 부록·README·HANDOFF | 전부 | 설치 체크리스트의 Windows 단계 확인(L2) |
| Q1 접근성 | 키보드·포커스·이름·대비 감사와 수정 | 화면 낭독기 실기(L4) |
| Q2 성능 | 트레이스·메모리·크기 측정 | 없음 |
| Q3 시각 전수 | 전 화면 스크린샷 묶음, `DESIGN.md` 갱신안 | 기준 이미지 확정(L1), 고를 안이 있으면 시안 선택(L3) |
| Q4 콘텐츠 마감 | 전부 | 외부 링크가 클라우드에서 막히면 그 링크만 로컬에서 |
| Q5 최종 | 엄격 빌드, 전체 테스트 | Edge 실기 확인(L2), 시각 비교(L1), 공개 주소 점검(L5) |

#### 클라우드 세션이 로컬 일을 만났을 때

사용자가 잊고 있어도 클라우드 세션이 먼저 알린다.

1. 할 일이 위 L1~L5에 해당하면 그 일을 클라우드에서 흉내 내거나 건너뛰지 않는다. 비슷한 리눅스 결과로 "확인했다"고 쓰지 않는다.
2. `docs/local-queue.md`의 "대기" 표에 한 행을 더한다: 번호, 마일스톤, 종류(L1~L5), 무엇을, 왜 로컬인가, 로컬에서 할 절차(명령·확인할 화면·기대 결과), 관련 커밋.
3. 바로 그 자리에서 사용자에게 이 형식으로 말한다.
   > **이건 로컬에서 해야 합니다**: <무엇>. 이유: <L 종류와 한 줄 이유>. `docs/local-queue.md` <번호>에 절차를 적었습니다. 클라우드에서 할 수 있는 나머지는 계속합니다.
4. 클라우드에서 할 수 있는 나머지 일은 멈추지 않고 이어 한다. 로컬 결과가 있어야만 다음으로 갈 수 있으면(예: 시안에서 고른 안이 있어야 구현) 거기서 멈추고 그 사실을 말한다.
5. 마일스톤 끝 보고는 "클라우드 부분 완료, 로컬 대기 n건(번호)"으로 나눠 쓴다. 로컬 대기가 남은 마일스톤을 "완료"라고 하지 않는다. `progress.md`에는 `Mn: cloud complete (local pending: #…)`로 적고, 로컬 일이 끝나면 `Mn: complete` 줄을 더한다.

#### 로컬 세션이 하는 일

1. 시작하면 `docs/local-queue.md`의 대기 항목을 읽고, 같은 종류끼리 묶어 한 번에 처리한다.
2. 화면 조작은 `CLAUDE.md` 규칙 13을 따른다: **Computer Use(`mcp__computer-use__*`)를 쓰지 않는다**. 명령으로 확인되는 것은 PowerShell로, 웹 화면은 Playwright(`tests/helpers/browser.mjs`)나 앱 안 브라우저로 확인한다. 그 밖의 Windows 화면(설치 마법사, Windows 설정, SmartScreen·UAC 창, VS Code 메뉴)은 사용자에게 단계별 절차(어디를 누르고 무엇이 보여야 하는지)를 주고, 사용자가 보고 알려 준 결과를 기록한다.
3. 끝난 항목은 "완료" 표로 옮기고 결과(명령 출력, 사용자 확인 내용, 커밋)를 적는다. 결과에 따라 고칠 것이 생기면 로컬 세션에서 고치거나 다음 클라우드 세션 몫으로 대기 표에 남긴다.

#### 브랜치와 배포

- 배포 브랜치는 `claude/gifted-goldberg-u1f9c6` 하나다(GitHub 기본 브랜치, push하면 Pages 배포). `main`은 없다.
- 클라우드 세션은 자기 작업 브랜치에서 커밋한다. 마일스톤을 마치면 사용자 확인을 받아 배포 브랜치에 병합하고 push한다. 병합 전에 배포 브랜치의 최신 커밋을 받아 충돌을 없앤다. force push는 하지 않는다.
- 마일스톤은 한 번에 하나만 진행한다. 두 클라우드 세션이 동시에 같은 파일을 고치지 않게 한다.
- 로컬 세션은 시작 전에 `git pull`로 배포 브랜치를 최신으로 맞춘다.

#### 클라우드 환경 준비

- 준비는 `scripts/cloud-setup.sh` 하나가 한다. `.claude/settings.json`의 SessionStart 훅이 클라우드 세션마다 자동으로 실행한다(로컬에서는 바로 끝난다). 설치 항목, 환경 설정(선택 Setup script 한 줄, 허용 도메인), 실패할 때 할 일, 검증 기록은 `docs/cloud-setup.md`에 있다.
- 설치 항목은 8.2절 1번 목록(fontTools·brotli, `npm ci`, 전역 Playwright 1.63.0과 Chromium)과 완성본 도구(.NET 10, Rust + wasm32, wasm-bindgen 0.2.130, PostgreSQL 16 켜기와 테스트 계정)다. 버전은 `docs/CHECKPOINT.md` 5.1 표와 주 버전이 같아야 한다.
- 클라우드 세션은 첫 응답에서 훅 요약(`[클라우드 준비] … 성공 n개, 실패 n개`)을 사용자에게 한 줄로 알리고, 실패가 있으면 `docs/cloud-setup.md` 4절대로 처리한다.
- 클라우드 세션은 사용자의 요금제 한도를 함께 쓴다[출처: [Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web)]. 테스트 반복은 필요한 만큼만 한다.

## 11. 마일스톤 (56개)

순서대로 진행한다. 각각 한 세션 크기다.

### 11.1 골격

| # | 내용 | 눈으로 확인하는 완료 기준 |
|---|---|---|
| M0 | 기준선 재확인. `DESIGN.md` 토큰을 `styles/tokens.css`로 옮기고 `styles.css`를 `styles/`로 분리. 셸 뼈대(상단 바 56px, 사이드바 280px, 본문). `title`·`url` 단일 원천과 파비콘. 웹폰트, 아이콘, 공용 부품, 헤더·테마 메뉴·푸터, 404, 전 페이지 점검. Pages Actions. 시각 테스트 틀. `CHECKPOINT.md`·`CLAUDE.md`를 Native 방식으로 갱신 | ① 공개 주소에서 교재가 열린다 ② 바탕이 연한 남색, 카드가 흰색이고 다크 전환이 된다 ③ push 뒤 Actions가 초록이다 ④ `npm run test:visual`이 3폭 스크린샷을 만든다 ⑤ 배포 URL에서 전 페이지가 열린다 ⑥ 헤더·푸터가 승인 시안과 같은 품질이다 |

### 11.2 기능

| # | 내용 | 눈으로 확인하는 완료 기준 |
|---|---|---|
| M1 | `motion.js`(Reveal, stagger, Tilt, Magnetic, Shake, 세션 1회 기록)와 토스트 틀. (웹폰트·아이콘·공용 부품은 M0에서 끝남) | ① 주 버튼이 포인터를 살짝 따라온다(Magnetic) ② 잠긴 것을 누르면 흔들린다 ③ 동작 줄이기를 켜면 모든 움직임이 꺼진다 |
| M2 | 사이드바 Accordion, Day 행 상태 5종, `<dialog>` Drawer, 월드 전환 메뉴. (상단 바·테마 Dropdown·건너뛰기 링크는 M0에서 끝남) (M1에서 넘김: 서랍 월드 요약 줄 Stagger `stagger()`, 잠긴 Day 행을 누르면 `shake()` + `showToast()` 이유) | ① 375px에서 메뉴 버튼으로 서랍이 열리고 ESC·바깥 클릭으로 닫힌다 ② 월드 전환 메뉴로 다른 월드로 간다 ③ 사이드바의 오늘 Day 번호가 분홍 네모다 |
| M3 | 홈 1행: 퀘스트 카드(상태별 문구 5종), 레벨 패널(LV 배지, XP 막대, 통계 3행), `level.js` (M1에서 넘김: 퀘스트 카드 `tilt(el, 2)`, 상태별 주 버튼은 자동으로 Magnetic) | ① 큰 Day 번호와 "이어서 하기"가 첫 화면에 보인다 ② Day를 완료하고 돌아오면 XP 숫자와 막대가 늘어 있다 ③ 1280px에서 2/3 + 1/3으로 나뉜다 |
| M4 | 월드맵(뱀 배치 3종, 칸 상태 5종, 경로선, 범례, 툴팁), 다른 월드(캐러셀·격자), 막혔을 때, 홈 모션, 홈 상태 6개 (M1에서 넘김: 월드 카드 `tilt(el, 4)`, 잠긴 월드 카드 `shake()` + `showToast()`, 월드 카드 Reveal. 지금 학습 경로의 잠긴 프로젝트 카드 Shake를 월드 카드로 옮긴다) (M3에서 넘김: 퀘스트 카드에 마우스·포커스가 가면 월드맵 오늘 칸이 4px 떠오르고 말이 계속 뛴다(DESIGN.md Board Tiles). 홈 상태 장면 home-first·home-clear는 M3에서 만들었으니 월드맵을 더한 모습으로 기준 이미지를 다시 승인받는다) | ① 완료 칸이 초록이고 오늘 칸 위에 말이 있다 ② 잠긴 월드를 누르면 흔들리고 이유가 뜬다 ③ 승인 시안과 3폭에서 일치한다 |
| M5 | 검색 Modal(Ctrl+K, combobox), 검색 페이지 경로 유지, 잠금 결과 처리, Skeleton (M1에서 넘김: 지금 Ctrl+K는 검색 화면으로 이동만 한다. Modal로 바꾸고 `aria-keyshortcuts`·`<kbd>` 표시는 그대로 둔다) (M2에서 넘김: Modal은 `views/overlay.js`의 `setupDialog`·`openDialog`·`closeDialog`를 쓴다. 서랍이 열린 채 Ctrl+K를 누르면 지금은 서랍을 바로 닫고 검색 화면으로 간다(`shell.js`), Modal로 바꿀 때 이 경로도 함께 바꾼다) | ① Ctrl+K로 검색이 열리고 ↑↓ Enter로 이동한다 ② 잠긴 월드의 결과는 제목만 보인다 ③ 결과가 없으면 안내 문장이 나온다 |
| M6 | 설정: 테마, 진도 내보내기·불러오기, 초기화, 확인 Modal, 교재 정보. 상태 화면: 404, 잠금, 준비 중, 오류, 저장 불가 알림 (M1에서 넘김: 진도 불러오기 실패 때 `shake()` + 이유 문장) | ① 내보낸 파일을 다른 브라우저에서 불러오면 홈의 진도가 같다 ② 손상된 파일은 진도를 바꾸지 않고 오류 문장을 보여 준다 ③ 없는 주소에서 404 화면과 홈 링크가 나온다 |
| M7 | 월드 페이지. 부록 페이지 틀: 시작하기, 탈출 가이드, 용어 사전, 문제 해결 모음(목차, 증상별 Accordion) | ① 월드 페이지에 결과물 문장·기술 칩·Day 목록이 보인다 ② 용어 사전에서 용어로 바로 간다 ③ 문제 해결 항목이 펼쳐진다 |
| M8 | Day 페이지 시안. 미정 값 결정: 본문 줄간격, 알림 상자 6종 색, 코드 구문 강조 색, 위험 색, 읽기 위치 바, 퀘스트 로그, 토스트, 레벨업 Modal, 그림 틀 (M1에서 넘김: 토스트 모양 확정과 기준 이미지. 지금 `views/toast.js`는 카드 토큰만 쓴 임시 모양) (M6에서 넘김: 설정 결과 문장(`import-message`)과 알림 상자의 종류별 색은 알림 상자 색이 정해지면 입힌다. 초기화 버튼과 확인 Modal의 위험 버튼은 지금 legacy `--danger`, 보조 버튼 `.btn`은 legacy 알약 모양이다) | ① 시안을 3폭 × 2테마로 본다 ② 승인된 값이 `DESIGN.md`에 들어가고 "아직 정하지 않은 것"에서 빠진다 ③ 새 색 조합의 대비가 표에 있다 |
| M9 | Day 읽기: 헤더(번호, 제목, 메타 칩), 본문 글, 알림 상자, 코드 블록과 복사, 경로 상자, 표, 읽기 위치 바 (M8에서 넘김: 읽기 위치 바·알림 상자·코드 블록의 모양은 DESIGN.md Components "Day 부품"의 같은 이름 항목을 따른다. 시안 장면은 `top-a`·`callout-a`·`code-a`·`answer-a`·`w320`이다. 알림 상자·정답 상자·코드 블록의 색과 틀은 M8에서 이미 입혔다. 시안 폴더는 git 밖이라 값의 기준은 DESIGN.md뿐이다) | ① 스크롤하면 읽기 위치 바가 찬다 ② 코드 복사를 누르면 "복사됨"이 뜬다 ③ 375px에서 본문 가로 스크롤이 없다 ④ M8 시안과 일치한다 |
| M10 | Day 조작: 퀘스트 로그(1280px 이상 오른쪽, 그 아래는 접힘 목록), 정답 가리기, 🧯 Accordion, 체크리스트 저장, Day 완료, 이전·다음, 키보드 이동 (M7에서 넘김: 부록 페이지의 목차 카드(용어 색인·문제 해결 목차)를 1280px 이상에서는 퀘스트 로그 자리로 옮긴다. 개편 설계서 3.4) (M8에서 넘김: 퀘스트 로그는 DESIGN.md "Day 부품"의 퀘스트 로그 항목을 따른다. 시안 장면은 `quest-mid`다. 시안 폴더는 git 밖이라 값의 기준은 DESIGN.md뿐이다) (M9에서 넘김: .day-outline 은 아직 legacy 별칭을 쓴다. 퀘스트 로그로 바꿀 때 지운다. 1280px 이상에서는 .lesson 을 grid-template-columns: minmax(0, var(--lesson-max)) 220px 로 나눈다(시안 day.css). 읽기 위치 바는 장식이고 지금 단계는 퀘스트 로그가 글자로 알린다) (사용자 요청 2026-11-13: The Game Frame Rule을 Day 틀에 적용한다 — 보상 칩, 퀘스트 로그 번호 칸·도트 커서, 체크 칸, 완료 카드의 체크 칸 막대·"퀘스트 클리어!"·보상 줄, 정답 선물 도트, 이전·다음 턱과 누름. 값은 DESIGN.md "Day 부품") | ① 오른쪽 목차가 지금 읽는 섹션을 표시한다 ② 체크한 항목이 새로고침 뒤에도 남는다 ③ 이전 Day를 안 끝내고 완료를 누르면 흔들리고 이유가 뜬다 |
| M11 | 보상과 연결: 업적 토스트, 레벨업·월드 클리어 Modal, 축하 조각, 용어 미리보기 Drawer, 화면 전환(Shared Element) (M1에서 넘김: 업적 토스트는 `showToast()`를 쓴다) (M8에서 넘김: 레벨업 Modal은 DESIGN.md "Day 부품"의 레벨업 Modal 항목을 따른다. 시안 장면은 `levelup`이다. 토스트는 확정 모양을 이미 입혔고 `showToast()`는 그대로다. 시안 폴더는 git 밖이라 값의 기준은 DESIGN.md뿐이다) | ① Day를 완료하면 토스트가 뜬다 ② 레벨이 오르는 순간 Modal이 한 번 뜬다 ③ 본문의 용어를 누르면 오른쪽 서랍에 정의가 나온다 |
| M12 | `:::figure` 문법과 빌드 검증, 그림 틀, CONTENT-GUIDE 그림 절(사용자 승인 후 수정), P1 2D 그림 4개(Day 1, 4·5, 7, 11) (M1에서 넘김: 그림 틀 Reveal `reveal()`) (M8에서 넘김: 그림 틀은 DESIGN.md "Day 부품"의 그림 틀 항목을 따른다. 시안 장면은 `figure`다. 시안 폴더는 git 밖이라 값의 기준은 DESIGN.md뿐이다) (사용자 요청 2026-11-14: **넓은 화면 가운데 정렬**을 M12 첫 Task로 먼저 한다. 1440·1920px에서 본문 오른쪽만 비는 문제를 고친다. 측정·원인·규칙·테스트는 11.5) | ① Day 1에서 "▶ 다음 단계"로 요청·응답 그림이 진행된다 ② Day 11에서 값을 바꾸면 배치가 바뀐다 ③ 동작 줄이기를 켜면 그림이 최종 상태로 보인다 ④ 1440·1920px에서 홈·Day·월드·용어 사전·설정·검색 화면의 내용 묶음이 본문 영역 가운데에 놓이고 좌우 여백 차이가 2px 이하다 ⑤ 1920px Day에서 글 열 720px·퀘스트 로그 220px는 그대로이고 두 열 묶음이 가운데로 온다 |
| M13 | Three.js 내장, 3D 그림 2개(Day 6·20 DOM 트리, Day 10 박스 모델), Skeleton, 대체 그림 | ① 박스 모델을 마우스로 돌려 본다 ② WebGL을 끄면 정적 그림과 설명이 나온다 ③ `index.html` 증가가 700KB 이하다 (M5에서 넘김: Skeleton은 views/skeleton.js 의 skeletonGate·skeletonRows 를 쓴다. 값은 DESIGN.md Skeleton) |
| M14 | 기능 마감: 기존 50 Day 전수 스모크, 인쇄 스타일, 동작 줄이기 전수, 라이선스 문서, 기준 이미지 정리 (M0·M1에서 넘김: `styles/legacy.css` 제거 — 옛 별칭(`--shadow`, `--accent` 등)을 DESIGN.md 토큰으로 바꾸고 파일을 지운다. 완료 기준: legacy.css가 없고 시각 테스트가 승인 이미지와 같다) (M7에서 넘김: 문제 해결 증상 Accordion(`details.ts-entry`)을 인쇄에서 펼친다) (M13에서 넘김: 라이선스 문서에 three.js MIT 표기를 넣는다. 지금은 index.html의 엔진 블록 앞 주석에 LICENSE 전문이 있다) | ① 50 Day가 모두 새 디자인으로 열리고 콘솔 오류가 0이다 ② 인쇄 미리보기에서 셸이 빠지고 정답이 펼쳐진다 ③ **P1 완성본을 사용자에게 전달한다** |

### 11.3 콘텐츠

W(작성) 완료 기준: ① 로컬 빌드에서 그 Day들이 "준비 중"에서 본문으로 바뀐다 ② `docs/verification/`에 코드 실행 결과가 있다 ③ 전 Day 스모크가 통과한다.
R(리뷰·수정) 완료 기준: ① 지적 목록과 처리 결과 표가 있다 ② Critical·Important가 0건이다 ③ 배포본에서 그 Day들이 열린다.

| # | 내용 | 추가 완료 기준 |
|---|---|---|
| E1 | 환경: 클라우드 세션에 도구 설치와 버전 확인, 완성본 4개 테스트를 클라우드에서 실행, P1의 Windows 실기 미확인 항목은 로컬 대기(L2)로 넘겨 확인(10.1절) | ① 도구 버전 표 ② 완성본 테스트 출력 ③ 실기 확인 기록 |
| C1 | P2 Day 11~20 R | |
| C2, C3 | P2 Day 21~30 W, R | |
| C4, C5 | P2 Day 31~40 W, R | |
| C6 | P2 통합 ①: Day 1~40 초보자 통독(Day 경계, 용어 순서, 과제 뒤 상태) (C1에서 넘김: P2 Day 9 9단계 예상 출력 `dotnet build`가 `0 Warning(s)`·`0 Error(s)` 모양만 보여 준다. .NET 9부터 대화형 터미널의 기본 터미널 로거는 `Build succeeded in 1.2s` 한 줄로 끝난다. Day 11 6단계 설명처럼 두 모양을 함께 적는다(Day 10에는 이 표기가 없다). 근거와 측정은 `docs/checkpoint/workspace/c1-review.md` C1-003) | ① 통독 지적 처리표 |
| C7 | P2 통합 ②: 기술 정확성(Microsoft Learn 대조), Windows 실기 확인 (C1에서 넘김: `docs/verification/p2-days-11-20.md`의 "미검증" 목록(REST Client 응답 창, winget·sqlite3 설치와 한글 표시, 방화벽 창, `dotnet watch` 파일 잠금)은 C1이 실기 없이 둔 것이다. C1이 바꾼 Windows 문장은 `docs/local-queue.md` #5로 따로 넘겼다) | ① 대조 기록 ② **P2 포함본 전달** |
| C8 | P2 핵심 그림(최대 6개, 목록 승인 후) | ① 그림마다 대체 동작 확인 |
| C9~C18 | P3 Day 1~9, 10~18, 19~27, 28~36, 37~45. 각각 W, R | |
| C19 | P3 통합 ①: 초보자 통독 | ① 통독 지적 처리표 |
| C20 | P3 통합 ②: 기술 정확성(The Rust Book, Axum, Tokio 대조), 실기 확인 | ① 대조 기록 ② **P3 포함본 전달** |
| C21 | P3 핵심 그림(최대 6개) | ① 그림마다 대체 동작 확인 |
| C22~C29 | SP Day 1~10, 11~20, 21~30, 31~40. 각각 W, R | |
| C30 | SP 통합 ①: 초보자 통독 | ① 통독 지적 처리표 |
| C31 | SP 통합 ②: 기술 정확성(치지직 문서, Microsoft Learn, React 대조), 실기 확인 | ① 대조 기록 ② **SP 포함본 전달** |
| C32 | SP 핵심 그림(최대 6개) | ① 그림마다 대체 동작 확인 |
| C33 | 부록: 설치 체크리스트, 단축키표, 졸업 로드맵(P3 완료 시 해금), P3 Day 45에 로드맵 링크 | ① 부록 3개가 열린다 ② P3 완료 전에는 로드맵이 잠겨 있다 |
| C34 | README: 열기, 빌드, 배포, 진도 옮기기 | ① README만 보고 빌드가 된다 |
| C35 | HANDOFF: 원 설계서 8장 전 항목, 설계서 대비 변경, 4차 프로젝트 추가 절차 | ① 8개 항목이 모두 있다 |

P3와 SP의 묶음 번호: C9·C10 = P3 Day 1~9 W·R, C11·C12 = 10~18, C13·C14 = 19~27, C15·C16 = 28~36, C17·C18 = 37~45. C22·C23 = SP Day 1~10 W·R, C24·C25 = 11~20, C26·C27 = 21~30, C28·C29 = 31~40.

### 11.4 품질 패스

| # | 내용 | 눈으로 확인하는 완료 기준 |
|---|---|---|
| Q1 | 접근성 감사와 수정: 키보드, 포커스, 이름과 상태, 대상 크기, 대비 | ① 키보드만으로 홈에서 Day 완료까지 간다 ② 대비 표의 모든 쌍이 기준을 넘는다 |
| Q2 | 성능과 크기: 스크롤 트레이스, 3D 진입 전후 메모리, 파일 크기 | ① Long Task 50ms 초과 0건 ② CLS 0.05 이하 ③ `index.html` 16MB 미만 |
| Q3 | 시각 전수: 모든 화면 유형 × 3폭 × 2테마, `DESIGN.md` 최종 갱신 | ① 전 화면 스크린샷 묶음 ② 기준 이미지 확정 ③ `DESIGN.md`의 "아직 정하지 않은 것"이 비어 있다 ④ 모든 화면의 틀이 The Game Frame Rule을 지킨다(부품마다 게임 신호 하나 이상, 화면별 점검표) |
| Q4 | 콘텐츠 마감: 보류 Minor 전부 처리, 외부 사실 최신성 재확인, 내부·외부 링크 전수 (C1에서 넘김: `npm run lint:days`를 P1 Day 1~30·P2 Day 1~10에 돌려 나온 것을 처리하고, lint를 `npm run check`에 넣을지 정한다. C1 시점 P2 Day 10은 `time-tasks` 오류 1건(과제 6+10+6 = 22분, 머리 내역 25분)과 모음 제목 `check` 6건(Day 10 증상 6개가 모음에서 한 항목으로 묶여 있음)) | ① 보류 목록 처리표 ② 깨진 링크 0건 |
| Q5 | 최종: `--allow-missing` 없는 엄격 빌드, 전체 테스트, Edge 실기 확인, 최종 배포, 판정 목록 보고, 브랜치 마무리 | ① 155 Day가 모두 본문이다 ② "준비 중" 화면이 0개다 ③ **최종본을 사용자에게 전달한다** |

### 11.5 M12 추가 범위: 넓은 화면 가운데 정렬 (사용자 요청, 2026-11-14)

M12의 첫 Task로 한다. 그림 틀(M12 본 범위)이 Day 글 열 안에 놓이므로 열 위치를 먼저 정해 두면 그림 장면의 기준 이미지를 두 번 만들지 않는다.

**측정** [측정, 2026-11-14, `1251233`, Chromium 1440·1920 × 900~1000px, 사이드바 열린 폭]
- 본문 영역(`.main`)은 사이드바 오른쪽 전체(1920px에서 x 280~1920)인데, 내용은 모든 화면에서 왼쪽 안쪽 여백(x 304)에 붙는다.
- 1920px에서 본문 안쪽 오른쪽 끝(x 1896)까지 남는 폭: 홈 600px, Day(퀘스트 로그 끝 x 1276) 620px, 월드 472px, 용어 사전(목차 열 포함) 약 620px, 설정 888px. 1440px에서도 홈 120px, Day 140px가 오른쪽에만 남는다.

**원인** [측정, 코드]
- DESIGN.md Layout "셸"은 홈 열을 "`max-width: var(--content-max)`(1120px), 가운데 정렬"로 정했지만, `styles/shell.css`의 `.main > * { max-width: 62rem; }`에는 `margin-inline: auto`가 없다. 상한도 토큰(1120px)이 아니라 992px다.
- Day·부록의 두 열 격자(`styles/day.css` `.lesson.has-aside`, 80rem 이상)는 `justify-content: start; max-width: none`이라 격자 전체가 왼쪽에 붙는다.
- 화면별 상한(설정 `.settings` 44rem, 월드 `--content-max`)에도 가운데 정렬이 없다.

**정할 규칙** (첫 단계에서 DESIGN.md Layout 개정안을 사용자에게 보이고 승인받은 뒤 코드를 고친다. CLAUDE.md 규칙 1)
1. **정렬 단위는 화면 묶음:** `.main`의 바로 아래 자식(홈 `.home`, Day `.lesson`, 월드 `.world-page`, 부록 `.page-article`, 설정 `.settings`, 검색, 상태 화면)마다 자기 상한 폭에 `margin-inline: auto`를 준다. 묶음 안의 글·카드는 지금처럼 왼쪽 정렬이다. 글 줄의 시작점을 화면마다 흔들지 않기 위해서다.
2. **상한 폭은 기존 토큰을 쓴다:** 홈·월드는 `--content-max`(1120px, 지금의 62rem 상수를 없앤다). 오른쪽 열이 있는 Day·부록은 `--lesson-max + --space-xl + --aside-w`(720 + 32 + 220 = 972px) 묶음을 가운데에 두고, 격자의 `justify-content: start`를 없앤다. 오른쪽 열이 없을 때(1280px 미만)는 글 열 묶음 자체가 가운데에 온다. 설정·검색·상태 화면은 지금 상한 그대로 가운데에 둔다.
3. **글 열은 넓히지 않는다:** `--lesson-max` 720px를 유지한다. 넓은 화면은 여백을 좌우로 나눌 뿐 줄 길이를 늘리지 않는다. 근거: WCAG 1.4.8(AAA)의 줄 폭 80자(CJK 40자) 이하 [검색: W3C Understanding SC 1.4.8].
4. **틀(셸):** 사이드바(왼쪽 280px)와 상단 바(워드마크 왼쪽 끝, 검색·테마 오른쪽 끝)는 지금처럼 화면 전체 폭에 붙인다. 푸터 안 내용은 본문과 같은 `--content-max` 묶음으로 가운데에 둔다. 상단 바까지 가운데로 묶을지는 개정안을 보일 때 사용자에게 묻는다.
5. **새 브레이크포인트는 없다:** `max-width` + `margin-inline: auto`만으로 1024px부터 넓은 화면까지 연속으로 맞춘다(The Fluid Rule). 본문 폭이 상한보다 좁은 구간(1024~1440px의 홈 등)은 지금처럼 꽉 차서 바뀌지 않는다. 넓은 화면 구간 이름은 참고로만 적는다. Android WindowManager 1.5는 1200dp 이상을 Large, 1600dp 이상을 Extra-large로 나눈다 [검색: Android Developers Blog 2025-10].
6. **바뀌지 않아야 하는 것:** 컨테이너 쿼리 기준(`.main`, 퀘스트 카드, 지도, 다른 월드)과 그 결과 배치, 퀘스트 로그·목차의 sticky, 앵커 이동 위치(`scroll-padding-top`), 서랍·Modal·토스트 위치, 320~1280px의 모든 화면.

**테스트와 완료 기준**
- e2e `wide layout centers each screen`: 1280·1440·1920px × 홈·Day(p1-d04)·월드·용어 사전·설정·검색 페이지에서 내용 묶음의 좌우 여백(본문 안쪽 기준) 차이가 2px 이하다. 1920px Day에서 글 열 폭 720px, 퀘스트 로그 폭 220px, 퀘스트 로그 sticky 유지. 가로 스크롤 0.
- 시각 테스트: 1440·1920 폭 장면(홈·Day·월드·용어 사전·설정 × 라이트·다크)을 추가한다. 1280px에서 위치가 바뀌는 기존 기준 이미지(설정 등)와 새 이미지는 사용자에게 보이고 승인받은 뒤 갱신한다.
- 전 페이지 점검: `check:site` 폭 목록에 1920을 더해 5폭(320·375·768·1280·1920)에서 문제 0. CLAUDE.md 규칙 6과 CHECKPOINT 기준선의 "4폭" 문구도 같이 고친다.
- 눈으로 확인: 1440·1920px 라이트·다크 스크린샷(홈·Day·월드·설정)을 고치기 전과 후로 나란히 보고에 넣는다.

## 12. 범위 대응표

빠진 것이 없는지 확인하는 표다. 왼쪽 항목은 모두 오른쪽 마일스톤에서 끝난다.

| 출처 | 항목 | 마일스톤 |
|---|---|---|
| 원 설계서 4장 | 홈 대시보드 | M3, M4 |
| | 사이드바 | M2 |
| | Day 페이지, 정답, 체크리스트, 잠금 규칙 | M9, M10 |
| | 진도 저장, 백업·복원 | M6 |
| | 검색 | M5 |
| | 부록(시작하기, 용어, 문제 해결, 설치, 단축키) | M7, C33 |
| | 편의(코드 복사, 테마, 휴대폰, 키보드) | M0(테마 메뉴), M2, M9, M10 |
| | 오프라인, 접근성 | M0, M1, Q1 |
| 개편 설계서 12장 | 단계 A 기반 | M0, M1, M2 |
| | 단계 B 홈 | M3, M4 |
| | 단계 C Day와 나머지 | M5~M11 |
| | 단계 D 그림 | M12, M13 |
| | 단계 E 다듬기 | M14, Q1~Q3 |
| 개편 설계서 13장 | 열린 결정(줄간격, 알림·코드·위험 색) | M8 |
| | North Star 이름 | Q3 |
| 계획서 | T16 | C1 |
| | T17, T18 | C2~C5 |
| | T19 | C6, C7 |
| | T22~T26 | C9~C18 |
| | T27 | C19, C20 |
| | T30~T33 | C22~C29 |
| | T34 | C30, C31 |
| | T35 | C33 |
| | T36 | C34, C35 |
| | T37 | Q4, Q5 |
| CHECKPOINT 10장 | Windows·PowerShell 실기 미확인 | E1, C7, C20, C31, Q5 |
| | 개요의 중간 코드 뼈대 미컴파일 | 각 W 세션 |
| `progress.md` | 보류 Minor 24줄 | Q4 |

## 13. 범위 밖, 확인하지 못한 것, 위험

**범위 밖**: 계정 동기화, 다국어, 동영상, 소리, 마스코트, 모션 라이브러리와 CDN, 모든 Day 전용 그림(보류), 4차 프로젝트 본문.

**확인하지 못한 것**
- 치지직 실서버 연동. 테스트 모드로만 검증하고 본문에 그렇게 적는다.
- Safari, 휴대폰 실기기, 화면 낭독기. 각 보고에 "확인하지 못함"으로 적는다.
- Windows 11 Home의 Docker Desktop 지원. E1에서 이 PC의 에디션으로 확인한다.

**위험과 대응**

| 위험 | 대응 |
|---|---|
| 개편 중 옛 화면과 새 화면이 섞인다 | M0에서 토큰과 셸을 먼저 전부 바꾼다. 사용자 전달은 M14 이후다 |
| 기존 e2e 26개가 화면 개편으로 깨진다 | 화면을 바꾸는 마일스톤이 해당 e2e를 같은 세션에서 고친다. 동작 검증 내용은 줄이지 않는다 |
| 글꼴과 Three.js로 파일이 커진다 | 쓰인 글자만 서브셋, 3D 700KB 예산, 전체 16MB 미만을 빌드 테스트로 막는다 |
| 한 세션에 마일스톤이 안 끝난다 | 끝난 데까지 `progress.md`에 적고 남은 부분을 다음 세션이 이어서 한다. 마일스톤을 쪼갤 때는 완료 기준을 나눠 적는다 |
| 본문 작성 세션이 자기 글의 문제를 못 본다 | 리뷰는 반드시 새 세션이 한다. 통합 리뷰를 두 번(통독, 기술) 둔다 |
| 도구가 없어 P3·SP 검증이 막힌다 | E1을 콘텐츠 맨 앞에 둔다. 설치를 승인받지 못한 도구의 검증은 "미실행"으로 적고 Docker 없는 경로(R18)로 진행한다 |
| 외부 사실이 본문 작성 중에 낡는다 | W 세션이 쓰기 전에 `external-facts.md`의 해당 항목을 다시 확인한다. Q4에서 전수 확인한다 |

## 출처
- GitHub Pages 사용자 지정 워크플로: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- pixelmatch 8.0.0 목록: https://socket.dev/npm/package/pixelmatch/overview/8.0.0
- pixelmatch README(7.1.0): https://cdn.jsdelivr.net/npm/pixelmatch@7.1.0/README.md

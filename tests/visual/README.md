# 시각 테스트

교재 화면을 찍어 `baseline/`의 기준 이미지와 픽셀 단위로 비교한다.

## 실행

`textbook/` 폴더에서 실행한다. 먼저 `NODE_PATH`를 `npm root -g`의 출력 경로로 맞춘다(`docs/CHECKPOINT.md` 5.2).

```bash
npm run test:visual
```

```bash
npm run test:visual:update
```

- `test:visual`: 비교만 한다. 실패하면 `tests/visual/.out/`에 `<이름>.actual.png`(새로 찍은 것)와 `<이름>.diff.png`(다른 곳이 빨간색)를 남긴다. 이 폴더는 git에서 제외된다.
- `test:visual:update`: 기준 이미지를 새로 저장한다. **의도한 화면 변경이고 사용자가 승인했을 때만** 실행한다. 실행한 뒤 바뀐 이미지를 모두 열어 확인하고 함께 커밋한다.

## 무엇을 비교하나

- 장면마다 폭(기본 375·768·1280, 표의 `widths`가 있으면 그 폭) × 라이트·다크를 찍는다. 장면 목록의 기준은 `visual.test.mjs`의 `SCENES`다. 이 표와 `baseline/` 폴더가 그 목록과 같은지는 테스트가 본다(`README lists every scene`, `baseline folder holds exactly the scene images`).
- 파일 이름: `baseline/<장면>-<폭>-<테마>.png`.
- 고정 조건: 실제 교재(`textbook/content`) 빌드, 뷰포트 높이 900, 배율 1, 움직임 줄이기, `ko-KR`, 시각 `2026-01-01T00:00:00+09:00`, 내장 글꼴 로드 후 촬영. `fullPage`가 없으면 보이는 부분만 찍는다. 설정 화면의 빌드 날짜는 가린다.
- 판정: 색 거리 문턱값 0.02(OKLab, pixelmatch 8)를 넘는 픽셀이 전체의 0.1%보다 많으면 실패. 크기가 다르면 바로 실패. 문턱값은 `compare.mjs`에 있다.

### 장면 옵션

| 옵션 | 뜻 |
|---|---|
| `widths` | 이 폭에서만 찍는다 |
| `fullPage` | 화면 아래까지 전체를 찍는다 |
| `open` | 찍기 전에 누를 선택자(첫 번째 일치만) |
| `waitFor` | 누른 뒤 나타나기를 기다릴 선택자 |
| `scrollTo` | 이 선택자의 첫 요소를 상단 바 바로 아래로 옮겨 찍는다 |
| `ready` | 스크롤한 뒤 찍기 전에 나타나기를 기다릴 선택자(3D 그림의 상태) |
| `webgl: false` | WebGL을 못 쓰는 브라우저처럼 만든다 |
| `media` | 찍기 직전에 흉내 낼 미디어 종류(`print`면 인쇄 스타일) |

### 장면 목록

진도 이름은 `visual.test.mjs` 위쪽 상수다. `P1_FIRST_THREE`는 P1 Day 1~3 완료, `P1_FIRST_TEN`은 Day 1~10, `P1_FIRST_NINETEEN`은 Day 1~19, `P1_ALMOST`는 Day 1~29, `P1_CLEAR`는 P1 30 Day 완료, `ALL_DONE`은 모든 Day 완료, 없음은 진도가 없는 첫 방문이다.

| 장면 | 화면·상태 | 폭 | 옵션 |
|---|---|---|---|
| `home` | 홈, P1_FIRST_THREE | 기본 | fullPage |
| `day` | Day 1 첫 화면 | 기본 | |
| `day-code` | Day 1 코드 블록 | 기본 | scrollTo |
| `day-table` | Day 1 표 | 기본 | scrollTo |
| `day-answer` | Day 1 정답 게이트 | 기본 | scrollTo |
| `day-trouble` | Day 1 증상 하나 펼침 | 기본 | open, scrollTo |
| `day-foot` | Day 1 완료 영역과 Day 이동 | 기본 | scrollTo |
| `day-check` | Day 4 체크리스트 한 칸 체크 | 기본 | open, scrollTo |
| `day-goal` | Day 4 체크 뒤 완료 영역 | 기본 | open, scrollTo |
| `day-quest` | Day 1 좁은 화면 퀘스트 로그 펼침 | 375·768 | open |
| `settings` | 설정, 진도 없음 | 기본 | |
| `notfound` | 없는 주소 화면 | 기본 | |
| `confirm` | 설정의 진도 초기화 확인 창 | 기본 | open |
| `locked` | 두 번째 프로젝트 Day 1 잠금 화면 | 375·1280 | |
| `drawer` | 메뉴 서랍 | 375·768 | open |
| `search` | 검색 창 | 기본 | open |
| `search-page` | 검색 페이지 | 기본 | |
| `home-first` | 홈, 첫 방문 | 375·1280 | fullPage |
| `home-clear` | 홈, P1_CLEAR(월드 클리어) | 375·1280 | fullPage |
| `home-done` | 홈, ALL_DONE(모든 월드 클리어) | 375·1280 | fullPage |
| `world` | P1 월드 화면 | 기본 | |
| `start` | 시작하기 부록 | 기본 | |
| `glossary` | 용어 사전 | 기본 | |
| `troubleshooting` | 문제 해결, 첫 증상 펼침 | 기본 | open |
| `toast` | 잠긴 월드 카드를 눌렀을 때 토스트 | 375·1280 | open |
| `levelup` | Day 4 완료 → 레벨업 Modal | 기본 | open |
| `world-clear` | Day 30 완료 → 월드 클리어 Modal | 375·1280 | open |
| `term` | Day 1 용어 서랍 | 기본 | open |
| `toast-reward` | 진도 없이 Day 1 완료 → 보상 토스트 | 375·1280 | open |
| `wide-home` | 넓은 화면 홈 | 1440·1920 | fullPage |
| `wide-day` | 넓은 화면 Day 4 | 1440·1920 | |
| `wide-world` | 넓은 화면 P1 월드 | 1440·1920 | |
| `wide-glossary` | 넓은 화면 용어 사전 | 1440·1920 | |
| `wide-settings` | 넓은 화면 설정 | 1440·1920 | |
| `fig-request` | Day 1 요청·응답 단계 그림(마지막 단계) | 기본 | scrollTo |
| `fig-paths-site` | Day 4 경로 그림 | 375·1280 | scrollTo |
| `fig-paths-dev` | Day 5 경로 그림 | 기본 | scrollTo |
| `fig-git` | Day 7 Git 그림 | 기본 | scrollTo |
| `fig-flex` | Day 11 Flex 값 고르기 그림(기본값) | 기본 | scrollTo |
| `fig-box-3d` | Day 10 3D 상자 모델(처음 시점) | 기본 | scrollTo, ready |
| `fig-box-static` | Day 10 WebGL 없을 때 정적 그림 | 375·1280 | webgl: false, scrollTo, ready |
| `fig-dom-site` | Day 6 3D DOM 트리 | 375·1280 | scrollTo, ready |
| `fig-dom-cards` | Day 20 3D DOM 트리(카드) | 1280 | scrollTo, ready |
| `print-day` | Day 1 인쇄: 테마와 상관없이 라이트 색, 셸 없음 | 375·1280 | media: print |

## 기준 이미지는 이 PC(Windows)에서만 만든다

글꼴 렌더링과 이모지 글꼴은 운영체제마다 다르다. 다른 운영체제나 CI에서 돌리면 화면이 같아도 실패한다. 기준 이미지를 만든 환경과 같은 Windows + 전역 Playwright Chromium에서만 비교한다.

## 장면 추가

`visual.test.mjs`의 `SCENES`에 한 줄을 더하고, 위 장면 목록 표에도 한 행을 더한다.

```js
{ id: 'search', hash: '#/search', progress: null },
```

`progress`는 `{ completed: ['p1-d01', …], lastDay: 'p1-d01' }` 또는 `null`(진도 없음)이다. 추가한 뒤 사용자 승인을 받아 `test:visual:update`로 기준 이미지(폭 수 × 2장)를 만들고 모두 열어 확인한다. 장면을 지우면 그 장면의 기준 이미지도 함께 지운다. 남은 파일이 있으면 `baseline folder holds exactly the scene images`가 실패한다.

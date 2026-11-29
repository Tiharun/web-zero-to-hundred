# 제3자 구성 요소와 라이선스

이 교재(`index.html` 한 파일)에 들어가는 글꼴·라이브러리와, 교재를 만들고 검사할 때만 쓰는 도구의 라이선스다. 값의 출처와 확인일은 `docs/research/external-facts.md` 14.3절에 있다.

저작권자는 이름만 적고 연락처(이메일 등)는 옮기지 않는다. 라이선스 전문은 각 행의 "전문 위치"에 있는 원본 파일을 따른다.

## 1. 배포본(`index.html`)에 들어가는 것

| 구성 요소 | 버전 | 라이선스 | 저작권자 | 전문 위치 | 넣는 방식 |
|---|---|---|---|---|---|
| Wanted Sans Variable (`WantedSansVariable.ttf`) | 1.003 | SIL Open Font License 1.1 | The Wanted Sans Project Authors | `textbook/fonts/OFL-WantedSans.txt` | 교재에 쓰인 글자만 남긴 서브셋을 WOFF2로 바꿔 `@font-face` data URL로 넣는다. 서브셋은 OFL의 수정본이라 글꼴 이름을 `WZH Wanted Sans`로 바꾼다 |
| Galmuri11 (`Galmuri11.ttf`) | 2.404 | SIL Open Font License 1.1 | Lee Minseo | `textbook/fonts/OFL-Galmuri.txt` | 같은 방식, 이름 `WZH Galmuri11` |
| D2Coding (`D2Coding.ttf`) | 1.4.0 | SIL Open Font License 1.1, 예약 글꼴 이름 "D2Coding"·"D2Coding-Bold" | NAVER Corporation | `textbook/fonts/OFL-D2Coding.txt` | 코드 블록 글자만 남긴 서브셋. 예약 이름을 쓸 수 없어 이름을 `WZH Code`로 바꾼다 |
| `three` (three.js) | 0.187.0 | MIT | three.js authors | `textbook/node_modules/three/LICENSE` | 교재가 쓰는 클래스만 묶어 `index.html` 안 `<script type="text/plain" id="three-src">` 블록으로 넣는다. 블록 바로 앞 주석에 LICENSE 전문이 있다 |

- 글꼴 이름 바꾸기는 `textbook/lib/subset_fonts.py`가 name 표(nameID 1·4·6·16·21)를 고쳐서 한다. 원본 글꼴 파일은 `textbook/fonts/`에 그대로 둔다.
- OFL은 글꼴을 따로 팔지 않는 한 문서에 넣어 배포하는 것을 허락한다. 글꼴과 함께 저작권 고지와 라이선스를 주어야 하므로 이 문서와 원본 라이선스 파일을 저장소에 함께 둔다.

## 2. 빌드·테스트에만 쓰는 것 (배포본에 들어가지 않음)

| 구성 요소 | 버전 | 라이선스 | 쓰는 곳 |
|---|---|---|---|
| `esbuild` | 0.28.2 | MIT | 앱 스크립트와 three.js 묶기·줄이기 (`textbook/build.mjs`) |
| `marked` | 18.1.2 | MIT | Day·부록 Markdown을 HTML로 바꾸기 (`textbook/lib/markdown.mjs`) |
| `highlight.js` | 11.12.0 | BSD-3-Clause | 빌드할 때 코드 블록에 구문 강조 클래스(`hljs-…`)를 붙인다. 라이브러리 코드는 배포본에 없고 클래스 이름만 남는다 |
| `pixelmatch` | 8.0.0 | ISC | 시각 테스트 이미지 비교 (`tests/visual/`) |
| `pngjs` | 7.0.0 | MIT | 시각 테스트 PNG 읽기·쓰기 |
| Playwright (전역 설치) | 1.63.0 | Apache-2.0 | e2e·시각 테스트·전 페이지 점검의 브라우저 자동화 |
| fontTools (Python) | 4.66.1 | MIT | 글꼴 서브셋과 이름 바꾸기 |
| Brotli (Python) | 1.2.1 | MIT | WOFF2 압축 |

## 3. 교재 자체

교재 본문·코드·디자인은 MIT 라이선스를 따른다(2026-11-30 결정). 전문은 저장소 루트의 `LICENSE`에 있다. 위 1·2절의 제3자 구성 요소는 MIT가 아니라 각자의 라이선스를 그대로 따른다.

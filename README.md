# 각양각칸

전시를 소개하는 정적 웹사이트입니다. 루트의 `index.html`을 브라우저에서 열면 메인 페이지를 볼 수 있습니다.

## 파일 구조

```text
.
├── index.html         메인
├── about.html         전시와 키비주얼 소개
├── style.html         스타일 엮기 프로젝트
├── archive.html       전시 기록 사진
├── locker.html        각양각칸 열어보기
├── css/style.css      공통 스타일
├── js/main.js         이미지가 로드되면 임시 영역을 교체
├── assets/
│   ├── lettering/     페이지 레터링
│   ├── graphics/      홈, 사물함, 키비주얼 제작 과정
│   ├── archive/       전시 기록 사진
│   └── fonts/         폰트 보관용
└── reference/         첨부한 레이아웃 시안
```

각양각칸이란? 페이지의 최신 시안은 `reference/about-reference.png`입니다.

## 이미지 추가

아래 경로에 대소문자와 확장자를 맞춰 원본 파일을 저장한 뒤 페이지를 새로고침하면 됩니다. 파일이 없거나 불러올 수 없으면 임시 영역이 표시됩니다. 홈 링크는 이미지가 들어오기 전에도 작동합니다.

| 저장 위치 | 파일명 | 사용 위치 |
| --- | --- | --- |
| `assets/lettering/` | `main.svg` | 메인 레터링 |
| `assets/lettering/` | `about.svg` | 전시 소개 제목 |
| `assets/lettering/` | `style.svg` | 스타일 엮기 프로젝트 제목 |
| `assets/lettering/` | `archive.svg` | 아카이빙 제목 |
| `assets/lettering/` | `keyvisual.svg` | 전시 소개의 키비주얼 소제목 |
| `assets/graphics/` | `home.svg` | 내부 페이지 네 곳의 홈 링크 |
| `assets/graphics/` | `locker-top.svg` | 메인 상단 사물함 |
| `assets/graphics/` | `locker-bottom.svg` | 메인 하단 사물함 |
| `assets/graphics/` | `keyvisual-process.svg` | 전시 소개의 키비주얼 제작 과정 |
| `assets/archive/` | `01.jpg`, `02.jpg`, `03.jpg` | 아카이빙 사진 세 곳 |

아카이빙에 사진을 더 추가하려면 `archive.html`의 마지막 사진 항목을 복제해 `src`와 `alt`를 바꾸세요. 홀수 번째는 왼쪽, 짝수 번째는 오른쪽에 자동으로 정렬됩니다.

## 디자인과 본문 수정

`css/style.css` 상단의 `:root`에서 공통 수치를 수정할 수 있습니다.

본문과 메뉴는 `assets/fonts/`의 Pretendard Medium 웹폰트를 사용합니다. Illustrator 아트보드 폭 828pt를 기준으로 본문 글자 25pt와 행간 40pt를 화면 폭에 비례해 적용합니다. 메인 메뉴는 항목당 한 줄이며 항목 간격은 배치 변수로 조정합니다. [Pretendard 공식 배포](https://github.com/orioncactus/pretendard/releases/tag/v1.3.9)

| 항목 | CSS 변수 |
| --- | --- |
| 배경과 글자색 | `--background-color`, `--text-color` |
| 본문과 메뉴 서체 | `--font-family`, `--font-weight`, `--font-size-pt`, `--body-leading-pt`, `--body-letter-spacing`, `--menu-font-size`, `--menu-letter-spacing` |
| 최대 폭과 공통 여백 | `--page-max-width`, `--inner-gutter`, `--inner-top`, `--inner-bottom` |
| 홈 버튼과 내부 레터링 | `--home-width`, `--home-height`, `--home-gap`, `--inner-lettering-height` |
| 메인 레터링과 메뉴 배치 | `--main-lettering-width`, `--main-lettering-gap`, `--main-menu-*`, `--menu-row-spacing` |
| 소개문 너비와 문단 간격 | `--about-copy-width`, `--about-first-paragraph-width`, `--about-copy-gap`, `--style-copy-width`, `--paragraph-gap` |
| 키비주얼 여백과 이미지 폭 | `--keyvisual-section-gap`, `--keyvisual-copy-gap`, `--keyvisual-copy-width`, `--keyvisual-process-width`, `--about-bottom` |
| 사진 너비와 간격 | `--archive-photo-width`, `--archive-gap` |

스타일 엮기 프로젝트의 임시 소개문은 `style.html`의 `.style-copy`에서 수정할 수 있습니다. 페이지 높이는 본문과 이미지에 따라 늘어납니다.

## GitHub Pages 설정

저장소의 **Settings → Pages**에서 Source를 **Deploy from a branch**로 설정한 뒤 브랜치 `main`과 폴더 `/ (root)`를 선택하면 됩니다. 루트의 HTML을 그대로 사용하므로 빌드 단계는 필요하지 않습니다.

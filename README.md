# 각양각칸

전시를 소개하는 정적 웹사이트입니다. 루트의 `index.html`을 브라우저에서 열면 메인 페이지를 볼 수 있습니다.

## 파일 구조

```text
.
├── index.html         각양각칸 열어보기와 가로 사물함 목록
├── about.html         전시와 키비주얼 소개
├── style.html         스타일 엮기 프로젝트
├── locker.html        학생별 포스터와 사물함 상세
├── css/style.css      공통 스타일
├── js/main.js         사물함 순서와 학생별 상세 전환
├── js/work-copy.js    학생별 포스터와 사물함의 제목·설명
├── public/images/     학생별 사물함 내부 사진
├── assets/
│   ├── lettering/     페이지 레터링
│   ├── graphics/      메뉴와 뒤로가기 아이콘, 키비주얼 제작 과정
│   ├── works/         전시 대표 포스터와 학생별 작업 사진
│   └── fonts/         폰트 보관용
└── reference/         첨부한 레이아웃 시안
```

각양각칸이란? 페이지의 최신 시안은 `reference/about-reference.png`입니다.

## 이미지 추가

아래 경로에 대소문자와 확장자를 맞춰 원본 파일을 저장한 뒤 페이지를 새로고침하면 됩니다. 파일이 없거나 불러올 수 없으면 임시 영역이 표시됩니다. 메뉴와 뒤로가기는 SVG를 넣기 전에도 작동합니다.

| 저장 위치 | 파일명 | 사용 위치 |
| --- | --- | --- |
| `assets/lettering/` | `explore.svg` | 각양각칸 열어보기 제목 |
| `assets/lettering/` | `gak-black.svg`, `yang-black.svg`, `kan-black.svg` | 사물함 목록 하단 블랙 포스터 |
| `assets/lettering/` | `gak-white.svg`, `yang-white.svg`, `kan-white.svg` | 사물함 목록 하단 화이트 포스터 |
| `assets/lettering/` | `about.svg` | 전시 소개 제목 |
| `assets/lettering/` | `style.svg` | 스타일 엮기 프로젝트 제목 |
| `assets/lettering/` | `keyvisual.svg` | 전시 소개의 키비주얼 소제목 |
| `assets/graphics/` | `menu.svg`, `back.svg` | 공통 햄버거 메뉴, 학생 상세 뒤로가기 |
| `assets/graphics/` | `keyvisual-process.svg` | 전시 소개의 키비주얼 제작 과정 |
| `assets/works/` | `exhibition-poster-1.svg`, `exhibition-poster-2.svg` | 첫 구역 왼쪽의 전시 대표 포스터 |
| `assets/works/` | `exhibition-poster-1-inverted.svg`, `exhibition-poster-2-inverted.svg` | 전시 대표 포스터의 반전 버전 |
| `assets/works/` | `01-poster.jpg` 등 | 학생별 인쇄용 포스터 원본 |
| `assets/works/srgb/` | `01-poster.png` 등 | 목록과 상세에 표시하는 학생별 sRGB 포스터 |
| `public/images/` | `01-locker.jpg` 등 | 학생별 사물함 내부 사진 |

사물함 내부 사진은 1000 × 1422px의 sRGB JPG를 권장합니다. `public/images/`에서 학생 번호에 맞는 파일을 교체하면 상세 화면에 반영됩니다. 사진은 원본 비율을 유지하면서 포스터 영역을 채웁니다. 21번과 22번은 하단 전시물이 보이도록 `css/style.css`에서 표시 위치를 조정했습니다.

하단 글자 포스터는 `207:295` 비율로 표시합니다. 포스터를 누르면 같은 글자의 다른 색상 SVG가 나타나고, 다시 누르면 원래 버전으로 돌아갑니다. 첫 구역 왼쪽의 전시 대표 포스터 두 장에도 같은 전환을 적용합니다.

학생 이름과 전시장 순서는 `js/main.js`의 `exhibitionGroups`에서 관리합니다. 각 학생의 두 자리 ID를 이미지 파일명에 사용합니다. 상세의 제목과 설명은 `js/work-copy.js`에서 같은 ID 아래 `poster`와 `locker`로 나눠 등록합니다. `title`은 작품명이며 `description`과 `descriptionEn`은 각각 국문과 영문 설명입니다. 예를 들어 `locker.html?student=01`은 오지원 학생의 상세입니다.

포스터를 교체할 때는 새 원본을 sRGB로 변환해 `assets/works/srgb/`에 같은 번호의 PNG로 저장합니다. macOS에서는 예시 명령의 파일 번호를 바꿔 변환할 수 있습니다.

```sh
sips -m '/System/Library/ColorSync/Profiles/sRGB Profile.icc' -s format png \
  assets/works/01-poster.jpg --out assets/works/srgb/01-poster.png
```

## 디자인과 본문 수정

`css/style.css` 상단의 `:root`에서 공통 수치를 수정할 수 있습니다.

본문과 메뉴는 `assets/fonts/`의 Pretendard Medium 웹폰트를 사용합니다. Illustrator 아트보드 폭 828pt를 기준으로 본문 글자 25pt와 행간 40pt를 화면 폭에 비례해 적용합니다. [Pretendard 공식 배포](https://github.com/orioncactus/pretendard/releases/tag/v1.3.9)

학생별 영문 설명에는 공식 배포본의 을유1945 Regular 웹폰트를 사용합니다. [을유문화사 서체 안내](https://www.eulyoo.co.kr/member/font.php)

| 항목 | CSS 변수 |
| --- | --- |
| 배경과 글자색 | `--background-color`, `--text-color` |
| 본문과 메뉴 서체 | `--font-family`, `--font-weight`, `--font-size-pt`, `--body-leading-pt`, `--body-letter-spacing`, `--menu-font-size` |
| 최대 폭과 공통 여백 | `--page-max-width`, `--inner-gutter`, `--inner-top`, `--inner-bottom` |
| 상단 메뉴와 내부 레터링 | `--tap-size`, `--header-gap`, `--inner-lettering-height` |
| 사물함 목록과 학생 상세 | `--exhibition-gutter`, `--exhibition-inline-offset`, `--exhibition-gap`, `--exhibition-tile-gap`, `--exhibition-group-width`, `--exhibition-tile-ratio`, `--poster-ratio`, `--work-gutter` |
| 학생 상세의 제목, 이름, 설명 크기 | `--work-title-size-pt` (36pt), `--work-student-size-pt` (23pt), `--work-description-size-pt` (21pt) |
| 소개문 너비와 문단 간격 | `--about-copy-width`, `--about-first-paragraph-width`, `--about-copy-gap`, `--style-copy-width`, `--paragraph-gap` |
| 키비주얼 여백과 이미지 폭 | `--keyvisual-section-gap`, `--keyvisual-copy-gap`, `--keyvisual-copy-width`, `--keyvisual-process-width`, `--about-bottom` |

스타일 엮기 프로젝트의 임시 소개문은 `style.html`의 `.style-copy`에서 수정할 수 있습니다. 페이지 높이는 본문과 이미지에 따라 늘어납니다.

## GitHub Pages 설정

저장소의 **Settings → Pages**에서 Source를 **Deploy from a branch**로 설정한 뒤 브랜치 `main`과 폴더 `/ (root)`를 선택하면 됩니다. 루트의 HTML을 그대로 사용하므로 빌드 단계는 필요하지 않습니다.

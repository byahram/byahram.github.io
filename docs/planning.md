# Ahram Kim — Personal Website 기획

## 목표와 범위

`byahram.github.io`는 김아람(Ahram Kim)의 개인 웹사이트다. 주요 콘텐츠는 이력서와 포트폴리오다. 공통 Document Viewer에서 두 문서를 열람하며, 이후 같은 문서를 A4 PDF로 출력할 수 있도록 구성한다. 콘텐츠는 저장소의 정적 데이터와 React 컴포넌트로 관리한다. 화면 상태는 React Hooks를 사용한다. Next.js, React Router, 전역 상태 라이브러리, 드래그 앤 드롭, UI 키트, 백엔드 및 데이터베이스는 도입하지 않는다.

## 현재 프로젝트

React/Vite 초기화 커밋은 `c01286f`이다. Phase 02에서 문서 선택 화면과 세 MPA 진입점을 구성했고, Phase 03에서 두 문서 화면에 공통 A4 Viewer를 적용했다. `package.json`, `package-lock.json`, 로컬 설치 트리를 확인했다.

| 기술 | 설치 버전 |
| --- | --- |
| React / React DOM | 19.3.1 |
| Vite / React 플러그인 | 8.4.6 / 6.4.0 |
| TypeScript | 6.0.3 |
| Tailwind CSS / Vite 플러그인 | 4.3.5 / 4.3.5 |
| Lucide React | 1.98.0 |
| Playwright | 1.66.1 |

Vite 및 React 플러그인은 Node `^20.19.0 || >=22.12.0`, ESLint는 `^20.19.0 || ^22.13.0 || >=24`, Playwright는 `>=20`을 요구한다. Node 24 LTS를 개발과 향후 CI 기준으로 정했다. Tailwind Vite 플러그인을 연결하고 앱 및 Vite 설정의 TypeScript에 `strict: true`를 적용했다.

## 구조와 라우팅

- `index.html`은 항상 Vite MPA 진입점이다. `resume/index.html`과 `portfolio/index.html`은 개발 환경에서 사용할 수 있으며, 공개 빌드에서는 공개 설정이 true인 문서만 진입점으로 등록한다. 빌드 결과는 각각 `dist/index.html`, `dist/resume/index.html`, `dist/portfolio/index.html`이다. GitHub Pages 사용자 사이트의 루트 경로를 기준으로 하고 링크는 일반 앵커를 사용한다. 직접 접근과 새로고침은 정적 서버와 배포 환경에서 모두 검증한다.
- `src/pages/`에 문서별 진입점과 화면을 두고, `src/components/document/`에 공통 Viewer, A4Page, 목차와 Toolbar를 둔다. 문서별 실제 콘텐츠가 들어오는 시점에 `src/data/`에서 데이터와 표시를 분리한다.
- 색·폰트·공통 스타일은 `src/styles.css`에, 뷰어와 인쇄 CSS는 `src/components/document/viewer.css`에 둔다. 승인된 정적 자원은 `public/fonts/`, `public/images/`, `public/pdf/`에 둔다. PDF 생성은 `scripts/`, Pages 워크플로는 `.github/workflows/`에 실제 구현 시 추가한다.

[Vite 다중 페이지 빌드](https://vite.dev/guide/build.html#multi-page-app) · [GitHub Pages 배포](https://vite.dev/guide/static-deploy.html#github-pages)

## 디자인과 동작

| 항목 | 기준 |
| --- | --- |
| 팔레트 | 배경 `#F3F4F6`, 종이 `#FFFFFF`, 본문 `#242424`, 보조 텍스트 `#92918C`, 선 `#DEDDD8`. 강조색 없이 명도 차이로 위계를 표현한다. |
| 타이포그래피 | 영문 Geist, 한글 Pretendard, 고정폭 Geist Mono. |
| 공통 | 전체 배경을 유지하고 콘텐츠 영역만 최대 1280px로 제한한다. A4 문서에 흰 배경과 은은한 그림자를 사용한다. |
| 메인 | 600px 이내 콘텐츠를 화면 중앙에 배치한다. Ahram Kim., 현재 연도, Resume 기본 버튼, Portfolio 아웃라인 버튼, 확인된 외부 링크 아이콘과 하단 저작권 표기를 제공한다. |
| 뷰어 | 데스크톱은 190px 목차, 기본 너비 약 794px 문서, 190px 도구 영역과 16px 열 간격을 기준으로 한다. 패딩과 실제 뷰포트에 따라 열을 조정한다. |
| 목차 | 뒤로가기, 문서명, 작성자·연도, 페이지 제목과 번호, A4 규격을 표시한다. Sticky 목차에서 선택한 문서 영역으로 이동하고 스크롤과 활성 항목을 동기화한다. |
| 문서와 도구 | A4 세로 210 × 297mm, 페이지 번호와 화면상 32px 간격을 유지한다. 오른쪽 Sticky Toolbar에는 Export PDF만 표시한다. 작은 화면에서는 상단의 오른쪽에 배치한다. A4 문서는 가용 너비에 맞춰 자동 축소하며 최대 100%를 유지한다. 다운로드 버튼은 PDF가 포함된 빌드에서 활성화된다. |

보조색은 얇은 장식과 보조 표기에 우선 사용한다. 본문과 주요 컨트롤은 실제 배경에서 읽기 쉬운 대비를 확보하고 아이콘 버튼에는 접근 가능한 이름과 키보드 포커스를 제공한다.

## Phase 06 PDF 방식 검토

Phase 06에서 Toolbar 간소화와 자동 너비 맞춤을 적용했고, 06-2에서 PDF 생성을 연결했다. 인쇄·수동 확대·축소·너비 맞춤 버튼과 배율 표시를 제거했다. A4 출력에서 화면 UI를 숨기고 배율과 페이지 경계를 재설정하는 기존 인쇄 CSS는 Playwright PDF 생성에 재사용한다.

| 후보 | 평가 |
| --- | --- |
| 브라우저 캡처 → 이미지 PDF | 현재 선택을 클릭 시점에 직접 내보낼 수 있다. 페이지별 캡처가 필요하며, 이미지 기반 PDF에서는 텍스트 검색·선택이 어렵고 27페이지 출력은 모바일 메모리와 파일 크기에 부담이 될 수 있다. |
| 브라우저 PDF 직접 조판 | 텍스트와 벡터 출력을 만들 수 있으나 한글 글꼴 임베딩, 줄바꿈, 표지·도식 배치 등을 기존 HTML/CSS와 별도로 유지해야 한다. |
| 빌드 시 Playwright Chromium | 동일한 HTML과 인쇄 CSS를 렌더링해 A4 문서를 만들고, 현재 화면의 언어와 Focus에 맞는 파일을 직접 다운로드하도록 연결할 수 있다. 빌드 시에만 생성하며 모바일에 생성 부담을 주지 않는다. 기존 Playwright를 활용할 수 있다. |
| 서버에서 요청 시 Chromium | 클릭할 때마다 동일한 HTML 기반 PDF를 생성할 수 있다. GitHub Pages 자체에는 실행 백엔드가 없으므로 별도 서비스 운영이 필요하다. |

Phase 06-2에서 **빌드 시 Playwright 생성**을 채택했다. `npm run build`는 `npm run build:web`로 Vite 프로덕션 빌드를 만든 뒤 `npm run pdf`를 실행한다. Playwright는 별도 서버 없이 로컬 빌드 파일을 요청에 연결한다. 승인된 현재 문서에서만 글꼴 및 이미지 로딩을 기다리고 인쇄 레이아웃의 A4 크기, 콘텐츠 넘침, 페이지 수를 검사한다. 실패는 오류와 비정상 종료 코드로 표시한다.

산출물은 `dist/pdf/resume-ko.pdf`, `dist/pdf/resume-en-software.pdf`, `dist/pdf/resume-en-ai.pdf`, `dist/pdf/portfolio.pdf`다. 파일은 Git에서 제외한다. Viewer는 현재 선택과 일치하는 파일이 존재할 때만 다운로드 링크를 표시한다. 기존 Next.js의 브라우저 인쇄창 방식은 사용하지 않는다.

[GitHub Pages 호스팅](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Playwright PDF API](https://playwright.dev/docs/api/class-page#page-pdf) · [html2pdf.js 캡처 제약](https://github.com/eKoopmans/html2pdf.js#known-issues)

## 단계별 완료 기준

| 단계 | 작업 범위 및 완료 기준 |
| --- | --- |
| 01 · 기획 | 저장소, 잠금 파일과 설치 버전을 확인하고 구조·디자인·PDF 계획 및 의사결정 항목을 문서화한다. |
| 02 · 메인 | 세 HTML 진입점과 링크를 설정한다. 메인 화면, 공통 스타일, 글꼴, Strict 설정을 적용하고 키보드와 모바일에서 주요 링크를 검증한다. |
| 03 · 뷰어 | 두 문서가 공통 A4 Viewer를 사용한다. 목차 이동과 활성 표시, 확대·축소, 화면 맞춤, 접힌 모바일 목차와 다운로드 영역을 검증한다. |
| 04 · 이력서 | 승인된 이력서 콘텐츠를 A4로 구성한다. 텍스트 선택, 페이지 경계, 영문·한글 가독성과 공개 범위를 검토한다. |
| 05 · 포트폴리오 | 승인된 경력·개인 프로젝트를 프로젝트당 1~2페이지로 배치한다. 흐름, 여백, 이미지 자산과 공개 권한을 확인한다. |
| 06 · PDF | Toolbar와 자동 맞춤을 적용하고 승인된 빌드 시 PDF 생성 및 다운로드를 구현한다. A4 페이지 수, 폰트, 이미지, 링크, 오버플로를 검증한다. |
| 07 · 배포 및 QA | GitHub Actions에서 `dist/`를 배포한다. 운영에서 세 경로 직접 접근과 새로고침, 반응형, 다운로드 및 PDF를 검증하고 공개 정보와 회사 자료를 최종 점검한다. |

## 확정한 결정과 후속 작업

- **콘텐츠** — 문서의 기본 언어는 한국어이며 기술 용어에는 영어를 사용할 수 있다. 기존 이력서와 포트폴리오의 재사용 여부 및 공개 범위는 Phase 04~05에서 결정한다.
- **PDF** — PDF는 공개 범위 검토와 구현 방식 승인 후 게시한다. 미리보기는 공개 경로 밖에서 검토한다.
- **로컬 폰트** — Geist와 Geist Mono는 Geist 1.10.0, Pretendard는 Pretendard 1.3.9 공식 배포 패키지의 WOFF2를 사용한다. [Geist 라이선스](../public/fonts/Geist-OFL.txt)와 [Pretendard 라이선스](../public/fonts/Pretendard-OFL.txt)는 SIL OFL 1.1 원문이다. [Geist 원본](https://github.com/vercel/geist-font) · [Pretendard 원본](https://github.com/orioncactus/pretendard)
- **대비** — 기본 보조색 `#92918C`는 디자인 토큰으로 유지하고, 현재 보조 텍스트·아이콘과 아웃라인에는 대비를 확보한 `#696863`을 사용한다.
- **배포** — 최초 배포는 사용자 승인 후 수동 실행한다. 워크플로는 Phase 07에서 작성한다.

## Phase 03 구현

두 문서 경로는 같은 `DocumentViewer`에 문서 제목과 페이지 배열을 전달한다. 각 페이지의 안정적인 ID는 목차 링크와 스크롤 위치를 연결한다. Phase 03에서는 경로별 테스트 페이지 3장으로 공통 동작을 검증했다.

`A4Page`는 210 × 297mm 고정 크기에서 렌더링한다. CSS `zoom`이 표시 크기와 페이지의 레이아웃 점유 공간을 함께 조정하며, 페이지 사이 화면 간격은 32px이다. 배율은 가용 너비에 자동으로 맞추되 100%를 넘지 않는다. 세로 스크롤은 브라우저 전체에서 유지한다. ResizeObserver로 본문 경계를 검사해 넘치는 테스트나 실제 콘텐츠를 표시한다.

데스크톱에서는 좌우 도구가 스크롤을 따라가고 작은 화면에서는 목차를 접고 상단 도구 모음으로 전환한다. 인쇄 CSS에서는 배율을 100%로 재설정하고 화면 UI를 숨긴다. Phase 06에서 별도 인쇄 도구를 제거했으며 PDF 파일은 Phase 06-2의 빌드 명령에서 생성한다.

## Phase 03-1 기존 표지 이전

이전 Next.js 프로젝트의 검정색 문서 페이지 다섯 장을 공통 A4 뷰어에 연결했다. Portfolio는 Portfolio·Resume·Career Projects·Personal Projects·Thank You 순서로 5장이다. Resume 표지는 Portfolio 내 섹션 구분 페이지이며 목차 번호는 02다. 독립 Resume 경로는 본문 구현 전까지 문서 0장으로 유지하고 목차와 문서 조작 도구를 숨긴다. Portfolio 목차 번호는 01부터 05까지 매기고, 표지 자체는 원본처럼 장 번호 01·02·03만 표시하며 페이지 푸터를 생략한다.

검정 종이, 20mm 여백, Playfair Display와 Noto Sans KR 서체, 원본 표지 문구와 연도(2026)를 보존했다. 두 서체와 SIL OFL 1.1 라이선스는 `public/fonts/`에서 제공한다. 별도 이미지 자산이 없는 텍스트 표지이며 웹 인터페이스는 기존 Light Cool Gray와 공통 글꼴을 사용한다.

## Phase 04 기존 Resume 본문 이전

독립 `/resume/`에 국문 **경력 및 기술 → 프로젝트 및 자격**, 영문 **Professional Experience → Projects & Qualifications** 순서로 본문 2장을 연결했다. 국문이 기본이며, 영문에서 기존 Frontend · Backend · AI와 AI · Data · Automation을 선택할 수 있다. 선택은 현재 화면에 적용하며 원본 Workspace의 저장·내보내기 로직은 이전 범위에서 제외했다.

기존 문서의 15mm 여백, 본문 10.5pt, 국문 Serif와 Noto Sans KR, 영문 Georgia 제목과 Arial 본문 조합을 유지했다. 공통 A4Page가 페이지 크기, 페이지 번호, 넘침 검사를 담당한다. Portfolio의 Resume 표지는 섹션 구분 페이지로 유지한다.

영문 개인 이메일과 mailto 링크, 사내 도구를 직접 언급한 경력 문장(영문 Focus별 1개)은 공개 승인 전까지 제외했다. 화면에 쓰이던 데이터만 선별했으며 이미지나 PDF를 추가하지 않았다. 다음 단계에서 Portfolio 본문을 이전했다.


### Phase 04-1 Resume 사이드바

언어는 네이티브 라디오를 사용하는 Segmented Control로 선택한다. 영문 Focus는 키보드 조작을 유지하는 네이티브 Select를 사용한다. Resume 사이드바에는 문서 설정, 구분선과 실제 페이지 수(`A4 · 2 Pages`)가 표시된다. Portfolio는 공통 사이드바에서 Contents와 활성 목차를 계속 표시한다.


## Phase 05 기존 Portfolio 본문 이전

원본 작업 트리의 페이지 레지스트리와 정적 렌더링을 기준으로 27장을 구성했다. 기존 검정 표지 5장 사이에 Portfolio 내부 Resume 본문 4장, Career Projects 본문 13장, Personal Projects 본문 5장을 추가했다. 공통 A4Page에서 본문 사방 20mm 여백, Noto Sans KR, 챕터 헤더와 오른쪽 하단 번호를 유지한다. Portfolio 목차는 Resume, Career Projects, Personal Projects로 나뉘며 각 페이지의 실제 출력 번호를 표시한다.

경력 프로젝트 11장은 원본의 공개 승인 대기 문구를 유지한다. CTKCLIP의 정량 지표 3종은 공개 범위가 확인될 때까지 값을 넣지 않는다. 원본의 프로필 사진, CTKCLIP 화면, Builderthon 화면 자리표시자와 텍스트 기반 도식을 재사용했으며 새 이미지나 기존 PDF를 등록하지 않았다. 320px에서 CTKCLIP 결과 페이지의 축소 렌더링이 하단을 침범하지 않도록 해당 페이지의 세로 간격을 소폭 줄였다.

다음 단계는 Phase 06 PDF 출력 검증이다. 원본 저장소의 미커밋 소스, Git 백업 브랜치 및 stash, 기존 PDF와 내보내기 구현은 원본 보존 여부를 결정할 때 별도로 검토한다.


### Phase 05-1 Portfolio 목차

최상위 다섯 표지 링크는 문서 순서를 따른다. Resume, Career Projects, Personal Projects는 표지 링크와 개별 펼침 버튼을 제공하며, 초기에는 모두 접혀 있고 한 번에 하나만 열린다. 여러 페이지로 이어지는 프로젝트는 목차에서 한 항목으로 묶고 실제 시작 페이지 번호를 표시한다. 스크롤에 따른 활성 표시는 펼침 상태를 바꾸지 않는다. 화면 높이보다 목차가 길면 사이드바 고정을 풀어 브라우저 스크롤로 끝까지 접근할 수 있게 한다. 독립 Resume의 목차 미표시 정책은 유지한다.


## Phase 07-1 임시 공개 제한

루트의 `document-publication.json`에서 `resume`, `portfolio`를 각각 관리한다. 현재 두 값은 모두 `false`다. 홈에서는 비공개 문서 버튼을 비활성화하고, GitHub 링크는 계속 제공한다. 개발 서버(`npm run dev`)에서는 플래그와 관계없이 두 문서 경로에서 콘텐츠를 열고 수정할 수 있다.

Vite는 비공개 문서의 독립 진입점을 빌드 그래프에서 빼고 `dist/resume/index.html`, `dist/portfolio/index.html`에는 해당하는 경로에만 홈으로 이동하는 HTML을 생성한다. 슬래시 없는 경로도 정적 서버의 디렉터리 인덱스 경로를 거치며, 쿼리가 있어도 홈 경로로 이동한다. PDF 스크립트는 공개된 문서만 출력하며 둘 다 비공개면 Chromium을 시작하지 않는다. 공개값을 바꾼 뒤 `npm run build`로 전체 산출물을 다시 생성한다.

공개 산출물에서 제외하는 설정이다. 소스·Git 이력의 공개 범위와 이전 운영 배포는 별도로 검토한다.

## Phase 07 배포 준비 및 최종 QA

`.github/workflows/pages.yml`은 수동 실행 전용이며 실행 브랜치가 저장소 기본 브랜치와 일치해야 한다. 빌드 작업에서 Node.js 24, npm 잠금 파일, Playwright Chromium, ESLint, Vite와 PDF 출력 검증을 사용한다. `document-publication.json`과 실제 `dist/`의 PDF 및 문서 경로가 맞아야 아티팩트를 업로드한다. 공식 Pages 배포 작업은 성공한 빌드에 의존한다.

현재 원격 Pages는 브랜치 기반 배포(`legacy`)로 확인했다. 승인 후 Pages Source를 GitHub Actions로 변경하고 README 절차에 따라 실행한다. 현재 두 문서의 공개 제한을 유지한다. 네 PDF URL과 두 뷰어는 두 문서가 승인되어 공개된 빌드에서 제공한다. 실제 Actions 실행과 운영 URL 검증은 배포 승인 후 진행한다.

### 공개 전 확인 항목

- 독립 영문 Resume에서 제외한 개인 이메일, 연락처 링크와 사내 도구 언급은 승인 전까지 복원하지 않는다.
- Portfolio 10–20페이지의 경력 프로젝트는 승인 대기 문구가 있는 원본 페이지다. CTKCLIP 정량 지표 3개는 값이 비공개이며, 프로필과 CTKCLIP·Builderthon의 이미지 자리표시자 8개는 실제 승인 이미지와 구분한다.
- 원본 표지 연도 2026과 홈페이지·뷰어의 동적 현재 연도(점검 시 2027)가 다르다. 문서 개정 연도 변경 여부는 콘텐츠 승인에서 결정한다.
- 생성된 PDF는 페이지별로 텍스트 추출이 가능하다. macOS PDFKit에서는 Portfolio 13페이지와 26페이지 제목 일부가 화면과 다른 순서로 추출된다. PDF 이미지에서 제목의 시각적 배치를 별도로 확인한다.

### 기존 프로젝트 보존

신규 빌드에 기존 폴더의 외부 경로 또는 심볼릭 링크가 필요하지 않다. 기존 프로젝트를 정리하기 전, 신규 프로젝트와 공개 저장소 밖에 기존 디렉터리의 비공개 아카이브를 만든다. `.git/` 전체를 포함해 브랜치, 태그, reflog, stash 및 원격에 없는 이력을 보존한다. 미커밋 소스·데이터, 미추적 파일, 발행 영문 PDF, 인쇄·내보내기 코드, 미이전 자료도 보존한다. `node_modules/`, `.next/`, `out/`, TypeScript 캐시 같은 재생성 가능 파일은 별도 보존 가치가 없는지 확인한 뒤 제외할 수 있다.

아카이브의 SHA-256을 기록하고 별도 경로에 풀어서 HEAD, 브랜치·stash, 작업 트리 변경, 미추적 파일과 PDF를 확인한다. 백업 이후 원본 변경 여부를 다시 확인하고 복원 검증 및 사용자 승인 이후에만 로컬 삭제를 판단한다. 원격 저장소는 별개로 보존한다.

# byahram

Ahram Kim의 개인 포트폴리오 웹사이트입니다. Main은 로컬에서도 배포 환경과 동일하게 Portfolio 및 국문·영문 Resume PDF를 제공합니다.

Main 배경은 라이트 모드에서 흰색, 다크 모드에서 `#0a0a0a`입니다. Portfolio 툴바와 Resume 툴바에서 변경한 테마는 Main에도 적용됩니다. 공통 컨테이너의 최대 너비는 1024px이고, 좌우 여백은 데스크톱 32px, 모바일 20px입니다.

## 공개 사이트

공개 Main의 Portfolio와 Resume KO/EN은 브라우저 기본 PDF 뷰어에서 문서를 엽니다. 승인된 파일이 아직 없는 항목은 비활성화됩니다.

| 문서 | 등록 파일 | 공개 URL |
| --- | --- | --- |
| Portfolio | `public/documents/ahramkim_portfolio.pdf` | `/documents/ahramkim_portfolio.pdf` |
| Resume KO | `public/documents/ahramkim_resume-ko.pdf` | `/documents/ahramkim_resume-ko.pdf` |
| Resume EN | `public/documents/ahramkim_resume-en.pdf` | `/documents/ahramkim_resume-en.pdf` |

대표 PDF는 디자인·콘텐츠 검토와 공개 승인 후 위 이름으로 직접 등록하거나 교체하고 공개 빌드를 다시 생성합니다. 개인용 PDF와 테스트 PDF는 공개 폴더 밖에 보관합니다.

## 공개 Workspace

- `/portfolio`는 Portfolio 제작 공간입니다. 데스크톱 Pages 패널에는 25페이지를 구성하는 21개 항목이 표시됩니다. 여러 페이지로 구성된 프로젝트는 한 항목으로 선택하고, 같은 챕터의 콘텐츠는 드래그하거나 핸들에서 위·아래 화살표 키를 눌러 순서를 바꿀 수 있습니다. 선택과 순서는 LocalStorage에 브라우저·기기별로 저장됩니다.
- `/resume`은 국문과 영문 각각 A4 두 페이지의 이력서 작업 공간입니다. 데스크톱에서 선택한 언어는 LocalStorage에 브라우저·기기별로 저장됩니다. 두 제작 경로는 공통 Viewer를 사용하며, 모바일은 설정된 문서를 자동 너비 맞춤으로 열람합니다.
## PDF 저장

데스크톱·모바일 Workspace의 **Download PDF**에서 **Configured Pages** 또는 **Current Page**를 고릅니다. 브라우저 인쇄창에서 **PDF로 저장**, A4, 배율 100%, 여백 없음, 머리글·바닥글 끔을 선택합니다. 검은 표지 배경이 미리보기에 빠지면 배경 그래픽을 켭니다.

파일명 제안은 `Ahram-Kim-Portfolio.pdf`, `Ahram-Kim-Resume-KO.pdf`, `Ahram-Kim-Resume-EN.pdf`입니다. 이름과 저장 위치는 인쇄창에서 확인합니다. 사이트는 저장 완료 여부를 확인할 수 없습니다. 모바일 저장 방식은 운영체제와 브라우저에 따라 다릅니다. 인쇄창이 열리지 않으면 인쇄를 지원하는 브라우저를 사용합니다. 별도 CLI 없이 같은 인쇄 흐름으로 대표 PDF를 만들고 검토한 뒤, 승인된 파일만 공개 경로에 수동으로 등록합니다.

## 로컬 실행

```sh
npm ci
npm run dev
```

Main에는 Workspace 링크를 표시하지 않습니다. 브라우저 주소창에 `http://localhost:3000/portfolio` 또는 `http://localhost:3000/resume`을 직접 입력합니다. 배포 후에는 `https://byahram.github.io/portfolio` 및 `https://byahram.github.io/resume`을 같은 방식으로 열 수 있습니다.

## 정적 빌드 및 배포

```sh
npm run build
python3 -m http.server --directory out 3000
```

`out/`에는 Main, Workspace 두 경로, 승인된 PDF가 포함됩니다. GitHub Pages에서 **Settings → Pages → Source → GitHub Actions**를 선택한 뒤 수동 **Deploy static site to GitHub Pages** 워크플로를 실행하면 `out/`만 업로드됩니다.

Workspace는 `noindex`를 적용한 공개 경로이며, URL을 아는 사람은 인증 없이 접근할 수 있습니다. `noindex`는 검색 색인 지시이며 접근 제어와 별개입니다. 배포된 Workspace의 JavaScript와 데이터, 공개 저장소의 소스도 열람할 수 있습니다. 비공개 Legacy 자료, 고객 식별 정보, 내부 시스템 자료, 개인용 PDF는 저장소와 배포 산출물에 넣지 않습니다.

## Legacy 정리

Phase 07에서 Legacy를 비공개로 백업하고 별도 경로에서 복원 검증을 마쳤습니다. 기존 로컬 Legacy 디렉터리를 정리했으며, 이 프로젝트는 Legacy 없이 설치·실행·빌드할 수 있습니다.

## 문서 디자인 시스템

Phase 08-1에서 Portfolio와 Resume의 디자인 방향, 유지 기준, 전체 페이지 구성과 검증 원칙을 확정했습니다. 페이지별 수정은 Phase 08-2 승인 이후 진행합니다.

Phase 08-7-B에서 영문 Resume의 경력과 기술을 1페이지로 정리하고, 2페이지에는 대표 프로젝트 Rewatch·K-Heroes와 자격·수상·국제 경험을 배치했습니다. Hybrid 디자인과 A4 2페이지 구성을 유지했습니다.

Phase 08-7-C에서 영문 Resume 문구를 다듬고, PDF의 GitHub·Portfolio 링크가 절대 HTTPS URL로 출력되는 것을 검증했습니다. Phase 08-7-A의 Hybrid 디자인, Phase 08-7-B의 콘텐츠 개선, Phase 08-7-C의 최종 문구 및 링크 검증을 완료했습니다. Phase 08-7-D에서 최종 승인 사항을 반영하고 영문 PDF를 `public/documents/ahramkim_resume-en.pdf`에 등록했습니다. 영문 Resume는 Final Ready 상태입니다. GitHub Pages 배포, 국문 Resume, Portfolio 디자인·콘텐츠 개선은 대기 중입니다.

[문서 디자인 시스템](docs/design-system.md) · [프로젝트 기획 및 로드맵](docs/planning.md)

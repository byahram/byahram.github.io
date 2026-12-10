# byahram

Ahram Kim의 개인 포트폴리오 웹사이트입니다. Main은 공개 사이트에서는 PDF를, 로컬에서는 문서 제작 화면을 연결합니다.

Main 배경은 라이트 모드에서 흰색, 다크 모드에서 `#0a0a0a`입니다. Portfolio 툴바와 Resume 툴바에서 변경한 테마는 Main에도 적용됩니다. 공통 컨테이너의 최대 너비는 1024px이고, 좌우 여백은 데스크톱 32px, 모바일 20px입니다.

## 공개 사이트

공개 Main의 Portfolio와 Resume KO/EN은 브라우저 기본 PDF 뷰어에서 문서를 엽니다. 승인된 파일이 아직 없는 항목은 비활성화됩니다.

| 문서 | 등록 파일 | 공개 URL |
| --- | --- | --- |
| Portfolio | `public/documents/ahramkim_portfolio.pdf` | `/documents/ahramkim_portfolio.pdf` |
| Resume KO | `public/documents/ahramkim_resume-ko.pdf` | `/documents/ahramkim_resume-ko.pdf` |
| Resume EN | `public/documents/ahramkim_resume-en.pdf` | `/documents/ahramkim_resume-en.pdf` |

대표 PDF는 디자인·콘텐츠 검토와 공개 승인 후 위 이름으로 직접 등록하거나 교체하고 공개 빌드를 다시 생성합니다. 개인용 PDF와 테스트 PDF는 공개 폴더 밖에 보관합니다.

## 로컬 Workspace

- `/portfolio`는 Portfolio 제작 공간입니다. 데스크톱 Pages 패널에는 25페이지를 구성하는 21개 항목이 표시됩니다. 여러 페이지로 구성된 프로젝트는 한 항목으로 선택하고, 같은 챕터의 콘텐츠는 드래그하거나 핸들에서 위·아래 화살표 키를 눌러 순서를 바꿀 수 있습니다. 선택과 순서는 같은 브라우저에 저장됩니다.
- `/resume`은 국문과 영문 각각 A4 두 페이지의 이력서 작업 공간입니다. 데스크톱에서 선택한 언어는 같은 브라우저에 저장됩니다. 두 제작 경로는 공통 Viewer를 사용하며, 모바일은 설정된 문서를 자동 너비 맞춤으로 열람합니다.
## PDF 저장

데스크톱·모바일 Workspace의 **Download PDF**에서 **Configured Pages** 또는 **Current Page**를 고릅니다. 브라우저 인쇄창에서 **PDF로 저장**, A4, 배율 100%, 여백 없음, 머리글·바닥글 끔을 선택합니다. 검은 표지 배경이 미리보기에 빠지면 배경 그래픽을 켭니다.

파일명 제안은 `Ahram-Kim-Portfolio.pdf`, `Ahram-Kim-Resume-KO.pdf`, `Ahram-Kim-Resume-EN.pdf`입니다. 이름과 저장 위치는 인쇄창에서 확인합니다. 사이트는 저장 완료 여부를 확인할 수 없습니다. 모바일 저장 방식은 운영체제와 브라우저에 따라 다릅니다. 인쇄창이 열리지 않으면 인쇄를 지원하는 브라우저를 사용합니다. 별도 CLI 없이 같은 인쇄 흐름으로 대표 PDF를 만들고 검토한 뒤, 승인된 파일만 공개 경로에 수동으로 등록합니다.

## 로컬 실행

```sh
npm ci
npm run dev
```

브라우저에서 `http://localhost:3000`을 열면 로컬 Main의 버튼으로 `/portfolio` 및 `/resume`에 접근할 수 있습니다.

## 공개 빌드

```sh
npm run build:public
python3 -m http.server --directory out-public 3000
```

GitHub Pages에는 `out-public/`만 배포합니다. 공개 빌드는 Main과 공통 스타일·테마, 정해진 이름의 승인 PDF만 별도 임시 디렉터리에 복사해 Next.js로 정적 출력합니다. `/portfolio`, `/resume`의 HTML, 별도 JS, RSC 및 제작 데이터는 빌드 입력에 포함되지 않습니다. `npm run build`의 `out/`은 Workspace까지 담는 로컬 검증용 결과물입니다.

공개 빌드 제외와 GitHub 저장소 공개 범위는 별개입니다. Public Repository에 커밋된 소스와 데이터는 해당 경로를 배포하지 않아도 열람할 수 있습니다. 비공개 Legacy 자료, 고객 식별 정보, 내부 시스템 자료, 개인용 PDF는 커밋하지 않습니다.

[프로젝트 기획 및 로드맵](docs/planning.md)

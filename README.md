# byahram

Ahram Kim의 개인 포트폴리오 웹사이트입니다. Main은 화면 정중앙의 Portfolio와 Resume 버튼으로 두 문서 경로를 연결합니다.

Main 배경은 라이트 모드에서 흰색, 다크 모드에서 `#0a0a0a`입니다. Portfolio 툴바와 Resume 툴바에서 변경한 테마는 Main에도 적용됩니다. 공통 컨테이너의 최대 너비는 1024px이고, 좌우 여백은 데스크톱 32px, 모바일 20px입니다.

## 공개 사이트 계획

최종 공개 사이트의 `/`는 완성된 Portfolio와 Resume PDF를 열도록 구성합니다. 공개 파일 경로는 `/documents/ahramkim_portfolio.pdf`, `/documents/ahramkim_resume-ko.pdf`, `/documents/ahramkim_resume-en.pdf`입니다. 현재 Main 링크는 로컬 제작 경로로 연결되며, PDF 등록과 공개 배포 제외 설정은 후속 단계에서 적용합니다.

## 로컬 Workspace

- `/portfolio`는 Portfolio 제작 공간입니다. 데스크톱 Pages 패널에는 25페이지를 구성하는 21개 항목이 표시됩니다. 여러 페이지로 구성된 프로젝트는 한 항목으로 선택하고, 같은 챕터의 콘텐츠는 드래그하거나 핸들에서 위·아래 화살표 키를 눌러 순서를 바꿀 수 있습니다. 선택과 순서는 같은 브라우저에 저장됩니다.
- `/resume`은 국문과 영문 각각 A4 두 페이지의 이력서 작업 공간입니다. 데스크톱에서 선택한 언어는 같은 브라우저에 저장됩니다. 두 제작 경로는 공통 Viewer를 사용하며, 모바일은 설정된 문서를 자동 너비 맞춤으로 열람합니다.
## PDF 저장

데스크톱 Workspace의 **Download PDF**에서 **Configured Pages** 또는 **Current Page**를 고릅니다. 브라우저 인쇄창에서 **PDF로 저장**, A4, 배율 100%, 여백 없음, 머리글·바닥글 끔을 선택합니다. 검은 표지 배경이 미리보기에 빠지면 배경 그래픽을 켭니다.

파일명 제안은 `Ahram-Kim-Portfolio.pdf`, `Ahram-Kim-Resume-KO.pdf`, `Ahram-Kim-Resume-EN.pdf`입니다. 이름과 저장 위치는 인쇄창에서 확인합니다. 사이트는 저장 완료 여부를 확인할 수 없습니다. 별도 CLI 없이 같은 인쇄 흐름으로 대표 PDF를 만들고 검토한 뒤, 승인된 파일만 공개 경로에 수동으로 등록합니다.

## 로컬 실행

```sh
npm ci
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 정적 빌드

```sh
npm run lint
npx --no-install tsc --noEmit
npm run build
```

정적 파일은 `out/`에 생성됩니다. 로컬에서 확인하려면 `python3 -m http.server --directory out 3000`을 실행합니다.

[프로젝트 기획 및 로드맵](docs/planning.md)

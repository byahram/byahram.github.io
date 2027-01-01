# Ahram Kim — Personal Website

김아람(Ahram Kim)의 개인 웹사이트이자 저장소 `byahram.github.io`의 프로젝트입니다. 이력서와 포트폴리오는 공통 A4 문서 뷰어에서 열람할 수 있습니다.

**Phase 05 — Portfolio Migration**을 완료했습니다. Portfolio는 검정 표지 5장과 본문 22장을 원본 순서대로 표시합니다. 목차에서 Resume·Career Projects·Personal Projects 중 한 그룹을 펼치고 프로젝트의 첫 페이지로 이동할 수 있습니다. 원본에서 공개 승인 대기였던 경력 프로젝트 페이지는 해당 안내를 유지합니다. 독립 Resume은 국문과 영문 두 Focus를 제공하며 선택한 문서는 A4 2장입니다.

| 경로 | 용도 |
| --- | --- |
| `/` | 개인 웹사이트 메인 |
| `/resume/` | 이력서 뷰어 |
| `/portfolio/` | 포트폴리오 뷰어 |

## 임시 공개 제한

[document-publication.json](document-publication.json)의 `resume`과 `portfolio`를 각각 설정합니다. 현재 둘 다 `false`입니다. `true`로 변경하고 다시 빌드하면 해당 문서 버튼, 문서 경로, PDF가 독립적으로 복원됩니다.

공개 빌드에는 비공개 문서의 본문과 JavaScript 번들, PDF를 포함하지 않습니다. 비공개 경로는 정적 HTML에서 `/`로 이동하며 홈의 문서 버튼은 비활성입니다. `npm run dev`에서는 플래그와 관계없이 `/resume/`와 `/portfolio/`에 접근할 수 있습니다. 이 설정은 새 배포 산출물에 적용됩니다. 공개 Git 저장소의 소스 및 이력, 이전 배포에는 별도 검토가 필요합니다.

## 로컬 실행

Node.js 24 LTS를 사용합니다.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

**Phase 06 — PDF Export**까지 구현했습니다. 공개된 문서에서 Export PDF는 현재 선택한 이력서(국문 또는 영문 Focus별)나 포트폴리오 전체를 다운로드합니다. PDF는 HTML 문서와 같은 콘텐츠로 빌드 시 생성하며, 인쇄창 없이 다운로드합니다.

- `npx playwright install chromium` — PDF 빌드 환경에 Chromium을 준비합니다.
- `npm run build` — 웹 빌드와 공개 문서의 PDF 생성을 실행합니다. 공개 문서가 없으면 PDF 생성과 Chromium 실행을 건너뜁니다. PDF는 Git에서 제외된 `dist/pdf/`에 생성합니다.
- `npm run build:web` — PDF 없이 웹만 빌드합니다. 웹 전용 빌드와 개발 서버에서는 Export PDF가 비활성입니다.
- `npm run pdf` — 기존 `dist/`의 웹 빌드를 다시 PDF로 내보냅니다. 문서 소스를 변경했다면 `npm run build`를 사용합니다.

현재 프로젝트는 React, Vite, TypeScript 기반입니다. 요구사항, 실제 설치 버전, 디자인 기준, MPA 및 PDF 설계와 단계별 완료 조건은 [프로젝트 기획서](docs/planning.md)에서 확인할 수 있습니다.

## GitHub Pages 수동 배포

배포 승인 후 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다. 워크플로가 기본 브랜치 `master`에 올라간 뒤 **Actions → Deploy to GitHub Pages → Run workflow**에서 `master`를 선택해 실행합니다. 배포할 콘텐츠의 공개 승인 여부는 실행할 커밋의 `document-publication.json`에서 확인합니다.

워크플로는 Node.js 24, `npm ci`, Playwright Chromium 설치, 린트와 빌드, 공개 설정에 맞는 산출물 검사를 거쳐 `dist/`를 배포합니다. 두 문서를 모두 공개하면 PDF 4종이 포함됩니다. 현재 설정에서는 메인과 문서 경로의 홈 이동용 HTML만 제공하며 PDF는 생성하지 않습니다. [GitHub Pages 공식 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

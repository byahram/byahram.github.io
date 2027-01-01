# Ahram Kim — Personal Website

김아람(Ahram Kim)의 개인 웹사이트이자 저장소 `byahram.github.io`의 프로젝트입니다. 이력서와 포트폴리오는 공통 A4 문서 뷰어에서 열람할 수 있습니다.

**Phase 03-1 — Legacy Document Migration**을 완료했습니다. 포트폴리오 경로의 공통 A4 뷰어는 Portfolio·Resume·Career Projects·Personal Projects·Thank You 순서로 5장을 표시합니다. 이력서 경로는 본문 구현 전까지 문서 0장으로 유지합니다. 포트폴리오에서는 브라우저 인쇄를 사용할 수 있으며 PDF 다운로드는 승인된 파일이 등록되는 단계에서 활성화합니다.

| 경로 | 용도 |
| --- | --- |
| `/` | 개인 웹사이트 메인 |
| `/resume/` | 이력서 뷰어 |
| `/portfolio/` | 포트폴리오 뷰어 |

## 로컬 실행

Node.js 24 LTS를 사용합니다.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

검토를 통과한 PDF는 이후 `public/pdf/resume.pdf`와 `public/pdf/portfolio.pdf`로 게시합니다.

현재 프로젝트는 React, Vite, TypeScript 기반입니다. 요구사항, 실제 설치 버전, 디자인 기준, MPA 및 PDF 설계와 단계별 완료 조건은 [프로젝트 기획서](docs/planning.md)에서 확인할 수 있습니다.

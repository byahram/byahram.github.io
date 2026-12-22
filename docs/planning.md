# byahram 프로젝트 기획

Ahram Kim의 개인 사이트는 Main에서 Introduction, Expertise, 공개 영문 Resume PDF와 Portfolio Online을 제공한다. Career와 Full Portfolio 섹션은 구현을 보존하고 노출을 보류한다. Resume와 Portfolio Workspace는 독립 경로에서 제공한다.

| 경로 | 최종 용도 |
| --- | --- |
| `/` | 완성된 Portfolio·Resume PDF 열람 버튼 |
| `/documents/ahramkim_portfolio.pdf` | 공개 승인된 Portfolio PDF |
| `/documents/ahramkim_resume-ko.pdf` | 공개 승인된 국문 Resume PDF |
| `/documents/ahramkim_resume-en.pdf` | 공개 승인된 영문 Resume PDF |
| `/portfolio` | 공개 Portfolio Workspace, 직접 접근 |
| `/resume` | 공개 Resume Workspace, 직접 접근 |

이번 단계는 데스크톱 Portfolio Pages 패널을 구현한다. 초기에는 25페이지 전체와 Registry 원본 순서를 사용한다. 프로젝트는 하나의 항목으로 선택하고 챕터 안에서 이동한다. 항목 ID와 원본 페이지 ID는 분리하고, 선택된 프로젝트를 원본 페이지 배열로 펼쳐 출력 번호를 계산한다. 모바일은 같은 선택 결과를 자동 너비 맞춤으로 열람한다. Resume는 국문과 영문을 각각 두 페이지로 제공하며, 공통 사이드바에서 선택한 언어를 복원한다. Phase 05의 Resume 파일명은 각 언어에 대해 `Ahram-Kim-Resume-KO.pdf`와 `Ahram-Kim-Resume-EN.pdf`다. Main 디자인은 유지한다.

데스크톱과 모바일 Workspace는 브라우저 Print / Save as PDF로 현재 구성 전체나 현재 페이지를 출력한다. 모바일은 Download·페이지 입력·테마 전환을 표시하며 자동 너비 맞춤을 유지한다. 선택, 프로젝트 순서 및 언어는 LocalStorage에 브라우저·기기별로 저장된다.

로컬과 배포 환경의 Main은 같은 PDF 항목을 표시하며 미등록 항목은 비활성화된다. 대표 PDF는 공개 승인 후 정해진 이름으로 `public/documents/`에 직접 등록하고 빌드를 갱신한다. 개인용 PDF와 테스트 PDF는 공개 폴더 밖에 보관한다.

로컬 실행에는 `npm run dev`, 정적 출력에는 `npm run build`를 사용한다. GitHub Pages는 수동 Actions 워크플로에서 `out/`을 게시한다. Workspace 두 경로는 인증 없이 접근할 수 있으며 `noindex`를 적용한다. 검색 색인 지시와 접근 제어는 별개다. 공개 저장소에 커밋된 소스와 배포된 제작 데이터는 열람할 수 있으므로 비공개 Legacy 자료, 고객 식별 정보, 내부 자료 및 개인용 PDF는 포함하지 않는다.

Next.js App Router, TypeScript, Tailwind CSS와 React 기본 상태를 사용한다. GitHub Pages에 맞춰 정적 빌드를 생성한다. 웹 UI는 흑백·중립 회색, Geist 중심의 타이포그래피, 충분한 여백을 사용하며 모바일과 Light/Dark를 지원한다. 문서 디자인은 Legacy에서 필요한 요소만 선별한다.

Admin, Dashboard, 별도 Profile, Settings, Export History, 별도 Builder 경로, 프리셋, 설정 JSON, 내보내기 기록, CMS, 인증, 데이터베이스와 서버 API는 범위에서 제외한다. Phase 07에서 Legacy 이력과 자료를 비공개 백업하고 복원을 검증한 뒤 기존 로컬 디렉터리를 정리했다. 현재 프로젝트의 실행과 빌드는 Legacy에 의존하지 않는다.

## 로드맵

- **Phase 00** · 신규 저장소 및 초기 커밋
- **Phase 01** · 기획, Main, Portfolio·Resume 준비 화면
- **Phase 02** · Legacy A4 Portfolio 구성 선별 및 웹 열람
- **Phase 03** · 공통 경력 데이터 기반 A4 Resume
- **Phase 04** · 로컬 Portfolio Workspace와 페이지 구성
- **Phase 05** · 공통 A4 PDF 저장
- **Phase 06** · 공개 PDF Main 및 Workspace 구성
- **Phase 06-1** · Workspace 직접 접근 및 단일 Pages 빌드
- **Phase 07** · Legacy 비공개 백업, 복원 검증 및 로컬 정리 완료
- **Phase 08-0** · Portfolio 및 국문·영문 Resume 디자인·콘텐츠 감사 완료
- **Phase 08-1** · [Portfolio 및 Resume 디자인 시스템](design-system.md) 확정
- **Phase 08-2** · Portfolio 페이지별 콘텐츠 및 레이아웃 개선은 영문 Resume 우선 작업 이후로 보류
- **Phase 08-7-A** · 영문 Resume Hybrid 디자인 확정 및 적용
- **Phase 08-7-B** · 영문 Resume 경력·기술 및 대표 프로젝트 콘텐츠 개선과 A4 출력 검증 완료
- **Phase 08-7-C** · 영문 Resume 최종 문구 및 PDF 절대 HTTPS 링크 구현·검증 완료
- **Phase 08-7-D** · 최종 승인 사항 반영 및 영문 PDF 등록 완료
- **Phase 08-7-E** · GitHub Pages 운영 배포 및 검증 완료. English Resume v1.0은 Released. 국문 Resume 및 Portfolio 디자인·콘텐츠 개선은 대기
  - 배포 커밋 `ef8dc521f5d4dcb415e658ca9a06e1a0467aa374`. [GitHub Actions 배포 기록](https://github.com/byahram/byahram.github.io/actions/runs/48493124431)
  - [운영 영문 Resume PDF](https://byahram.github.io/documents/ahramkim_resume-en.pdf)는 HTTP 200, `application/pdf`, A4 2페이지, 110,811 bytes를 확인했습니다. SHA-256은 등록 파일과 동일한 `ee61e6368df7ed22ef3274a79e23c6a4a1e653b80af3ae87941d1feaa2c5996e`입니다.
- **Phase 08-7-F-1~F-4** · 영문 Resume v1.1 Focus 구성, 헤더·콘텐츠 교정, 승인된 이메일 메일 링크와 기존 HTTPS 링크 적용 완료
  - 공통 경력 데이터를 재사용하고 Focus별 Summary, Experience, Skills 순서, Projects 문구와 순서를 구성했습니다. 기존 Hybrid A4 2페이지 디자인을 유지합니다.
- **Phase 08-7-G** · 승인된 공통 영문 v1.1 PDF를 기존 공개 다운로드 경로에 등록하고 AI PDF는 저장소 외부 로컬에 보관 완료. 이 단계에서 v1.1 운영 배포는 대기
  - AI PDF 파일은 공개 배포 대상에서 제외하며, AI Resume의 소스와 렌더링된 내용은 공개 저장소 및 배포된 Workspace에서 확인할 수 있습니다.
- **Phase 08-7-H** · 영문 Resume v1.1 운영 배포 및 검증 완료, Released. [운영 영문 PDF](https://byahram.github.io/documents/ahramkim_resume-en.pdf)
  - 배포 커밋 `73ce26c6512c2fe0f2897c3beba6d5dfe147e13c`, 완료 시각 2026-12-10 17:18:19 KST. [GitHub Actions 배포 기록](https://github.com/byahram/byahram.github.io/actions/runs/48503217486)
  - 운영 PDF는 HTTP 200, `application/pdf`, A4 2페이지, 113,065 bytes입니다. 승인본과 같은 SHA-256 `1692dc23a26e27f649bd520cf3f31cc8e422b3543dbf339fbc06ffca29b96eb9` 및 이메일·GitHub·Portfolio 링크를 확인했습니다.
  - Main 다운로드, 데스크톱·모바일 Light/Dark Workspace, 국문·영문 Resume, Focus별 파일명 및 Portfolio 25페이지를 검증했습니다. AI PDF 공개 경로는 HTTP 404이며 로컬 보관본은 그대로 유지합니다. AI Resume의 소스와 렌더링된 내용은 공개 저장소 및 Workspace에서 확인할 수 있습니다.
- **Phase 08-7** · 영문 Resume 작업 전체 완료
- **Phase 08-8 Korean Resume** · 다음 작업, 대기
- **Phase 09 Final QA** · 대기

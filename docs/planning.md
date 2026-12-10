# byahram 프로젝트 기획

Ahram Kim의 개인 사이트는 공개 PDF 열람과 로컬 문서 제작을 분리한다.

| 경로 | 최종 용도 |
| --- | --- |
| `/` | 완성된 Portfolio·Resume PDF 열람 버튼 |
| `/documents/ahramkim_portfolio.pdf` | 공개 승인된 Portfolio PDF |
| `/documents/ahramkim_resume-ko.pdf` | 공개 승인된 국문 Resume PDF |
| `/documents/ahramkim_resume-en.pdf` | 공개 승인된 영문 Resume PDF |
| `/portfolio` | 로컬 Portfolio 구성 및 PDF 저장 |
| `/resume` | 로컬 Resume 작업 및 PDF 저장 |

이번 단계는 데스크톱 Portfolio Pages 패널을 구현한다. 초기에는 25페이지 전체와 Registry 원본 순서를 사용한다. 프로젝트는 하나의 항목으로 선택하고 챕터 안에서 이동한다. 항목 ID와 원본 페이지 ID는 분리하고, 선택된 프로젝트를 원본 페이지 배열로 펼쳐 출력 번호를 계산한다. 모바일은 같은 선택 결과를 자동 너비 맞춤으로 열람한다. Resume는 국문과 영문을 각각 두 페이지로 제공하며, 공통 사이드바에서 선택한 언어를 복원한다. Phase 05의 Resume 파일명은 각 언어에 대해 `Ahram-Kim-Resume-KO.pdf`와 `Ahram-Kim-Resume-EN.pdf`다. Main 디자인은 유지한다.

공개 배포에는 승인된 최종 PDF만 포함하고 제작 경로 및 관련 정적 번들은 제외할 예정이다. 현재 Static Export에는 검증용 제작 경로가 포함되며, Phase 05의 브라우저 인쇄는 데스크톱과 모바일 Workspace에서 현재 구성 전체나 현재 한 페이지를 출력한다. 모바일은 Download·페이지 입력·테마 전환을 표시하며 자동 너비 맞춤을 유지한다. 인쇄창의 PDF 저장 완료 여부는 브라우저에서 확인할 수 없다.

Phase 06의 `npm run build:public`은 Main과 승인 PDF만 별도 입력으로 정적 빌드하고 `out-public/`을 생성한다. 미등록 항목은 비활성화하며, Workspace HTML·JS·RSC·데이터는 공개 빌드 입력에서 제외한다. 로컬에서는 `npm ci`와 `npm run dev`로 두 제작 경로에 접근한다. `npm run build`로 생성하는 `out/`은 작업 공간을 포함한다.

대표 PDF는 디자인·콘텐츠 검토 및 공개 승인 후 `public/documents/`에 수동 등록 또는 교체하고 공개 빌드를 갱신한다. GitHub Public Repository에 커밋된 소스와 데이터는 공개 빌드 포함 여부와 관계없이 열람할 수 있다. 비공개 Legacy 자료, 고객 식별 정보, 내부 자료 및 개인용 PDF를 커밋하지 않는다.

Next.js App Router, TypeScript, Tailwind CSS와 React 기본 상태를 사용한다. GitHub Pages에 맞춰 정적 빌드를 생성한다. 웹 UI는 흑백·중립 회색, Geist 중심의 타이포그래피, 충분한 여백을 사용하며 모바일과 Light/Dark를 지원한다. 문서 디자인은 Legacy에서 필요한 요소만 선별한다.

Admin, Dashboard, 별도 Profile, Settings, Export History, 별도 Builder 경로, 프리셋, 설정 JSON, 내보내기 기록, CMS, 인증, 데이터베이스와 서버 API는 범위에서 제외한다. Legacy 저장소는 참고용으로 보존한다.

## 로드맵

- **Phase 00** · 신규 저장소 및 초기 커밋
- **Phase 01** · 기획, Main, Portfolio·Resume 준비 화면
- **Phase 02** · Legacy A4 Portfolio 구성 선별 및 웹 열람
- **Phase 03** · 공통 경력 데이터 기반 A4 Resume
- **Phase 04** · 로컬 Portfolio Workspace와 페이지 구성
- **Phase 05** · 공통 A4 PDF 저장
- **Phase 06** · 공개 PDF 등록 및 제작 경로 제외

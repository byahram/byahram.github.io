# byahram 프로젝트 기획

Ahram Kim의 개인 포트폴리오 사이트다. 방문자는 대표 포트폴리오와 이력서를 웹에서 읽고 기업 제출용 A4 PDF로 저장할 수 있다.

| 경로 | 목적 |
| --- | --- |
| `/` | 화면 정중앙의 Portfolio·Resume 버튼으로 이동 |
| `/portfolio` | A4 포트폴리오 열람, 페이지 이동·확대, PDF 저장(Phase 04 예정) |
| `/resume` | A4 두 페이지 이력서 열람, PDF 저장(Phase 04 예정) |

Main은 전체 뷰포트를 사용하며 헤더와 푸터를 표시하지 않는다. Portfolio 툴바와 Resume 툴바에서 선택한 테마는 Main에도 적용된다.

Phase 02의 Portfolio Viewer는 A4 문서 25페이지를 제공한다. 두 화면 모두 Home, 페이지 번호 직접 입력, 테마 전환을 제공한다. 데스크톱은 기본 100%에서 시작하며 수동 확대·축소, 확대율 직접 입력, 너비·높이 맞춤을 지원한다. 모바일은 화면 크기와 방향에 맞춰 문서 너비를 자동으로 조절한다. PDF 다운로드는 Phase 04에서 데스크톱에만 제공할 예정이다.

Phase 03의 A4 Resume는 기존 경력 데이터를 재사용하며 Portfolio와 공통 Viewer를 사용한다. 문서는 단일 열과 세리프 중심의 흑백 서식으로 구성한다.

PDF는 한글·영문 텍스트를 선택할 수 있어야 한다. 전체, 현재 또는 선택 범위 저장 방식은 Phase 04에서 정하며 문서 바깥 UI는 출력에서 제외한다. 확인된 이메일과 실제 다운로드 파일이 준비되면 Main에 연결한다.

Next.js App Router, TypeScript, Tailwind CSS와 React 기본 상태를 사용한다. GitHub Pages에 맞춰 정적 빌드를 생성한다. 웹 UI는 흑백·중립 회색, Geist 중심의 타이포그래피, 충분한 여백을 사용하며 모바일과 Light/Dark를 지원한다. 문서 디자인은 Legacy에서 필요한 요소만 선별한다.

Admin, Dashboard, 별도 Profile, Settings, Exports, Builder, 재정렬, 프리셋, 설정 JSON, 내보내기 기록, CMS, 인증, 데이터베이스와 서버 API는 범위에서 제외한다. Legacy 저장소는 참고용으로 보존한다.

## 로드맵

- **Phase 00** · 신규 저장소 및 초기 커밋
- **Phase 01** · 기획, Main, Portfolio·Resume 준비 화면
- **Phase 02** · Legacy A4 Portfolio 구성 선별 및 웹 열람
- **Phase 03** · 공통 경력 데이터 기반 A4 Resume
- **Phase 04** · PDF 출력 방식 결정, 페이지 범위 검증, Main 다운로드 연결
- **Phase 05** · 공개 데이터·반응형·PDF 검증과 GitHub Pages 배포

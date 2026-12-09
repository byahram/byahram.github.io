# byahram

Ahram Kim의 개인 포트폴리오 웹사이트입니다. Main은 화면 정중앙의 Portfolio와 Resume 버튼으로 두 문서 경로를 연결합니다.

Main 배경은 라이트 모드에서 흰색, 다크 모드에서 `#0a0a0a`입니다. Portfolio 툴바와 Resume 툴바에서 변경한 테마는 Main에도 적용됩니다. 공통 컨테이너의 최대 너비는 1024px이고, 좌우 여백은 데스크톱 32px, 모바일 20px입니다.

## Portfolio Viewer

`/portfolio`에서 A4 포트폴리오 25페이지를 열람할 수 있습니다. 데스크톱과 모바일 모두 페이지 번호를 입력하고 Enter를 눌러 이동할 수 있습니다.

- 데스크톱은 100%에서 시작합니다. 확대율 입력(25~200%), 확대·축소 버튼, 너비·높이 맞춤 전환을 지원합니다.
- 모바일은 Home, 페이지 입력, 테마 전환만 표시하며, 화면 크기나 방향이 바뀌면 문서 너비를 자동으로 맞춥니다.
- PDF 다운로드는 Phase 04의 데스크톱 기능으로 예정되어 있습니다.

## Resume

`/resume`에서 경력, 기술, 대표 프로젝트, 교육, 자격증 및 수상을 두 페이지 A4 문서로 열람할 수 있습니다. Portfolio와 동일한 Viewer를 사용합니다.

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

# byahram

Ahram Kim의 개인 포트폴리오 웹사이트입니다. Main은 화면 정중앙의 Portfolio와 Resume 버튼으로 두 문서 경로를 연결합니다.

Main 배경은 라이트 모드에서 흰색, 다크 모드에서 `#0a0a0a`입니다. 테마는 문서 경로의 공통 헤더에서 변경할 수 있으며 Main에도 적용됩니다. 공통 컨테이너의 최대 너비는 1024px이고, 좌우 여백은 데스크톱 32px, 모바일 20px입니다.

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

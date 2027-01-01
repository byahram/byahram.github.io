export const ctkclipScreenshots = {
  user: {
    id: "CTK-01",
    caption: "CTK-01 · User Site 메인 — 글로벌 바이어가 상품을 탐색하는 진입 화면",
  },
  partner: {
    id: "CTK-02",
    caption: "CTK-02 · Partner 상품 등록 — 파트너가 상품을 등록하고 수정하는 화면",
  },
  form: {
    id: "CTK-03",
    caption: "CTK-03 · 상품 등록 단계와 상품 유형별 입력 폼",
  },
  cms: {
    id: "CTK-04",
    caption: "CTK-04 · 운영자가 배너와 게시 상태를 관리하는 화면",
  },
  registration: {
    id: "CTK-05",
    caption: "CTK-05 · 글로벌 가입 폼과 필드별 검증 안내",
  },
  seo: {
    id: "CTK-06",
    caption: "CTK-06 · 운영자가 검색 노출 정보를 관리하는 화면",
  },
} as const;

export const ctkclip = {
  title: "CTKCLIP — Global B2B Beauty Platform",
  period: "Nov 21, 2022 – Feb 29, 2024",
  role: "Frontend Developer",
  domain: "Global B2B Beauty Platform",
  overview: "글로벌 뷰티 브랜드와 제조·공급사를 연결하는 B2B 플랫폼의 사용자·파트너·관리자 사이트를 개발하고 운영했습니다.",
  goal: "상품 등록 흐름, 글로벌 회원가입, 관리자 콘텐츠 관리와 검색 노출 구조를 개선해 서비스 사용성과 운영 효율을 높이는 것이 목표였습니다.",
  technologies: ["Vue.js", "Vuex", "JavaScript", "Axios", "PHP", "Laravel Blade", "jQuery", "Bootstrap", "GSAP"],
  sites: [
    { title: "User Site", features: ["서비스 소개·랜딩 페이지", "글로벌 회원가입", "상품 조회·문의"] },
    { title: "Partner Site", features: ["상품 등록·수정", "다단계 등록·동적 입력 폼", "Vuex 기반 상태 관리"] },
    { title: "Admin Site", features: ["회원 관리", "배너·콘텐츠 CMS", "SEO 정보 관리"] },
  ],
  flows: [
    { route: "Partner → User", text: "파트너가 등록한 상품 정보를 사용자 사이트에서 탐색합니다." },
    { route: "Admin → User", text: "운영자가 관리한 배너·콘텐츠와 SEO 정보를 사용자 사이트에 반영합니다." },
    { route: "User → Admin", text: "사용자 가입 정보를 관리자 사이트에서 관리합니다." },
  ],
  cases: {
    form: {
      title: "Multi-step Product Registration",
      problem: "상품 유형별 필드와 단계별 상태 관리가 필요했습니다.",
      implementation: "유형별 동적 폼과 공통 입력 컴포넌트를 구성하고 Vuex 상태와 등록 API를 연동했습니다.",
      outcome: "단계 전환 시 입력 상태를 일관되게 유지했습니다.",
    },
    cms: {
      title: "Admin CMS",
      problem: "운영자가 배너와 게시 상태를 직접 관리할 화면이 필요했습니다.",
      implementation: "배너 이미지·링크·노출 순서·게시 상태 편집 기능을 구현했습니다.",
      outcome: "운영자가 CMS에서 콘텐츠를 직접 업데이트할 수 있게 했습니다.",
    },
    registration: {
      title: "Global Registration",
      problem: "가입 사용자가 잘못된 입력과 요청 실패를 구분할 수 있어야 했습니다.",
      implementation: "필드별 유효성 검사와 오류 안내를 개선하고, API 응답에 따른 화면 처리를 정리했습니다.",
      outcome: "가입 화면에서 오류 항목과 수정 방법을 확인할 수 있게 했습니다.",
    },
    seo: {
      title: "SEO & Search Visibility",
      problem: "검색 엔진의 페이지 탐색과 해석을 개선해야 했습니다.",
      implementation: "Blade 초기 HTML·메타 정보와 Sitemap, robots.txt, URL, Breadcrumb을 개선하고 SEO 관리 화면을 구현했습니다.",
      outcome: "초기 HTML에 검색 정보를 제공하고 CMS에서 관리하게 했습니다.",
    },
  },
  metricLabels: ["Google Indexed Pages", "Search Keywords", "Registration Conversion Rate"],
  retrospective: [
    "운영 안정성과 함께 초기 HTML·메타데이터가 검색 노출에 미치는 영향을 점검합니다.",
    "Vuex 다단계 폼은 단계별 상태와 오류 처리, API 스키마를 구현 전에 설계합니다.",
  ],
  links: [
    { label: "CTKCLIP User Site", url: "https://www.ctkclip.com/" },
    { label: "CTKCLIP Partner Site", url: "https://partner.ctkclip.com/" },
  ],
} as const;

export type Division = {
  id: string;
  name: string;
  tagline: string;
  tone: string;
  producer: string;
  strategy: string;
};

export type Service = {
  title: string;
  description: string;
};

export type PlanStep = {
  step: string;
  title: string;
  detail: string;
};

export type Member = {
  stageName: string;
  role: string;
  epithet: string;
  specialty: string;
  color: string;
};

export type Sprint = {
  period: string;
  goal: string;
  deliverable: string;
};

export const projectIdentity = {
  groupName: "ASTRAEON",
  subTitle: "Fracture of Eternity · Dimensional Idol Unit",
  posterImage: "/images/astraeon-poster.jpg",
  motto: "I don't seek the light. I slice through it.",
};

export const divisions: Division[] = [
  {
    id: "black",
    name: "BLACK METAL DIVISION",
    tagline: "NOCTIS CIRCLE",
    tone: "Raw · Atmospheric · Ritual",
    producer: "A&R: Y. Raven",
    strategy: "월 1회 라이브 세션 영상 + 세계관 중심 싱글 연재",
  },
  {
    id: "death",
    name: "DEATH METAL DIVISION",
    tagline: "BLOODFORGE",
    tone: "Brutal · Technical · Melodic",
    producer: "A&R: K. Ironjaw",
    strategy: "투어 셋리스트 기반 EP 제작 + 페스티벌 피칭 패키지",
  },
  {
    id: "rock-metal",
    name: "ROCK / METAL DIVISION",
    tagline: "IRON PULSE",
    tone: "Alternative · Modern · Arena",
    producer: "A&R: J. Flint",
    strategy: "대중형 훅 중심 싱글 + 밴드 브랜드 컬래버레이션",
  },
];

export const members: Member[] = [
  {
    stageName: "ELION",
    role: "리드 보컬",
    epithet: "Mist Cathedral · Bat Saint",
    specialty: "미스트 톤 하이 스크림 · 메인 후렴 설계",
    color: "#89adff",
  },
  {
    stageName: "CYREX",
    role: "리드 기타",
    epithet: "Violet Fang · Blade",
    specialty: "하이게인 트레몰로 · 바이올렛 멜로딕 리드",
    color: "#a878ff",
  },
  {
    stageName: "AUREN",
    role: "리듬 기타/신스",
    epithet: "Moon Silver · Nocturne",
    specialty: "앰비언트 패드 · 실버 노이즈 텍스처",
    color: "#d7d9e2",
  },
  {
    stageName: "NOXIAN",
    role: "센터 · 프로듀서",
    epithet: "Black Halo · Vampire Crown",
    specialty: "세계관 디렉션 · 후렴 훅 · 비주얼 총괄",
    color: "#ff5555",
  },
  {
    stageName: "VAREL",
    role: "베이스/퍼포먼스",
    epithet: "Crimson Shadow · Bat Flame",
    specialty: "저역 그루브 · 라이브 무브먼트 · 브레이크다운",
    color: "#ff6d90",
  },
];

export const services: Service[] = [
  { title: "아티스트 브랜딩", description: "세계관 기획, 로고/비주얼 디렉션, 스테이지 콘셉트 설계" },
  { title: "음원/퍼포먼스 제작", description: "프리프로덕션, 녹음·믹싱·마스터링, 라이브 퍼포먼스 코칭" },
  { title: "글로벌 릴리즈", description: "스트리밍 배급, 장르 미디어 PR, 해외 페스티벌/레이블 제휴" },
  { title: "투어 매니지먼트", description: "클럽/홀 투어 루트 구성, 티켓 파트너 연동, MD 운영" },
];

export const roadmap: PlanStep[] = [
  { step: "01", title: "WORLD BUILD", detail: "ASTRAEON 로고/크레스트/모토 기반 아이덴티티 완성" },
  { step: "02", title: "TEASER DROP", detail: "멤버별 티저와 포스터 공개로 코어 팬덤 유입" },
  { step: "03", title: "DEBUT RELEASE", detail: "3부작 싱글 1막 공개 + 퍼포먼스 비디오 동시 런칭" },
  { step: "04", title: "SHOWCASE", detail: "첫 쇼케이스와 라이브 세션으로 무대 서사 확장" },
];

export const activations = [
  "포스터 키비주얼 공개 + 5인 개인 포토카드 시리즈 연동",
  "ELION/CYREX/AUREN/NOXIAN/VAREL 멤버별 30초 시그니처 사운드 공개",
  "모토 기반 캠페인: 'I don't seek the light. I slice through it.'",
  "팬 투표형 유닛 조합 퍼포먼스(2인/3인 버전) 콘텐츠 제작",
  "데뷔 전 2회 온라인 라이브로 실연주/라이브 보컬 신뢰 확보",
];

export const sprints: Sprint[] = [
  { period: "1-2주", goal: "포스터·멤버 포지셔닝 확정", deliverable: "키비주얼, 멤버 콘셉트 시트, 로고 세트" },
  { period: "3-6주", goal: "데뷔 싱글 제작", deliverable: "싱글 1곡 + 멤버 티저 5종 + 컨셉 트레일러" },
  { period: "7-10주", goal: "팬덤 시동", deliverable: "숏폼 12편, 커뮤니티 이벤트, 모토 캠페인" },
  { period: "11-13주", goal: "쇼케이스 오픈", deliverable: "라이브 세션, MD 프리런치, 첫 쇼케이스" },
];

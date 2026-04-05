export interface Project {
  id: number;
  title: string;
  description: string;
  period: string;      // 프로젝트 기간 추가
  tech: string[];
  isPrivate: boolean; // 대외비 여부 추가
  role: string;        // PPT의 역할/기여도 반영 
  category: string;    // 프로젝트 성격 (금융, 플랫폼 등)
  details: string[];   // 주요 수행 업무 상세
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "우리은행 채널시스템 고도화",
    description: "업무 효율을 극대화한 금융권 운영자 및 관리자 시스템 UI 고도화",
    period: "2025.10 - 현재",
    tech: ["Vue 3", "TypeScript", "Tailwind CSS", "ElementUI"],
    role: "퍼블리셔 100% / 프론트 30% / 기획 참여 50%",
    category: "Financial",
    isPrivate: true,
    details: [
      "사용자/관리자 행동 흐름 기준 화면 역할 재정리 및 TO-BE 설계",
      "유지·운영을 고려한 마크업 구조 설계 및 공통 컴포넌트 적용",
      "변경 가능성이 높은 영역을 구조적으로 분리하여 유연성 확보"
    ],
    demo: "#" // 대외비 프로젝트로 상세 화면 제외
  },
  {
    id: 2,
    title: "비비드카 (중고차 거래 플랫폼)",
    description: "중고차 거래 플랫폼 및 내 차 시세조회 서비스 UI 구현",
    period: "2024.12 - 2025.01",
    tech: ["Vue 2", "SCSS", "JavaScript", "주소 API"],
    role: "퍼블리셔 100% / 기획 참여 30%",
    category: "Platform",
    isPrivate: false,
    details: [
      "컴포넌트 기반 UI 구현 및 퍼블리싱 가이드 정립",
      "반응형 스타일링 및 주소 API 연동",
      "내부 테스트 및 운영 QA 지원을 통한 서비스 안정화"
    ],
    github: "#",
    demo: "#"
  },
  {
    id: 3,
    title: "SAVE ESG 플랫폼",
    description: "ESG 데이터 관리 및 리포팅을 위한 관리자 플랫폼 UI 구현",
    period: "2024",
    tech: ["Vue 2", "SCSS", "HTML5", "JavaScript"],
    role: "퍼블리셔 (관리자 화면 UI 구현)",
    category: "Admin System",
    isPrivate: true,
    details: [
      "ESG 데이터 관리 플랫폼 퍼블리싱",
      "관리자 전용 UI 구성 및 데이터 시각화 보조"
    ]
  },
  {
    id: 4,
    title: "제로페이 마이데이터 정책자금 플랫폼",
    description: "사용자 맞춤형 정책자금 조회 및 신청 서비스 퍼블리싱",
    period: "2021.10 - 2022.02",
    tech: ["HTML (시맨틱)", "CSS (반응형)", "jQuery"],
    role: "퍼블리셔 100%",
    category: "Public/Financial",
    isPrivate: false,
    details: [
      "시맨틱 마크업을 활용한 웹 표준 준수 구조 설계 ",
      "jQuery 기반 UI 인터랙션 및 반응형 레이아웃 구현",
      "퍼블리싱 가이드 작성을 통한 원활한 개발 협업 지원"
    ],
     github: "#",
    demo: "#"
  }
];
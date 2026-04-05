import Section from "../layout/Section"
import Container from "../layout/Container"
import SectionTitle from "../ui/SectionTitle"

export default function Collaboration() {
  const collabPoints = [
    {
      title: "Design Collaboration",
      tool: "Figma",
      description: "디자이너가 정의한 컴포넌트 구조와 가이드를 분석하여 UI 구현 정확도 100%를 지향합니다.",
      details: ["디자인 시스템 컴포넌트화", "가이드라인 준수", "인터랙션 정밀 구현"]
    },
    {
      title: "Efficient Communication",
      tool: "Teams / Slack",
      description: "팀즈와 슬랙을 활용해 실시간 이슈를 공유하고 유연한 커뮤니케이션으로 업무 진행 상황을 관리합니다.",
      details: ["실시간 이슈 트래킹", "업무 히스토리 관리", "비대면 협업 최적화"]
    },
    {
      title: "Stable Version Control",
      tool: "Git / SVN",
      description: "프로젝트 규모와 환경에 최적화된 형상 관리 시스템을 사용하여 안정적으로 소스를 관리합니다.", 
      details: ["GitFlow 전략 활용", "SVN 환경 적응", "충돌 방지 및 코드 리뷰"]
    }
  ];

  return (
    <Section id="collaboration" index="05">
      <Container>
        <SectionTitle>COLLABORATION</SectionTitle>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {collabPoints.map((point) => (
            <div 
              key={point.title}
              className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 transition-all duration-300 group"
            >
              <div className="mb-6">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-md">
                  {point.tool}
                </span>
                <h3 className="text-2xl font-bold mt-4 text-neutral-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  {point.title}
                </h3>
              </div>
              
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-8 break-keep">
                {point.description}
              </p>

              <ul className="space-y-3">
                {point.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-500">
                    <span className="w-1 h-1 bg-neutral-300 dark:bg-neutral-700 rounded-full"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 기타 사용 가능 툴  */}
        <div className="mt-16 pt-8 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
           {['PhotoShop', 'Adobe XD', 'Cacoo', 'PPT'].map(tool => (
             <span key={tool} className="text-sm font-black text-neutral-400">{tool}</span>
           ))}
        </div>
      </Container>
    </Section>
  )
}
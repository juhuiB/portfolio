import React from "react";
import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";

export default function About() {
  const collabPoints = [
    {
      title: "Design Collaboration",
      tool: "Figma",
      description: "디자인 시스템을 분석하여 UI 구현 정확도 100%를 지향합니다.",
      details: [
        "컴포넌트 단위 구조 설계",
        "인터랙션 정밀 구현",
        "가이드라인 준수",
      ],
    },
    {
      title: "Efficient Comm.",
      tool: "Teams / Slack",
      description:
        "실시간 이슈를 공유하고 유연한 커뮤니케이션으로 업무 진행 상황을 관리합니다.",
      details: ["이슈 트래킹", "유연한 소통", "업무 히스토리 관리"],
    },
    {
      title: "Stable Version Control",
      tool: "Git / SVN",
      description:
        "프로젝트 환경에 최적화된 방식으로 소스를 안정적으로 관리합니다.",
      details: ["GitFlow 활용", "SVN 환경 적응", "충돌 방지 및 코드 관리"],
    },
  ];

  return (
    <Section id="about" variant="muted" index="02">
      <Container>
        <SectionTitle>ABOUT</SectionTitle>

        <div className="grid lg:grid-cols-2 gap-16 items-start mt-12">
          {/* 왼쪽: 커리어 스토리 */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-3xl md:text-4xl font-black text-neutral-900 dark:text-white leading-tight">
                기획과 실행 사이를 <br />
                <span className="text-blue-600">유연하게 연결</span>합니다.
              </h3>
              <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 break-keep">
                패션디자인 전공의 미적 감각과 컴퓨터공학의 논리적 사고를
                결합하여, 사용자가 체감하는 안정적인 UI를 구축합니다. 재직 중
                학사 학위를 취득한 집요함으로 새로운 기술에 빠르게 적응하며,
                대규모 금융·공공 프로젝트에서 **협업의 가치**를 증명해 왔습니다.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Adaptive", "Reliable", "Communication"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 text-[10px] font-black rounded-md uppercase tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-6 opacity-40 grayscale hover:grayscale-0 transition-all">
              {["Git", "SVN", "PhotoShop", "Adobe XD", "Zeplin"].map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-black text-neutral-500 uppercase"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* 오른쪽: 상세 내용(Details)이 포함된 카드 리스트 */}
          <div className="space-y-4">
            <div className="mb-2 inline-flex items-center gap-2 px-4 py-1.5 text-blue-700 text-sm font-bold ">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Work & Collaboration
            </div>

            <div className="grid gap-4">
              {collabPoints.map((point) => (
                <div
                  key={point.title}
                  className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h5 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {point.title}
                    </h5>
                    <span className="text-[10px] font-black text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded uppercase">
                      {point.tool}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4 break-keep">
                    {point.description}
                  </p>
                  {/* 상세 항목(Details) 복구 */}
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {point.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-1.5 text-[11px] font-bold text-neutral-400 dark:text-neutral-500"
                      >
                        <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
